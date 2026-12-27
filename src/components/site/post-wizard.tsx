"use client";

import { CircleAlert } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getPlan, plans } from "@/data/plans";
import { useI18n } from "@/i18n/client";
import { localize } from "@/i18n/config";
import { formatPrice } from "@/i18n/format";
import type { CategoryId } from "@/i18n/pl";
import { addAd } from "@/lib/ads-store";
import { emptyDraft, updateDraft, useDraft, type DraftForm } from "@/lib/draft-store";
import { cn } from "@/lib/utils";
import { isEmail, isWebUrl } from "@/lib/validate";

import { Arrow, ButtonLink } from "./layout-parts";
import { OptionSelect } from "./option-select";

const formCategories: CategoryId[] = ["jobs", "property", "sale", "services", "business", "education", "events"];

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
  const { step, plan: planId, form } = useDraft();
  const [errors, setErrors] = useState<Errors>({});
  const [accepted, setAccepted] = useState(false);
  const [published, setPublished] = useState(false);
  const plan = getPlan(planId);
  const total = formatPrice(plan.price, lang);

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
    // Het e-mailadres bewaren we niet zolang er geen server achter zit.
    const saved = addAd({
      plan: planId,
      category: form.category,
      title: form.title.trim(),
      city: form.city.trim(),
      name: form.name.trim(),
      url: form.url.trim(),
      desc: form.desc.trim(),
    });
    if (!saved) {
      toast.error(t.saveError);
      return;
    }
    updateDraft(emptyDraft);
    setPublished(true);
    window.scrollTo(0, 0);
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

  if (published) {
    return (
      <div role="status" className="max-w-xl space-y-4 rounded-xl bg-muted p-6">
        <h2>{t.doneTitle}</h2>
        <p className="text-muted-foreground">{t.doneText}</p>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href={`/${lang}/ogloszenia`}>{t.viewAds}</ButtonLink>
          <ButtonLink href={`/${lang}/panel`} variant="outline">{t.navAccount}</ButtonLink>
        </div>
      </div>
    );
  }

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
                      {option.price ? formatPrice(option.price, lang) : t.free} · {option.days} {t.days}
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
            {input("title", `${t.fieldTitle} *`, { maxLength: 120 })}
            {input("city", `${t.city} *`, { maxLength: 80 })}
            <Field id="category" label={t.category}>
              <OptionSelect
                id="category"
                value={form.category}
                onChange={(category) => change({ category })}
                className="w-full"
                options={formCategories.map((id) => ({ value: id, label: t.categories[id] }))}
              />
            </Field>
            {input("name", `${t.fieldName} *`, { maxLength: 120 })}
            {input("email", `${t.fieldEmail} *`, { type: "email", autoComplete: "email" })}
            {input("url", t.fieldUrl, { type: "url", placeholder: "https://" })}
            <Field id="desc" label={`${t.fieldDesc} *`} error={errors.desc} className="sm:col-span-2">
              <Textarea
                id="desc"
                rows={6}
                maxLength={3000}
                value={form.desc}
                onChange={(event) => change({ desc: event.target.value })}
                aria-invalid={Boolean(errors.desc)}
                aria-describedby={errors.desc ? "desc-error" : undefined}
              />
            </Field>
            <Field id="file" label={t.fieldFile} className="sm:col-span-2">
              <Input id="file" type="file" accept="image/*" aria-describedby="file-note" className="py-2" onChange={() => toast(t.fileDemo)} />
              <p id="file-note" className="text-sm text-muted-foreground">{t.fileNote}</p>
            </Field>
            <div className="flex gap-2 sm:col-span-2">
              <Button type="button" variant="outline" onClick={() => goTo(1)}>{t.back}</Button>
              <Button type="submit">{t.next}<Arrow /></Button>
            </div>
          </form>
        )}

        {step === 3 && (
          <>
            <dl className="divide-y rounded-xl border px-5">
              {[
                [t.plan, localize(plan.name, lang)],
                [t.fieldTitle, form.title],
                [t.category, t.categories[form.category]],
                [t.city, form.city],
                [t.fieldName, form.name],
                [t.fieldEmail, form.email],
                [t.period, `${plan.days} ${t.days}`],
                [t.total, total],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-6 py-3">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-right font-bold wrap-anywhere">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-muted-foreground">{t.simulation}</p>
            <Label className="my-6 flex items-center gap-3">
              <Checkbox checked={accepted} onCheckedChange={setAccepted} />
              {t.terms}
            </Label>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => goTo(2)}>{t.edit}</Button>
              <Button onClick={publish}>{plan.price ? t.buyDemo : t.publishFree}</Button>
            </div>
          </>
        )}
      </div>

      <aside className="h-fit rounded-xl bg-muted p-6">
        <h2 className="text-lg">{t.order}</h2>
        <p className="mt-3 font-semibold">{localize(plan.name, lang)}</p>
        <p className="mt-1 text-[32px] leading-tight font-extrabold tracking-tight text-navy tabular-nums">{total}</p>
        <p className="mt-1 text-sm text-muted-foreground">{t.period}: {plan.days} {t.days}</p>
        <p className="mt-4 text-[13px] text-muted-foreground">{t.orderNote}</p>
      </aside>
    </div>
  );
}
