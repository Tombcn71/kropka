import { Suspense } from "react";

import { OwnAds } from "@/components/site/ads-lists";
import { ButtonLink, container, PageHeading } from "@/components/site/layout-parts";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = () => pageMetadata("accountTitle", "accountSub");

export default async function AccountPage() {
  const { lang, t } = await getI18n();
  return (
    <div className={container}>
      <PageHeading title={t.accountTitle} sub={t.accountSub} action={
          <div className="flex flex-wrap gap-2">
            <ButtonLink href={`/${lang}/beheer`} variant="outline">{t.adminTitle}</ButtonLink>
            <ButtonLink href={`/${lang}`} variant="outline">{t.logout}</ButtonLink>
          </div>
        } />
      <Suspense fallback={<p className="text-muted-foreground">{t.loading}</p>}>
        <OwnAds />
      </Suspense>
    </div>
  );
}
