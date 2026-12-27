import { getPlan, type PlanId } from "@/data/plans";
import type { Item } from "@/data/content";
import type { CategoryId } from "@/i18n/pl";

import { createBrowserStore } from "./browser-store";

// Tijdelijk in de browser. Dit bestand is de plek om later Neon aan te sluiten.
export type OwnAd = {
  id: string;
  plan: PlanId;
  title: string;
  category: CategoryId;
  city: string;
  desc: string;
  name: string;
  url: string;
  createdAt: string;
};

const store = createBrowserStore<OwnAd[]>(
  "kropka_ads",
  [],
  "localStorage",
  (value): value is OwnAd[] => Array.isArray(value),
);

export const useOwnAds = store.useValue;

export const addAd = (ad: Omit<OwnAd, "id" | "createdAt">) =>
  store.set([
    { ...ad, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
    ...store.get(),
  ]);

export const removeAd = (id: string) =>
  store.set(store.get().filter((ad) => ad.id !== id));

export const expiresAt = (ad: OwnAd) =>
  new Date(Date.parse(ad.createdAt) + getPlan(ad.plan).days * 86_400_000)
    .toISOString()
    .slice(0, 10);

/** Eigen advertenties als vermelding, uitgelichte pakketten bovenaan. */
export const toItems = (ads: OwnAd[]): Item[] =>
  ads
    .map((ad) => ({
      id: ad.id,
      title: ad.title,
      desc: ad.desc,
      category: ad.category,
      city: ad.city,
      name: ad.name,
      url: ad.url || undefined,
      icon: "pin" as const,
      isNew: true,
      highlighted: getPlan(ad.plan).highlighted,
    }))
    .sort((a, b) => Number(b.highlighted) - Number(a.highlighted));
