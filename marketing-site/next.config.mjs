/** @type {import('next').NextConfig} */
// Built as a fully static site (out/) and served by Firebase Hosting.
// Server-side features live in Cloud Functions under functions/.
const nextConfig={
  output: "export",
  reactStrictMode:true,
  poweredByHeader:false,
  // Static export can't optimize images on request; images in public/ are
  // pre-compressed instead.
  images: { unoptimized: true },
};
export default nextConfig;
