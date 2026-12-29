import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Produces plain files in out/, so any web host can serve the site.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Mk and en have separate root layouts, so the 404 page needs its own document.
  experimental: { globalNotFound: true },
};

export default nextConfig;
