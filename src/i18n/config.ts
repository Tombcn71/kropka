export type Lang = "pl" | "nl" | "en";
/** De talen op de site. Engels staat voorlopig uit: voeg "en" toe om het weer aan te zetten. */
export const languages: readonly Lang[] = ["pl", "nl"];
/** Engels mag ontbreken; dan tonen we de Poolse tekst. */
export type Localized = { pl: string; nl: string; en?: string };

export const defaultLanguage: Lang = "pl";
export const languageCookie = "kropka_language";
export const languageNames: Record<Lang, string> = {
  pl: "Polski",
  nl: "Nederlands",
  en: "English",
};

export const isLang = (value: unknown): value is Lang =>
  languages.includes(value as Lang);

export const localize = (value: Localized | string, lang: Lang) =>
  typeof value === "string" ? value : value[lang] ?? value.pl;
