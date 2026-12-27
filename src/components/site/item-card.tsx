"use client";

import { Badge } from "@/components/ui/badge";
import type { EventItem, Item } from "@/data/content";
import { useI18n } from "@/i18n/client";
import { localize } from "@/i18n/config";
import { formatDate } from "@/i18n/format";
import { cn } from "@/lib/utils";

import { Icon } from "./icon";
import { ItemDialog } from "./item-dialog";

export function ItemCard({ item }: { item: Item }) {
  const { lang, t } = useI18n();
  const meta = [
    item.category && t.categories[item.category],
    item.city,
    item.date && formatDate(item.date, lang),
  ].filter(Boolean);

  return (
    <article
      className={cn(
        "relative flex flex-col gap-3 rounded-xl border p-5 transition-colors hover:border-ring",
        item.highlighted && "border-ring/60",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <Icon name={item.icon} />
        <div className="flex gap-1">
          {item.highlighted && <Badge>{t.featuredBadge}</Badge>}
          {item.isNew && <Badge variant="secondary">{t.newBadge}</Badge>}
        </div>
      </div>
      <div>
        <h3 className="leading-snug font-medium wrap-anywhere">{localize(item.title, lang)}</h3>
        <p className="mt-1 text-xs text-muted-foreground wrap-anywhere">{meta.join(" · ")}</p>
      </div>
      <p className="line-clamp-3 text-sm text-muted-foreground wrap-anywhere">{localize(item.desc, lang)}</p>
      <div className="mt-auto flex items-center justify-between gap-3 pt-1">
        <ItemDialog item={item} />
        {item.price && <span className="text-sm font-medium">{localize(item.price, lang)}</span>}
      </div>
    </article>
  );
}

export function EventRow({ event }: { event: EventItem }) {
  const { lang, t } = useI18n();
  return (
    <li className="relative flex items-center gap-4 py-4">
      <Icon name={event.icon} />
      <div className="min-w-0 flex-1">
        <h3 className="font-medium">{localize(event.title, lang)}</h3>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {[formatDate(event.date, lang), event.city, event.category && t.categories[event.category]]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>
      <ItemDialog item={event} />
    </li>
  );
}
