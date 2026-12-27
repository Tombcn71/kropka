"use server";

import { and, count, eq, gt, inArray, ne, sql } from "drizzle-orm";
import type { PgColumn, PgTable } from "drizzle-orm/pg-core";
import { refresh } from "next/cache";

import { testMinutes } from "@/data/demo";
import { getPlan, plans, type PlanId } from "@/data/plans";
import { getDb } from "@/db";
import { ads, contactMessages, newsletterSubscribers } from "@/db/schema";
import { categoriesFor, type DraftForm } from "@/lib/ad-form";
import { isAllowedImage, removeImages, storeImage } from "@/lib/images";
import { ensureOwnerHash, getOwnerHash } from "@/lib/owner";
import { isEmail, isUuid, isWebUrl, limits } from "@/lib/validate";
import { isLang } from "@/i18n/config";

// Serveracties zijn openbaar aan te roepen: vertrouw nooit de invoer.
type Failure = { ok: false; reason: "invalid" | "busy" | "image" | "error" };
export type ActionResult = { ok: true } | Failure;
/** `payId` is gevuld als er nog betaald moet worden. */
export type CreateResult = { ok: true; payId?: string } | Failure;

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

async function guarded<T>(name: string, run: () => Promise<T>): Promise<T | Failure> {
  try {
    return await run();
  } catch (error) {
    console.error(`${name} mislukt`, error);
    return { ok: false, reason: "error" };
  }
}

const expiryFor = (plan: PlanId) =>
  new Date(Date.now() + (testMinutes === null ? getPlan(plan).days * 86_400_000 : testMinutes * 60_000));

export async function createAd(input: DraftForm & { plan: string; image?: File }): Promise<CreateResult> {
  const ad = {
    title: text(input?.title), city: text(input?.city), name: text(input?.name),
    email: text(input?.email).toLowerCase(), url: text(input?.url), description: text(input?.desc),
  };
  const plan = plans.find(({ id }) => id === input?.plan);
  const category = plan && categoriesFor(plan).find((id) => id === input?.category);
  const valid =
    plan && category &&
    fits(ad.title, limits.title) && fits(ad.city, limits.city) && fits(ad.name, limits.name) &&
    fits(ad.email, limits.email) && isEmail(ad.email) && fits(ad.description, limits.desc) &&
    (!ad.url || (ad.url.length <= limits.url && isWebUrl(ad.url)));
  if (!valid) return { ok: false, reason: "invalid" };
  const image = input.image ? await isAllowedImage(input.image) : undefined;
  if (image === null) return { ok: false, reason: "image" };

  return guarded<CreateResult>("Advertentie opslaan", async () => {
    if (await isBusy(ads, ad.email)) return { ok: false, reason: "busy" };
    const ownerHash = await ensureOwnerHash();
    let imageUrl: string | undefined;
    try {
      imageUrl = image && (await storeImage(image));
    } catch (error) {
      console.error("Foto opslaan mislukt", error);
      return { ok: false, reason: "image" };
    }
    const insert = getDb().insert(ads).values({
      ...ad,
      url: ad.url || null,
      plan: plan.id,
      category,
      imageUrl,
      ownerHash,
      payment: plan.price ? "open" : "free",
      amountCents: Math.round(plan.price * 100),
      expiresAt: expiryFor(plan.id),
    }).returning({ id: ads.id });
    const [row] = await insert.catch(async (error) => {
      await removeImages([imageUrl]);
      throw error;
    });
    return { ok: true, payId: plan.price ? row.id : undefined };
  });
}

export async function deleteAd(id: string): Promise<ActionResult> {
  const owner = await getOwnerHash();
  if (!owner || !isUuid(text(id))) return { ok: false, reason: "invalid" };
  return guarded<ActionResult>("Advertentie verwijderen", async () => {
    const [removed] = await getDb()
      .delete(ads)
      .where(and(eq(ads.id, id), eq(ads.ownerHash, owner)))
      .returning({ imageUrl: ads.imageUrl });
    await removeImages([removed?.imageUrl]);
    refresh();
    return { ok: true };
  });
}

/** Nagebootste betaling: hier komt straks de echte controle bij Mollie. */
export async function payDemo(id: string): Promise<ActionResult> {
  const owner = await getOwnerHash();
  if (!owner || !isUuid(text(id))) return { ok: false, reason: "invalid" };
  return guarded<ActionResult>("Testbetaling", async () => {
    await getDb()
      .update(ads)
      .set({ payment: "paid", paidAt: new Date() })
      .where(and(eq(ads.id, id), eq(ads.ownerHash, owner), eq(ads.payment, "open")));
    refresh();
    return { ok: true };
  });
}

/**
 * Goedkeuren of afwijzen door de beheerder.
 * LET OP: zolang er geen login is, kan iedereen die de beheerpagina kent dit. Eerst afschermen voor de echte lancering.
 */
export async function reviewAd(id: string, status: "approved" | "rejected"): Promise<ActionResult> {
  if (!isUuid(text(id)) || !["approved", "rejected"].includes(status)) return { ok: false, reason: "invalid" };
  return guarded<ActionResult>("Beoordelen", async () => {
    const db = getDb();
    const [ad] = await db.select({ plan: ads.plan }).from(ads).where(and(eq(ads.id, id), ne(ads.payment, "open")));
    if (!ad) return { ok: false, reason: "invalid" };
    // De looptijd begint pas bij goedkeuring, zodat niemand betaalde dagen verliest.
    await db
      .update(ads)
      .set(status === "approved" ? { status, expiresAt: expiryFor(ad.plan) } : { status })
      .where(and(eq(ads.id, id), inArray(ads.status, status === "approved" ? ["pending", "rejected"] : ["pending", "approved"])));
    refresh();
    return { ok: true };
  });
}

/** Testknop van de beheerder: laat de looptijd nu aflopen in plaats van over een uur. */
export async function expireNow(id: string): Promise<ActionResult> {
  if (testMinutes === null || !isUuid(text(id))) return { ok: false, reason: "invalid" };
  return guarded<ActionResult>("Laten aflopen", async () => {
    await getDb()
      .update(ads)
      .set({ expiresAt: sql`now()` })
      .where(and(eq(ads.id, id), eq(ads.status, "approved"), gt(ads.expiresAt, sql`now()`)));
    refresh();
    return { ok: true };
  });
}

/**
 * Wist alle demogegevens: publicaties met foto's, contactberichten en nieuwsbriefadressen.
 * LET OP: iedereen die de beheerpagina kent kan dit. Verwijderen voor de echte lancering.
 */
export async function resetDemo(): Promise<ActionResult> {
  return guarded<ActionResult>("Demo wissen", async () => {
    const db = getDb();
    const [removed] = await db.batch([
      db.delete(ads).returning({ imageUrl: ads.imageUrl }),
      db.delete(contactMessages),
      db.delete(newsletterSubscribers),
    ]);
    await removeImages(removed.map(({ imageUrl }) => imageUrl));
    refresh();
    return { ok: true };
  });
}

export async function subscribe(input: { email: string; lang: string }): Promise<ActionResult> {
  const email = text(input?.email).toLowerCase();
  const lang = input?.lang;
  if (!isEmail(email) || !fits(email, limits.email) || !isLang(lang)) return { ok: false, reason: "invalid" };
  return guarded<ActionResult>("Nieuwsbrief", async () => {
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
  return guarded<ActionResult>("Contactbericht", async () => {
    if (await isBusy(contactMessages, email)) return { ok: false, reason: "busy" };
    await getDb().insert(contactMessages).values({ itemId, itemTitle, name, email, message, lang });
    return { ok: true };
  });
}
