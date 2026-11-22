import Link from "next/link";
import { getPostBySlug, getAllSlugs } from "../../../lib/blog";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Image from "next/image";

// Custom MDX components for styling
const components = {
  h1: (props: any) => <h1 className="text-3xl md:text-4xl font-display mt-8 mb-4 text-neutral-100" {...props} />,
  h2: (props: any) => <h2 className="text-2xl md:text-3xl font-display mt-8 mb-4 text-neutral-100" {...props} />,
  h3: (props: any) => <h3 className="text-xl md:text-2xl font-display mt-6 mb-3 text-neutral-100" {...props} />,
  h4: (props: any) => <h4 className="text-lg md:text-xl font-semibold mt-4 mb-2 text-neutral-100" {...props} />,
  p: (props: any) => <p className="text-neutral-300 leading-relaxed my-4" {...props} />,
  a: (props: any) => <a className="text-link" {...props} />,
  strong: (props: any) => <strong className="text-neutral-100 font-semibold" {...props} />,
  em: (props: any) => <em className="text-neutral-300 italic" {...props} />,
  code: (props: any) => <code className="text-ember bg-barkSurface px-1.5 py-0.5 rounded text-sm" {...props} />,
  pre: (props: any) => <pre className="bg-barkSurface border border-barkSurface rounded-lg p-4 overflow-x-auto my-6" {...props} />,
  blockquote: (props: any) => <blockquote className="border-l-4 border-mist pl-4 italic text-neutral-300 my-6" {...props} />,
  ul: (props: any) => <ul className="list-disc list-inside text-neutral-300 space-y-2 my-4" {...props} />,
  ol: (props: any) => <ol className="list-decimal list-inside text-neutral-300 space-y-2 my-4" {...props} />,
  li: (props: any) => <li className="text-neutral-300" {...props} />,
  img: (props: any) => (
    <span className="block my-6">
      <Image
        src={props.src}
        alt={props.alt || ""}
        width={800}
        height={400}
        className="rounded-xl border border-barkSurface w-full h-auto"
      />
    </span>
  ),
  hr: (props: any) => <hr className="border-barkSurface my-8" {...props} />,
};

// Next 14's static export rejects a dynamic route with zero pages, so while no
// posts are published emit one placeholder that renders "not found".
// firebase.json excludes it from the deploy.
const NO_POSTS_PLACEHOLDER = "_no-posts";

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  if (slugs.length === 0) return [{ slug: NO_POSTS_PLACEHOLDER }];
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  
  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} - Skwirls Ventures`,
    description: post.excerpt,
  };
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="space-y-12">
      {/* Back Link */}
      <Link 
        href="/blog" 
        className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-200 transition-colors animate-fade-in"
      >
        ← Back to Blog
      </Link>

      {/* Article Header */}
      <header className="space-y-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="flex flex-wrap gap-2">
          {post.tags && post.tags.map((tag) => (
            <span
              key={tag}
              className="tag"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <h1 className="h1 font-display">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-400">
          <time dateTime={post.date}>
            {new Date(post.date + 'T12:00:00').toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          {post.author && (
            <>
              <span>•</span>
              <span>By {post.author}</span>
            </>
          )}
          {post.readingTime && (
            <>
              <span>•</span>
              <span>{post.readingTime}</span>
            </>
          )}
        </div>
      </header>

      {/* Article Content */}
      <article className="section animate-on-scroll relative overflow-hidden" style={{ animationDelay: '0.2s' }}>
        <div className="accent-rule opacity-50" />
        <div className="section-pad max-w-none">
          <MDXRemote source={post.content} components={components} />
        </div>
      </article>

      {/* Back to Blog CTA */}
      <div className="text-center animate-on-scroll" style={{ animationDelay: '0.3s' }}>
        <Link 
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-ember hover:gap-3 transition-all"
        >
          ← Back to all posts
        </Link>
      </div>
    </div>
  );
}
