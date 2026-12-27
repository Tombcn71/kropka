"use client";

import { Building2, CreditCard, Landmark, LoaderCircle, Lock, Wallet } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { payDemo } from "@/app/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getPlan, type PlanId } from "@/data/plans";
import { useI18n } from "@/i18n/client";
import { localize } from "@/i18n/config";
import { formatPrice } from "@/i18n/format";
import { clearDraft } from "@/lib/draft-store";

import { ButtonLink } from "./layout-parts";

type Order = { id: string; title: string; plan: PlanId; amountCents: number };

/** Nagebootst betaalscherm van Mollie; er worden geen betaalgegevens gevraagd. */
export function Checkout({ order }: { order: Order }) {
  const { lang, t } = useI18n();
  const router = useRouter();
  const [method, setMethod] = useState("ideal");
  const [busy, setBusy] = useState(false);
  const amount = formatPrice(order.amountCents / 100, lang);
  const methods = [
    { id: "ideal", name: "iDEAL", icon: Landmark },
    { id: "card", name: t.payCard, icon: CreditCard },
    { id: "paypal", name: "PayPal", icon: Wallet },
    { id: "transfer", name: t.payTransfer, icon: Building2 },
  ];

  async function pay() {
    setBusy(true);
    // Even wachten, zoals bij een echte bank.
    await new Promise((resolve) => setTimeout(resolve, 1200));
    const result = await payDemo(order.id).catch(() => null);
    if (result?.ok) {
      clearDraft();
      window.scrollTo(0, 0);
      router.refresh();
    } else {
      setBusy(false);
      toast.error(t.actionError);
    }
  }

  return (
    <div className="mx-auto max-w-md overflow-hidden rounded-2xl border bg-card">
      <div className="flex items-center justify-between gap-3 border-b px-6 py-4">
        <p className="flex items-center gap-2 text-sm font-semibold"><Lock aria-hidden className="size-4 text-navy" />Mollie</p>
        <Badge variant="secondary">{t.payTestMode}</Badge>
      </div>
      <div className="p-6">
        <p className="text-sm text-muted-foreground">Kropka.nl · {localize(getPlan(order.plan).name, lang)}</p>
        <p className="mt-1 text-[32px] leading-tight font-extrabold tracking-tight text-navy tabular-nums">{amount}</p>
        <p className="mt-1 text-sm wrap-anywhere">{order.title}</p>
        <fieldset disabled={busy} className="mt-6 grid gap-2">
          <legend className="mb-3 font-bold">{t.payMethod}</legend>
          {methods.map(({ id, name, icon: MethodIcon }) => (
            <label key={id} className="flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border px-4 hover:border-navy has-checked:border-navy">
              <input type="radio" name="method" value={id} checked={method === id} onChange={() => setMethod(id)} className="size-4 accent-navy" />
              <span className="flex-1 font-semibold">{name}</span>
              <MethodIcon aria-hidden className="size-5 text-navy" />
            </label>
          ))}
        </fieldset>
        <Button className="mt-6 w-full" onClick={pay} disabled={busy}>
          {busy ? <><LoaderCircle aria-hidden className="animate-spin" />{t.payBusy}</> : `${t.pay} ${amount}`}
        </Button>
        <ButtonLink href={`/${lang}/dodaj`} variant="outline" className="mt-2 w-full">{t.back}</ButtonLink>
        <p className="mt-4 text-center text-[13px] text-muted-foreground">{t.simulation}</p>
      </div>
    </div>
  );
}
