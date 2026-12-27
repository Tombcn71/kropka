"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { reviewAd } from "@/app/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getPlan } from "@/data/plans";
import { useI18n } from "@/i18n/client";
import { localize } from "@/i18n/config";
import { formatDate, formatPrice } from "@/i18n/format";
import type { Overview } from "@/lib/ads";

import { Empty, SectionHeading } from "./layout-parts";
import { Stats } from "./stats";

type AdminAd = Overview["ads"][number];
type Filter = "review" | "approved" | "all";

const needsReview = (ad: AdminAd) => ad.status === "pending" && ad.payment !== "open";

function AdRow({ ad }: { ad: AdminAd }) {
  const { lang, t } = useI18n();
  const [pending, startTransition] = useTransition();
  const statusLabels = { pending: t.statusPending, approved: t.statusApproved, rejected: t.statusRejected };
  const paymentLabels = { free: t.free, open: t.paymentOpen, paid: `${t.paymentPaid} · ${formatPrice(ad.amountCents / 100, lang)}` };

  const review = (status: "approved" | "rejected") =>
    startTransition(async () => {
      const result = await reviewAd(ad.id, status).catch(() => null);
      if (result?.ok) toast.success(status === "approved" ? t.adminApproved : t.adminRejected);
      else toast.error(t.actionError);
    });

  return (
    <li className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-5">
      {ad.image && <Image src={ad.image} alt="" width={160} height={120} className="h-24 w-32 rounded-lg bg-muted object-cover" />}
      <div className="min-w-0 flex-1 basis-72">
        <div className="mb-2 flex flex-wrap gap-1">
          {ad.payment !== "open" && <Badge variant={ad.status === "approved" ? "default" : "secondary"}>{statusLabels[ad.status]}</Badge>}
          <Badge variant="outline">{paymentLabels[ad.payment]}</Badge>
        </div>
        <h3 className="text-lg wrap-anywhere">{ad.title}</h3>
        <p className="mt-0.5 text-[13px] font-medium text-muted-foreground wrap-anywhere">
          {[localize(getPlan(ad.plan).name, lang), t.categories[ad.category], ad.city, formatDate(ad.date, lang)].join(" · ")}
        </p>
        <p className="mt-2 text-sm whitespace-pre-line wrap-anywhere">{ad.desc}</p>
        <p className="mt-2 text-[13px] text-muted-foreground wrap-anywhere">{ad.name} · {ad.email}</p>
      </div>
      {ad.payment !== "open" && (
        <div className="flex flex-wrap gap-2">
          {ad.status !== "approved" && (
            <Button size="sm" disabled={pending} onClick={() => review("approved")} aria-label={`${t.approve}: ${ad.title}`}>
              <Check aria-hidden />{t.approve}
            </Button>
          )}
          {ad.status !== "rejected" && (
            <Button size="sm" variant="outline" disabled={pending} onClick={() => review("rejected")} aria-label={`${ad.status === "approved" ? t.takeOffline : t.reject}: ${ad.title}`}>
              {ad.status === "approved" ? t.takeOffline : t.reject}
            </Button>
          )}
        </div>
      )}
    </li>
  );
}

export function AdminPanel({ ads, subscribers, messages }: Overview) {
  const { lang, t } = useI18n();
  const [filter, setFilter] = useState<Filter>("review");
  const groups: Record<Filter, AdminAd[]> = {
    review: ads.filter(needsReview),
    approved: ads.filter((ad) => ad.status === "approved"),
    all: ads,
  };
  const revenue = ads.reduce((sum, ad) => sum + (ad.payment === "paid" ? ad.amountCents : 0), 0);
  const tabs: [Filter, string][] = [["review", t.toReview], ["approved", t.statusApproved], ["all", t.all]];

  return (
    <>
      <Stats
        items={[
          [t.toReview, groups.review.length],
          [t.statusApproved, groups.approved.length],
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
