"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { languageCookie, languageNames, languages, type Lang } from "@/i18n/config";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";

function rememberLanguage(lang: Lang) {
  document.cookie = `${languageCookie}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, t } = useI18n();
  const path = usePathname().split("/").slice(2).join("/");

  return (
    <div role="group" aria-label={t.language} className={cn("inline-flex w-fit rounded-full border p-0.5 text-xs font-bold", className)}>
      {languages.map((code) => (
        <Link
          key={code}
          href={path ? `/${code}/${path}` : `/${code}`}
          hrefLang={code}
          lang={code}
          aria-label={languageNames[code]}
          aria-current={code === lang ? "true" : undefined}
          onClick={() => rememberLanguage(code)}
          className={cn(
            "rounded-full px-2.5 py-2 uppercase",
            code === lang ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {code}
        </Link>
      ))}
    </div>
  );
}
