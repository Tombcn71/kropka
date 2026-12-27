import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";

import { LiveRefresh, RefreshWhenExpired } from "@/components/site/auto-refresh";
import { ArticleBody } from "@/components/site/article-body";
import { ContactForm } from "@/components/site/contact-form";
import { Arrow, container, WithSidebar } from "@/components/site/layout-parts";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { itemPath, samples, type Section } from "@/data/content";
import { localize } from "@/i18n/config";
import { formatDate } from "@/i18n/format";
import { getI18n } from "@/i18n/server";
import { getPublished } from "@/lib/ads";
import { getArticle } from "@/lib/articles";
import { cn } from "@/lib/utils";
import { isWebUrl } from "@/lib/validate";

// Publicaties uit de database zijn vooraf niet bekend; die pagina's wachten op de database.
export const instant = false;

const sectionTitles = {
  ogloszenia: "navAds", firmy: "navFirms", organizacje: "navOrgs", szkoly: "navSchools", blog: "navBlog", wydarzenia: "navEvents",
} as const satisfies Record<Section, string>;

export const generateStaticParams = () =>
  Object.entries(samples).flatMap(([section, items]) => items.map(({ id }) => ({ section, id })));

type Props = PageProps<"/[lang]/[section]/[id]">;

async function findItem(params: Props["params"]) {
  const { section, id } = await params;
  if (!Object.hasOwn(samples, section)) notFound();
  if (section === "blog") {
    const article = await getArticle(id);
    if (!article) notFound();
    return { section: "blog" as const, item: article, body: article.body };
  }
  const item = samples[section as Section].find((sample) => sample.id === id) ?? (await getPublished(id));
  if (!item || itemPath(item) !== `/${section}/${id}`) notFound();
  return { section: section as Section, item, body: undefined };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ lang }, { item }] = await Promise.all([getI18n(), findItem(params)]);
  return {
    title: localize(item.title, lang),
    description: localize(item.desc, lang).slice(0, 160),
    openGraph: item.image ? { images: [item.image] } : undefined,
  };
}

export default async function ItemPage({ params }: Props) {
  const [{ lang, t }, { section, item, body }] = await Promise.all([getI18n(), findItem(params)]);
  const title = localize(item.title, lang);
  const meta = [item.name, item.city, item.date && formatDate(item.date, lang)].filter(Boolean);

  const contact = !item.isPending && (
    <section className="rounded-xl border p-5">
      <h2 className="mb-4 text-lg">{t.contact}</h2>
      <ContactForm item={{ id: item.id, title: item.title }} />
    </section>
  );

  return (
    <div className={`${container} pt-8 md:pt-12`}>
      {item.isUserAd && <><LiveRefresh /><RefreshWhenExpired items={[item]} /></>}
      <Link href={`/${lang}/${section}`} className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-navy">
        <ArrowLeft aria-hidden className="size-4 text-brand-orange" />{t[sectionTitles[section]]}
      </Link>
      <WithSidebar sidebar={contact}>
        <article>
          <div className="mb-3 flex flex-wrap gap-1">
            {item.category && <Badge variant="secondary">{t.categories[item.category]}</Badge>}
            {item.isPending && <Badge variant="outline">{t.statusPending}</Badge>}
          </div>
          <h1 className="text-[32px] leading-tight wrap-anywhere md:text-[44px]">{title}</h1>
          {meta.length > 0 && <p className="mt-3 text-muted-foreground wrap-anywhere">{meta.join(" · ")}</p>}
          {item.price && <p className="mt-4 text-2xl font-extrabold text-navy tabular-nums">{localize(item.price, lang)}</p>}
          {item.image && (
            <Image src={item.image} alt={title} width={1600} height={1000} priority sizes="(min-width: 1024px) 55rem, 100vw" className={cn("mt-6 w-full rounded-xl bg-muted", item.isUserAd ? "max-h-[36rem] object-contain" : "aspect-video object-cover")} />
          )}
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed whitespace-pre-line wrap-anywhere">{localize(item.desc, lang)}</p>
          {body && localize(body, lang) && <ArticleBody text={localize(body, lang)} />}
          {item.url && isWebUrl(item.url) && (
            <a href={item.url} target="_blank" rel="noopener noreferrer nofollow" className={buttonVariants({ className: "mt-6" })}>
              {t.website}<Arrow />
            </a>
          )}
          {item.credits && (
            <p className="mt-8 text-[13px] text-muted-foreground">
              {t.photo}:{" "}
              {item.credits.map(({ name, license, url }, i) => (
                <Fragment key={url}>{i > 0 && ", "}<a href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{name}, {license}</a></Fragment>
              ))}
            </p>
          )}
          {!item.isUserAd && <p className="mt-8 text-[13px] text-muted-foreground">{t.sampleNote}</p>}
        </article>
      </WithSidebar>
    </div>
  );
}
