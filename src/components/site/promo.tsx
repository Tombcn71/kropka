import Image from "next/image";
import { Suspense } from "react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import type { Item } from "@/data/content";
import { demoBanners } from "@/data/demo-banners";
import { localize } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { listPublished } from "@/lib/ads";
import { isWebUrl } from "@/lib/validate";

import { RefreshWhenExpired } from "./auto-refresh";
import { ItemLink } from "./item-link";
import { Arrow, ButtonLink, container, Eyebrow } from "./layout-parts";
import { NewsletterForm } from "./newsletter-form";
import { PlanLink } from "./plan-link";

/** Knop van een geplaatste banner: naar de website, of anders naar de details. */
async function BannerAction({ item }: { item: Item }) {
  const { t } = await getI18n();
  return item.url && isWebUrl(item.url) ? (
    <a href={item.url} target="_blank" rel="noopener noreferrer sponsored" className={buttonVariants({ variant: "outline" })}>
      {t.website}<Arrow />
    </a>
  ) : (
    <ItemLink item={item} />
  );
}

async function MainBanner({ item }: { item: Item }) {
  const { lang, t } = await getI18n();
  return (
    <>
      <div className="relative flex items-center justify-between gap-4 md:gap-8">
        <div className="min-w-0 flex-1">
          <Eyebrow>{t.adLabel}</Eyebrow>
          {item.isPending && <Badge variant="outline" className="mt-2">{t.statusPending}</Badge>}
          <h2 className="mt-1 text-xl wrap-anywhere md:text-2xl">{localize(item.title, lang)}</h2>
          <p className="mt-1 mb-3 line-clamp-2 max-w-2xl text-sm text-muted-foreground wrap-anywhere">{localize(item.desc, lang)}</p>
          <BannerAction item={item} />
        </div>
        {item.image && (
          <Image src={item.image} alt="" width={970} height={500} sizes="(min-width: 768px) 13rem, 7rem" className="h-28 w-28 shrink-0 rounded-xl object-cover md:h-32 md:w-52" />
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t pt-3 text-[13px] text-muted-foreground">
        <p><strong className="text-foreground">{t.bannerTitle}.</strong> {t.bannerText}.</p>
        <PlanLink plan="main-banner" variant="outline" size="sm">{t.buyAd}<Arrow /></PlanLink>
      </div>
    </>
  );
}

async function MainBannerSlot() {
  const [item] = await listPublished("main", 1);
  return (
    <>
      {item && <RefreshWhenExpired items={[item]} />}
      <MainBanner item={item ?? demoBanners.main} />
    </>
  );
}

export function Banner() {
  return (
    <div className={container}>
      <section className="mx-auto max-w-3xl rounded-2xl bg-muted p-4 md:p-5">
        <Suspense fallback={<MainBanner item={demoBanners.main} />}>
          <MainBannerSlot />
        </Suspense>
      </section>
    </div>
  );
}

async function SideBanner({ item }: { item: Item }) {
  const { lang, t } = await getI18n();
  return (
    <>
      <div className="relative flex flex-col items-center">
        <p className="text-[13px] font-medium text-muted-foreground">{t.adLabel}</p>
        {item.isPending && <Badge variant="outline" className="mt-2">{t.statusPending}</Badge>}
        {item.image && (
          <Image src={item.image} alt="" width={300} height={250} sizes="18rem" className="my-3 max-h-60 w-full rounded-lg object-cover" />
        )}
        <h2 className="mt-1 text-lg wrap-anywhere">{localize(item.title, lang)}</h2>
        <p className="mt-2 mb-4 line-clamp-4 text-sm text-muted-foreground wrap-anywhere">{localize(item.desc, lang)}</p>
        <BannerAction item={item} />
      </div>
      <p className="mt-5 mb-2 w-full border-t pt-4 text-[13px] text-muted-foreground">{t.sideAd}</p>
      <PlanLink plan="side-banner" variant="outline" size="sm">{t.reserve}</PlanLink>
    </>
  );
}

async function SideBannerSlot() {
  const [item] = await listPublished("side", 1);
  return (
    <>
      {item && <RefreshWhenExpired items={[item]} />}
      <SideBanner item={item ?? demoBanners.side} />
    </>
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
      <section className="relative flex min-h-56 flex-col items-center justify-center rounded-xl bg-muted p-5 text-center">
        <Suspense fallback={<SideBanner item={demoBanners.side} />}>
          <SideBannerSlot />
        </Suspense>
      </section>
      <section className="rounded-xl border p-5">
        <h2 className="text-lg">{t.newsletter}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t.newsletterText}</p>
        <NewsletterForm />
      </section>
    </div>
  );
}
