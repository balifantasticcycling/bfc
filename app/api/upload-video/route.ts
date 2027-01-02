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

const MAX_VIDEO_SIZE = 100 * 1024 * 1024; // 100 MB

const ALLOWED_VIDEO_TYPES: Record<string, string> = {
  "video/mp4": ".mp4",
  "video/webm": ".webm",
  "video/quicktime": ".mov",
  "video/ogg": ".ogg",
};

const CONTENT_TYPE_BY_EXT: Record<string, string> = {
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".ogg": "video/ogg",
};

const ALLOWED_EXTENSIONS = new Set([".mp4", ".webm", ".mov", ".ogg"]);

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
        { error: "File video tidak ditemukan." },
        { status: 400 }
      );
    }

    let ext = ALLOWED_VIDEO_TYPES[file.type];
    if (!ext) {
      const nameExt = path.extname(file.name || "").toLowerCase();
      if (ALLOWED_EXTENSIONS.has(nameExt)) {
        ext = nameExt;
      }
    }

    if (!ext) {
      return NextResponse.json(
        {
          error:
            "Format video tidak didukung. Gunakan MP4, WebM, MOV, atau OGG.",
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_VIDEO_SIZE) {
      return NextResponse.json(
        { error: "Ukuran video maksimal 100 MB." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filename = `video-${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;

    if (isBlobEnabled()) {
      await put(`uploads/${filename}`, buffer, {
        access: "private",
        contentType: file.type || CONTENT_TYPE_BY_EXT[ext] || "video/mp4",
        addRandomSuffix: false,
      });

      return NextResponse.json({
        ok: true,
        url: `/api/uploads/${filename}`,
        filename,
        size: file.size,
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
      size: file.size,
      storage: "local",
    });
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    console.error("POST /api/upload-video error:", detail);
    return NextResponse.json(
      { error: `Gagal mengunggah file video: ${detail}` },
      { status: 500 }
    );
  }
}
