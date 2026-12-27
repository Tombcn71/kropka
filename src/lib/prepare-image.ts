const maxSide = 2000;

/** Soorten die elke browser kan tonen; andere bestanden (zoals HEIC) zetten we eerst om. */
export const webImageTypes: Record<string, string> = {
  "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif", "image/avif": "avif",
};

function load(file: Blob) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("De browser kan deze foto niet lezen"));
    };
    image.src = url;
  });
}

async function toJpeg(source: Blob): Promise<File> {
  const image = await load(source);
  try {
    const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Geen canvas beschikbaar");
    context.fillStyle = "white";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
    if (!blob) throw new Error("Foto omzetten mislukt");
    return new File([blob], "foto.jpg", { type: "image/jpeg" });
  } finally {
    URL.revokeObjectURL(image.src);
  }
}

/**
 * Maakt van elke foto een JPEG van hooguit 2000 pixels, in de browser van de bezoeker. Zo gaat ook een
 * iPhone-foto van tientallen MB's snel, en verdwijnt verborgen informatie zoals de locatie.
 */
export async function prepareImage(file: File): Promise<File> {
  try {
    return await toJpeg(file);
  } catch (error) {
    // Lukt verkleinen niet, dan gaat het origineel mee als elke browser dat kan tonen.
    if (file.type in webImageTypes) return file;
    // Chrome, Edge en Firefox lezen geen HEIC van de iPhone. De omzetter is groot en laadt alleen als het nodig is.
    const { heicTo, isHeic } = await import("heic-to");
    if (!(await isHeic(file))) throw error;
    return toJpeg(await heicTo({ blob: file, type: "image/jpeg", quality: 0.92 }));
  }
}
