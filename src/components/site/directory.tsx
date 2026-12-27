"use client";

import { Search } from "lucide-react";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import type { Item } from "@/data/content";
import { useI18n } from "@/i18n/client";
import { localize } from "@/i18n/config";
import type { CategoryId } from "@/i18n/pl";
import { toItems, useOwnAds } from "@/lib/ads-store";

import { ItemCard } from "./item-card";
import { Empty } from "./layout-parts";
import { OptionSelect } from "./option-select";

/** Zoekbare lijst. Met `withOwnAds` staan de eigen advertenties van de bezoeker bovenaan. */
export function Directory({ items, withOwnAds = false }: { items: Item[]; withOwnAds?: boolean }) {
  const { lang, t } = useI18n();
  const ownAds = useOwnAds();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [city, setCity] = useState("all");

  const all = withOwnAds ? [...toItems(ownAds), ...items] : items;
  const categories = [...new Set(all.flatMap((item) => item.category ?? []))];
  const cities = [...new Set(all.flatMap((item) => item.city ?? []))].sort();
  const query = search.trim().toLowerCase();

  const results = all.filter((item) => {
    const haystack = [
      localize(item.title, lang),
      localize(item.desc, lang),
      item.city,
      item.name,
      item.category && t.categories[item.category],
    ].join(" ").toLowerCase();
    return (
      (category === "all" || item.category === category) &&
      (city === "all" || item.city === city) &&
      haystack.includes(query)
    );
  });

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <div className="relative min-w-56 flex-1">
          <Search aria-hidden className="absolute top-3.5 left-3 size-4 text-muted-foreground" />
          <Input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label={t.search}
            placeholder={t.search}
            className="pl-9"
          />
        </div>
        {categories.length > 0 && (
          <OptionSelect
            label={t.category}
            value={category}
            onChange={setCategory}
            className="max-sm:flex-1"
            options={[
              { value: "all", label: t.allCategories },
              ...categories.map((id) => ({ value: id, label: t.categories[id] })),
            ]}
          />
        )}
        {cities.length > 0 && (
          <OptionSelect
            label={t.city}
            value={city}
            onChange={setCity}
            className="max-sm:flex-1"
            options={[
              { value: "all", label: t.allCities },
              ...cities.map((name) => ({ value: name, label: name })),
            ]}
          />
        )}
      </div>
      <p role="status" className="my-4 text-sm text-muted-foreground">{t.found}: {results.length}</p>
      {results.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {results.map((item) => <ItemCard key={item.id} item={item} />)}
        </div>
      ) : (
        <Empty>{t.noResults}</Empty>
      )}
    </>
  );
}
