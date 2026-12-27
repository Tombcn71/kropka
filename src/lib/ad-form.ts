import type { Plan } from "@/data/plans";
import type { CategoryId } from "@/i18n/pl";

const firmCategories: CategoryId[] = ["construction", "accounting", "transport", "cleaning", "food", "health", "services"];
const adCategories: CategoryId[] = ["jobs", "property", "sale", "services", "business", "education", "events"];

export const categoriesFor = (plan: Plan) => (plan.place === "firms" ? firmCategories : adCategories);

export type DraftForm = {
  title: string;
  category: CategoryId;
  city: string;
  name: string;
  email: string;
  url: string;
  desc: string;
};
