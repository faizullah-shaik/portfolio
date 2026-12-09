/** @type {import('next').NextConfig} */
const artifact = process.env.BUILD_TARGET === "artifact";

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Static export for hosting as plain files (see scripts/make-static-relative.mjs).
  ...(artifact ? { output: "export", images: { unoptimized: true } } : {}),
};

export default nextConfig;
