import { NextResponse, type NextRequest } from "next/server";

import { defaultLanguage, isLang, languageCookie } from "@/i18n/config";

// Stuurt adressen zonder taal door naar de gekozen taal, standaard Pools.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isLang(pathname.split("/")[1])) return;

  const saved = request.cookies.get(languageCookie)?.value;
  const url = request.nextUrl.clone();
  url.pathname = `/${isLang(saved) ? saved : defaultLanguage}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
