import type { Metadata } from "next";
import Link from "next/link";

import "./globals.css";

export const metadata: Metadata = { title: "404 · Kropka.nl" };

export default function GlobalNotFound() {
  return (
    <html lang="pl">
      <body className="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">404</h1>
        <p>Nie znaleziono strony</p>
        <p lang="nl" className="text-muted-foreground">Pagina niet gevonden</p>
        <p lang="en" className="text-muted-foreground">Page not found</p>
        <Link href="/pl" className="mt-3 text-brand underline underline-offset-4">Kropka.nl</Link>
      </body>
    </html>
  );
}
