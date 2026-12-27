"use client";

import Link from "next/link";
import { useTransition } from "react";
import { toast } from "sonner";

import { deleteAd } from "@/app/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { getPlan, type PlanId } from "@/data/plans";
import { useI18n } from "@/i18n/client";
import { localize } from "@/i18n/config";
import { formatPrice } from "@/i18n/format";
import type { OwnAd } from "@/lib/ads";

import { RefreshWhenExpired } from "./auto-refresh";
import { Icon, type IconName } from "./icon";
import { Arrow, ButtonLink, Empty, SectionHeading } from "./layout-parts";
import { PlanLink } from "./plan-link";
import { OnlineInfo, TestBadge } from "./run-time";
import { Stats } from "./stats";
import { usePhaseLabels } from "./use-phase-labels";

function RemoveButton({ id, title }: { id: string; title: string }) {
  const { t } = useI18n();
  const [pending, startTransition] = useTransition();

  const remove = () =>
    startTransition(async () => {
      const result = await deleteAd(id).catch(() => ({ ok: false }));
      if (!result.ok) toast.error(t.actionError);
    });

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" size="sm" aria-label={`${t.remove}: ${title}`} />}>
        {t.remove}
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="p-6">
        <DialogTitle className="text-[22px] font-bold">{t.removeTitle}</DialogTitle>
        <DialogDescription className="wrap-anywhere">{title}. {t.removeText}</DialogDescription>
        <div className="flex gap-2">
          <DialogClose render={<Button variant="outline" />}>{t.cancel}</DialogClose>
          <Button variant="destructive" disabled={pending} onClick={remove}>{t.remove}</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** De drie dingen die een adverteerder kan doen. */
function StartCards() {
  const { lang, t } = useI18n();
  const cards: { icon: IconName; title: string; text: string; price: string; action: string; plan: PlanId; step: 1 | 2 }[] = [
    { icon: "megaphone", title: t.postAd, text: t.adsSub, price: t.dashFromFree, action: t.dashPlace, plan: "standard", step: 1 },
    { icon: "building", title: t.promoTitle, text: localize(getPlan("business").desc, lang), price: `${formatPrice(getPlan("business").price, lang)} · ${getPlan("business").days} ${t.days}`, action: t.dashPromote, plan: "business", step: 2 },
    { icon: "newspaper", title: t.dashBanner, text: t.bannerText, price: `${t.dashFrom} ${formatPrice(getPlan("side-banner").price, lang)} · ${getPlan("side-banner").days} ${t.days}`, action: t.dashPlace, plan: "side-banner", step: 1 },
  ];
  return (
    <section className="mb-12">
      <SectionHeading title={t.dashQuestion} />
      <div className="grid gap-3 md:grid-cols-3">
        {cards.map((card) => (
          <div key={card.plan} className="flex flex-col rounded-xl border bg-card p-6">
            <Icon name={card.icon} />
            <h3 className="mt-3">{card.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{card.text}</p>
            <p className="mt-2 mb-5 text-sm font-semibold text-navy tabular-nums">{card.price} <TestBadge /></p>
            <PlanLink plan={card.plan} step={card.step} aria-label={card.title} className="mt-auto self-start">{card.action}<Arrow /></PlanLink>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AccountPanel({ ads }: { ads: OwnAd[] }) {
  const { lang, t } = useI18n();
  const phaseLabels = usePhaseLabels();
  const spend = ads.reduce((sum, ad) => sum + (ad.payment === "paid" ? ad.amountCents : 0), 0);
  const stats: [string, string | number][] = [
    [t.myPublications, ads.length],
    [t.activeCampaigns, ads.filter((ad) => ad.phase === "online").length],
    [t.demoSpend, formatPrice(spend / 100, lang)],
  ];

  return (
    <>
      <RefreshWhenExpired items={ads.filter((ad) => ad.phase === "online")} />
      <StartCards />
      <Stats items={stats} />
      <SectionHeading
        title={t.myAds}
        sub={t.browserOnly}
      />
      {ads.length > 0 ? (
        <ul className="grid gap-3">
          {ads.map((ad) => (
            <li key={ad.id} className="flex items-center justify-between gap-4 rounded-xl border p-5">
              <div className="min-w-0">
                <Badge variant={ad.phase === "online" ? "default" : "secondary"} className="mb-1">{phaseLabels[ad.phase]}</Badge>
                <h3 className="text-lg wrap-anywhere">
                  {ad.phase === "online" || ad.phase === "pending" ? (
                    <Link href={`/${lang}/${getPlan(ad.plan).place === "firms" ? "firmy" : "ogloszenia"}/${ad.id}`} className="hover:text-navy hover:underline">{ad.title}</Link>
                  ) : ad.title}
                </h3>
                <p className="mt-0.5 text-[13px] font-medium text-muted-foreground wrap-anywhere">
                  {[ad.city, t.categories[ad.category], localize(getPlan(ad.plan).name, lang)].join(" · ")}
                </p>
                {ad.phase === "online" && <OnlineInfo plan={ad.plan} expiresAt={ad.expiresAt} />}
              </div>
              <div className="flex shrink-0 flex-wrap justify-end gap-2">
                {ad.payment === "open" && (
                  <ButtonLink href={`/${lang}/betalen?id=${ad.id}`} size="sm" aria-label={`${t.pay}: ${ad.title}`}>{t.pay}</ButtonLink>
                )}
                <RemoveButton id={ad.id} title={ad.title} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <Empty>{t.noPublications}</Empty>
      )}
    </>
  );
}
