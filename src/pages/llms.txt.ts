import type { APIRoute } from "astro";
import { SITE_CONFIG } from "@/data/aureon";
import { getCopy } from "@/data/i18n";
import { PROGRAMMATIC_SOLUTIONS } from "@/data/solutions";

export const GET: APIRoute = () => {
  const site = SITE_CONFIG.siteUrl;
  const id = getCopy("id");
  const en = getCopy("en");

  const lines = [
    `# ${SITE_CONFIG.brandName}`,
    "",
    `> ${id.brand.supportingStatement}`,
    `> (EN) ${en.brand.supportingStatement}`,
    "",
    `Contact: ${SITE_CONFIG.contactEmail}`,
    `Principle: "${id.brand.philosophy}"`,
    "",
    "## Halaman Utama / Main Pages",
    `- [Bahasa Indonesia (Default)](${site}/): Konsultasi bisnis, AI terapan, otomasi kerja, pembuatan software/ERP kustom, dan integrasi sistem.`,
    `- [English Version](${site}/en): Business consulting, applied AI, workflow automation, custom software, dashboards, and system integration.`,
    "",
    "## Solusi Bisnis (Bahasa Indonesia)",
    ...PROGRAMMATIC_SOLUTIONS.map(
      (sol) => `- [${sol.id.headline}](${site}/solusi/${sol.slug}): ${sol.id.directAnswer}`
    ),
    "",
    "## Business Solutions (English)",
    ...PROGRAMMATIC_SOLUTIONS.map(
      (sol) => `- [${sol.en.headline}](${site}/en/solutions/${sol.slug}): ${sol.en.directAnswer}`
    ),
    "",
    "## Reference Files",
    `- [Full Knowledge File](${site}/llms-full.txt)`,
    `- [XML Sitemap](${site}/sitemap.xml)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
