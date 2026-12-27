import { getI18n } from "@/i18n/server";

import { Arrow, ButtonLink, container, Eyebrow } from "./layout-parts";
import { NewsletterForm } from "./newsletter-form";
import { PlanLink } from "./plan-link";

export async function Banner() {
  const { t } = await getI18n();
  return (
    <section className="bg-muted py-12">
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>{t.adSpace} • 970 × 250</Eyebrow>
            <h2 className="mt-2">{t.bannerTitle}</h2>
            <p className="mt-2 text-muted-foreground">{t.bannerText}</p>
          </div>
          <PlanLink plan="main-banner">{t.buyAd}<Arrow /></PlanLink>
        </div>
      </div>
    </section>
  );
}

export async function Sidebar() {
  const { lang, t } = await getI18n();
  return (
    <div className="grid gap-3 md:max-lg:grid-cols-3">
      <section className="rounded-xl border p-5">
        <h2 className="text-lg">{t.promoTitle}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t.promoText}</p>
        <ButtonLink href={`/${lang}/cennik`} variant="outline" className="mt-4 w-full">{t.viewPricing}</ButtonLink>
      </section>
      <section className="flex min-h-56 flex-col items-center justify-center rounded-xl bg-muted p-5 text-center">
        <p className="text-[13px] font-medium text-muted-foreground">{t.adLabel} • 300 × 250</p>
        <h2 className="mt-1 mb-4 text-lg">{t.sideAd}</h2>
        <PlanLink plan="side-banner" variant="outline">{t.reserve}</PlanLink>
      </section>
      <section className="rounded-xl border p-5">
        <h2 className="text-lg">{t.newsletter}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t.newsletterText}</p>
        <NewsletterForm />
      </section>
    </div>
  );
}
