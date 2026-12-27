import type { Metadata } from "next";

import "../globals.css";
import { jakarta } from "../fonts";
import { Assistant } from "@/components/site/assistant";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Toaster } from "@/components/ui/sonner";
import { I18nProvider } from "@/i18n/client";
import { languages } from "@/i18n/config";
import { getI18n } from "@/i18n/server";

export const generateStaticParams = () => languages.map((lang) => ({ lang }));

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    title: { default: `Kropka.nl · ${t.tagline}`, template: "%s · Kropka.nl" },
    description: t.footerText,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { lang, t } = await getI18n();
  return (
    <html lang={lang} className={`${jakarta.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <I18nProvider lang={lang} t={t}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <Assistant />
          <Toaster position="top-center" offset={96} mobileOffset={96} />
        </I18nProvider>
      </body>
    </html>
  );
}
