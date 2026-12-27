import type { Metadata } from "next";
import { Suspense } from "react";

import { AdminOverview } from "@/components/site/ads-lists";
import { LiveRefresh } from "@/components/site/auto-refresh";
import { ButtonLink, container, PageHeading } from "@/components/site/layout-parts";
import { ResetButton } from "@/components/site/reset-button";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.adminTitle, robots: { index: false } };
}

export default async function AdminPage() {
  const { lang, t } = await getI18n();
  return (
    <div className={container}>
      <LiveRefresh />
      <PageHeading
        title={t.adminTitle}
        sub={t.adminSub}
        action={
          <div className="flex flex-wrap gap-2">
            <ResetButton />
            <ButtonLink href={`/${lang}/login`} variant="outline">{t.logout}</ButtonLink>
          </div>
        }
      />
      <Suspense fallback={<p className="text-muted-foreground">{t.loading}</p>}>
        <AdminOverview />
      </Suspense>
    </div>
  );
}
