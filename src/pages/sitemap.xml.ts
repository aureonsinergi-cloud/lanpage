import type { APIRoute } from "astro";
import { SITE_CONFIG } from "@/data/aureon";
import { PROGRAMMATIC_SOLUTIONS } from "@/data/solutions";

interface SitemapPair {
  id: string;
  en: string;
  priority: string;
  changefreq: string;
}

export const GET: APIRoute = () => {
  const site = SITE_CONFIG.siteUrl;
  const lastmod = new Date().toISOString().split("T")[0];

  const pairs: SitemapPair[] = [
    { id: "/", en: "/en", priority: "1.0", changefreq: "weekly" },
    ...PROGRAMMATIC_SOLUTIONS.map((sol) => ({
      id: `/solusi/${sol.slug}`,
      en: `/en/solutions/${sol.slug}`,
      priority: "0.9",
      changefreq: "monthly",
    })),
    { id: "/privacy", en: "/en/privacy", priority: "0.3", changefreq: "yearly" },
    { id: "/terms", en: "/en/terms", priority: "0.3", changefreq: "yearly" },
  ];

  const entries = pairs.flatMap((pair) => {
    const idHref = `${site}${pair.id}`;
    const enHref = `${site}${pair.en}`;
    return [idHref, enHref].map((loc) =>
      [
        "  <url>",
        `    <loc>${loc}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${pair.changefreq}</changefreq>`,
        `    <priority>${pair.priority}</priority>`,
        `    <xhtml:link rel="alternate" hreflang="id" href="${idHref}" />`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${idHref}" />`,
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
