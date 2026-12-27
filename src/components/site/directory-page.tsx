import type { Item } from "@/data/content";
import { getI18n } from "@/i18n/server";
import { listPublished } from "@/lib/ads";

import { LiveRefresh } from "./auto-refresh";
import { Directory } from "./directory";
import { ButtonLink, container, PageHeading, WithSidebar } from "./layout-parts";
import { PlanLink } from "./plan-link";
import { Sidebar } from "./promo";

type Section = "ads" | "firms" | "orgs" | "schools" | "blog";

export async function DirectoryPage({ section, items }: { section: Section; items: Item[] }) {
  const { lang, t } = await getI18n();
  const action = section === "firms" ? (
    <PlanLink plan="business" step={2} variant="outline">{t.promoTitle}</PlanLink>
  ) : section !== "blog" && (
    <ButtonLink href={`/${lang}/dodaj`} variant="outline">
      {section === "ads" ? t.postAd : t.addListing}
    </ButtonLink>
  );

  return (
    <div className={container}>
      <LiveRefresh />
      <PageHeading title={t[`${section}Title`]} sub={t[`${section}Sub`]} action={action} />
      <WithSidebar sidebar={<Sidebar />}>
        <Directory
          items={items}
          published={section === "ads" || section === "firms" ? listPublished(section) : undefined}
        />
      </WithSidebar>
    </div>
  );
}
