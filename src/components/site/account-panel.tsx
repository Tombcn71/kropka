"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { deleteAd } from "@/app/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { getPlan } from "@/data/plans";
import { useI18n } from "@/i18n/client";
import { localize } from "@/i18n/config";
import { formatPrice } from "@/i18n/format";
import type { OwnAd } from "@/lib/ads";

import { ButtonLink, Empty, SectionHeading } from "./layout-parts";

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

export function AccountPanel({ ads }: { ads: OwnAd[] }) {
  const { lang, t } = useI18n();
  const statusLabels = { pending: t.statusPending, approved: t.statusApproved, rejected: t.statusRejected };
  const stats = [
    [t.myPublications, ads.length],
    [t.activeCampaigns, ads.filter((ad) => ad.isActive).length],
    [t.demoSpend, formatPrice(0, lang)],
  ];

  return (
    <>
      <dl className="mb-12 grid gap-3 sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-muted p-6">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 text-[32px] leading-tight font-extrabold tracking-tight text-navy tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <SectionHeading
        title={t.myAds}
        sub={t.browserOnly}
        action={<ButtonLink href={`/${lang}/dodaj`}>{t.newPublication}</ButtonLink>}
      />
      {ads.length > 0 ? (
        <ul className="grid gap-3">
          {ads.map((ad) => (
            <li key={ad.id} className="flex items-center justify-between gap-4 rounded-xl border p-5">
              <div className="min-w-0">
                <Badge variant="secondary" className="mb-1">{statusLabels[ad.status]}</Badge>
                <h3 className="text-lg wrap-anywhere">{ad.title}</h3>
                <p className="mt-0.5 text-[13px] font-medium text-muted-foreground wrap-anywhere">
                  {[ad.city, t.categories[ad.category], localize(getPlan(ad.plan).name, lang)].join(" · ")}
                </p>
              </div>
              <RemoveButton id={ad.id} title={ad.title} />
            </li>
          ))}
        </ul>
      ) : (
        <Empty>{t.noPublications}</Empty>
      )}
    </>
  );
}
