import type { IconName } from "@/components/site/icon";
import type { CategoryId } from "@/i18n/pl";

/** Categorieën voor blogartikelen, met het pictogram op de kaart. */
export const articleIcons = {
  taxes: "receipt", company: "building", insurance: "shield", jobs: "briefcase", property: "house", health: "health",
  education: "school", family: "tree", culture: "landmark", events: "ferris", entertainment: "party",
} as const satisfies Partial<Record<CategoryId, IconName>>;

export type ArticleCategory = keyof typeof articleIcons;
export const articleCategories = Object.keys(articleIcons) as ArticleCategory[];
export const isArticleCategory = (value: unknown): value is ArticleCategory =>
  articleCategories.includes(value as ArticleCategory);
