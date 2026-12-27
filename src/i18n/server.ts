import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang as langParam } from "next/root-params";

import { isLang } from "./config";
import en from "./en";
import nl from "./nl";
import pl, { type Dictionary } from "./pl";

const dictionaries = { pl, nl, en };

export async function getI18n() {
  const lang = await langParam();
  if (!isLang(lang)) notFound();
  return { lang, t: dictionaries[lang] };
}

type TextKey = {
  [K in keyof Dictionary]: Dictionary[K] extends string ? K : never;
}[keyof Dictionary];

export async function pageMetadata(
  title: TextKey,
  description: TextKey,
): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t[title], description: t[description] };
}
