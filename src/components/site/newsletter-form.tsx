"use client";

import { useTransition, type FormEvent } from "react";
import { toast } from "sonner";

import { subscribe } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/i18n/client";
import { isEmail, limits } from "@/lib/validate";

export function NewsletterForm() {
  const { lang, t } = useI18n();
  const [pending, startTransition] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email"));
    if (!isEmail(email)) {
      toast.error(t.invalidEmail);
      return;
    }
    startTransition(async () => {
      const result = await subscribe({ email, lang }).catch(() => ({ ok: false }));
      if (result.ok) {
        form.reset();
        toast.success(t.subscribed);
      } else {
        toast.error(t.actionError);
      }
    });
  }

  return (
    <form onSubmit={submit} noValidate className="mt-4 space-y-2">
      <Input name="email" type="email" autoComplete="email" maxLength={limits.email} aria-label={t.yourEmail} placeholder={t.yourEmail} />
      <Button type="submit" variant="outline" disabled={pending} className="w-full">{t.subscribe}</Button>
    </form>
  );
}
