"use client";

import { ImagePlus, LoaderCircle, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/client";
import { uploadImage } from "@/lib/upload-image";

type Props = { image?: string; onChange: (image?: string) => void; onBusyChange: (busy: boolean) => void };

/** Kiest een foto en uploadt die meteen; `image` is daarna het adres op de site. */
export function ImageField({ image, onChange, onBusyChange }: Props) {
  const { t } = useI18n();
  const input = useRef<HTMLInputElement>(null);
  /** Percentage, of `undefined` als er niets bezig is. */
  const [progress, setProgress] = useState<number>();
  const busy = progress !== undefined;

  async function choose(file?: File) {
    if (!file) return;
    setProgress(0);
    onBusyChange(true);
    try {
      onChange(await uploadImage(file, setProgress));
    } catch (error) {
      console.error("Foto uploaden mislukt", error);
      toast.error(t.imageError);
    }
    setProgress(undefined);
    onBusyChange(false);
  }

  return (
    <div className="space-y-2 sm:col-span-2">
      <p id="file-label" className="text-sm font-medium">{t.fieldFile}</p>
      {image && (
        <Image src={image} alt={t.fieldFile} width={640} height={400} className="max-h-64 w-auto max-w-full rounded-xl border object-contain" />
      )}
      <input
        ref={input}
        type="file"
        accept="image/*,.heic,.heif"
        aria-labelledby="file-label"
        className="hidden"
        onChange={(event) => {
          void choose(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" disabled={busy} aria-describedby="file-note" onClick={() => input.current?.click()}>
          {busy ? <LoaderCircle aria-hidden className="animate-spin" /> : <ImagePlus aria-hidden />}
          {busy ? `${t.imageUploading} ${progress}%` : image ? t.imageReplace : t.imageChoose}
        </Button>
        {image && !busy && (
          <Button type="button" variant="outline" onClick={() => onChange(undefined)}><X aria-hidden />{t.remove}</Button>
        )}
      </div>
      <p id="file-note" className="text-sm text-muted-foreground">{t.fileNote}</p>
    </div>
  );
}
