import { upload } from "@vercel/blob/client";

import { prepareImage, webImageTypes } from "./prepare-image";

/** Stuurt de foto rechtstreeks van de browser naar de opslag, zodat de limiet van de server niet geldt. */
export async function uploadImage(original: File, onProgress: (percentage: number) => void) {
  const file = await prepareImage(original);
  const { pathname } = await upload(`advertenties/foto.${webImageTypes[file.type]}`, file, {
    access: "private",
    contentType: file.type,
    handleUploadUrl: "/api/foto/upload",
    multipart: file.size > 5_000_000,
    onUploadProgress: ({ percentage }) => onProgress(Math.round(percentage)),
  });
  return `/api/foto/${pathname.split("/").pop()}`;
}
