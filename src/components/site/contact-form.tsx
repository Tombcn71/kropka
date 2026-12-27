"use client";

import { useId, useState, useTransition, type FormEvent } from "react";
import { toast } from "sonner";

import { sendContact } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Item } from "@/data/content";
import { useI18n } from "@/i18n/client";
import { localize } from "@/i18n/config";
import { isEmail, limits } from "@/lib/validate";

export function ContactForm({ item, onSent, onCancel }: { item: Item; onSent: () => void; onCancel: () => void }) {
  const { lang, t } = useI18n();
  const id = useId();
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const input = { name: value("name"), email: value("email"), message: value("message") };
    if (!input.name || !input.message || !isEmail(input.email)) {
      setError(t.formIncomplete);
      return;
    }
    setError("");
    startTransition(async () => {
      const result = await sendContact({
        ...input, lang, itemId: item.id, itemTitle: localize(item.title, lang),
      }).catch(() => ({ ok: false }));
      if (result.ok) {
        toast.success(t.contactSent);
        onSent();
      } else {
        setError(t.actionError);
      }
    });
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <div className="space-y-2">
        <Label htmlFor={`${id}-name`}>{t.yourName} *</Label>
        <Input id={`${id}-name`} name="name" autoComplete="name" maxLength={limits.name} autoFocus />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${id}-email`}>{t.yourEmail} *</Label>
        <Input id={`${id}-email`} name="email" type="email" autoComplete="email" maxLength={limits.email} />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${id}-message`}>{t.yourMessage} *</Label>
        <Textarea id={`${id}-message`} name="message" rows={4} maxLength={limits.message} />
      </div>
      {error && <p role="alert" className="text-sm font-semibold text-destructive">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={pending}>{t.sendMessage}</Button>
        <Button type="button" variant="outline" onClick={onCancel}>{t.cancel}</Button>
      </div>
    </form>
  );
}
