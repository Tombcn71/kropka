"use client";

import { RotateCcw } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { resetDemo } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { useI18n } from "@/i18n/client";
import { clearDraft } from "@/lib/draft-store";

/** Zet de demo terug naar het begin. */
export function ResetButton() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  const reset = () =>
    startTransition(async () => {
      const result = await resetDemo().catch(() => null);
      if (!result?.ok) {
        toast.error(t.actionError);
        return;
      }
      clearDraft();
      setOpen(false);
      toast.success(t.resetDone);
    });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" />}><RotateCcw aria-hidden />{t.reset}</DialogTrigger>
      <DialogContent showCloseButton={false} className="p-6">
        <DialogTitle className="text-[22px] font-bold">{t.resetTitle}</DialogTitle>
        <DialogDescription>{t.resetText}</DialogDescription>
        <div className="flex flex-wrap gap-2">
          <DialogClose render={<Button variant="outline" />}>{t.cancel}</DialogClose>
          <Button variant="destructive" disabled={pending} onClick={reset}>{t.resetConfirm}</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
