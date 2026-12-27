"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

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

import { ContactForm } from "./contact-form";

/** Knop die de hele omliggende kaart (`relative`) klikbaar maakt en de details opent. */
export function ItemDialog({ item, compact = false }: { item: Item; compact?: boolean }) {
  const { lang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [writing, setWriting] = useState(false);
  const title = localize(item.title, lang);
  const meta = [item.name, item.city, item.date && formatDate(item.date, lang)].filter(Boolean);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setWriting(false);
      }}
    >
      <DialogTrigger
        aria-label={`${t.details}: ${title}`}
        className="inline-flex items-center gap-1 rounded text-sm font-bold after:absolute after:inset-0 after:rounded-xl"
      >
        <span className={compact ? "max-sm:sr-only" : undefined}>{t.details}</span>
        <ArrowUpRight aria-hidden className="size-4 text-brand-orange" />
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="max-h-[85vh] overflow-y-auto p-7 sm:max-w-lg">
        {item.category && <Badge variant="secondary">{t.categories[item.category]}</Badge>}
        <DialogTitle className="text-[22px] leading-snug font-bold wrap-anywhere">{title}</DialogTitle>
        {meta.length > 0 && <p className="text-muted-foreground wrap-anywhere">{meta.join(" · ")}</p>}
        <DialogDescription className="text-base whitespace-pre-line text-foreground wrap-anywhere">
          {localize(item.desc, lang)}
        </DialogDescription>
        {item.price && <p className="text-lg font-bold text-navy tabular-nums">{localize(item.price, lang)}</p>}
        {item.url && isWebUrl(item.url) && (
          <a href={item.url} target="_blank" rel="noopener noreferrer nofollow" className="font-semibold text-navy underline underline-offset-4">
            {t.website}
          </a>
        )}
        {writing ? (
          <ContactForm item={item} onSent={() => setOpen(false)} onCancel={() => setWriting(false)} />
        ) : (
          <div className="mt-2 flex flex-wrap gap-2">
            {!item.isPending && <Button onClick={() => setWriting(true)}>{t.contact}</Button>}
            <DialogClose render={<Button variant="outline" />}>{t.close}</DialogClose>
          </div>
        )}
        {!item.isUserAd && <p className="text-[13px] text-muted-foreground">{t.sampleNote}</p>}
      </DialogContent>
    </Dialog>
  );
}
