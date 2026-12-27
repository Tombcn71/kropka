import { getI18n } from "@/i18n/server";

import { ButtonLink, PageHeading } from "./layout-parts";
import { ResetButton } from "./reset-button";

/** Kop van het beheer, met de keuze tussen publicaties en blog. */
export async function AdminHeading({ active }: { active: "ads" | "blog" }) {
  const { lang, t } = await getI18n();
  const tabs = [["ads", "/beheer", t.publications], ["blog", "/beheer/blog", t.navBlog]] as const;
  return (
    <>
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
      <nav aria-label={t.adminTitle} className="mb-8 flex gap-2 border-b pb-4">
        {tabs.map(([id, path, label]) => (
          <ButtonLink key={id} href={`/${lang}${path}`} variant={id === active ? "default" : "outline"} aria-current={id === active ? "page" : undefined}>
            {label}
          </ButtonLink>
        ))}
      </nav>
    </>
  );
}
