import type { ArticleCategory } from "@/data/article-options";
import { languages, type Lang } from "@/i18n/config";

export type ArticleText = { title: string; intro: string; body: string };
export type ArticleTexts = Record<Lang, ArticleText>;

export type ArticleInput = {
  slug?: string;
  texts: ArticleTexts;
  category: ArticleCategory;
  /** YYYY-MM-DD */
  date: string;
  image?: string;
  published: boolean;
};

export const articleLimits = { title: 160, intro: 400, body: 30_000 };

export const emptyTexts: ArticleTexts = {
  pl: { title: "", intro: "", body: "" }, nl: { title: "", intro: "", body: "" }, en: { title: "", intro: "", body: "" },
};

export const isUsed = ({ title, intro, body }: ArticleText) => Boolean(title.trim() || intro.trim() || body.trim());
export const isComplete = ({ title, intro }: ArticleText) => Boolean(title.trim() && intro.trim());

/** De eerste taal die niet klopt: wel begonnen maar zonder titel of inleiding, of helemaal niets ingevuld. */
export function firstProblem(texts: ArticleTexts, start: Lang): Lang | undefined {
  if (!languages.some((lang) => isUsed(texts[lang]))) return start;
  return languages.find((lang) => isUsed(texts[lang]) && !isComplete(texts[lang]));
}
