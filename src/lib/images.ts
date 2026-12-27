import "server-only";

import { del, get, put } from "@vercel/blob";

const maxBytes = 3_500_000;

/** De browser stuurt altijd een verkleinde JPEG; al het andere weigeren we, op basis van de inhoud zelf. */
export async function isAllowedImage(file: unknown): Promise<File | null> {
  if (!(file instanceof File) || file.size === 0 || file.size > maxBytes) return null;
  const [a, b, c] = new Uint8Array(await file.slice(0, 3).arrayBuffer());
  return a === 0xff && b === 0xd8 && c === 0xff ? file : null;
}

// De Blob-opslag is privé: de site haalt foto's zelf op via /api/foto.
const folder = "advertenties/";
const route = "/api/foto/";

/** Geeft het adres terug waarop de site de foto toont. */
export async function storeImage(file: File) {
  const { pathname } = await put(`${folder}foto.jpg`, file, {
    access: "private", addRandomSuffix: true, contentType: "image/jpeg",
  });
  return route + pathname.slice(folder.length);
}

export async function readImage(name: string) {
  if (!/^[\w-]+\.jpg$/.test(name)) return null;
  const result = await get(folder + name, { access: "private", useCache: false });
  return result?.stream ?? null;
}

/** Opruimen mag de rest nooit laten mislukken. */
export async function removeImages(urls: (string | null | undefined)[]) {
  const paths = urls.filter((url) => url != null).map((url) => folder + url.slice(route.length));
  if (paths.length === 0) return;
  await del(paths).catch((error) => console.error("Foto verwijderen mislukt", error));
}
