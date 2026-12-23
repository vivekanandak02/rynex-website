# RYNEX — Digital Innovation & Technology

**We Build What Moves Businesses Forward.**

Official company website for **RYNEX**, built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide Icons.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (`#080B14` Obsidian, `#101522` Slate, `#9061FF` Purple, `#398BFF` Blue)
- **Motion & Icons:** Framer Motion + Lucide React

## Configuration & Customization

All brand copy, contact details, navigation links, services, portfolio projects, process steps, and social placeholders are managed in one centralized file:

- [`src/config/site.ts`](src/config/site.ts)

### Portfolio Previews

Replace placeholder images inside `public/images/` and update `isPlaceholderPreview: false` in `src/config/site.ts`:

- `public/images/portfolio-cafe7.jpg` — Cafe 7 – Restaurant Digital Menu
- `public/images/portfolio-sivaraj.jpg` — Sivaraj Travels – Travel Website
- `public/images/portfolio-pakodaboyz.jpg` — Pakoda Boyz – Google Review Stand
- `public/images/portfolio-webprojects.jpg` — Other Website Projects

### Contact Form Integration

The `/api/contact` route validates submissions server-side and forwards enquiries when `CONTACT_WEBHOOK_URL` (or `NEXT_PUBLIC_CONTACT_ENDPOINT` / `siteConfig.contact.formEndpoint`) is set. When unconfigured, it returns `integration_pending` (`501`) and offers pre-filled WhatsApp and Email fallback actions.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run lint
npm run build
npm start
```
