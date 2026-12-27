import "server-only";

import { del, get, head, list } from "@vercel/blob";

// De Blob-opslag is privé: de site haalt foto's zelf op via /api/foto.
const folder = "advertenties/";
const route = "/api/foto/";
const validName = /^foto-[\w-]+\.(jpg|png|webp|gif|avif)$/;

export const allowedImageTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];

/** Klopt het adres dat de browser na het uploaden meestuurt, en bestaat de foto echt? */
export async function isUploadedImage(url: string) {
  const name = url.startsWith(route) ? url.slice(route.length) : "";
  if (!validName.test(name)) return false;
  const blob = await head(folder + name).catch(() => null);
  return blob !== null && allowedImageTypes.includes(blob.contentType);
}

export async function readImage(name: string) {
  if (!validName.test(name)) return null;
  const result = await get(folder + name, { access: "private", useCache: false });
  if (result?.statusCode !== 200 || !allowedImageTypes.includes(result.blob.contentType)) return null;
  return { stream: result.stream, type: result.blob.contentType };
}

/** Opruimen mag de rest nooit laten mislukken. */
export async function removeImage(url: string | null | undefined) {
  if (!url?.startsWith(route)) return; // Voorbeeldfoto's horen bij de site zelf.
  await del(folder + url.slice(route.length)).catch((error) => console.error("Foto verwijderen mislukt", error));
}

/** Wist alle foto's, ook van advertenties die nooit zijn afgemaakt. */
export async function removeAllImages() {
  try {
    let cursor: string | undefined;
    do {
      const page = await list({ prefix: folder, cursor });
      if (page.blobs.length > 0) await del(page.blobs.map(({ pathname }) => pathname));
      cursor = page.cursor;
    } while (cursor);
  } catch (error) {
    console.error("Foto's wissen mislukt", error);
  }
}
