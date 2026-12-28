# Aureon Intelligence Group

Corporate landing page built with **Astro**, **Tailwind CSS v4**, and **TypeScript** using a layered blue-and-white glassmorphism design system.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run check
npm run build
npm run preview
```

## Easy Customization

- **All Copy, Services, Solutions, Stages, Security, FAQ & Contact Placeholders:** `src/data/aureon.ts`
- **Glassmorphism Surfaces, Palette & Atmospheric Lighting:** `src/styles/global.css`
- **Section Components:** `src/components/`
- **Legal Pages:** `src/pages/privacy.astro` and `src/pages/terms.astro`

## Contact Form Integration

Copy `.env.example` to `.env`:

- Set `PUBLIC_CONTACT_ENDPOINT` to your backend/webhook URL (accepts `POST` JSON `{ name, email, company, interest, challenge }`).
- If `PUBLIC_CONTACT_ENDPOINT` is left empty, the form validates input honestly and presents a pre-filled `mailto:` email action plus a one-click Copy Inquiry Summary fallback instead of faking a submission.
- Set `PUBLIC_CONTACT_EMAIL`, `PUBLIC_LINKEDIN_URL`, and `PUBLIC_INSTAGRAM_URL` to populate contact and social links.
