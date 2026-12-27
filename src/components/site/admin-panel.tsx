"use client";

import { Check, TimerOff } from "lucide-react";
import Image from "next/image";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { expireNow, reviewAd } from "@/app/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { testMinutes } from "@/data/demo";
import { getPlan } from "@/data/plans";
import { useI18n } from "@/i18n/client";
import { localize } from "@/i18n/config";
import { formatDate, formatPrice } from "@/i18n/format";
import type { Overview } from "@/lib/ads";

import { RefreshWhenExpired } from "./auto-refresh";
import { Empty, SectionHeading } from "./layout-parts";
import { OnlineInfo } from "./run-time";
import { Stats } from "./stats";
import { usePhaseLabels } from "./use-phase-labels";

type AdminAd = Overview["ads"][number];
type Filter = "pending" | "online" | "expired" | "all";

function AdRow({ ad }: { ad: AdminAd }) {
  const { lang, t } = useI18n();
  const [pending, startTransition] = useTransition();
  const phaseLabels = usePhaseLabels();
  const paymentLabels = { free: t.free, open: t.paymentOpen, paid: `${t.paymentPaid} · ${formatPrice(ad.amountCents / 100, lang)}` };

  const review = (status: "approved" | "rejected") =>
    startTransition(async () => {
      const result = await reviewAd(ad.id, status).catch(() => null);
      if (result?.ok) toast.success(status === "approved" ? t.adminApproved : t.adminRejected);
      else toast.error(t.actionError);
    });

  const expire = () =>
    startTransition(async () => {
      const result = await expireNow(ad.id).catch(() => null);
      if (result?.ok) toast.success(t.adminExpired);
      else toast.error(t.actionError);
    });

  return (
    <li className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-5">
      {ad.image && <Image src={ad.image} alt="" width={160} height={120} className="h-24 w-32 rounded-lg bg-muted object-cover" />}
      <div className="min-w-0 flex-1 basis-72">
        <div className="mb-2 flex flex-wrap gap-1">
          {ad.phase !== "open" && <Badge variant={ad.phase === "online" ? "default" : "secondary"}>{phaseLabels[ad.phase]}</Badge>}
          <Badge variant="outline">{paymentLabels[ad.payment]}</Badge>
        </div>
        <h3 className="text-lg wrap-anywhere">{ad.title}</h3>
        <p className="mt-0.5 text-[13px] font-medium text-muted-foreground wrap-anywhere">
          {[localize(getPlan(ad.plan).name, lang), t.categories[ad.category], ad.city, formatDate(ad.date, lang)].join(" · ")}
        </p>
        <p className="mt-2 text-sm whitespace-pre-line wrap-anywhere">{ad.desc}</p>
        <p className="mt-2 text-[13px] text-muted-foreground wrap-anywhere">{ad.name} · {ad.email}</p>
        {ad.phase === "online" && <OnlineInfo plan={ad.plan} expiresAt={ad.expiresAt} />}
      </div>
      {ad.phase !== "open" && ad.phase !== "expired" && (
        <div className="flex flex-wrap gap-2">
          {ad.phase === "online" && testMinutes !== null && (
            <Button size="sm" disabled={pending} onClick={expire} aria-label={`${t.expireNow}: ${ad.title}`}>
              <TimerOff aria-hidden />{t.expireNow}
            </Button>
          )}
          {ad.phase !== "online" && (
            <Button size="sm" disabled={pending} onClick={() => review("approved")} aria-label={`${t.approve}: ${ad.title}`}>
              <Check aria-hidden />{t.approve}
            </Button>
          )}
          {ad.phase !== "rejected" && (
            <Button size="sm" variant="outline" disabled={pending} onClick={() => review("rejected")} aria-label={`${ad.phase === "online" ? t.takeOffline : t.reject}: ${ad.title}`}>
              {ad.phase === "online" ? t.takeOffline : t.reject}
            </Button>
          )}
        </div>
      )}
    </li>
  );
}

export function AdminPanel({ ads, subscribers, messages }: Overview) {
  const { lang, t } = useI18n();
  const [filter, setFilter] = useState<Filter>("pending");
  const groups: Record<Filter, AdminAd[]> = {
    pending: ads.filter((ad) => ad.phase === "pending"),
    online: ads.filter((ad) => ad.phase === "online"),
    expired: ads.filter((ad) => ad.phase === "expired"),
    all: ads,
  };
  const revenue = ads.reduce((sum, ad) => sum + (ad.payment === "paid" ? ad.amountCents : 0), 0);
  const tabs: [Filter, string][] = [["pending", t.toReview], ["online", t.statusApproved], ["expired", t.statusExpired], ["all", t.all]];

  return (
    <>
      <RefreshWhenExpired items={groups.online} />
      <Stats
        items={[
          [t.toReview, groups.pending.length],
          [t.statusApproved, groups.online.length],
          [t.revenueDemo, formatPrice(revenue / 100, lang)],
          [t.messages, messages],
          [t.newsletter, subscribers],
        ]}
      />
      <SectionHeading
        title={t.publications}
        action={
          <div role="group" aria-label={t.publications} className="flex flex-wrap gap-2">
            {tabs.map(([id, label]) => (
              <Button key={id} size="sm" variant={filter === id ? "default" : "outline"} aria-pressed={filter === id} onClick={() => setFilter(id)}>
                {label} ({groups[id].length})
              </Button>
            ))}
          </div>
        }
      />
      {groups[filter].length > 0 ? (
        <ul className="grid gap-3">{groups[filter].map((ad) => <AdRow key={ad.id} ad={ad} />)}</ul>
      ) : (
        <Empty>{t.adminEmpty}</Empty>
      )}
    </>
  );
}
