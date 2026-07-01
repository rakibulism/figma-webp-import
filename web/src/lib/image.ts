export type Target = "webp" | "png" | "jpg" | "jpeg";

export const TARGETS: { value: Target; label: string; note: string }[] = [
  { value: "png", label: "PNG", note: "Lossless · keeps transparency" },
  { value: "jpg", label: "JPG", note: "Small · no transparency" },
  { value: "jpeg", label: "JPEG", note: "Same as JPG · .jpeg" },
  { value: "webp", label: "WebP", note: "Smallest · modern" },
];

export function targetMime(t: Target): string {
  if (t === "png") return "image/png";
  if (t === "webp") return "image/webp";
  return "image/jpeg"; // jpg + jpeg
}

export function hasAlpha(t: Target): boolean {
  return t === "png" || t === "webp";
}

export function baseName(name: string): string {
  return name.replace(/\.[^.]+$/, "");
}

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(2)} MB`;
}

async function decode(file: Blob): Promise<ImageBitmap | HTMLImageElement> {
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(file);
    } catch {
      /* fall through */
    }
  }
  const url = URL.createObjectURL(file);
  try {
    return await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Could not decode this image"));
      img.src = url;
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function convertImage(
  file: Blob,
  target: Target,
  quality = 0.92,
): Promise<{ blob: Blob; width: number; height: number }> {
  const src = await decode(file);
  const width = (src as ImageBitmap).width || (src as HTMLImageElement).naturalWidth;
  const height = (src as ImageBitmap).height || (src as HTMLImageElement).naturalHeight;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported in this browser");

  if (!hasAlpha(target)) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(src as CanvasImageSource, 0, 0);

  const mime = targetMime(target);
  const q = target === "png" ? undefined : quality;
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Encoding failed"))), mime, q);
  });
  return { blob, width, height };
}
