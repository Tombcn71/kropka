import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/utils";

import { container } from "./layout-parts";

export async function Footer() {
  const { t } = await getI18n();
  return (
    <footer className="mt-16 border-t pt-9 pb-24 text-[13px] font-medium text-muted-foreground">
      <div className={cn(container, "flex flex-wrap justify-between gap-x-8 gap-y-3")}>
        <p>© 2026 Kropka.nl · {t.tagline} · {t.demoData}</p>
        <p>{t.footerDemo}</p>
        <p className="w-full">{t.footerText}</p>
      </div>
    </footer>
  );
}
