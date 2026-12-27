import { Suspense } from "react";

import type { Item } from "@/data/content";
import { getI18n } from "@/i18n/server";

import { AdsDirectory } from "./ads-lists";
import { Directory } from "./directory";
import { ButtonLink, container, PageHeading, WithSidebar } from "./layout-parts";
import { Sidebar } from "./promo";

type Section = "ads" | "firms" | "orgs" | "schools" | "blog";

export async function DirectoryPage({ section, items }: { section: Section; items: Item[] }) {
  const { lang, t } = await getI18n();
  const action = section !== "blog" && (
    <ButtonLink href={`/${lang}/dodaj`} variant="outline">
      {section === "ads" ? t.postAd : t.addListing}
    </ButtonLink>
  );

  return (
    <div className={container}>
      <PageHeading title={t[`${section}Title`]} sub={t[`${section}Sub`]} action={action} />
      <WithSidebar sidebar={<Sidebar />}>
        {section === "ads" ? (
          <Suspense fallback={<Directory items={items} />}>
            <AdsDirectory />
          </Suspense>
        ) : (
          <Directory items={items} />
        )}
      </WithSidebar>
    </div>
  );
}
