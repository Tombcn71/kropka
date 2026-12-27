"use client";

import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/client";
import { resizeImage } from "@/lib/resize-image";

export function ImageField({ image, onChange }: { image?: File; onChange: (image?: File) => void }) {
  const { t } = useI18n();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const preview = useMemo(() => image && URL.createObjectURL(image), [image]);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  async function choose(file?: File) {
    if (!file) return;
    setBusy(true);
    try {
      onChange(await resizeImage(file));
    } catch {
      toast.error(t.imageError);
    }
    setBusy(false);
  }

  return (
    <div className="space-y-2 sm:col-span-2">
      <p id="file-label" className="text-sm font-medium">{t.fieldFile}</p>
      {preview && (
        <Image src={preview} alt={t.fieldFile} width={640} height={400} unoptimized className="max-h-64 w-auto max-w-full rounded-xl border object-contain" />
      )}
      <input
        ref={input}
        type="file"
        accept="image/*"
        aria-labelledby="file-label"
        className="hidden"
        onChange={(event) => {
          void choose(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" disabled={busy} aria-describedby="file-note" onClick={() => input.current?.click()}>
          <ImagePlus aria-hidden />{image ? t.imageReplace : t.imageChoose}
        </Button>
        {image && (
          <Button type="button" variant="outline" onClick={() => onChange(undefined)}><X aria-hidden />{t.remove}</Button>
        )}
      </div>
      <p id="file-note" className="text-sm text-muted-foreground">{t.fileNote}</p>
    </div>
  );
}
