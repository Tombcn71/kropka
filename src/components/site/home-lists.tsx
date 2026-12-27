"use client";

import { ads, events } from "@/data/content";
import { useI18n } from "@/i18n/client";
import { formatMonth } from "@/i18n/format";
import { toItems, useOwnAds } from "@/lib/ads-store";
import { useToday } from "@/lib/use-today";

import { EventRow, ItemCard } from "./item-card";
import { Empty } from "./layout-parts";

export function LatestAds() {
  const ownAds = useOwnAds();
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {[...toItems(ownAds), ...ads].slice(0, 4).map((item) => <ItemCard key={item.id} item={item} />)}
    </div>
  );
}

function useUpcomingEvents() {
  const today = useToday();
  return events.filter((event) => event.date >= today);
}

export function UpcomingEvents() {
  const { t } = useI18n();
  const upcoming = useUpcomingEvents().slice(0, 3);
  if (upcoming.length === 0) return <Empty>{t.noEvents}</Empty>;
  return (
    <ul className="divide-y border-y">
      {upcoming.map((event) => <EventRow key={event.id} event={event} />)}
    </ul>
  );
}

export function NextEventMonth() {
  const { lang, t } = useI18n();
  const next = useUpcomingEvents()[0];
  return next ? formatMonth(next.date.slice(0, 7), lang) : t.navEvents;
}
