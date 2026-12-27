import "server-only";

import { del, put } from "@vercel/blob";

const maxBytes = 3_500_000;

/** De browser stuurt altijd een verkleinde JPEG; al het andere weigeren we, op basis van de inhoud zelf. */
export async function isAllowedImage(file: unknown): Promise<File | null> {
  if (!(file instanceof File) || file.size === 0 || file.size > maxBytes) return null;
  const [a, b, c] = new Uint8Array(await file.slice(0, 3).arrayBuffer());
  return a === 0xff && b === 0xd8 && c === 0xff ? file : null;
}

export async function storeImage(file: File) {
  const { url } = await put("advertenties/foto.jpg", file, {
    access: "public", addRandomSuffix: true, contentType: "image/jpeg",
  });
  return url;
}

/** Opruimen mag de rest nooit laten mislukken. */
export async function removeImage(url: string | null | undefined) {
  if (url) await del(url).catch((error) => console.error("Foto verwijderen mislukt", error));
}
