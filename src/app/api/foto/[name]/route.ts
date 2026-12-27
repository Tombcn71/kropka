import { readImage } from "@/lib/images";

/** Toont een foto uit de privé-opslag. De naam is willekeurig en dus niet te raden. */
export async function GET(_request: Request, { params }: RouteContext<"/api/foto/[name]">) {
  const image = await readImage((await params).name).catch((error) => {
    console.error("Foto laden mislukt", error);
    return null;
  });
  if (!image) return new Response(null, { status: 404 });
  return new Response(image, {
    headers: {
      "content-type": "image/jpeg",
      "x-content-type-options": "nosniff",
      "cache-control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
