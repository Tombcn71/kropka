"use client";

import { CircleAlert } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { createAd } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getPlan, plans, type Place } from "@/data/plans";
import { useI18n } from "@/i18n/client";
import { localize } from "@/i18n/config";
import { formatPrice } from "@/i18n/format";
import { categoriesFor, type DraftForm } from "@/lib/ad-form";
import { clearDraft, startWithPlan, updateDraft, useDraft } from "@/lib/draft-store";
import { cn } from "@/lib/utils";
import { isEmail, isWebUrl, limits } from "@/lib/validate";

import { ImageField } from "./image-field";
import { Arrow } from "./layout-parts";
import { OptionSelect } from "./option-select";
import { OrderDone } from "./order-done";
import { TestBadge } from "./run-time";

type Errors = Partial<Record<keyof DraftForm, string>>;

function Field({ id, label, error, className, children }: {
  id: string; label: string; error?: string; className?: string; children: ReactNode;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="flex items-center gap-1.5 text-sm font-semibold text-destructive">
          <CircleAlert aria-hidden className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function PostWizard() {
  const { lang, t } = useI18n();
  const router = useRouter();
  const { step, plan: planId, form, image } = useDraft();
  const [errors, setErrors] = useState<Errors>({});
  const [accepted, setAccepted] = useState(false);
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const [published, setPublished] = useState<Place>();
  const plan = getPlan(planId);
  const isFirm = plan.place === "firms";
  const categories = categoriesFor(plan);
  const category = categories.includes(form.category) ? form.category : categories[0];
  const titleLabel = isFirm ? t.fieldCompany : t.fieldTitle;
  const total = formatPrice(plan.price, lang);

  // Pakketkeuze uit de link (zie PlanLink); daarna weghalen, zodat herladen de keuze niet terugzet.
  useEffect(() => {
    const [id, start] = window.location.hash.slice(1).split(":");
    const linked = plans.find((option) => option.id === id);
    if (!linked) return;
    startWithPlan(linked.id, start === "2" ? 2 : 1);
    window.history.replaceState(window.history.state, "", window.location.pathname);
  }, []);

  const change = (field: Partial<DraftForm>) => updateDraft({ form: { ...form, ...field } });

  function goTo(next: 1 | 2 | 3) {
    updateDraft({ step: next });
    window.scrollTo(0, 0);
  }

  function checkForm(event: FormEvent) {
    event.preventDefault();
    const found: Errors = {};
    for (const key of ["title", "city", "name", "email", "desc"] as const) {
      if (!form[key].trim()) found[key] = t.required;
    }
    if (!found.email && !isEmail(form.email)) found.email = t.invalidEmail;
    if (form.url.trim() && !isWebUrl(form.url.trim())) found.url = t.invalidUrl;
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) document.getElementById(first)?.focus();
    else goTo(3);
  }

  function publish() {
    if (!accepted) {
      toast.error(t.termsError);
      return;
    }
    startTransition(async () => {
      const result = await createAd({ ...form, category, plan: planId, image }).catch(() => null);
      if (!result?.ok) {
        toast.error(result?.reason === "image" ? t.imageError : t.actionError);
        return;
      }
      if (result.payId) {
        router.push(`/${lang}/betalen?id=${result.payId}`);
        return;
      }
      clearDraft();
      setPublished(plan.place);
      window.scrollTo(0, 0);
    });
  }

  const input = (key: "title" | "city" | "name" | "email" | "url", label: string, props = {}) => (
    <Field id={key} label={label} error={errors[key]}>
      <Input
        id={key}
        value={form[key]}
        onChange={(event) => change({ [key]: event.target.value })}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `${key}-error` : undefined}
        {...props}
      />
    </Field>
  );

  if (published) return <OrderDone place={published} />;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="min-w-0">
        <ol className="mb-6 grid grid-cols-3 gap-1.5 text-[13px] font-semibold">
          {[t.step1, t.step2, t.step3].map((name, i) => (
            <li
              key={name}
              aria-current={step === i + 1 ? "step" : undefined}
              className={cn(
                "border-t-6 pt-3 text-muted-foreground",
                step >= i + 1 && "border-navy",
                step === i + 1 && "text-foreground",
              )}
            >
              {i + 1}. {name}
            </li>
          ))}
        </ol>

        <h2 className="mb-5">{[t.step1Title, t.step2Title, t.step3Title][step - 1]}</h2>

        {step === 1 && (
          <>
            <fieldset className="grid gap-3 sm:grid-cols-2">
              <legend className="sr-only">{t.choosePlan}</legend>
              {plans.map((option) => (
                <label
                  key={option.id}
                  className="flex cursor-pointer gap-3 rounded-xl border p-5 hover:border-navy has-checked:border-navy"
                >
                  <input
                    type="radio"
                    name="plan"
                    value={option.id}
                    checked={option.id === planId}
                    onChange={() => updateDraft({ plan: option.id })}
                    className="mt-1 size-4 shrink-0 accent-navy"
                  />
                  <span className="space-y-1">
                    <span className="block font-bold">{localize(option.name, lang)}</span>
                    <span className="block text-sm text-muted-foreground">{localize(option.desc, lang)}</span>
                    <span className="block text-sm font-semibold text-navy tabular-nums">
                      {option.price ? formatPrice(option.price, lang) : t.free} · {option.days} {t.days} <TestBadge />
                    </span>
                  </span>
                </label>
              ))}
            </fieldset>
            <Button className="mt-8" onClick={() => goTo(2)}>{t.next}<Arrow /></Button>
          </>
        )}

        {step === 2 && (
          <form onSubmit={checkForm} noValidate className="grid gap-5 rounded-xl border p-5 sm:grid-cols-2 md:p-6">
            {input("title", `${titleLabel} *`, { maxLength: limits.title })}
            {input("city", `${t.city} *`, { maxLength: limits.city })}
            <Field id="category" label={t.category}>
              <OptionSelect
                id="category"
                value={category}
                onChange={(category) => change({ category })}
                className="w-full"
                options={categories.map((id) => ({ value: id, label: t.categories[id] }))}
              />
            </Field>
            {input("name", `${isFirm ? t.fieldContact : t.fieldName} *`, { maxLength: limits.title })}
            {input("email", `${t.fieldEmail} *`, { type: "email", autoComplete: "email", maxLength: limits.email })}
            {input("url", t.fieldUrl, { type: "url", placeholder: "https://", maxLength: limits.url })}
            <Field id="desc" label={`${t.fieldDesc} *`} error={errors.desc} className="sm:col-span-2">
              <Textarea
                id="desc"
                rows={6}
                maxLength={limits.desc}
                value={form.desc}
                onChange={(event) => change({ desc: event.target.value })}
                aria-invalid={Boolean(errors.desc)}
                aria-describedby={errors.desc ? "desc-error" : undefined}
              />
            </Field>
            <ImageField
              image={image}
              onChange={(next) => updateDraft({ image: next })}
              onBusyChange={setUploading}
            />
            <div className="flex gap-2 sm:col-span-2">
              <Button type="button" variant="outline" onClick={() => goTo(1)}>{t.back}</Button>
              <Button type="submit" disabled={uploading}>{t.next}<Arrow /></Button>
            </div>
          </form>
        )}

        {step === 3 && (
          <>
            <dl className="divide-y rounded-xl border px-5">
              {[
                [t.plan, localize(plan.name, lang)],
                [titleLabel, form.title],
                [t.category, t.categories[category]],
                [t.city, form.city],
                [isFirm ? t.fieldContact : t.fieldName, form.name],
                [t.fieldEmail, form.email],
                [t.period, <>{plan.days} {t.days} <TestBadge /></>],
                [t.total, total],
              ].map(([label, value]) => (
                <div key={String(label)} className="flex justify-between gap-6 py-3">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-right font-bold wrap-anywhere">{value}</dd>
                </div>
              ))}
            </dl>
            {image && <Image src={image} alt={form.title} width={640} height={400} className="mt-4 max-h-56 w-auto max-w-full rounded-xl border object-contain" />}
            <p className="mt-4 text-sm text-muted-foreground">{t.simulation}</p>
            <Label className="my-6 flex items-center gap-3">
              <Checkbox checked={accepted} onCheckedChange={setAccepted} />
              {t.terms}
            </Label>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => goTo(2)}>{t.edit}</Button>
              <Button onClick={publish} disabled={pending}>{plan.price ? <>{t.toPayment}<Arrow /></> : t.publishFree}</Button>
            </div>
          </>
        )}
      </div>

      <aside className="h-fit rounded-xl bg-muted p-6">
        <h2 className="text-lg">{t.order}</h2>
        <p className="mt-3 font-semibold">{localize(plan.name, lang)}</p>
        <p className="mt-1 text-[32px] leading-tight font-extrabold tracking-tight text-navy tabular-nums">{total}</p>
        <p className="mt-1 text-sm text-muted-foreground">{t.period}: {plan.days} {t.days} <TestBadge /></p>
        <p className="mt-4 text-[13px] text-muted-foreground">{t.orderNote}</p>
      </aside>
    </div>
  );
}
