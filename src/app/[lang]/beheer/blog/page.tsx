import { Plus } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";

import { AdminHeading } from "@/components/site/admin-nav";
import { ArticleList } from "@/components/site/article-list";
import { LiveRefresh } from "@/components/site/auto-refresh";
import { ButtonLink, container, SectionHeading } from "@/components/site/layout-parts";
import { getI18n } from "@/i18n/server";
import { listAllArticles } from "@/lib/articles";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: `${t.navBlog} · ${t.adminTitle}`, robots: { index: false } };
}

async function Articles() {
  return <ArticleList articles={await listAllArticles()} />;
}

export default async function AdminBlogPage() {
  const { lang, t } = await getI18n();
  return (
    <div className={container}>
      <LiveRefresh />
      <AdminHeading active="blog" />
      <SectionHeading
        title={t.articles}
        action={<ButtonLink href={`/${lang}/beheer/blog/artikel`}><Plus aria-hidden />{t.newArticle}</ButtonLink>}
      />
      <Suspense fallback={<p className="text-muted-foreground">{t.loading}</p>}>
        <Articles />
      </Suspense>
    </div>
  );
}
