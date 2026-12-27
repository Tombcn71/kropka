import type { Localized } from "@/i18n/config";

export type PlanId =
  | "standard"
  | "featured"
  | "premium"
  | "side-banner"
  | "main-banner"
  | "business";

/** Waar een publicatie op de site verschijnt. */
export type Place = "ads" | "firms" | "side" | "main";

export type Plan = {
  id: PlanId;
  place: Place;
  price: number;
  days: number;
  highlighted: boolean;
  kind: Localized;
  name: Localized;
  desc: Localized;
};

const listing = { pl: "Ogłoszenie", nl: "Advertentie", en: "Listing" };
const advertising = { pl: "Reklama", nl: "Reclame", en: "Advertising" };
const company = { pl: "Firma", nl: "Bedrijf", en: "Business" };

export const plans: Plan[] = [
  {
    id: "standard",
    place: "ads",
    price: 0,
    days: 14,
    highlighted: false,
    kind: listing,
    name: { pl: "Ogłoszenie standard", nl: "Standaardadvertentie", en: "Standard listing" },
    desc: { pl: "Podstawowe ogłoszenie tekstowe", nl: "Basis tekstadvertentie", en: "Basic text listing" },
  },
  {
    id: "featured",
    place: "ads",
    price: 9.9,
    days: 30,
    highlighted: true,
    kind: listing,
    name: { pl: "Ogłoszenie wyróżnione", nl: "Uitgelichte advertentie", en: "Featured listing" },
    desc: { pl: "Wyróżnienie kolorem i wyższa pozycja", nl: "Kleuraccent en hogere positie", en: "Colour highlight and higher position" },
  },
  {
    id: "premium",
    place: "ads",
    price: 24.9,
    days: 30,
    highlighted: true,
    kind: listing,
    name: { pl: "Ogłoszenie premium", nl: "Premiumadvertentie", en: "Premium listing" },
    desc: { pl: "Promocja na stronie głównej", nl: "Promotie op de homepage", en: "Homepage promotion" },
  },
  {
    id: "side-banner",
    place: "side",
    price: 49,
    days: 30,
    highlighted: true,
    kind: advertising,
    name: { pl: "Baner boczny", nl: "Zijbanner", en: "Sidebar banner" },
    desc: { pl: "Reklama w kolumnie bocznej", nl: "Advertentie in de zijbalk", en: "Sidebar advertising" },
  },
  {
    id: "main-banner",
    place: "main",
    price: 129,
    days: 30,
    highlighted: true,
    kind: advertising,
    name: { pl: "Baner główny", nl: "Hoofdbanner", en: "Main banner" },
    desc: { pl: "Reklama na stronie głównej", nl: "Advertentie op de homepage", en: "Homepage advertising" },
  },
  {
    id: "business",
    place: "firms",
    price: 79,
    days: 365,
    highlighted: true,
    kind: company,
    name: { pl: "Wizytówka firmy premium", nl: "Premium bedrijfsvermelding", en: "Premium business listing" },
    desc: { pl: "Promowane miejsce w katalogu firm", nl: "Prominente plek in de bedrijvengids", en: "Promoted business directory listing" },
  },
];

export const getPlan = (id: PlanId) =>
  plans.find((plan) => plan.id === id) ?? plans[0];
