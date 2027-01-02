import { put } from "@vercel/blob";
import crypto from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { getSessionFromCookies } from "@/lib/auth";
import {
  UPLOADS_DIR,
  VERCEL_BLOB_MISSING_MESSAGE,
  isBlobEnabled,
  isVercelReadOnlyWithoutBlob,
} from "@/lib/settingsStore";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/svg+xml": ".svg",
  "image/x-icon": ".ico",
  "image/vnd.microsoft.icon": ".ico",
};

const CONTENT_TYPE_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

export async function POST(request: Request) {
  const session = getSessionFromCookies();
  if (!session) {
    return NextResponse.json(
      { error: "Akses ditolak. Silakan login sebagai admin." },
      { status: 401 }
    );
  }

  if (isVercelReadOnlyWithoutBlob()) {
    return NextResponse.json(
      { error: VERCEL_BLOB_MISSING_MESSAGE },
      { status: 503 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File gambar tidak ditemukan." },
        { status: 400 }
      );
    }

    let ext = ALLOWED_TYPES[file.type];
    if (!ext && file.name.toLowerCase().endsWith(".ico")) {
      ext = ".ico";
    }
    if (!ext) {
      return NextResponse.json(
        {
          error:
            "Format file tidak didukung. Gunakan JPG, PNG, WebP, GIF, SVG, atau ICO.",
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Ukuran file maksimal 5 MB." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filename = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;

    if (isBlobEnabled()) {
      await put(`uploads/${filename}`, buffer, {
        access: "private",
        contentType: file.type || CONTENT_TYPE_BY_EXT[ext] || "image/jpeg",
        addRandomSuffix: false,
      });

      return NextResponse.json({
        ok: true,
        url: `/api/uploads/${filename}`,
        filename,
        storage: "vercel-blob-private",
      });
    }

    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    const fullPath = path.join(UPLOADS_DIR, filename);
    await fs.writeFile(fullPath, buffer);

    return NextResponse.json({
      ok: true,
      url: `/api/uploads/${filename}`,
      filename,
      storage: "local",
    });
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    console.error("POST /api/upload error:", detail);
    return NextResponse.json(
      { error: `Gagal mengunggah file gambar: ${detail}` },
      { status: 500 }
    );
  }
}
