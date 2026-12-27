import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

import { Checkout } from "@/components/site/checkout";
import { ButtonLink, container, Empty } from "@/components/site/layout-parts";
import { OrderDone } from "@/components/site/order-done";
import { getPlan } from "@/data/plans";
import { getI18n } from "@/i18n/server";
import { getOwnOrder } from "@/lib/ads";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.payTitle, robots: { index: false } };
}

async function Order({ searchParams }: Pick<PageProps<"/[lang]/betalen">, "searchParams">) {
  await connection();
  const { lang, t } = await getI18n();
  const order = await getOwnOrder((await searchParams).id);
  if (!order) {
    return (
      <div className="grid justify-items-start gap-4">
        <Empty>{t.payMissing}</Empty>
        <ButtonLink href={`/${lang}/panel`}>{t.navAccount}</ButtonLink>
      </div>
    );
  }
  return order.payment === "open"
    ? <Checkout order={order} />
    : <OrderDone place={getPlan(order.plan).place} paid={order.payment === "paid"} />;
}

export default async function PaymentPage({ searchParams }: PageProps<"/[lang]/betalen">) {
  const { t } = await getI18n();
  return (
    <div className={`${container} pt-10 md:pt-14`}>
      <h1 className="sr-only">{t.payTitle}</h1>
      <Suspense fallback={<p className="text-muted-foreground">{t.loading}</p>}>
        <Order searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
