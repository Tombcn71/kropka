import Link from "next/link";

import { Icon } from "@/components/site/icon";
import { Arrow, container, PageHeading } from "@/components/site/layout-parts";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = () => pageMetadata("login", "loginSub");

const roles = [
  ["megaphone", "roleAdvertiser", "roleAdvertiserText", "panel"],
  ["shield", "roleAdmin", "roleAdminText", "beheer"],
] as const;

/** Demo: in plaats van echt inloggen kies je een rol. */
export default async function LoginPage() {
  const { lang, t } = await getI18n();
  return (
    <div className={container}>
      <PageHeading title={t.loginTitle} sub={t.loginSub} />
      <div className="grid max-w-3xl gap-3 sm:grid-cols-2">
        {roles.map(([icon, title, text, path]) => (
          <Link key={path} href={`/${lang}/${path}`} className="flex flex-col rounded-xl border bg-card p-6 hover:border-navy md:p-8">
            <Icon name={icon} />
            <h2 className="mt-4 text-2xl">{t[title]}</h2>
            <p className="mt-2 mb-6 text-muted-foreground">{t[text]}</p>
            <span className="mt-auto font-bold">{t.roleContinue}<Arrow /></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
