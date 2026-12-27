"use client";

import { Search } from "lucide-react";
import { Suspense, use, useEffect, useRef, useState, type ReactNode } from "react";

import { Input } from "@/components/ui/input";
import type { Item } from "@/data/content";
import { useI18n } from "@/i18n/client";
import { localize } from "@/i18n/config";
import type { CategoryId } from "@/i18n/pl";

import { RefreshWhenExpired } from "./auto-refresh";
import { ItemCard } from "./item-card";
import { Empty } from "./layout-parts";
import { OptionSelect } from "./option-select";

type Published = Promise<Item[]>;

/** Rendert eerst met de vaste inhoud en daarna met de publicaties uit de database erbij. */
function WithPublished({ items, published, children }: {
  items: Item[]; published?: Published; children: (items: Item[]) => ReactNode;
}) {
  if (!published) return children(items);
  return (
    <Suspense fallback={children(items)}>
      <Loaded items={items} published={published}>{children}</Loaded>
    </Suspense>
  );
}

function Loaded({ items, published, children }: {
  items: Item[]; published: Published; children: (items: Item[]) => ReactNode;
}) {
  const loaded = use(published);
  return (
    <>
      <RefreshWhenExpired items={loaded} />
      {children([...loaded, ...items])}
    </>
  );
}

/** Zoekbare lijst. */
export function Directory({ items, published }: { items: Item[]; published?: Published }) {
  const { lang, t } = useI18n();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [city, setCity] = useState("all");
  const searchInput = useRef<HTMLInputElement>(null);
  const query = search.trim().toLowerCase();

  // Neem tekst over die al getypt was voordat de pagina interactief werd.
  useEffect(() => {
    const typed = searchInput.current?.value;
    if (typed) setSearch(typed);
  }, []);

  const matches = (item: Item) => {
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
  };

  const filters = (all: Item[]) => {
    const categories = [...new Set(all.flatMap((item) => item.category ?? []))];
    const cities = [...new Set(all.flatMap((item) => item.city ?? []))].sort();
    return (
      <>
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
      </>
    );
  };

  const list = (all: Item[]) => {
    const results = all.filter(matches);
    return (
      <>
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
  };

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <div className="relative min-w-56 flex-1">
          <Search aria-hidden className="absolute top-3.5 left-3 size-4 text-muted-foreground" />
          <Input
            ref={searchInput}
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label={t.search}
            placeholder={t.search}
            className="pl-9"
          />
        </div>
        <WithPublished items={items} published={published}>{filters}</WithPublished>
      </div>
      <WithPublished items={items} published={published}>{list}</WithPublished>
    </>
  );
}
