import type { APIRoute } from "astro";
import { SITE_CONFIG } from "@/data/aureon";
import { PROGRAMMATIC_SOLUTIONS } from "@/data/solutions";

interface SitemapPair {
  en: string;
  id: string;
  priority: string;
  changefreq: string;
}

export const GET: APIRoute = () => {
  const site = SITE_CONFIG.siteUrl;
  const lastmod = new Date().toISOString().split("T")[0];

  const pairs: SitemapPair[] = [
    { en: "/", id: "/id", priority: "1.0", changefreq: "weekly" },
    ...PROGRAMMATIC_SOLUTIONS.map((sol) => ({
      en: `/solutions/${sol.slug}`,
      id: `/id/solusi/${sol.slug}`,
      priority: "0.9",
      changefreq: "monthly",
    })),
    { en: "/privacy", id: "/id/privacy", priority: "0.3", changefreq: "yearly" },
    { en: "/terms", id: "/id/terms", priority: "0.3", changefreq: "yearly" },
  ];

  const entries = pairs.flatMap((pair) => {
    const enHref = `${site}${pair.en}`;
    const idHref = `${site}${pair.id}`;
    return [enHref, idHref].map((loc) =>
      [
        "  <url>",
        `    <loc>${loc}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${pair.changefreq}</changefreq>`,
        `    <priority>${pair.priority}</priority>`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />`,
        `    <xhtml:link rel="alternate" hreflang="id" href="${idHref}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${enHref}" />`,
        "  </url>",
      ].join("\n")
    );
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
