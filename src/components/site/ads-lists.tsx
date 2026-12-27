import { connection } from "next/server";

import { ads as sampleAds } from "@/data/content";
import { getI18n } from "@/i18n/server";
import { listAds, listOwnAds } from "@/lib/ads";

import { AccountPanel } from "./account-panel";
import { Directory } from "./directory";
import { ItemCard } from "./item-card";

export async function AdsDirectory() {
  return <Directory items={[...(await listAds()), ...sampleAds]} />;
}

function AdsGrid({ items }: { items: typeof sampleAds }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.slice(0, 4).map((item) => <ItemCard key={item.id} item={item} />)}
    </div>
  );
}

export const LatestAdsFallback = () => <AdsGrid items={sampleAds} />;

export async function LatestAds() {
  return <AdsGrid items={[...(await listAds(4)), ...sampleAds]} />;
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
