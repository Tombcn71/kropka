import type { PlanId } from "@/data/plans";
import type { CategoryId } from "@/i18n/pl";

import { createBrowserStore } from "./browser-store";

export type DraftForm = {
  title: string;
  category: CategoryId;
  city: string;
  name: string;
  email: string;
  url: string;
  desc: string;
};

export type Draft = { step: 1 | 2 | 3; plan: PlanId; form: DraftForm };

export const emptyDraft: Draft = {
  step: 1,
  plan: "featured",
  form: { title: "", category: "jobs", city: "", name: "", email: "", url: "", desc: "" },
};

// Het concept blijft bewaard als de bezoeker van taal of pagina wisselt.
const store = createBrowserStore<Draft>(
  "kropka_draft",
  emptyDraft,
  "sessionStorage",
  (value): value is Draft =>
    typeof value === "object" && value !== null && "form" in value,
);

export const useDraft = store.useValue;
export const updateDraft = (change: Partial<Draft>) =>
  store.set({ ...store.get(), ...change });
export const startWithPlan = (plan: PlanId) => updateDraft({ plan, step: 1 });
