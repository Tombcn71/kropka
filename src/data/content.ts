import type { IconName } from "@/components/site/icon";
import type { Localized } from "@/i18n/config";
import type { CategoryId } from "@/i18n/pl";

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

const text = (pl: string, nl: string, en: string): Localized => ({ pl, nl, en });

export const ads: Item[] = [
  { id: "ad-apartment", icon: "house", category: "property", city: "Den Haag", title: text("Mieszkanie do wynajęcia – Den Haag", "Appartement te huur – Den Haag", "Apartment for rent – The Hague"), desc: text("Jasne mieszkanie z dwoma pokojami, blisko komunikacji.", "Licht appartement met twee kamers, dicht bij het openbaar vervoer.", "Bright two-room apartment, close to public transport."), price: text("€ 1 250 / mies.", "€ 1.250 / maand", "€ 1,250 / month") },
  { id: "ad-painter", icon: "paint", category: "jobs", city: "Rotterdam", title: text("Praca dla malarza – Rotterdam", "Werk voor een schilder – Rotterdam", "Job for a painter – Rotterdam"), desc: text("Poszukujemy doświadczonego malarza do prac wykończeniowych.", "Wij zoeken een ervaren schilder voor afwerking.", "We are looking for an experienced painter for finishing work."), price: text("€ 23 / godz.", "€ 23 / uur", "€ 23 / hour") },
  { id: "ad-bike", icon: "bike", category: "sale", city: "Voorburg", title: text("Rower miejski Gazelle", "Stadsfiets Gazelle", "Gazelle city bike"), desc: text("Sprawny rower, możliwość odbioru na miejscu.", "Fiets in goede staat, op te halen op locatie.", "Bike in good condition, local pick-up possible."), price: text("€ 190", "€ 190", "€ 190") },
  { id: "ad-dutch", icon: "book", category: "services", city: "Utrecht", title: text("Korepetycje z niderlandzkiego", "Bijles Nederlands", "Dutch language tutoring"), desc: text("Lekcje online i stacjonarne dla początkujących.", "Online en fysieke lessen voor beginners.", "Online and in-person lessons for beginners."), price: text("€ 25 / godz.", "€ 25 / uur", "€ 25 / hour") },
];

export const firms: Item[] = [
  { id: "firm-kurek", icon: "receipt", category: "accounting", city: "Voorburg", title: "KUREK Administratieve Diensten", desc: text("Księgowość i doradztwo dla przedsiębiorców w Holandii.", "Boekhouding en advies voor ondernemers in Nederland.", "Accounting and advice for entrepreneurs in the Netherlands.") },
  { id: "firm-polbouw", icon: "hammer", category: "construction", city: "Rotterdam", title: "Pol-Bouw Renovatie", desc: text("Remonty mieszkań i prace wykończeniowe.", "Woningrenovatie en afwerking.", "Home renovation and finishing work.") },
  { id: "firm-fresh", icon: "sparkles", category: "cleaning", city: "Den Haag", title: "Fresh Home NL", desc: text("Sprzątanie biur i mieszkań.", "Schoonmaak van kantoren en woningen.", "Office and home cleaning.") },
  { id: "firm-oranje", icon: "truck", category: "transport", city: "Amsterdam", title: "Oranje Transport", desc: text("Przeprowadzki i transport krajowy.", "Verhuizingen en binnenlands transport.", "Removals and domestic transport.") },
  { id: "firm-bakery", icon: "croissant", category: "food", city: "Utrecht", title: "Polska Piekarnia", desc: text("Wypieki i tradycyjne produkty.", "Gebak en traditionele producten.", "Baked goods and traditional products.") },
  { id: "firm-health", icon: "health", category: "health", city: "Eindhoven", title: "Centrum Zdrowia Plus", desc: text("Usługi zdrowotne i konsultacje.", "Gezondheidszorg en consulten.", "Health services and consultations.") },
];

export const schools: Item[] = [
  { id: "school-hague", icon: "school", city: "Den Haag", title: "Polska Szkoła Sobotnia – Haga", desc: text("Język polski, historia i kultura dla dzieci.", "Poolse taal, geschiedenis en cultuur voor kinderen.", "Polish language, history and culture for children.") },
  { id: "school-rotterdam", icon: "backpack", city: "Rotterdam", title: "Polska Szkoła – Rotterdam", desc: text("Zajęcia weekendowe dla dzieci i młodzieży.", "Weekendlessen voor kinderen en jongeren.", "Weekend classes for children and teenagers.") },
  { id: "school-academy", icon: "book", city: "Amsterdam", title: "Akademia Języka Polskiego", desc: text("Zajęcia językowe i warsztaty.", "Taallessen en workshops.", "Language classes and workshops.") },
];

export const organisations: Item[] = [
  { id: "org-polonia", icon: "handshake", city: "Den Haag", title: "Stowarzyszenie Polonia NL", desc: text("Spotkania integracyjne i inicjatywy społeczne.", "Ontmoetingen en maatschappelijke initiatieven.", "Community meetings and social initiatives.") },
  { id: "org-mosty", icon: "landmark", city: "Rotterdam", title: "Fundacja Mosty Kultury", desc: text("Projekty kulturalne i edukacyjne.", "Culturele en educatieve projecten.", "Cultural and educational projects.") },
  { id: "org-info", icon: "info", city: "Amsterdam", title: "Polskie Centrum Informacyjne", desc: text("Informacje i wsparcie dla społeczności.", "Informatie en ondersteuning voor de gemeenschap.", "Information and support for the community.") },
];

export const articles: Item[] = [
  { id: "article-tax", icon: "receipt", category: "taxes", date: "2026-11-21", title: text("Co warto wiedzieć o rozliczeniach podatkowych w Holandii?", "Wat moet je weten over belastingaangifte in Nederland?", "What should you know about tax returns in the Netherlands?"), desc: text("Praktyczny przewodnik po najważniejszych terminach i dokumentach.", "Praktische gids met de belangrijkste termijnen en documenten.", "A practical guide to the key deadlines and documents.") },
  { id: "article-company", icon: "building", category: "company", date: "2026-11-20", title: text("Zakładasz firmę w NL? Od czego zacząć", "Een bedrijf starten in Nederland? Zo begin je", "Starting a business in the Netherlands? Where to begin"), desc: text("Najważniejsze kroki przed rozpoczęciem działalności.", "De belangrijkste stappen voordat je begint.", "The key steps before you start trading.") },
  { id: "article-weekend", icon: "ferris", category: "events", date: "2026-11-19", title: text("Weekend w Holandii: pomysły na rodzinny wyjazd", "Weekend in Nederland: ideeën voor een gezinsuitje", "Weekend in the Netherlands: family trip ideas"), desc: text("Inspiracje na aktywny weekend i lokalne atrakcje.", "Inspiratie voor een actief weekend en lokale attracties.", "Inspiration for an active weekend and local attractions.") },
  { id: "article-insurance", icon: "shield", category: "insurance", date: "2026-11-18", title: text("Jak wybrać ubezpieczenie zdrowotne?", "Hoe kies je een zorgverzekering?", "How do you choose health insurance?"), desc: text("Na co zwracać uwagę przy porównywaniu ofert.", "Waar je op let bij het vergelijken van aanbiedingen.", "What to look for when comparing offers.") },
];

const eventNote = text("Wydarzenie demonstracyjne — szczegóły i rejestracja w przyszłej wersji.", "Demo-evenement — details en aanmelding in een latere versie.", "Demo event — details and registration in a later version.");

/** Oplopend op datum. */
export const events: EventItem[] = [
  { id: "event-family", icon: "party", category: "family", city: "Den Haag", date: "2027-01-16", desc: eventNote, title: text("Polski festiwal rodzinny", "Pools familiefestival", "Polish family festival") },
  { id: "event-business", icon: "briefcase", category: "business", city: "Rotterdam", date: "2027-01-21", desc: eventNote, title: text("Spotkanie przedsiębiorców", "Ondernemersbijeenkomst", "Entrepreneurs' meet-up") },
  { id: "event-dutch", icon: "book", category: "education", city: "Utrecht", date: "2027-01-28", desc: eventNote, title: text("Warsztaty języka niderlandzkiego", "Workshop Nederlandse taal", "Dutch language workshop") },
  { id: "event-concert", icon: "music", category: "entertainment", city: "Eindhoven", date: "2027-02-13", desc: eventNote, title: text("Koncert polskiej muzyki", "Concert met Poolse muziek", "Polish music concert") },
  { id: "event-christmas", icon: "tree", category: "culture", city: "Amsterdam", date: "2027-12-04", desc: eventNote, title: text("Jarmark świąteczny Polonii", "Poolse kerstmarkt", "Polish Christmas market") },
];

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
