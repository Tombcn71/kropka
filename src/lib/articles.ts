import "server-only";

import { desc, eq, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";

import { articleIcons } from "@/data/article-options";
import { articleBodies } from "@/data/article-texts";
import { articles as sampleArticles, type Item } from "@/data/content";
import { getDb } from "@/db";
import { articles } from "@/db/schema";
import { languages, type Lang, type Localized } from "@/i18n/config";

import { isComplete, type ArticleText, type ArticleTexts } from "./article-form";

export const articlesTag = "artikelen";

export type Article = Item & { body: Localized };

/** Ontbreekt een vertaling, dan tonen we het artikel in de eerste taal die er wel is. */
function localized(texts: ArticleTexts, field: keyof ArticleText): Localized {
  const fallback = languages.find((lang) => isComplete(texts[lang])) ?? "pl";
  const pick = (lang: Lang) => texts[isComplete(texts[lang]) ? lang : fallback][field];
  return { pl: pick("pl"), nl: pick("nl") };
}

async function loadPublished(): Promise<Article[]> {
  "use cache";
  cacheTag(articlesTag); // Na opslaan in het beheer meteen bijgewerkt.
  cacheLife("minutes");
  const rows = await getDb()
    .select()
    .from(articles)
    .where(eq(articles.published, true))
    .orderBy(desc(articles.date), desc(articles.createdAt))
    .limit(500);
  return rows.map(({ slug, texts, category, date, imageUrl }) => ({
    id: slug,
    section: "blog",
    icon: articleIcons[category],
    category,
    date,
    title: localized(texts, "title"),
    desc: localized(texts, "intro"),
    body: localized(texts, "body"),
    image: imageUrl ?? undefined,
    isUserAd: !sampleArticles.some(({ id }) => id === slug),
  }));
}

export async function listArticles(): Promise<Article[]> {
  try {
    return await loadPublished();
  } catch (error) {
    // De voorbeeldartikelen blijven zichtbaar als de database even niet bereikbaar is.
    console.error("Artikelen laden mislukt", error);
    return sampleArticles.map((article) => ({ ...article, body: articleBodies[article.id] }));
  }
}

export async function getArticle(slug: string) {
  return (await listArticles()).find(({ id }) => id === slug) ?? null;
}

/** Voor het beheer: alles, ook concepten, en altijd actueel. */
export async function listAllArticles() {
  await connection();
  return getDb()
    .select({
      slug: articles.slug, texts: articles.texts, category: articles.category, date: articles.date,
      image: articles.imageUrl, published: articles.published,
    })
    .from(articles)
    .orderBy(desc(sql`${articles.date}`), desc(articles.createdAt));
}

export type AdminArticle = Awaited<ReturnType<typeof listAllArticles>>[number];

export async function getAdminArticle(slug: string) {
  return (await listAllArticles()).find((article) => article.slug === slug) ?? null;
}
