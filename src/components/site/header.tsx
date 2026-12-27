"use client";

import { Menu, Plus, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";

import { LanguageSwitcher } from "./language-switcher";
import { Brand, ButtonLink, container } from "./layout-parts";
import { navItems } from "./nav-items";

export function Header() {
  const { lang, t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = (className: string) =>
    navItems.map(([path, label]) => {
      const active = pathname === `/${lang}${path}`;
      return (
        <Link
          key={path}
          href={`/${lang}${path}`}
          onClick={() => setOpen(false)}
          aria-current={active ? "page" : undefined}
          className={cn(
            "text-muted-foreground transition-colors hover:text-foreground",
            active && "font-medium text-brand hover:text-brand",
            className,
          )}
        >
          {t[label]}
        </Link>
      );
    });

  return (
    <>
      <div className="border-b text-xs text-muted-foreground">
        <div className={cn(container, "flex items-center justify-between gap-4 py-1.5")}>
          <span>{t.tagline}</span>
          <span className="hidden md:inline">{t.demoData}</span>
          <LanguageSwitcher />
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b bg-background">
        <div className={cn(container, "flex h-16 items-center gap-6")}>
          <Link href={`/${lang}`}>
            <Brand />
          </Link>
          <nav aria-label={t.menu} className="hidden flex-1 gap-4 text-sm whitespace-nowrap xl:flex">
            {links("py-2")}
          </nav>
          <ButtonLink href={`/${lang}/dodaj`} className="ml-auto max-sm:px-3">
            <Plus aria-hidden />
            <span className="max-sm:sr-only">{t.postAd}</span>
          </ButtonLink>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={<Button variant="ghost" size="icon" className="-ml-3 xl:hidden" aria-label={t.menu} />}
            >
              <Menu />
            </SheetTrigger>
            <SheetContent showCloseButton={false} className="p-5">
              <div className="flex items-center justify-between">
                <SheetTitle>{t.menu}</SheetTitle>
                <SheetClose render={<Button variant="ghost" size="icon" aria-label={t.close} />}>
                  <X />
                </SheetClose>
              </div>
              <nav aria-label={t.menu} className="flex flex-col divide-y text-base">
                {links("py-3")}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  );
}
