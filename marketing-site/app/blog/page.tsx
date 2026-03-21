"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import type { BlogPost } from "../../lib/blog";

const POSTS_PER_PAGE = 10;

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [displayedPosts, setDisplayedPosts] = useState<BlogPost[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch("/api/blog/posts");
        const data = await response.json();
        setPosts(data);
        setDisplayedPosts(data.slice(0, POSTS_PER_PAGE));
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  const loadMore = () => {
    const nextPage = currentPage + 1;
    const startIndex = currentPage * POSTS_PER_PAGE;
    const endIndex = startIndex + POSTS_PER_PAGE;
    const morePosts = posts.slice(startIndex, endIndex);
    setDisplayedPosts([...displayedPosts, ...morePosts]);
    setCurrentPage(nextPage);
  };

  const hasMore = displayedPosts.length < posts.length;

  return (
    <div className="space-y-12">
      {/* Header */}
      <header className="space-y-3 animate-fade-in">
        <h1 className="h1 font-[var(--font-playfair)]">
          What I've Been Up To
        </h1>
        <p className="lead text-neutral-300">
          Life, work, projects, and everything in between.
        </p>
      </header>

      {/* Blog Posts Grid */}
      {loading ? (
        <section className="section card-hover animate-on-scroll" style={{ animationDelay: '0.1s' }}>
          <div className="section-pad text-center">
            <p className="text-neutral-300 text-lg">Loading posts...</p>
          </div>
        </section>
      ) : posts.length === 0 ? (
        <section className="section card-hover animate-on-scroll" style={{ animationDelay: '0.1s' }}>
          <div className="section-pad text-center">
            <p className="text-neutral-300 text-lg">
              No posts yet. Check back soon for insights on technology, creativity, and building things that matter.
            </p>
          </div>
        </section>
      ) : (
        <>
          <div className="grid gap-8">
            {displayedPosts.map((post, index) => {
            // Determine accent color based on category
            const accentColor = 
              post.category === "tech" ? "mist" :
              post.category === "creative" ? "ember" : 
              "gradient-to-r from-mist to-ember";
            
            const borderColor = 
              post.category === "tech" ? "border-t-mist" :
              post.category === "creative" ? "border-t-ember" :
              "border-t-transparent";

            return (
              <article
                key={post.slug}
                className={`section card-hover animate-on-scroll relative ${borderColor !== "border-t-transparent" ? borderColor : ""}`}
                style={{ 
                  animationDelay: `${0.1 + index * 0.1}s`,
                  borderTop: post.category === "both" 
                    ? "2px solid transparent"
                    : post.category === "tech"
                    ? "2px solid rgba(78, 177, 176, 0.4)"
                    : post.category === "creative"
                    ? "2px solid rgba(230, 169, 58, 0.4)"
                    : undefined,
                }}
              >
                {post.category === "both" && (
                  <div 
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{
                      background: "linear-gradient(to right, rgba(78, 177, 176, 0.4), rgba(230, 169, 58, 0.4))"
                    }}
                  />
                )}
                <Link href={`/blog/${post.slug}`} className="section-pad block group">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <h2 className="h2 group-hover:text-neutral-50 transition-colors">
                        {post.title}
                      </h2>
                      {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {post.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`text-xs px-2 py-1 rounded ${
                                post.category === "tech"
                                  ? "bg-mist/10 text-mist"
                                  : post.category === "creative"
                                  ? "bg-ember/10 text-ember"
                                  : "bg-gradient-to-r from-mist/10 to-ember/10 text-neutral-300"
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col items-start md:items-end gap-1 text-sm text-neutral-400">
                      <time dateTime={post.date}>
                        {new Date(post.date + 'T12:00:00').toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </time>
                      {post.readingTime && (
                        <span className="text-xs">{post.readingTime}</span>
                      )}
                    </div>
                  </div>
                  
                  {post.excerpt && (
                    <p className="text-neutral-300 leading-relaxed">
                      {post.excerpt}
                    </p>
                  )}

                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
                    <span className={
                      post.category === "tech" ? "text-mist" :
                      post.category === "creative" ? "text-ember" :
                      "bg-gradient-to-r from-mist to-ember bg-clip-text text-transparent"
                    }>
                      Read more
                    </span>
                    <span className={
                      post.category === "tech" ? "text-mist" :
                      post.category === "creative" ? "text-ember" :
                      "text-neutral-400"
                    }>→</span>
                  </div>
                </Link>
              </article>
            );
          })}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="text-center animate-on-scroll" style={{ animationDelay: '0.3s' }}>
              <button
                onClick={loadMore}
                className="inline-flex items-center justify-center gap-2 rounded-md font-medium px-6 py-3 transition-all duration-300 ease-out hover:scale-105 active:scale-95 bg-gradient-to-r from-mist to-ember text-bark hover:shadow-lg"
              >
                Load More Posts
              </button>
              <p className="text-sm text-neutral-400 mt-2">
                Showing {displayedPosts.length} of {posts.length} posts
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
