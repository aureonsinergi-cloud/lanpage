/**
 * Automated IndexNow submission script for Bing, Microsoft Copilot, and Yandex.
 * Usage after deploying to production:
 *   PUBLIC_SITE_URL=https://yourdomain.com npm run seo:ping
 */

const siteUrl = (process.env.PUBLIC_SITE_URL || "https://aureonsinergi.com").replace(/\/+$/, "");
const key = process.env.INDEXNOW_KEY || "aureon-indexnow-8f3c9a2e4b1d7c60";
const host = new URL(siteUrl).host;

const slugs = [
  "ai-whatsapp-cs",
  "sistem-inventory-gudang",
  "ai-automation-social-media",
  "erp-operasional-custom",
  "dashboard-keuangan-bisnis",
  "ai-dokumen-invoice",
];

const urlList = [
  `${siteUrl}/`,
  `${siteUrl}/id`,
  ...slugs.map((s) => `${siteUrl}/solutions/${s}`),
  ...slugs.map((s) => `${siteUrl}/id/solusi/${s}`),
];

const payload = {
  host,
  key,
  keyLocation: `${siteUrl}/${key}.txt`,
  urlList,
};

console.log(`Submitting ${urlList.length} URLs to IndexNow for ${host}...`);

const res = await fetch("https://api.indexnow.org/IndexNow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
if (!res.ok) {
  const body = await res.text();
  console.error(body);
  process.exit(1);
}
