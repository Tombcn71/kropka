import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";

import { ArticleForm } from "@/components/site/article-form";
import { container, Empty, PageHeading } from "@/components/site/layout-parts";
import { getI18n } from "@/i18n/server";
import { getAdminArticle } from "@/lib/articles";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.articleEditor, robots: { index: false } };
}

type Props = PageProps<"/[lang]/beheer/blog/artikel">;

async function Editor({ searchParams }: Pick<Props, "searchParams">) {
  await connection();
  const [{ t }, { id }] = await Promise.all([getI18n(), searchParams]);
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Amsterdam" }).format(new Date());
  if (id === undefined) return <ArticleForm key="nieuw" today={today} />;
  const article = typeof id === "string" ? await getAdminArticle(id) : null;
  return article ? <ArticleForm key={article.slug} article={article} today={today} /> : <Empty>{t.noArticles}</Empty>;
}

export default async function ArticleEditorPage({ searchParams }: Props) {
  const { lang, t } = await getI18n();
  return (
    <div className={container}>
      <Link href={`/${lang}/beheer/blog`} className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-navy">
        <ArrowLeft aria-hidden className="size-4 text-brand-orange" />{t.navBlog}
      </Link>
      <PageHeading title={t.articleEditor} />
      <Suspense fallback={<p className="text-muted-foreground">{t.loading}</p>}>
        <Editor searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
