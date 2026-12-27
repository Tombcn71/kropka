import "server-only";

import { and, desc, eq, gt, ne, or, sql } from "drizzle-orm";
import { connection } from "next/server";

import type { Item } from "@/data/content";
import { getPlan } from "@/data/plans";
import { getDb } from "@/db";
import { ads } from "@/db/schema";

import { getOwnerHash } from "./owner";

/** Goedgekeurde advertenties, plus de eigen advertenties die nog worden gecontroleerd. */
export async function listAds(limit = 200): Promise<Item[]> {
  await connection(); // Niet tijdens het vooraf laden van pagina's, alleen bij een echt bezoek.
  const owner = await getOwnerHash();
  const approved = eq(ads.status, "approved");
  const visible = owner ? or(approved, and(eq(ads.ownerHash, owner), ne(ads.status, "rejected"))) : approved;
  try {
    const rows = await getDb()
      .select({
        id: ads.id, title: ads.title, desc: ads.description, category: ads.category,
        city: ads.city, name: ads.name, url: ads.url, plan: ads.plan, status: ads.status,
      })
      .from(ads)
      .where(and(gt(ads.expiresAt, sql`now()`), visible))
      .orderBy(sql`${ads.plan} = 'standard'`, desc(ads.createdAt))
      .limit(limit);
    return rows.map(({ plan, status, url, ...row }) => ({
      ...row,
      url: url ?? undefined,
      icon: "pin",
      isNew: true,
      isPending: status === "pending",
      isUserAd: true,
      highlighted: getPlan(plan).highlighted,
    }));
  } catch (error) {
    // De voorbeeldadvertenties blijven zichtbaar als de database even niet bereikbaar is.
    console.error("Advertenties laden mislukt", error);
    return [];
  }
}

export async function listOwnAds() {
  const owner = await getOwnerHash();
  if (!owner) return [];
  return getDb()
    .select({
      id: ads.id, title: ads.title, category: ads.category, city: ads.city, plan: ads.plan,
      status: ads.status, isActive: sql<boolean>`${ads.status} = 'approved' and ${ads.expiresAt} > now()`,
    })
    .from(ads)
    .where(eq(ads.ownerHash, owner))
    .orderBy(desc(ads.createdAt));
}

export type OwnAd = Awaited<ReturnType<typeof listOwnAds>>[number];
