"use client";

import { createContext, useContext, type ReactNode } from "react";

import type { Lang } from "./config";
import type { Dictionary } from "./pl";

type I18n = { lang: Lang; t: Dictionary };

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({
  lang,
  t,
  children,
}: I18n & { children: ReactNode }) {
  return <I18nContext value={{ lang, t }}>{children}</I18nContext>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n vereist een I18nProvider");
  return value;
}
