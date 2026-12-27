import "server-only";

import { eq } from "drizzle-orm";

import { getDb } from "@/db";
import { ads, articles } from "@/db/schema";

/** Een foto hoort bij één advertentie of artikel; anders zou je door iets te verwijderen andermans foto kunnen wissen. */
export async function imageInUse(url: string) {
  const db = getDb();
  const [inAds, inArticles] = await db.batch([
    db.select({ url: ads.imageUrl }).from(ads).where(eq(ads.imageUrl, url)).limit(1),
    db.select({ url: articles.imageUrl }).from(articles).where(eq(articles.imageUrl, url)).limit(1),
  ]);
  return inAds.length + inArticles.length > 0;
}
