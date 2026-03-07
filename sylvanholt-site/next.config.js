/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    outputFileTracingIncludes: {
      "/archives": ["./sylvanholt-world/**/*"],
      "/archives/[collection]": ["./sylvanholt-world/**/*"],
      "/archives/[collection]/[slug]": ["./sylvanholt-world/**/*"],
      "/world-assets/[...path]": ["./sylvanholt-world/**/*"]
    }
  }
};

module.exports = nextConfig;
