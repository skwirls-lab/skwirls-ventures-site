import BlogList from "../../components/BlogList";
import { getAllPosts } from "../../lib/blog";

// Posts are read from content/blog/ at build time; publishing a post means pushing a new .mdx file.
export default async function BlogPage() {
  const posts = await getAllPosts();
  return <BlogList posts={posts} />;
}
