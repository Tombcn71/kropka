import { Suspense } from "react";

import { OwnAds } from "@/components/site/ads-lists";
import { container, PageHeading } from "@/components/site/layout-parts";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = () => pageMetadata("accountTitle", "accountSub");

export default async function AccountPage() {
  const { t } = await getI18n();
  return (
    <div className={container}>
      <PageHeading title={t.accountTitle} sub={t.accountSub} />
      <Suspense fallback={<p className="text-muted-foreground">{t.loading}</p>}>
        <OwnAds />
      </Suspense>
    </div>
  );
}
