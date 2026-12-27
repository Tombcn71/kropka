import type { Metadata } from "next";
import { Suspense } from "react";

import { AdminHeading } from "@/components/site/admin-nav";
import { AdminOverview } from "@/components/site/ads-lists";
import { LiveRefresh } from "@/components/site/auto-refresh";
import { container } from "@/components/site/layout-parts";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.adminTitle, robots: { index: false } };
}

export default async function AdminPage() {
  const { t } = await getI18n();
  return (
    <div className={container}>
      <LiveRefresh />
      <AdminHeading active="ads" />
      <Suspense fallback={<p className="text-muted-foreground">{t.loading}</p>}>
        <AdminOverview />
      </Suspense>
    </div>
  );
}
