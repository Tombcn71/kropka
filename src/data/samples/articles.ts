import type { Item } from "../content";

import { text } from "./text";

/** De teksten zelf staan in article-texts.ts. */
export const articles: Item[] = [
  { id: "article-rent", icon: "house", category: "property", date: "2026-12-21", title: text("Wynajem mieszkania w Holandii: znaj swoje prawa", "Een woning huren in Nederland: ken je rechten"), desc: text("Umowa, kaucja i uczciwy czynsz: na co zwrócić uwagę, zanim podpiszesz.", "Contract, borg en een eerlijke huur: hier let je op voordat je tekent.") },
  { id: "article-start", icon: "briefcase", category: "jobs", date: "2026-12-16", title: text("Pierwsze tygodnie w Holandii: BSN, bank i DigiD", "Je eerste weken in Nederland: BSN, bank en DigiD"), desc: text("Lista spraw do załatwienia po przyjeździe, krok po kroku.", "Een lijst met alles wat je na aankomst regelt, stap voor stap.") },
  { id: "article-pierogi", icon: "landmark", category: "culture", date: "2026-12-11", title: text("Pierogi jak u babci, z holenderskiego supermarketu", "Pierogi zoals bij oma, uit de Nederlandse supermarkt"), desc: text("Prosty przepis na czterdzieści pierogów i kilka sprawdzonych wskazówek.", "Een eenvoudig recept voor veertig pierogi, met een paar beproefde tips.") },
  { id: "article-language", icon: "school", category: "education", date: "2026-12-04", title: text("Siedem sposobów na szybszą naukę niderlandzkiego", "Zeven manieren om sneller Nederlands te leren"), desc: text("Małe codzienne nawyki, które dają więcej niż gruby podręcznik.", "Kleine dagelijkse gewoontes die meer opleveren dan een dik lesboek.") },
  { id: "article-tax", icon: "receipt", category: "taxes", date: "2026-11-21", title: text("Co warto wiedzieć o rozliczeniach podatkowych w Holandii?", "Wat moet je weten over belastingaangifte in Nederland?"), desc: text("Praktyczny przewodnik po najważniejszych terminach i dokumentach.", "Praktische gids met de belangrijkste termijnen en documenten.") },
  { id: "article-company", icon: "building", category: "company", date: "2026-11-20", title: text("Zakładasz firmę w NL? Od czego zacząć", "Een bedrijf starten in Nederland? Zo begin je"), desc: text("Najważniejsze kroki przed rozpoczęciem działalności.", "De belangrijkste stappen voordat je begint.") },
  { id: "article-weekend", icon: "ferris", category: "events", date: "2026-11-19", title: text("Weekend w Holandii: pomysły na rodzinny wyjazd", "Weekend in Nederland: ideeën voor een gezinsuitje"), desc: text("Inspiracje na aktywny weekend i lokalne atrakcje.", "Inspiratie voor een actief weekend en lokale attracties.") },
  { id: "article-insurance", icon: "shield", category: "insurance", date: "2026-11-18", title: text("Jak wybrać ubezpieczenie zdrowotne?", "Hoe kies je een zorgverzekering?"), desc: text("Na co zwracać uwagę przy porównywaniu ofert.", "Waar je op let bij het vergelijken van aanbiedingen.") },
];
