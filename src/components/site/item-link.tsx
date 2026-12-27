"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { itemPath, type Item } from "@/data/content";
import { useI18n } from "@/i18n/client";
import { localize } from "@/i18n/config";

/** Link naar de detailpagina die de hele omliggende kaart (`relative`) klikbaar maakt. */
export function ItemLink({ item, compact = false }: { item: Item; compact?: boolean }) {
  const { lang, t } = useI18n();
  return (
    <Link
      href={`/${lang}${itemPath(item)}`}
      aria-label={`${t.details}: ${localize(item.title, lang)}`}
      className="inline-flex items-center gap-1 rounded text-sm font-bold after:absolute after:inset-0 after:rounded-xl"
    >
      <span className={compact ? "max-sm:sr-only" : undefined}>{t.details}</span>
      <ArrowUpRight aria-hidden className="size-4 text-brand-orange" />
    </Link>
  );
}
