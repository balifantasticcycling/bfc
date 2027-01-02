export type WebpConversionResult = {
  file: File;
  converted: boolean;
  originalSize: number;
  finalSize: number;
  dimensions?: { width: number; height: number };
};

const CONVERTIBLE_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

const MAX_DIMENSION = 1920;
const WEBP_QUALITY = 0.85;

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Automatically converts JPEG/PNG/WebP images to optimized WebP in the browser
 * using HTML5 Canvas (keeps SVG, ICO, and GIF untouched).
 */
export async function convertImageToWebp(
  file: File
): Promise<WebpConversionResult> {
  const lowerName = file.name.toLowerCase();
  const isSkippedExt =
    lowerName.endsWith(".svg") ||
    lowerName.endsWith(".ico") ||
    lowerName.endsWith(".gif");

  if (!CONVERTIBLE_TYPES.has(file.type) || isSkippedExt) {
    return {
      file,
      converted: false,
      originalSize: file.size,
      finalSize: file.size,
    };
  }

  const objectUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new window.Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("Failed to load image"));
      element.src = objectUrl;
    });

    const srcWidth = img.naturalWidth;
    const srcHeight = img.naturalHeight;

    let targetWidth = srcWidth;
    let targetHeight = srcHeight;

    if (srcWidth > MAX_DIMENSION || srcHeight > MAX_DIMENSION) {
      const scale = Math.min(
        MAX_DIMENSION / srcWidth,
        MAX_DIMENSION / srcHeight
      );
      targetWidth = Math.max(1, Math.round(srcWidth * scale));
      targetHeight = Math.max(1, Math.round(srcHeight * scale));
    }

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return {
        file,
        converted: false,
        originalSize: file.size,
        finalSize: file.size,
        dimensions: { width: srcWidth, height: srcHeight },
      };
    }

    // Preserve alpha transparency for PNG logos/favicons
    ctx.clearRect(0, 0, targetWidth, targetHeight);
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, "image/webp", WEBP_QUALITY);
    });

    // Fallback if browser doesn't support WebP canvas encoding
    if (!blob || blob.type !== "image/webp") {
      return {
        file,
        converted: false,
        originalSize: file.size,
        finalSize: file.size,
        dimensions: { width: targetWidth, height: targetHeight },
      };
    }

    // If the original was already a smaller WebP and wasn't resized, keep it
    if (
      file.type === "image/webp" &&
      blob.size >= file.size &&
      targetWidth === srcWidth &&
      targetHeight === srcHeight
    ) {
      return {
        file,
        converted: false,
        originalSize: file.size,
        finalSize: file.size,
        dimensions: { width: srcWidth, height: srcHeight },
      };
    }

    const baseName = file.name.replace(/\.[^.]+$/, "") || "image";
    const webpFile = new File([blob], `${baseName}.webp`, {
      type: "image/webp",
      lastModified: Date.now(),
    });

    return {
      file: webpFile,
      converted: true,
      originalSize: file.size,
      finalSize: webpFile.size,
      dimensions: { width: targetWidth, height: targetHeight },
    };
  } catch {
    return {
      file,
      converted: false,
      originalSize: file.size,
      finalSize: file.size,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
