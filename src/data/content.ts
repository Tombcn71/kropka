import type { IconName } from "@/components/site/icon";
import type { Localized } from "@/i18n/config";
import type { CategoryId } from "@/i18n/pl";

import { ads as sampleAds } from "./samples/ads";
import { articles as sampleArticles } from "./samples/articles";
import { organisations as sampleOrganisations, schools as sampleSchools } from "./samples/community";
import { events as sampleEvents } from "./samples/events";
import { firms as sampleFirms } from "./samples/firms";

/** De rubrieken met detailpagina's; de naam is ook het pad in de URL. */
export type Section = "ogloszenia" | "firmy" | "organizacje" | "szkoly" | "blog" | "wydarzenia";

/** Eén vermelding op de site: advertentie, bedrijf, school, artikel of evenement. */
export type Item = {
  id: string;
  title: Localized | string;
  desc: Localized | string;
  icon: IconName;
  category?: CategoryId;
  city?: string;
  /** YYYY-MM-DD */
  date?: string;
  price?: Localized;
  name?: string;
  url?: string;
  image?: string;
  /** Naamsvermelding, voor foto's waarvan de licentie dat vraagt. */
  credits?: { name: string; license: string; url: string }[];
  /** Alleen nodig bij publicaties uit de database; zie `sectionOf`. */
  section?: Section;
  isNew?: boolean;
  /** Wacht nog op controle; alleen zichtbaar voor de plaatser. */
  isPending?: boolean;
  /** Door een bezoeker geplaatst, dus geen voorbeeldinhoud. */
  isUserAd?: boolean;
  highlighted?: boolean;
  /** Einde van de looptijd (ISO), alleen als de publicatie online staat. */
  expiresAt?: string;
};

export type EventItem = Item & { date: string; city: string };

/** Elke voorbeeldvermelding heeft een eigen foto, standaard public/demo/<id>.jpg. Geef een vervangende foto een nieuwe naam: de oude blijft anders in de cache staan. */
const withPhoto = <T extends Item>(items: T[]) => items.map((item) => ({ ...item, image: item.image ?? `/demo/${item.id}.jpg` }));

export const ads = withPhoto(sampleAds);
export const firms = withPhoto(sampleFirms);
export const schools = withPhoto(sampleSchools);
export const organisations = withPhoto(sampleOrganisations);
export const articles = withPhoto(sampleArticles);
/** Oplopend op datum. */
export const events = withPhoto(sampleEvents);

export const samples: Record<Section, Item[]> = {
  ogloszenia: ads,
  firmy: firms,
  organizacje: organisations,
  szkoly: schools,
  blog: articles,
  wydarzenia: events,
};

const sectionByPrefix: Record<string, Section> = {
  ad: "ogloszenia", firm: "firmy", org: "organizacje", school: "szkoly", article: "blog", event: "wydarzenia",
};

const sectionOf = (item: Item) => item.section ?? sectionByPrefix[item.id.split("-")[0]];

/** Pad van de detailpagina, zonder taal. */
export const itemPath = (item: Item) => `/${sectionOf(item)}/${item.id}`;
