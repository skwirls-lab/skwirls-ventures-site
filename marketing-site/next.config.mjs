/** @type {import('next').NextConfig} */
const nextConfig={
  reactStrictMode:true,
  poweredByHeader:false,
  experimental: {
    outputFileTracingIncludes: {
      "/api/blog/posts": ["./content/blog/**/*.mdx"],
      "/blog/[slug]": ["./content/blog/**/*.mdx"],
    },
  },
};
export default nextConfig;
