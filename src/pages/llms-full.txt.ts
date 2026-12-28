import type { APIRoute } from "astro";
import { SITE_CONFIG } from "@/data/aureon";
import { getCopy } from "@/data/i18n";
import { PROGRAMMATIC_SOLUTIONS } from "@/data/solutions";

export const GET: APIRoute = () => {
  const site = SITE_CONFIG.siteUrl;
  const en = getCopy("en");
  const id = getCopy("id");

  const lines = [
    `# ${SITE_CONFIG.brandName} — Complete Knowledge Reference`,
    "",
    `Website: ${site}`,
    `Contact Email: ${SITE_CONFIG.contactEmail}`,
    `Tagline (EN): ${en.brand.tagline}`,
    `Tagline (ID): ${id.brand.tagline}`,
    "",
    "## Positioning",
    en.meta.description,
    "",
    id.meta.description,
    "",
    "## Core Service Practices (English)",
    ...en.services.categories.flatMap((cat) => [
      `### ${cat.title}`,
      cat.summary,
      ...cat.services.map((s) => `- ${s}`),
      "",
    ]),
    "## Layanan Utama (Bahasa Indonesia)",
    ...id.services.categories.flatMap((cat) => [
      `### ${cat.title}`,
      cat.summary,
      ...cat.services.map((s) => `- ${s}`),
      "",
    ]),
    "## Solution Deep-Dives (EN & ID)",
    ...PROGRAMMATIC_SOLUTIONS.flatMap((sol) => [
      `### ${sol.en.headline} (${site}/solutions/${sol.slug})`,
      sol.en.directAnswer,
      `### ${sol.id.headline} (${site}/id/solusi/${sol.slug})`,
      sol.id.directAnswer,
      "",
    ]),
    "## Frequently Asked Questions (EN)",
    ...en.faq.items.flatMap((f) => [`Q: ${f.question}`, `A: ${f.answer}`, ""]),
    "## Tanya Jawab Umum (ID)",
    ...id.faq.items.flatMap((f) => [`Q: ${f.question}`, `A: ${f.answer}`, ""]),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
