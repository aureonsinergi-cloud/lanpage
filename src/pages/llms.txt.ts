import type { APIRoute } from "astro";
import { SITE_CONFIG } from "@/data/aureon";
import { getCopy } from "@/data/i18n";
import { PROGRAMMATIC_SOLUTIONS } from "@/data/solutions";

export const GET: APIRoute = () => {
  const site = SITE_CONFIG.siteUrl;
  const en = getCopy("en");
  const id = getCopy("id");

  const lines = [
    `# ${SITE_CONFIG.brandName}`,
    "",
    `> ${en.brand.supportingStatement}`,
    `> (ID) ${id.brand.supportingStatement}`,
    "",
    `Contact: ${SITE_CONFIG.contactEmail}`,
    `Philosophy: "${en.brand.philosophy}"`,
    "",
    "## Main Pages",
    `- [English Landing Page](${site}/): Business consulting, applied AI, process automation, software engineering, data intelligence, and system integration.`,
    `- [Bahasa Indonesia Landing Page](${site}/id): Konsultasi bisnis, AI terapan, otomasi operasional, pembuatan software/ERP kustom, dan integrasi sistem.`,
    "",
    "## Specialized Business Solutions (English)",
    ...PROGRAMMATIC_SOLUTIONS.map(
      (sol) => `- [${sol.en.headline}](${site}/solutions/${sol.slug}): ${sol.en.directAnswer}`
    ),
    "",
    "## Solusi Bisnis Spesifik (Bahasa Indonesia)",
    ...PROGRAMMATIC_SOLUTIONS.map(
      (sol) => `- [${sol.id.headline}](${site}/id/solusi/${sol.slug}): ${sol.id.directAnswer}`
    ),
    "",
    "## Full Reference",
    `- [Full Structured Knowledge File](${site}/llms-full.txt)`,
    `- [XML Sitemap](${site}/sitemap.xml)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
