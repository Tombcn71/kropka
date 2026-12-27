"use server";

import { count, eq, gt, sql } from "drizzle-orm";
import { refresh, updateTag } from "next/cache";

import { isArticleCategory } from "@/data/article-options";
import { getDb } from "@/db";
import { articles } from "@/db/schema";
import { languages } from "@/i18n/config";
import { articleLimits, firstProblem, isUsed, type ArticleInput, type ArticleTexts } from "@/lib/article-form";
import { articlesTag } from "@/lib/articles";
import { imageInUse } from "@/lib/image-use";
import { isUploadedImage, removeImage } from "@/lib/images";

// LET OP: zolang het beheer geen login heeft, kan iedereen die de pagina kent artikelen wijzigen.
// Eerst afschermen voor de echte lancering.
type Result = { ok: true } | { ok: false; reason: "invalid" | "busy" | "image" | "error" };

const maxPerHour = 60;
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

function isDate(value: string) {
  const date = new Date(`${value}T00:00:00Z`);
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

function slugify(title: string) {
  const base = title.toLowerCase().replaceAll("ł", "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "");
  return `${base || "artikel"}-${crypto.randomUUID().slice(0, 6)}`;
}

function readTexts(input: unknown): ArticleTexts | null {
  const source = (input ?? {}) as Partial<Record<string, Partial<Record<string, unknown>>>>;
  const read = (lang: string) => ({
    title: text(source[lang]?.title), intro: text(source[lang]?.intro), body: text(source[lang]?.body),
  });
  const texts = { pl: read("pl"), nl: read("nl"), en: read("en") };
  const fits = languages.every((lang) =>
    texts[lang].title.length <= articleLimits.title &&
    texts[lang].intro.length <= articleLimits.intro &&
    texts[lang].body.length <= articleLimits.body);
  return fits && !firstProblem(texts, "pl") ? texts : null;
}

export async function saveArticle(input: ArticleInput): Promise<Result> {
  const slug = text(input?.slug);
  const texts = readTexts(input?.texts);
  const date = text(input?.date);
  const category = input?.category;
  const imageUrl = text(input?.image) || null;
  if (!texts || !isDate(date) || !isArticleCategory(category)) return { ok: false, reason: "invalid" };
  const values = { texts, date, category, imageUrl, published: input.published === true, updatedAt: new Date() };

  try {
    const db = getDb();
    const [current] = slug ? await db.select({ imageUrl: articles.imageUrl }).from(articles).where(eq(articles.slug, slug)) : [];
    if (slug && !current) return { ok: false, reason: "invalid" };

    if (imageUrl && imageUrl !== current?.imageUrl && ((await imageInUse(imageUrl)) || !(await isUploadedImage(imageUrl)))) {
      return { ok: false, reason: "image" };
    }
    if (slug) {
      await db.update(articles).set(values).where(eq(articles.slug, slug));
      if (current.imageUrl !== imageUrl) await removeImage(current.imageUrl);
    } else {
      const [{ total }] = await db.select({ total: count() }).from(articles).where(gt(articles.createdAt, sql`now() - interval '1 hour'`));
      if (total >= maxPerHour) return { ok: false, reason: "busy" };
      const first = languages.find((lang) => isUsed(texts[lang])) ?? "pl";
      await db.insert(articles).values({ ...values, slug: slugify(texts[first].title) });
    }
    updateTag(articlesTag);
    return { ok: true };
  } catch (error) {
    console.error("Artikel opslaan mislukt", error);
    return { ok: false, reason: "error" };
  }
}

export async function deleteArticle(slug: string): Promise<Result> {
  try {
    const [removed] = await getDb().delete(articles).where(eq(articles.slug, text(slug))).returning({ imageUrl: articles.imageUrl });
    await removeImage(removed?.imageUrl);
    updateTag(articlesTag);
    refresh();
    return { ok: true };
  } catch (error) {
    console.error("Artikel verwijderen mislukt", error);
    return { ok: false, reason: "error" };
  }
}
