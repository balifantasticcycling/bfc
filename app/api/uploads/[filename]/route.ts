import { get, head } from "@vercel/blob";
import { createReadStream, promises as fs } from "fs";
import path from "path";
import { Readable } from "stream";
import { NextResponse } from "next/server";
import { UPLOADS_DIR, isBlobEnabled } from "@/lib/settingsStore";

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".ogg": "video/ogg",
};

const SAFE_FILENAME_RE = /^[a-zA-Z0-9._-]+$/;

function validateFilename(filename: string) {
  if (!filename || !SAFE_FILENAME_RE.test(filename) || filename.includes("..")) {
    return {
      error: NextResponse.json({ error: "Invalid filename" }, { status: 400 }),
    };
  }

  const ext = path.extname(filename).toLowerCase();
  const contentType = MIME_BY_EXT[ext];
  if (!contentType) {
    return {
      error: NextResponse.json(
        { error: "Unsupported file type" },
        { status: 400 }
      ),
    };
  }

  const fullPath = path.join(UPLOADS_DIR, filename);
  const resolved = path.resolve(fullPath);
  if (!resolved.startsWith(path.resolve(UPLOADS_DIR))) {
    return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  }

  return {
    resolved,
    contentType,
    isVideo: contentType.startsWith("video/"),
    blobPath: `uploads/${filename}`,
  };
}

async function getLocalStat(resolved: string) {
  try {
    const stat = await fs.stat(resolved);
    return stat.isFile() ? stat : null;
  } catch {
    return null;
  }
}

export async function HEAD(
  _request: Request,
  { params }: { params: { filename: string } }
) {
  const checked = validateFilename(params.filename);
  if ("error" in checked) return checked.error;

  const stat = await getLocalStat(checked.resolved);
  if (stat) {
    return new NextResponse(null, {
      status: 200,
      headers: {
        "Content-Type": checked.contentType,
        "Content-Length": String(stat.size),
        "Accept-Ranges": "bytes",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  if (isBlobEnabled()) {
    try {
      const info = await head(checked.blobPath);
      return new NextResponse(null, {
        status: 200,
        headers: {
          "Content-Type": info.contentType || checked.contentType,
          "Content-Length": String(info.size),
          "Accept-Ranges": "bytes",
          "Cache-Control": "public, max-age=31536000, immutable",
          "X-Content-Type-Options": "nosniff",
        },
      });
    } catch {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }
  }

  return NextResponse.json({ error: "File not found" }, { status: 404 });
}

export async function GET(
  request: Request,
  { params }: { params: { filename: string } }
) {
  const checked = validateFilename(params.filename);
  if ("error" in checked) return checked.error;

  const { resolved, contentType, isVideo, blobPath } = checked;
  const rangeHeader = request.headers.get("range");

  // 1. Check local filesystem first (covers local/cPanel uploads and repo-bundled files)
  const stat = await getLocalStat(resolved);
  if (stat) {
    const totalSize = stat.size;

    if (isVideo && rangeHeader) {
      const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
      if (match) {
        const start = match[1] ? parseInt(match[1], 10) : 0;
        const end = match[2]
          ? Math.min(parseInt(match[2], 10), totalSize - 1)
          : totalSize - 1;

        if (
          Number.isNaN(start) ||
          Number.isNaN(end) ||
          start > end ||
          start >= totalSize
        ) {
          return new NextResponse(null, {
            status: 416,
            headers: { "Content-Range": `bytes */${totalSize}` },
          });
        }

        const chunkSize = end - start + 1;
        const nodeStream = createReadStream(resolved, { start, end });
        const webStream = Readable.toWeb(nodeStream) as ReadableStream;

        return new NextResponse(webStream, {
          status: 206,
          headers: {
            "Content-Type": contentType,
            "Content-Length": String(chunkSize),
            "Content-Range": `bytes ${start}-${end}/${totalSize}`,
            "Accept-Ranges": "bytes",
            "Cache-Control": "public, max-age=31536000, immutable",
            "X-Content-Type-Options": "nosniff",
          },
        });
      }
    }

    if (isVideo) {
      const nodeStream = createReadStream(resolved);
      const webStream = Readable.toWeb(nodeStream) as ReadableStream;
      return new NextResponse(webStream, {
        status: 200,
        headers: {
          "Content-Type": contentType,
          "Content-Length": String(totalSize),
          "Accept-Ranges": "bytes",
          "Cache-Control": "public, max-age=31536000, immutable",
          "X-Content-Type-Options": "nosniff",
        },
      });
    }

    const fileBuffer = await fs.readFile(resolved);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(totalSize),
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  // 2. Fallback to Private Vercel Blob store
  if (isBlobEnabled()) {
    try {
      const result = await get(blobPath, {
        access: "private",
        headers: rangeHeader ? { range: rangeHeader } : undefined,
      });

      if (!result || result.statusCode !== 200) {
        return NextResponse.json({ error: "File not found" }, { status: 404 });
      }

      const inlineTypes = /^(image|audio|video)\/[a-z0-9.+-]+$/i;
      const mime = result.blob.contentType || contentType;
      let disposition = result.blob.contentDisposition || "inline";
      if (!inlineTypes.test(mime)) {
        disposition = disposition.replace(/^inline/i, "attachment");
      }

      const headers = new Headers({
        "Content-Type": mime,
        "Content-Disposition": disposition,
        "Accept-Ranges": "bytes",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      });

      const contentRange = result.headers?.get("content-range");
      if (contentRange) {
        headers.set("Content-Range", contentRange);
      }
      const contentLength = result.headers?.get("content-length");
      if (contentLength) {
        headers.set("Content-Length", contentLength);
      }

      return new NextResponse(result.stream, {
        status: contentRange ? 206 : 200,
        headers,
      });
    } catch (err) {
      console.error("GET /api/uploads blob error:", err);
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }
  }

  return NextResponse.json({ error: "File not found" }, { status: 404 });
}
