import { ButtonLink, container, PageHeading } from "@/components/site/layout-parts";
import { getI18n } from "@/i18n/server";

export default async function NotFound() {
  const { lang, t } = await getI18n();
  return (
    <div className={container}>
      <PageHeading title={t.notFoundTitle} sub={t.notFoundText} />
      <ButtonLink href={`/${lang}/ogloszenia`}>{t.viewAds}</ButtonLink>
    </div>
  );
}
