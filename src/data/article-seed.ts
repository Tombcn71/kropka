import type { ArticleTexts } from "@/lib/article-form";

import { isArticleCategory } from "./article-options";
import { articleBodies } from "./article-texts";
import { articles } from "./content";

/** De voorbeeldartikelen als rijen voor de database, voor het terugzetten van de demo. */
export const articleSeed = articles.flatMap(({ id, title, desc, category, date, image }) => {
  if (typeof title === "string" || typeof desc === "string" || !date || !isArticleCategory(category)) return [];
  const body = articleBodies[id];
  const texts: ArticleTexts = {
    pl: { title: title.pl, intro: desc.pl, body: body.pl },
    nl: { title: title.nl, intro: desc.nl, body: body.nl },
    en: { title: "", intro: "", body: "" },
  };
  return [{ slug: id, texts, category, date, imageUrl: image, published: true }];
});
