import type { ArticleTexts } from "@/lib/article-form";

import { isArticleCategory } from "./article-options";
import { articles } from "./content";

/** De voorbeeldartikelen als rijen voor de database, voor het terugzetten van de demo. */
export const articleSeed = articles.flatMap(({ id, title, desc, category, date }) => {
  if (typeof title === "string" || typeof desc === "string" || !date || !isArticleCategory(category)) return [];
  const texts: ArticleTexts = {
    pl: { title: title.pl, intro: desc.pl, body: "" },
    nl: { title: title.nl, intro: desc.nl, body: "" },
    en: { title: title.en, intro: desc.en, body: "" },
  };
  return [{ slug: id, texts, category, date, published: true }];
});
