// Vercel Serverless Function: menerima form kontak & kirim email via Resend API.
// Env (Vercel > Settings > Environment Variables):
//   RESEND_API_KEY  (wajib)
//   CONTACT_TO      (tujuan, default aureonsinergi@gmail.com)
//   CONTACT_FROM    (default "Aureon Website <onboarding@resend.dev>")

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: "false", message: "Method not allowed" });
  }

  const apiKey = process.env.RESEND_API_KEY || process.env.RESEND_API;
  if (!apiKey) {
    return res.status(500).json({ success: "false", message: "Email service not configured" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const clean = (v, max) => String(v ?? "").trim().slice(0, max);
  const name = clean(body?.name, 120);
  const email = clean(body?.email, 200);
  const company = clean(body?.company, 160);
  const interest = clean(body?.interest, 160);
  const challenge = clean(body?.challenge, 5000);

  if (
    name.length < 2 || company.length < 2 || !interest ||
    challenge.length < 20 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return res.status(400).json({ success: "false", message: "Invalid input" });
  }

  const to = process.env.CONTACT_TO || "aureonsinergi@gmail.com";
  const from = process.env.CONTACT_FROM || "Aureon Website <onboarding@resend.dev>";

  const html = `
    <h2>Inquiry baru dari website Aureon</h2>
    <p><b>Nama:</b> ${esc(name)}<br>
    <b>Email:</b> ${esc(email)}<br>
    <b>Perusahaan:</b> ${esc(company)}<br>
    <b>Minat:</b> ${esc(interest)}</p>
    <p><b>Tantangan:</b></p>
    <p style="white-space:pre-wrap">${esc(challenge)}</p>`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Aureon Inquiry] ${interest} — ${company}`.replace(/[\r\n]/g, " "),
        html,
      }),
    });
    if (!r.ok) {
      console.error("Resend error", r.status, await r.text());
      return res.status(502).json({ success: "false", message: "Delivery failed" });
    }
    return res.status(200).json({ success: "true" });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ success: "false", message: "Delivery failed" });
  }
}
