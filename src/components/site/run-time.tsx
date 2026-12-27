"use client";

import Link from "next/link";

import { testMinutes } from "@/data/demo";
import { getPlan, type PlanId } from "@/data/plans";
import { useI18n } from "@/i18n/client";
import { formatTime, formatUnit } from "@/i18n/format";
import { useNow } from "@/lib/use-now";

import { Arrow } from "./layout-parts";

/** Opvallend label naast de echte looptijd, alleen in de testfase. */
export function TestBadge() {
  const { lang, t } = useI18n();
  if (testMinutes === null) return null;
  const time = testMinutes % 60 === 0 ? formatUnit(testMinutes / 60, "hour", lang) : formatUnit(testMinutes, "minute", lang);
  return (
    <span className="inline-block rounded-full bg-brand-orange px-2.5 py-0.5 text-xs font-bold tracking-normal whitespace-nowrap text-foreground">
      {t.test}: {time}
    </span>
  );
}

/** Aftelklok: "Nog 42:10 · tot 17:30", of het aantal dagen. */
export function Countdown({ until }: { until: string }) {
  const { lang, t } = useI18n();
  const now = useNow();
  if (now === 0) return null;
  const left = Math.max(0, Math.floor(Date.parse(until) / 1000) - now);
  if (left > 86_400) return <span>{t.timeLeft} {formatUnit(Math.ceil(left / 86_400), "day", lang)}</span>;
  const pad = (value: number) => String(value).padStart(2, "0");
  const hours = Math.floor(left / 3600);
  const clock = `${hours ? `${hours}:` : ""}${pad(Math.floor(left / 60) % 60)}:${pad(left % 60)}`;
  return <span className="tabular-nums">{t.timeLeft} {clock} · {t.until} {formatTime(until, lang)}</span>;
}

/** Waar de publicatie op de site staat, en hoe lang nog. */
export function OnlineInfo({ plan, expiresAt }: { plan: PlanId; expiresAt: string }) {
  const { lang, t } = useI18n();
  const [path, label] = {
    ads: ["/ogloszenia", t.navAds],
    firms: ["/firmy", t.navFirms],
    side: ["", `${t.navHome}, ${t.placeSide}`],
    main: ["", `${t.navHome}, ${t.placeMain}`],
  }[getPlan(plan).place];
  return (
    <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold">
      <Link href={`/${lang}${path}`} className="text-navy hover:underline">{t.shownOn}: {label}<Arrow /></Link>
      <Countdown until={expiresAt} />
    </p>
  );
}
