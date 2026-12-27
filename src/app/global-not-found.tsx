import type { Metadata } from "next";
import Link from "next/link";

import { Logo } from "@/components/site/logo";

import { jakarta } from "./fonts";
import "./globals.css";

export const metadata: Metadata = { title: "404 · Kropka.nl" };

export default function GlobalNotFound() {
  return (
    <html lang="pl" className={jakarta.variable}>
      <body className="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
        <h1>404</h1>
        <p>Nie znaleziono strony</p>
        <p lang="nl" className="text-muted-foreground">Pagina niet gevonden</p>
        <p lang="en" className="text-muted-foreground">Page not found</p>
        <Link href="/pl" className="mt-4"><Logo /></Link>
      </body>
    </html>
  );
}
