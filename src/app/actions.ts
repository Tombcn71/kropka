"use server";

import { and, count, eq, gt, sql } from "drizzle-orm";
import type { PgColumn, PgTable } from "drizzle-orm/pg-core";
import { refresh } from "next/cache";

import { getPlan, plans } from "@/data/plans";
import { getDb } from "@/db";
import { ads, contactMessages, newsletterSubscribers } from "@/db/schema";
import { formCategories, type DraftForm } from "@/lib/ad-form";
import { ensureOwnerHash, getOwnerHash } from "@/lib/owner";
import { isEmail, isWebUrl, limits } from "@/lib/validate";
import { isLang } from "@/i18n/config";

// Serveracties zijn openbaar aan te roepen: vertrouw nooit de invoer.
export type ActionResult = { ok: true } | { ok: false; reason: "invalid" | "busy" | "error" };

const maxPerHour = 100;
const maxPerEmailPerHour = 5;
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const fits = (value: string, max: number) => value.length > 0 && value.length <= max;

/** Eenvoudige rem op spam: een maximum per uur, in totaal en per e-mailadres. */
async function isBusy(table: PgTable & { email: PgColumn; createdAt: PgColumn }, email: string) {
  const [row] = await getDb()
    .select({ total: count(), same: sql<number>`(count(*) filter (where ${table.email} = ${email}))::int` })
    .from(table as PgTable)
    .where(gt(table.createdAt, sql`now() - interval '1 hour'`));
  return row.total >= maxPerHour || row.same >= maxPerEmailPerHour;
}

async function guarded(name: string, run: () => Promise<ActionResult>): Promise<ActionResult> {
  try {
    return await run();
  } catch (error) {
    console.error(`${name} mislukt`, error);
    return { ok: false, reason: "error" };
  }
}

export async function createAd(input: DraftForm & { plan: string }): Promise<ActionResult> {
  const ad = {
    title: text(input?.title), city: text(input?.city), name: text(input?.name),
    email: text(input?.email).toLowerCase(), url: text(input?.url), description: text(input?.desc),
  };
  const plan = plans.find(({ id }) => id === input?.plan);
  const category = formCategories.find((id) => id === input?.category);
  const valid =
    plan && category &&
    fits(ad.title, limits.title) && fits(ad.city, limits.city) && fits(ad.name, limits.name) &&
    fits(ad.email, limits.email) && isEmail(ad.email) && fits(ad.description, limits.desc) &&
    (!ad.url || (ad.url.length <= limits.url && isWebUrl(ad.url)));
  if (!valid) return { ok: false, reason: "invalid" };

  return guarded("Advertentie opslaan", async () => {
    if (await isBusy(ads, ad.email)) return { ok: false, reason: "busy" };
    await getDb().insert(ads).values({
      ...ad,
      url: ad.url || null,
      plan: plan.id,
      category,
      ownerHash: await ensureOwnerHash(),
      expiresAt: new Date(Date.now() + getPlan(plan.id).days * 86_400_000),
    });
    return { ok: true };
  });
}

export async function deleteAd(id: string): Promise<ActionResult> {
  const owner = await getOwnerHash();
  if (!owner || !/^[0-9a-f-]{36}$/.test(text(id))) return { ok: false, reason: "invalid" };
  return guarded("Advertentie verwijderen", async () => {
    await getDb().delete(ads).where(and(eq(ads.id, id), eq(ads.ownerHash, owner)));
    refresh();
    return { ok: true };
  });
}

export async function subscribe(input: { email: string; lang: string }): Promise<ActionResult> {
  const email = text(input?.email).toLowerCase();
  const lang = input?.lang;
  if (!isEmail(email) || !fits(email, limits.email) || !isLang(lang)) return { ok: false, reason: "invalid" };
  return guarded("Nieuwsbrief", async () => {
    if (await isBusy(newsletterSubscribers, email)) return { ok: false, reason: "busy" };
    // Bestaat het adres al, dan geven we hetzelfde antwoord: zo lekt niet wie er is aangemeld.
    await getDb().insert(newsletterSubscribers).values({ email, lang }).onConflictDoNothing();
    return { ok: true };
  });
}

type ContactInput = {
  itemId: string; itemTitle: string; name: string; email: string; message: string; lang: string;
};

export async function sendContact(input: ContactInput): Promise<ActionResult> {
  const itemId = text(input?.itemId);
  const itemTitle = text(input?.itemTitle);
  const name = text(input?.name);
  const email = text(input?.email).toLowerCase();
  const message = text(input?.message);
  const lang = input?.lang;
  const valid =
    fits(itemId, 60) && fits(itemTitle, 200) && fits(name, limits.name) && isEmail(email) &&
    fits(email, limits.email) && fits(message, limits.message) && isLang(lang);
  if (!valid) return { ok: false, reason: "invalid" };
  return guarded("Contactbericht", async () => {
    if (await isBusy(contactMessages, email)) return { ok: false, reason: "busy" };
    await getDb().insert(contactMessages).values({ itemId, itemTitle, name, email, message, lang });
    return { ok: true };
  });
}
