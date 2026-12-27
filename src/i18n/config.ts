export const languages = ["pl", "nl", "en"] as const;
export type Lang = (typeof languages)[number];
export type Localized = Record<Lang, string>;

export const defaultLanguage: Lang = "pl";
export const languageCookie = "kropka_language";
export const languageNames: Localized = {
  pl: "Polski",
  nl: "Nederlands",
  en: "English",
};

export const isLang = (value: unknown): value is Lang =>
  languages.includes(value as Lang);

export const localize = (value: Localized | string, lang: Lang) =>
  typeof value === "string" ? value : value[lang];
