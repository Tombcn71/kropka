import { getI18n } from "@/i18n/server";

import { ButtonLink } from "./layout-parts";
import { NewsletterForm } from "./newsletter-form";
import { PlanLink } from "./plan-link";

export async function Banner() {
  const { t } = await getI18n();
  return (
    <section className="flex flex-wrap items-center justify-between gap-6 rounded-xl border border-dashed p-7">
      <div>
        <p className="text-xs text-muted-foreground">{t.adSpace} · 970 × 250</p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight">{t.bannerTitle}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t.bannerText}</p>
      </div>
      <PlanLink plan="main-banner">{t.buyAd}</PlanLink>
    </section>
  );
}

export async function Sidebar() {
  const { lang, t } = await getI18n();
  return (
    <div className="grid gap-8 sm:max-lg:grid-cols-3">
      <section>
        <h2 className="font-medium">{t.promoTitle}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t.promoText}</p>
        <ButtonLink href={`/${lang}/cennik`} variant="outline" className="mt-4 w-full">
          {t.viewPricing}
        </ButtonLink>
      </section>
      <section className="flex min-h-52 flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-5 text-center">
        <p className="text-xs text-muted-foreground">{t.adSpace} · 300 × 250</p>
        <h2 className="text-sm font-medium">{t.sideAd}</h2>
        <PlanLink plan="side-banner" variant="outline">{t.reserve}</PlanLink>
      </section>
      <section>
        <h2 className="font-medium">{t.newsletter}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t.newsletterText}</p>
        <NewsletterForm />
      </section>
    </div>
  );
}
