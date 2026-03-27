import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const DATA_FILE = path.resolve(
  process.cwd(),
  "..", // marketing-site
  "..", // skwirls-ventures-site
  "Prospecting",
  "email-opens.json"
);

// 1x1 transparent GIF (smallest valid image)
const TRANSPARENT_GIF = Buffer.from(
  "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  "base64"
);

interface OpenRecord {
  firstOpen: string; // ISO timestamp
  opens: string[]; // all open timestamps
}

type OpensData = Record<string, OpenRecord>;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get("email");

  if (!email) {
    return new NextResponse("Missing email param", { status: 400 });
  }

  const now = new Date().toISOString();

  try {
    let data: OpensData = {};

    // Read existing data if file exists
    try {
      const raw = await fs.readFile(DATA_FILE, "utf-8");
      data = JSON.parse(raw);
    } catch {
      // File doesn't exist yet — start fresh
    }

    // Log this open
    if (!data[email]) {
      data[email] = { firstOpen: now, opens: [] };
    }
    data[email].opens.push(now);

    // Write back
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to log email open:", err);
    // Don't fail the pixel — still return a valid GIF
  }

  // Return 1x1 transparent GIF
  return new NextResponse(TRANSPARENT_GIF, {
    headers: {
      "Content-Type": "image/gif",
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
      Pragma: "no-cache",
      Expires: "0",
    },
  });
}
