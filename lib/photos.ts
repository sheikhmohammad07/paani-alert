import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { randomBytes } from "crypto";

/**
 * Fault-photo storage.
 *
 * Uses Cloudinary when `CLOUDINARY_CLOUD_NAME` + `CLOUDINARY_UPLOAD_PRESET`
 * are configured (unsigned upload — no secret needed on the server). Otherwise
 * falls back to a local `.uploads/` directory served by `/api/photos/[name]`,
 * so the app works end-to-end without cloud credentials.
 */

const UPLOAD_DIR = path.join(process.cwd(), ".uploads");
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const MAX_BYTES = 8 * 1024 * 1024;

export type StoredPhoto = {
  url: string;
  source: "cloudinary" | "local";
};

function cloudinaryConfigured(): boolean {
  return Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_UPLOAD_PRESET);
}

/** True when fault photos go to Cloudinary; false means the local `.uploads/` fallback. */
export function photoStorageConfigured(): boolean {
  return cloudinaryConfigured();
}

function extensionFor(mimeType: string): string {
  switch (mimeType) {
    case "image/png":
      return "png";
    case "image/webp":
      return "webp";
    case "image/gif":
      return "gif";
    default:
      return "jpg";
  }
}

/** Persist a reporter/technician photo and return a URL the app can render. */
export async function storePhoto(file: File): Promise<StoredPhoto> {
  if (!ALLOWED_TYPES.has(file.type)) {
    throw new Error("Please attach a JPG, PNG, WebP, or GIF image.");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("That photo is larger than 8 MB. Please compress it and try again.");
  }

  if (cloudinaryConfigured()) {
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("upload_preset", process.env.CLOUDINARY_UPLOAD_PRESET!);
      const res = await fetch(
        `https://api.cloudinary.com/v1.1/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: "POST", body: form }
      );
      if (res.ok) {
        const data = (await res.json()) as { secure_url?: string };
        if (data.secure_url) return { url: data.secure_url, source: "cloudinary" };
      }
    } catch {
      // Cloudinary unreachable — fall through to local storage.
    }
  }

  const name = `${Date.now()}-${randomBytes(6).toString("hex")}.${extensionFor(file.type)}`;
  await mkdir(UPLOAD_DIR, { recursive: true });
  await writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()));
  return { url: `/api/photos/${name}`, source: "local" };
}

export function isLocalPhotoUrl(url: string): boolean {
  return url.startsWith("/api/photos/");
}

/** Base64 payload for the Gemini suggestion call. */
export async function photoAsBase64(
  file: File
): Promise<{ base64: string; mimeType: string }> {
  const bytes = Buffer.from(await file.arrayBuffer());
  return { base64: bytes.toString("base64"), mimeType: file.type };
}
