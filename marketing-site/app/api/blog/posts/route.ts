import { NextResponse } from "next/server";
import { getAllPosts } from "../../../../lib/blog";

// Post metadata is read from the repository at build time and refreshed on redeploy.
export const dynamic = "force-static";

export async function GET() {
  try {
    const posts = await getAllPosts();
    return NextResponse.json(posts);
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    return NextResponse.json([], { status: 500 });
  }
}
