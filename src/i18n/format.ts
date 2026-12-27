import type { Lang } from "./config";

const locales = { pl: "pl-PL", nl: "nl-NL", en: "en-GB" } as const;

export function formatPrice(amount: number, lang: Lang) {
  const value = amount.toFixed(2);
  return `€ ${lang === "en" ? value : value.replace(".", ",")}`;
}

/** Datums zijn altijd kalenderdagen (YYYY-MM-DD), los van de tijdzone. */
export function formatDate(date: string, lang: Lang) {
  return new Intl.DateTimeFormat(locales[lang], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

/** `month` heeft de vorm YYYY-MM. */
export function formatMonth(month: string, lang: Lang) {
  const text = new Intl.DateTimeFormat(locales[lang], {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${month}-01T12:00:00Z`));
  return text.charAt(0).toUpperCase() + text.slice(1);
}
