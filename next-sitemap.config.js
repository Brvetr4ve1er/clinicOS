/** @type {import('next-sitemap').IConfig} */
const isStaticExport = process.env.NEXT_STATIC_EXPORT === "1";

module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.drcherfia.dz",
  // Static export writes to /out; server build writes to /public.
  ...(isStaticExport && { outDir: "out" }),
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  sitemapSize: 7000,
  exclude: ["/admin", "/admin/*", "/api/*", "/offline"],
  alternateRefs: [
    { href: process.env.NEXT_PUBLIC_SITE_URL || "https://www.drcherfia.dz", hreflang: "fr" },
    { href: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.drcherfia.dz") + "/ar", hreflang: "ar" },
    { href: process.env.NEXT_PUBLIC_SITE_URL || "https://www.drcherfia.dz", hreflang: "x-default" },
  ],
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/" },
      { userAgent: "*", disallow: ["/admin", "/admin/*", "/api/", "/offline"] },
    ],
  },
  transform: async (config, path) => {
    const priorities = {
      "/": 1.0,
      "/reservation": 0.95,
      "/services": 0.9,
      "/a-propos": 0.85,
      "/blog": 0.8,
    };
    const priority = priorities[path] ?? (path.startsWith("/services/") ? 0.85 : path.startsWith("/blog/") ? 0.7 : 0.5);
    return {
      loc: path,
      changefreq: path.startsWith("/blog/") ? "weekly" : "monthly",
      priority,
      lastmod: new Date().toISOString(),
      alternateRefs: config.alternateRefs ?? [],
    };
  },
};
