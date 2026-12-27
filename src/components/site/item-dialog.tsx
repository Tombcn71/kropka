"use client";

import { ArrowRight } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import type { Item } from "@/data/content";
import { useI18n } from "@/i18n/client";
import { localize } from "@/i18n/config";
import { formatDate } from "@/i18n/format";
import { isWebUrl } from "@/lib/validate";

/** Knop die de hele omliggende kaart (`relative`) klikbaar maakt en de details opent. */
export function ItemDialog({ item }: { item: Item }) {
  const { lang, t } = useI18n();
  const title = localize(item.title, lang);
  const meta = [item.name, item.city, item.date && formatDate(item.date, lang)].filter(Boolean);

  return (
    <Dialog>
      <DialogTrigger
        aria-label={`${t.details}: ${title}`}
        className="inline-flex items-center gap-1.5 rounded-xl text-sm font-medium text-brand outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
      >
        <span className="max-sm:sr-only">{t.details}</span>
        <ArrowRight aria-hidden className="size-4" />
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="max-h-[85vh] overflow-y-auto p-7 sm:max-w-lg">
        {item.category && <Badge variant="secondary">{t.categories[item.category]}</Badge>}
        <DialogTitle className="text-xl leading-snug font-semibold wrap-anywhere">{title}</DialogTitle>
        {meta.length > 0 && <p className="text-muted-foreground wrap-anywhere">{meta.join(" · ")}</p>}
        <DialogDescription className="text-base whitespace-pre-line text-foreground wrap-anywhere">
          {localize(item.desc, lang)}
        </DialogDescription>
        {item.price && <p className="text-lg font-semibold">{localize(item.price, lang)}</p>}
        {item.url && isWebUrl(item.url) && (
          <a href={item.url} target="_blank" rel="noopener noreferrer nofollow" className="text-brand underline underline-offset-4">
            {t.website}
          </a>
        )}
        <div className="mt-2 flex flex-wrap gap-2">
          <DialogClose render={<Button />} onClick={() => toast(t.contactDemo)}>{t.contact}</DialogClose>
          <DialogClose render={<Button variant="outline" />}>{t.close}</DialogClose>
        </div>
        <p className="text-xs text-muted-foreground">{t.sampleNote}</p>
      </DialogContent>
    </Dialog>
  );
}
