import type { LocalImage } from "@/types/theme";

export const imageAccept = "image/png,image/jpeg,image/webp,image/gif,image/avif";
const maxBytes = 1024 * 1024;

export function isLocalImage(value: unknown): value is LocalImage {
  if (!value || typeof value !== "object" || !("name" in value) || !("dataUrl" in value)) return false;
  return typeof value.name === "string" && typeof value.dataUrl === "string"
    && value.dataUrl.length <= 4 * Math.ceil(maxBytes / 3) + 32
    && /^data:image\/(png|jpeg|webp|gif|avif);base64,[A-Za-z0-9+/]+=*$/.test(value.dataUrl);
}

export async function readLocalImage(file: File): Promise<LocalImage> {
  if (!imageAccept.split(",").includes(file.type)) throw new Error("Choose a PNG, JPEG, WebP, GIF, or AVIF image.");
  if (file.size > maxBytes) throw new Error("Choose an image no larger than 1 MiB.");

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    const readingError = () => reject(new Error("This image could not be read."));
    reader.onerror = readingError;
    reader.onabort = readingError;
    reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : readingError();
    reader.readAsDataURL(file);
  });

  const image = new Image();
  image.src = dataUrl;
  try {
    await image.decode();
  } catch {
    throw new Error("This file could not be decoded as an image.");
  }
  return { name: file.name, dataUrl };
}

