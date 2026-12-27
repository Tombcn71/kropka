import type { PlanId } from "@/data/plans";

import type { DraftForm } from "./ad-form";
import { createBrowserStore } from "./browser-store";

export type Draft = { step: 1 | 2 | 3; plan: PlanId; form: DraftForm; image?: string };

export const emptyDraft: Draft = {
  step: 1,
  plan: "featured",
  form: { title: "", category: "jobs", city: "", name: "", email: "", url: "", desc: "" },
  image: undefined,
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
export const startWithPlan = (plan: PlanId, step: Draft["step"] = 1) => updateDraft({ plan, step });

export const clearDraft = () => updateDraft(emptyDraft);
