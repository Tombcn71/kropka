"use client";

import type { Place } from "@/data/plans";
import { useI18n } from "@/i18n/client";

import { ButtonLink } from "./layout-parts";

export function OrderDone({ place, paid = false }: { place: Place; paid?: boolean }) {
  const { lang, t } = useI18n();
  const [path, label] = {
    ads: ["/ogloszenia", t.viewAds],
    firms: ["/firmy", t.navFirms],
    side: ["/ogloszenia", t.viewAds],
    main: ["", t.navHome],
  }[place];
  return (
    <div role="status" className="max-w-xl space-y-4 rounded-xl bg-muted p-6">
      {paid && <p className="font-semibold text-navy">{t.paySuccess}</p>}
      <h2>{t.doneTitle}</h2>
      <p className="text-muted-foreground">{t.doneText}</p>
      <div className="flex flex-wrap gap-2">
        <ButtonLink href={`/${lang}/panel`}>{t.navAccount}</ButtonLink>
        <ButtonLink href={`/${lang}${path}`} variant="outline">{label}</ButtonLink>
      </div>
    </div>
  );
}
