import { createReadStream, promises as fs } from "fs";
import path from "path";
import { Readable } from "stream";
import { NextResponse } from "next/server";
import { UPLOADS_DIR } from "@/lib/settingsStore";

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

async function resolveSafePath(filename: string) {
  if (!filename || !SAFE_FILENAME_RE.test(filename) || filename.includes("..")) {
    return { error: NextResponse.json({ error: "Invalid filename" }, { status: 400 }) };
  }

  const ext = path.extname(filename).toLowerCase();
  const contentType = MIME_BY_EXT[ext];
  if (!contentType) {
    return {
      error: NextResponse.json({ error: "Unsupported file type" }, { status: 400 }),
    };
  }

  const fullPath = path.join(UPLOADS_DIR, filename);
  const resolved = path.resolve(fullPath);
  if (!resolved.startsWith(path.resolve(UPLOADS_DIR))) {
    return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  }

  try {
    const stat = await fs.stat(resolved);
    if (!stat.isFile()) {
      return {
        error: NextResponse.json({ error: "File not found" }, { status: 404 }),
      };
    }
    return { resolved, stat, contentType, isVideo: contentType.startsWith("video/") };
  } catch {
    return {
      error: NextResponse.json({ error: "File not found" }, { status: 404 }),
    };
  }
}

export async function HEAD(
  _request: Request,
  { params }: { params: { filename: string } }
) {
  const result = await resolveSafePath(params.filename);
  if ("error" in result) return result.error;

  return new NextResponse(null, {
    status: 200,
    headers: {
      "Content-Type": result.contentType,
      "Content-Length": String(result.stat.size),
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function GET(
  request: Request,
  { params }: { params: { filename: string } }
) {
  const result = await resolveSafePath(params.filename);
  if ("error" in result) return result.error;

  const { resolved, stat, contentType, isVideo } = result;
  const totalSize = stat.size;

  // Stream video with HTTP Range support (206 Partial Content) for smooth playback & seeking
  const rangeHeader = request.headers.get("range");
  if (isVideo && rangeHeader) {
    const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
    if (match) {
      const start = match[1] ? parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(parseInt(match[2], 10), totalSize - 1) : totalSize - 1;

      if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= totalSize) {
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
