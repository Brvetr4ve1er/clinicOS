import withPWAInit from "@ducanh2912/next-pwa";

/**
 * Build target switch.
 *   NEXT_STATIC_EXPORT=1  → GitHub Pages / any static host (no server, no SW, no image opt)
 *   default               → Vercel / Node deploy (full featured: PWA on, image opt on)
 */
const isStaticExport = process.env.NEXT_STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  ...(isStaticExport && {
    output: "export",
    trailingSlash: true,          // /clinicOS/about/ — plays nice with GH Pages
    basePath: basePath || undefined,
    assetPrefix: basePath || undefined,
  }),

  images: {
    formats: ["image/avif", "image/webp"],
    // Static export can't run the image optimizer.
    unoptimized: isStaticExport,
    remotePatterns: [
      { protocol: "https", hostname: "maps.googleapis.com" },
      { protocol: "https", hostname: "maps.gstatic.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },

  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "recharts"],
  },
};

// PWA disabled for static export — service workers on a subpath are a footgun
// (scope, precache mismatches, admin/blog false-caching). Manifest still ships.
const withPWA = withPWAInit({
  dest: "public",
  cacheOnFrontEndNav: true,
  aggressiveFrontEndNavCaching: true,
  reloadOnOnline: true,
  swcMinify: true,
  disable: process.env.NODE_ENV === "development" || isStaticExport,
  workboxOptions: { disableDevLogs: true },
  fallbacks: { document: "/offline" },
});

export default withPWA(nextConfig);
