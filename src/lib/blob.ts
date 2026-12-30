import "server-only";
import { put } from "@vercel/blob";

export const hasBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

const MAX_BYTES = 4 * 1024 * 1024;
const ALLOWED = ["image/png", "image/jpeg", "image/webp", "image/gif", "image/avif"];

/** Uploads an image File from a form to Vercel Blob. Returns null when no file was chosen. */
export async function uploadImage(file: FormDataEntryValue | null, folder: string) {
  if (!file || typeof file === "string" || file.size === 0) return null;
  if (!hasBlob) throw new Error("Uploads need BLOB_READ_WRITE_TOKEN.");
  if (!ALLOWED.includes(file.type)) throw new Error("Upload a PNG, JPG, WEBP, GIF or AVIF image.");
  if (file.size > MAX_BYTES) throw new Error("Images must be under 4 MB.");
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-80) || "image";
  const blob = await put(`${folder}/${safeName}`, file, {
    access: "public",
    addRandomSuffix: true,
    contentType: file.type,
  });
  return blob.url;
}
