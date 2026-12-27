"use client";

import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import type { EventItem, Item } from "@/data/content";
import { useI18n } from "@/i18n/client";
import { localize } from "@/i18n/config";
import { formatDate } from "@/i18n/format";
import { cn } from "@/lib/utils";

import { Icon } from "./icon";
import { ItemLink } from "./item-link";

export function ItemCard({ item }: { item: Item }) {
  const { lang, t } = useI18n();
  const meta = [item.city, item.date && formatDate(item.date, lang)].filter(Boolean);

  return (
    <article
      className={cn(
        "relative flex min-h-44 flex-col rounded-xl border bg-card p-5 hover:border-navy md:p-6",
        item.highlighted && "border-navy",
      )}
    >
      {item.image && (
        <Image src={item.image} alt="" width={640} height={360} sizes="(min-width: 640px) 28rem, 100vw" className="mb-4 aspect-video w-full rounded-lg bg-muted object-cover" />
      )}
      <div className="mb-3 flex items-start justify-between gap-2">
        <Icon name={item.icon} />
        <div className="flex flex-wrap justify-end gap-1">
          {item.highlighted && (
            <Badge variant="outline">
              <span aria-hidden className="size-1.5 rounded-full bg-brand-orange" />
              {t.featuredBadge}
            </Badge>
          )}
          {item.isPending ? (
            <Badge variant="secondary">{t.statusPending}</Badge>
          ) : (
            item.isNew && <Badge variant="secondary">{t.newBadge}</Badge>
          )}
        </div>
      </div>
      {item.category && <p className="text-[13px] font-bold text-navy">{t.categories[item.category]}</p>}
      <h3 className="wrap-anywhere">{localize(item.title, lang)}</h3>
      {meta.length > 0 && (
        <p className="mt-1 text-[13px] font-medium text-muted-foreground wrap-anywhere">{meta.join(" · ")}</p>
      )}
      <p className="mt-2 mb-4 line-clamp-3 text-sm text-muted-foreground wrap-anywhere">{localize(item.desc, lang)}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <ItemLink item={item} />
        {item.price && <span className="text-sm font-bold text-navy tabular-nums">{localize(item.price, lang)}</span>}
      </div>
    </article>
  );
}

export function EventRow({ event }: { event: EventItem }) {
  const { lang, t } = useI18n();
  return (
    <li className="relative flex items-center gap-3 rounded-xl border bg-card p-3 hover:border-navy sm:gap-4 sm:p-4">
      {event.image ? (
        <Image src={event.image} alt="" width={240} height={180} sizes="8rem" className="size-20 shrink-0 rounded-lg bg-muted object-cover sm:h-24 sm:w-32" />
      ) : (
        <Icon name={event.icon} />
      )}
      <div className="min-w-0 flex-1">
        <h3 lang={lang} className="text-lg leading-snug hyphens-auto max-sm:text-base">{localize(event.title, lang)}</h3>
        <p className="mt-0.5 text-[13px] font-medium text-muted-foreground">
          {[formatDate(event.date, lang), event.city, event.category && t.categories[event.category]]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>
      <ItemLink item={event} compact />
    </li>
  );
}
