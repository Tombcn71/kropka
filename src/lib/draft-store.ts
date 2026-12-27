import type { PlanId } from "@/data/plans";

import type { DraftForm } from "./ad-form";
import { createBrowserStore } from "./browser-store";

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
export const startWithPlan = (plan: PlanId, step: Draft["step"] = 1) => updateDraft({ plan, step });

// Een bestand past niet in sessionStorage; het blijft bewaard zolang de pagina niet opnieuw laadt.
let draftImage: File | undefined;
export const getDraftImage = () => draftImage;
export const setDraftImage = (image?: File) => { draftImage = image; };

export function clearDraft() {
  setDraftImage(undefined);
  updateDraft(emptyDraft);
}
