import { Suspense } from "react";

import { OwnAds } from "@/components/site/ads-lists";
import { LiveRefresh } from "@/components/site/auto-refresh";
import { ButtonLink, container, PageHeading } from "@/components/site/layout-parts";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = () => pageMetadata("accountTitle", "accountSub");

export default async function AccountPage() {
  const { lang, t } = await getI18n();
  return (
    <div className={container}>
      <LiveRefresh />
      <PageHeading title={t.accountTitle} sub={t.accountSub} action={<ButtonLink href={`/${lang}/login`} variant="outline">{t.logout}</ButtonLink>} />
      <Suspense fallback={<p className="text-muted-foreground">{t.loading}</p>}>
        <OwnAds />
      </Suspense>
    </div>
  );
}
