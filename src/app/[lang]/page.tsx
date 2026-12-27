import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { LatestAds, NextEventMonth, UpcomingEvents } from "@/components/site/home-lists";
import { Icon } from "@/components/site/icon";
import { ItemCard } from "@/components/site/item-card";
import { ButtonLink, container, SectionHeading, WithSidebar } from "@/components/site/layout-parts";
import { Banner, Sidebar } from "@/components/site/promo";
import { articles } from "@/data/content";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/utils";

const sections = [
  ["megaphone", "navAds", "ogloszenia"],
  ["building", "navFirms", "firmy"],
  ["handshake", "navOrgs", "organizacje"],
  ["school", "navSchools", "szkoly"],
  ["newspaper", "blogTitle", "blog"],
  ["calendar", "eventsTitle", "wydarzenia"],
] as const;

export default async function HomePage() {
  const { lang, t } = await getI18n();

  return (
    <div className={cn(container, "space-y-16")}>
      <section className="grid items-end gap-10 pt-4 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-12">
        <div>
          <p className="text-sm font-medium text-brand">{t.heroPill}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {t.heroTitle1}<br />{t.heroTitle2}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">{t.heroText}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            <ButtonLink href={`/${lang}/ogloszenia`} size="lg">{t.browseAds}</ButtonLink>
            <ButtonLink href={`/${lang}/dodaj`} size="lg" variant="outline">{t.placeAd}</ButtonLink>
          </div>
        </div>
        <div className="rounded-xl border p-5">
          <p className="text-sm text-muted-foreground">{t.upcoming}</p>
          <p className="mt-1 text-xl font-semibold"><NextEventMonth /></p>
          <p className="mt-2 text-sm text-muted-foreground">{t.heroEvents}</p>
          <ButtonLink href={`/${lang}/wydarzenia`} variant="outline" className="mt-4 w-full">{t.openCalendar}</ButtonLink>
        </div>
      </section>

      <section>
        <SectionHeading title={t.explore} sub={t.exploreSub} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map(([icon, label, path]) => (
            <Link
              key={path}
              href={`/${lang}/${path}`}
              className="flex items-center gap-3 rounded-xl border p-5 font-medium transition-colors outline-none hover:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Icon name={icon} />
              {t[label]}
              <ArrowRight aria-hidden className="ml-auto size-4 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </section>

      <Banner />

      <WithSidebar sidebar={<Sidebar />}>
        <div className="space-y-14">
          <section>
            <SectionHeading
              title={t.latestArticles}
              sub={t.latestArticlesSub}
              action={<ButtonLink href={`/${lang}/blog`} variant="outline" size="sm">{t.allArticles}</ButtonLink>}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {articles.slice(0, 4).map((article) => <ItemCard key={article.id} item={article} />)}
            </div>
          </section>
          <section>
            <SectionHeading
              title={t.latestAds}
              sub={t.latestAdsSub}
              action={<ButtonLink href={`/${lang}/ogloszenia`} variant="outline" size="sm">{t.allAds}</ButtonLink>}
            />
            <LatestAds />
          </section>
          <section>
            <SectionHeading title={t.upcoming} sub={t.upcomingSub} />
            <UpcomingEvents />
          </section>
        </div>
      </WithSidebar>
    </div>
  );
}
