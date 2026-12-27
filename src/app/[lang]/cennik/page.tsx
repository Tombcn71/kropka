import { Check } from "lucide-react";

import { container, PageHeading } from "@/components/site/layout-parts";
import { PlanLink } from "@/components/site/plan-link";
import { TestBadge } from "@/components/site/run-time";
import { plans } from "@/data/plans";
import { localize } from "@/i18n/config";
import { formatPrice } from "@/i18n/format";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = () => pageMetadata("pricingTitle", "pricingSub");

export default async function PricingPage() {
  const { lang, t } = await getI18n();
  return (
    <div className={container}>
      <PageHeading title={t.pricingTitle} sub={t.pricingSub} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <section key={plan.id} className="flex flex-col rounded-xl border p-6">
            <p className="text-[13px] font-bold text-navy">{localize(plan.kind, lang)}</p>
            <h2 className="mt-1 text-[22px]">{localize(plan.name, lang)}</h2>
            <p className="mt-4 text-[32px] leading-tight font-extrabold tracking-tight tabular-nums">
              {plan.price ? formatPrice(plan.price, lang) : t.free}
              <span className="text-sm font-normal tracking-normal text-muted-foreground"> / {plan.days} {t.days}</span>
            </p>
            <p className="mt-2 empty:hidden"><TestBadge /></p>
            <p className="mt-3 text-sm text-muted-foreground">{localize(plan.desc, lang)}</p>
            <ul className="my-6 space-y-2 text-sm">
              {[t.featReview, t.featPanel].map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <Check aria-hidden className="size-4 text-navy" />
                  {feature}
                </li>
              ))}
            </ul>
            <PlanLink plan={plan.id} variant={plan.id === "featured" ? "default" : "outline"} className="mt-auto">
              {plan.price ? t.choosePlan : t.postFree}
            </PlanLink>
          </section>
        ))}
      </div>
      <p className="mt-6 rounded-lg bg-muted p-5 text-sm"><b>{t.important}</b> {t.pricingNote}</p>
    </div>
  );
}
