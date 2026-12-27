"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { languageCookie, languageNames, languages, type Lang } from "@/i18n/config";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";

function rememberLanguage(lang: Lang) {
  document.cookie = `${languageCookie}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitcher() {
  const { lang, t } = useI18n();
  const path = usePathname().split("/").slice(2).join("/");

  return (
    <nav aria-label={t.language} className="flex gap-1">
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
            "rounded px-1.5 py-1 uppercase hover:text-foreground",
            code === lang && "font-semibold text-brand hover:text-brand",
          )}
        >
          {code}
        </Link>
      ))}
    </nav>
  );
}
