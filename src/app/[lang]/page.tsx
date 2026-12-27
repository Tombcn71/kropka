import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { LatestAds, LatestAdsFallback } from "@/components/site/ads-lists";
import { LiveRefresh } from "@/components/site/auto-refresh";
import { NextEventMonth, UpcomingEvents } from "@/components/site/home-lists";
import { Icon } from "@/components/site/icon";
import { ItemCard } from "@/components/site/item-card";
import { Accent, Arrow, ButtonLink, container, Eyebrow, SectionHeading, WithSidebar } from "@/components/site/layout-parts";
import { Banner, Sidebar } from "@/components/site/promo";
import { getI18n } from "@/i18n/server";
import { listArticles } from "@/lib/articles";
import { cn } from "@/lib/utils";

const sections = [
  ["megaphone", "navAds", "adsSub", "ogloszenia"],
  ["building", "navFirms", "firmsSub", "firmy"],
  ["handshake", "navOrgs", "orgsSub", "organizacje"],
  ["school", "tileSchools", "schoolsSub", "szkoly"],
  ["newspaper", "blogTitle", "blogSub", "blog"],
  ["calendar", "tileEvents", "eventsSub", "wydarzenia"],
] as const;

export default async function HomePage() {
  const [{ lang, t }, articles] = await Promise.all([getI18n(), listArticles()]);

  return (
    <>
      <LiveRefresh />
      <section className={cn(container, "grid items-center gap-8 py-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-14 lg:pt-20 lg:pb-14")}>
        <div>
          <Eyebrow>{t.heroPill}</Eyebrow>
          <h1 className="mt-5 mb-5">
            {t.heroTitle1}<br />{t.heroTitle2.replace(/\.$/, "")}<Accent />
          </h1>
          <p className="max-w-xl text-[17px] text-muted-foreground">{t.heroText}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={`/${lang}/ogloszenia`}>{t.browseAds}<Arrow /></ButtonLink>
            <ButtonLink href={`/${lang}/dodaj`} variant="outline">{t.placeAd}</ButtonLink>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-2xl bg-muted p-4 sm:p-6">
          <Image
            src="/demo/article-weekend.jpg" alt="" width={1200} height={800} preload
            sizes="(min-width: 1024px) 32rem, 100vw" className="aspect-[16/10] w-full rounded-xl object-cover"
          />
          <Link
            href={`/${lang}/wydarzenia`}
            className="flex w-full flex-wrap items-center gap-3 rounded-xl border bg-background sm:flex-nowrap px-4 py-3 text-sm hover:border-navy"
          >
            <Icon name="calendar" className="size-6 shrink-0 text-navy" />
            <span className="min-w-0 flex-1 leading-snug">
              <span className="block text-[13px] font-medium text-muted-foreground">{t.upcoming}</span>
              <span className="block font-bold"><NextEventMonth /></span>
              <span className="block text-[13px] text-muted-foreground">{t.heroEvents}</span>
            </span>
            <span className="shrink-0 font-semibold max-sm:w-full">{t.openCalendar}<Arrow /></span>
          </Link>
        </div>
      </section>

      <section className={cn(container, "py-12")}>
        <SectionHeading title={t.explore} sub={t.exploreSub} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map(([icon, label, sub, path]) => (
            <Link key={path} href={`/${lang}/${path}`} className="relative flex flex-col rounded-xl border bg-card p-6 hover:border-navy">
              <ArrowUpRight aria-hidden className="absolute top-5 right-5 size-5 text-brand-orange" />
              <Icon name={icon} />
              <h3 className="mt-3">{t[label]}</h3>
              <p className="mt-1 mb-4 text-sm text-muted-foreground">{t[sub]}</p>
              <span className="mt-auto text-sm font-bold">{t.goToSection}<Arrow /></span>
            </Link>
          ))}
        </div>
      </section>

      <Banner />

      <section className={cn(container, "py-12")}>
        <SectionHeading
          title={t.latestArticles}
          sub={t.blogSub}
          action={<ButtonLink href={`/${lang}/blog`} variant="outline">{t.allArticles}<Arrow /></ButtonLink>}
        />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {articles.slice(0, 4).map((article) => <ItemCard key={article.id} item={article} />)}
        </div>
      </section>

      <div className={cn(container, "py-4")}>
        <WithSidebar sidebar={<Sidebar />}>
          <div className="space-y-14">
            <section>
              <SectionHeading
                title={t.latestAds}
                sub={t.latestAdsSub}
                action={<ButtonLink href={`/${lang}/ogloszenia`} variant="outline">{t.allAds}<Arrow /></ButtonLink>}
              />
              <Suspense fallback={<LatestAdsFallback />}>
                <LatestAds />
              </Suspense>
            </section>
            <section>
              <SectionHeading title={t.upcoming} sub={t.upcomingSub} />
              <UpcomingEvents />
            </section>
          </div>
        </WithSidebar>
      </div>
    </>
  );
}
