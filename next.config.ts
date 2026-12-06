import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // The OpenNext/Cloudflare worker does not run the Next image optimizer;
  // brand assets are pre-sized in public/ and served directly.
  images: { unoptimized: true },
};

export default nextConfig;
