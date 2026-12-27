import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";

import { allowedImageTypes } from "@/lib/images";

/** Geeft de browser toestemming om één foto rechtstreeks naar de opslag te sturen. */
export async function POST(request: Request) {
  try {
    const result = await handleUpload({
      request,
      body: (await request.json()) as HandleUploadBody,
      onBeforeGenerateToken: async (pathname) => {
        if (!/^advertenties\/foto\.(jpg|png|webp|gif|avif)$/.test(pathname)) throw new Error("Ongeldige bestandsnaam");
        return {
          allowedContentTypes: allowedImageTypes,
          maximumSizeInBytes: 50_000_000,
          addRandomSuffix: true,
          validUntil: Date.now() + 15 * 60_000,
        };
      },
    });
    return Response.json(result);
  } catch (error) {
    console.error("Upload voorbereiden mislukt", error);
    return Response.json({ error: "Upload geweigerd" }, { status: 400 });
  }
}
