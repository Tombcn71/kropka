import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/utils";

import { Brand, container } from "./layout-parts";

export async function Footer() {
  const { t } = await getI18n();
  return (
    <footer className="mt-20 border-t text-sm text-muted-foreground">
      <div className={cn(container, "flex flex-wrap justify-between gap-6 py-10")}>
        <div className="max-w-sm space-y-2">
          <p className="text-foreground"><Brand /></p>
          <p>{t.footerText}</p>
        </div>
        <div className="space-y-2">
          <p>{t.footerDemo}</p>
          <p>© 2026 Kropka.nl</p>
        </div>
      </div>
    </footer>
  );
}
