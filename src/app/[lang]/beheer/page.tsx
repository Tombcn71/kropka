import type { Metadata } from "next";
import { Suspense } from "react";

import { AdminOverview } from "@/components/site/ads-lists";
import { ButtonLink, container, PageHeading } from "@/components/site/layout-parts";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.adminTitle, robots: { index: false } };
}

export default async function AdminPage() {
  const { lang, t } = await getI18n();
  return (
    <div className={container}>
      <PageHeading
        title={t.adminTitle}
        sub={t.adminSub}
        action={<ButtonLink href={`/${lang}/panel`} variant="outline">{t.navAccount}</ButtonLink>}
      />
      <Suspense fallback={<p className="text-muted-foreground">{t.loading}</p>}>
        <AdminOverview />
      </Suspense>
    </div>
  );
}
