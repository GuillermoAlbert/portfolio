import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  experimental: {
    // Renders app/global-not-found.tsx as a complete HTML document (without an
    // extra fallback <html><body> wrapper when multiple root layouts exist).
    globalNotFound: true,
  },
};

export default nextConfig;
