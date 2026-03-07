import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

const WORLD_DIR = path.join(process.cwd(), "sylvanholt-world");
const ALLOWED_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"]);

function contentTypeForExt(ext: string): string {
  switch (ext) {
    case ".png":
      return "image/png";
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".gif":
      return "image/gif";
    case ".webp":
      return "image/webp";
    case ".svg":
      return "image/svg+xml";
    default:
      return "application/octet-stream";
  }
}

export async function GET(
  _request: Request,
  { params }: { params: { path: string[] } }
): Promise<Response> {
  const segments = params.path;
  if (!Array.isArray(segments) || segments.length === 0) {
    return new NextResponse("Not found", { status: 404 });
  }

  const absoluteWorldDir = path.normalize(WORLD_DIR + path.sep);
  const requestedPath = path.normalize(path.join(WORLD_DIR, ...segments));

  if (!requestedPath.startsWith(absoluteWorldDir)) {
    return new NextResponse("Bad request", { status: 400 });
  }

  const ext = path.extname(requestedPath).toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return new NextResponse("Unsupported file type", { status: 415 });
  }

  try {
    const stat = await fs.stat(requestedPath);
    if (!stat.isFile()) {
      return new NextResponse("Not found", { status: 404 });
    }

    const data = await fs.readFile(requestedPath);

    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type": contentTypeForExt(ext),
        "Cache-Control": "public, max-age=3600"
      }
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
