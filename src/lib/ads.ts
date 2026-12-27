import "server-only";

import { and, count, desc, eq, gt, inArray, ne, or, sql } from "drizzle-orm";
import { connection } from "next/server";
import { cache } from "react";

import type { Item } from "@/data/content";
import { getPlan, plans, type Place } from "@/data/plans";
import { getDb } from "@/db";
import { ads, contactMessages, newsletterSubscribers } from "@/db/schema";

import { getOwnerHash } from "./owner";
import { isUuid } from "./validate";

const itemColumns = {
  id: ads.id, title: ads.title, desc: ads.description, category: ads.category, city: ads.city,
  name: ads.name, url: ads.url, image: ads.imageUrl, plan: ads.plan, status: ads.status, expiresAt: ads.expiresAt,
};

/** Fase van een publicatie; de looptijd telt pas vanaf de goedkeuring. */
const phase = sql<"open" | "pending" | "rejected" | "online" | "expired">`case
  when ${ads.payment} = 'open' then 'open'
  when ${ads.status} <> 'approved' then ${ads.status}::text
  when ${ads.expiresAt} > now() then 'online'
  else 'expired' end`;

/** Betaald (of gratis), en online of nog in controle bij de bezoeker zelf. */
async function isVisible() {
  const owner = await getOwnerHash();
  const online = and(eq(ads.status, "approved"), gt(ads.expiresAt, sql`now()`));
  return and(
    ne(ads.payment, "open"),
    owner ? or(online, and(eq(ads.ownerHash, owner), eq(ads.status, "pending"))) : online,
  );
}

const isoExpiry = sql<string>`to_char(${ads.expiresAt} at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"')`;

type ItemRow = Pick<typeof ads.$inferSelect, "id" | "title" | "category" | "city" | "name" | "url" | "plan" | "status" | "expiresAt"> &
  { desc: string; image: string | null };

function toItem({ plan: planId, status, url, image, expiresAt, ...row }: ItemRow): Item {
  const plan = getPlan(planId);
  return {
    ...row,
    url: url ?? undefined,
    image: image ?? undefined,
    icon: plan.place === "firms" ? "building" : "pin",
    section: plan.place === "firms" ? "firmy" : "ogloszenia",
    isNew: true,
    isPending: status === "pending",
    isUserAd: true,
    highlighted: plan.highlighted,
    expiresAt: status === "approved" ? expiresAt.toISOString() : undefined,
  };
}

/** Goedgekeurde publicaties voor deze plek, plus de eigen publicaties die nog worden gecontroleerd. */
export async function listPublished(place: Place, limit = 200): Promise<Item[]> {
  await connection(); // Niet tijdens het vooraf laden van pagina's, alleen bij een echt bezoek.
  const visible = await isVisible();
  const inPlace = plans.filter((plan) => plan.place === place).map(({ id }) => id);
  // Banners wisselen elkaar af, zodat elke adverteerder even vaak te zien is.
  const order = place === "side" || place === "main"
    ? [sql`${ads.status} = 'approved'`, sql`random()`]
    : [sql`${ads.plan} = 'standard'`, desc(ads.createdAt)];
  try {
    const rows = await getDb()
      .select(itemColumns)
      .from(ads)
      .where(and(inArray(ads.plan, inPlace), visible))
      .orderBy(...order)
      .limit(limit);
    return rows.map(toItem);
  } catch (error) {
    // De voorbeeldadvertenties blijven zichtbaar als de database even niet bereikbaar is.
    console.error("Advertenties laden mislukt", error);
    return [];
  }
}

/** Eén publicatie voor de detailpagina; één query per bezoek, ook al vragen titel en pagina er allebei om. */
export const getPublished = cache(async (id: string): Promise<Item | null> => {
  if (!isUuid(id)) return null;
  await connection();
  const [row] = await getDb().select(itemColumns).from(ads).where(and(eq(ads.id, id), await isVisible()));
  return row ? toItem(row) : null;
});

export async function listOwnAds() {
  const owner = await getOwnerHash();
  if (!owner) return [];
  return getDb()
    .select({
      id: ads.id, title: ads.title, category: ads.category, city: ads.city, plan: ads.plan,
      phase, payment: ads.payment, amountCents: ads.amountCents, expiresAt: isoExpiry,
    })
    .from(ads)
    .where(eq(ads.ownerHash, owner))
    .orderBy(desc(ads.createdAt));
}

export type OwnAd = Awaited<ReturnType<typeof listOwnAds>>[number];

/** De eigen bestelling voor het betaalscherm; zonder id (na een taalwissel) de laatste. */
export async function getOwnOrder(id?: string | string[]) {
  const owner = await getOwnerHash();
  if (!owner || (id !== undefined && (typeof id !== "string" || !isUuid(id)))) return null;
  const [order] = await getDb()
    .select({ id: ads.id, title: ads.title, plan: ads.plan, payment: ads.payment, amountCents: ads.amountCents })
    .from(ads)
    .where(and(id ? eq(ads.id, id) : ne(ads.payment, "free"), eq(ads.ownerHash, owner)))
    .orderBy(desc(ads.createdAt))
    .limit(1);
  return order ?? null;
}

const maskEmail = (email: string) => email.replace(/^(.).*@/, "$1•••@");

/**
 * Alles voor de beheerder. De pagina heeft nog geen login en is dus openbaar:
 * e-mailadressen gaan daarom alleen afgeschermd mee en berichten alleen als aantal.
 */
export async function getOverview() {
  const db = getDb();
  const [rows, [subscribers], [messages]] = await Promise.all([
    db
      .select({
        id: ads.id, title: ads.title, desc: ads.description, city: ads.city, name: ads.name, email: ads.email,
        category: ads.category, plan: ads.plan, image: ads.imageUrl, phase, expiresAt: isoExpiry, payment: ads.payment, amountCents: ads.amountCents,
        date: sql<string>`to_char(${ads.createdAt} at time zone 'Europe/Amsterdam', 'YYYY-MM-DD')`,
      })
      .from(ads)
      .orderBy(desc(ads.createdAt))
      .limit(500),
    db.select({ total: count() }).from(newsletterSubscribers),
    db.select({ total: count() }).from(contactMessages),
  ]);
  return {
    ads: rows.map((row) => ({ ...row, email: maskEmail(row.email) })),
    subscribers: subscribers.total,
    messages: messages.total,
  };
}

export type Overview = Awaited<ReturnType<typeof getOverview>>;
