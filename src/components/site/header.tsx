"use client";

import { Menu, Plus, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";

import { LanguageSwitcher } from "./language-switcher";
import { ButtonLink, container } from "./layout-parts";
import { Logo } from "./logo";
import { navItems } from "./nav-items";

type NavItem = (typeof navItems)[number];

export function Header() {
  const { lang, t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navLink = ([path, label]: NavItem, className: string, activeClassName: string) => {
    const active = pathname === `/${lang}${path}`;
    return (
      <Link
        key={path}
        href={`/${lang}${path}`}
        onClick={() => setOpen(false)}
        aria-current={active ? "page" : undefined}
        className={cn(className, active && activeClassName)}
      >
        {t[label]}
      </Link>
    );
  };

  // Op brede schermen staan home (logo) en account (knop) al apart in de balk.
  const barItems = navItems.filter(([path]) => path !== "" && path !== "/panel");

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className={cn(container, "flex h-20 items-center justify-between gap-3")}>
        <Link href={`/${lang}`} aria-label={`Kropka.nl, ${t.navHome}`} className="shrink-0">
          <Logo className="w-32 md:w-36" />
        </Link>
        <nav aria-label={t.menu} className="hidden gap-3 text-sm font-semibold whitespace-nowrap xl:flex">
          {barItems.map((item) =>
            navLink(item, "border-b-2 border-transparent py-1 hover:text-navy", "border-brand-orange text-navy"),
          )}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <ButtonLink href={`/${lang}/dodaj`} className="max-sm:w-11 max-sm:px-0">
            <Plus aria-hidden />
            <span className="max-sm:sr-only">{t.postAd}</span>
          </ButtonLink>
          <ButtonLink href={`/${lang}/panel`} variant="outline" className="max-sm:w-11 max-sm:px-0">
            <UserRound aria-hidden />
            <span className="max-sm:sr-only">{t.login}</span>
          </ButtonLink>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="outline" size="icon" className="xl:hidden" aria-label={t.menu} />}>
              <Menu />
            </SheetTrigger>
            <SheetContent showCloseButton={false} className="overflow-y-auto p-5">
              <div className="flex items-center justify-between">
                <SheetTitle className="text-xl font-bold">{t.menu}</SheetTitle>
                <SheetClose render={<Button variant="outline" size="icon" aria-label={t.close} />}>
                  <X />
                </SheetClose>
              </div>
              <nav aria-label={t.menu} className="flex flex-col text-base font-semibold">
                {navItems.map((item) => navLink(item, "rounded-lg px-3 py-2.5 hover:bg-muted", "bg-muted text-navy"))}
              </nav>
              <LanguageSwitcher />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
