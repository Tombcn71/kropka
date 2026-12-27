"use client";

import type { FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/i18n/client";
import { isEmail } from "@/lib/validate";

export function NewsletterForm() {
  const { t } = useI18n();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!isEmail(String(new FormData(form).get("email")))) {
      toast.error(t.invalidEmail);
      return;
    }
    form.reset();
    toast(t.subscribeDemo);
  }

  return (
    <form onSubmit={submit} noValidate className="mt-4 space-y-2">
      <Input name="email" type="email" autoComplete="email" aria-label={t.yourEmail} placeholder={t.yourEmail} />
      <Button type="submit" variant="outline" className="w-full">{t.subscribe}</Button>
    </form>
  );
}
