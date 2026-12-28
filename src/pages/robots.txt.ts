import type { APIRoute } from "astro";
import { SITE_CONFIG } from "@/data/aureon";

export const GET: APIRoute = () => {
  const site = SITE_CONFIG.siteUrl;
  const body = [
    "# Aureon Intelligence Group — Search & AI Answer Engine Crawler Policy",
    "User-agent: *",
    "Allow: /",
    "",
    "# Explicitly welcome search & AI retrieval crawlers for accurate citations",
    "User-agent: Googlebot",
    "Allow: /",
    "",
    "User-agent: Bingbot",
    "Allow: /",
    "",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "",
    "User-agent: ChatGPT-User",
    "Allow: /",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "",
    "User-agent: Claude-SearchBot",
    "Allow: /",
    "",
    "User-agent: Applebot",
    "Allow: /",
    "",
    `Sitemap: ${site}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
