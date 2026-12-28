import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is fully static and can be hosted on any static host
  // (Netlify, Vercel, GitHub Pages, Cloudflare Pages, cPanel, etc.).
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
