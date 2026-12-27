import type { CategoryId } from "@/i18n/pl";

export const formCategories: CategoryId[] = ["jobs", "property", "sale", "services", "business", "education", "events"];

export type DraftForm = {
  title: string;
  category: CategoryId;
  city: string;
  name: string;
  email: string;
  url: string;
  desc: string;
};
