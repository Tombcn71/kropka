import { connection } from "next/server";

import { ads as sampleAds, type Item } from "@/data/content";
import { getI18n } from "@/i18n/server";
import { getOverview, listOwnAds, listPublished } from "@/lib/ads";

import { AccountPanel } from "./account-panel";
import { AdminPanel } from "./admin-panel";
import { RefreshWhenExpired } from "./auto-refresh";
import { ItemCard } from "./item-card";

const homeAds = 6;

function AdsGrid({ items }: { items: Item[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.slice(0, homeAds).map((item) => <ItemCard key={item.id} item={item} />)}
    </div>
  );
}

export const LatestAdsFallback = () => <AdsGrid items={sampleAds} />;

export async function LatestAds() {
  const items = await listPublished("ads", homeAds);
  return (
    <>
      <RefreshWhenExpired items={items} />
      <AdsGrid items={[...items, ...sampleAds]} />
    </>
  );
}

export async function OwnAds() {
  await connection();
  const { t } = await getI18n();
  const ads = await listOwnAds().catch((error) => {
    console.error("Eigen advertenties laden mislukt", error);
    return null;
  });
  return ads ? <AccountPanel ads={ads} /> : <p role="alert">{t.actionError}</p>;
}

export async function AdminOverview() {
  await connection();
  const { t } = await getI18n();
  const overview = await getOverview().catch((error) => {
    console.error("Beheeroverzicht laden mislukt", error);
    return null;
  });
  return overview ? <AdminPanel {...overview} /> : <p role="alert">{t.actionError}</p>;
}
