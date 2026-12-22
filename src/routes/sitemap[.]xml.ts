import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { blogPosts } from "@/data/blog";
import { FOUNDER_PAGE_MODIFIED } from "@/data/founder";
import { industries } from "@/data/industries";

const BASE_URL = "https://digitalymarket.com";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about", changefreq: "monthly", priority: "0.8" },
          {
            path: "/founder",
            lastmod: FOUNDER_PAGE_MODIFIED,
            changefreq: "monthly",
            priority: "0.7",
          },
          { path: "/services", changefreq: "weekly", priority: "0.9" },
          { path: "/services/web-creation", changefreq: "monthly", priority: "0.7" },
          { path: "/services/paid-marketing", changefreq: "monthly", priority: "0.7" },
          { path: "/services/GEO", changefreq: "monthly", priority: "0.7" },
          { path: "/services/seo", changefreq: "monthly", priority: "0.7" },
          { path: "/services/ecommerce-marketplace-growth", changefreq: "monthly", priority: "0.7" },
          { path: "/services/analytics-cro", changefreq: "monthly", priority: "0.7" },
          { path: "/industries", changefreq: "weekly", priority: "0.9" },
          ...industries.map((industry) => ({
            path: `/industries/${industry.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          { path: "/work", changefreq: "monthly", priority: "0.8" },
          { path: "/work/gemstone-gallery", changefreq: "monthly", priority: "0.8" },
          { path: "/work/SensyTalk", changefreq: "monthly", priority: "0.8" },
          { path: "/insights", changefreq: "monthly", priority: "0.6" },
          ...blogPosts.map((post) => ({
            path: `/insights/${post.slug}`,
            lastmod: post.modifiedDate ?? post.publishDate,
            changefreq: "monthly" as const,
            priority: "0.6",
          })),
          { path: "/privacy", changefreq: "yearly", priority: "0.3" },
        ];


        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
