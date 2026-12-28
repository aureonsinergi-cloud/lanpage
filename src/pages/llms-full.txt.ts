import type { APIRoute } from "astro";
import { SITE_CONFIG } from "@/data/aureon";
import { getCopy } from "@/data/i18n";
import { PROGRAMMATIC_SOLUTIONS } from "@/data/solutions";

export const GET: APIRoute = () => {
  const site = SITE_CONFIG.siteUrl;
  const id = getCopy("id");
  const en = getCopy("en");

  const lines = [
    `# ${SITE_CONFIG.brandName} — Reference Summary`,
    "",
    `Website (ID Default): ${site}/`,
    `Website (EN): ${site}/en`,
    `Contact Email: ${SITE_CONFIG.contactEmail}`,
    "",
    "## Ringkasan",
    id.meta.description,
    "",
    en.meta.description,
    "",
    "## Layanan Utama (Bahasa Indonesia)",
    ...id.services.categories.flatMap((cat) => [
      `### ${cat.title}`,
      cat.summary,
      ...cat.services.map((s) => `- ${s}`),
      "",
    ]),
    "## Core Services (English)",
    ...en.services.categories.flatMap((cat) => [
      `### ${cat.title}`,
      cat.summary,
      ...cat.services.map((s) => `- ${s}`),
      "",
    ]),
    "## Halaman Solusi / Solution Pages",
    ...PROGRAMMATIC_SOLUTIONS.flatMap((sol) => [
      `### ${sol.id.headline} (${site}/solusi/${sol.slug})`,
      sol.id.directAnswer,
      `### ${sol.en.headline} (${site}/en/solutions/${sol.slug})`,
      sol.en.directAnswer,
      "",
    ]),
    "## Tanya Jawab (ID)",
    ...id.faq.items.flatMap((f) => [`Q: ${f.question}`, `A: ${f.answer}`, ""]),
    "## FAQ (EN)",
    ...en.faq.items.flatMap((f) => [`Q: ${f.question}`, `A: ${f.answer}`, ""]),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
