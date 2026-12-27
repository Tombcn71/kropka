import { NextResponse, type NextRequest } from "next/server";

import { defaultLanguage, isLang, languageCookie, languageNames } from "@/i18n/config";

// Stuurt adressen zonder taal door naar de gekozen taal, standaard Pools.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, first, ...rest] = pathname.split("/");
  if (isLang(first)) return;

  const saved = request.cookies.get(languageCookie)?.value;
  const url = request.nextUrl.clone();
  // Een taal die uit staat (nu Engels) valt weg uit het adres, zodat oude links blijven werken.
  const path = Object.hasOwn(languageNames, first) ? rest.join("/") : pathname.slice(1);
  url.pathname = `/${isLang(saved) ? saved : defaultLanguage}${path && `/${path}`}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
