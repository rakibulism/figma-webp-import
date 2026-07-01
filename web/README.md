# WebP Import — website

The marketing site + free web tools for [WebP Import](https://www.figma.com/community/plugin/1654152431006162468):
an in-browser **image converter** (WebP ⇄ PNG, JPG, JPEG) and a **background remover**.

Built with **Next.js 16** (App Router), **Tailwind CSS v4**, `next-themes` (dark / light / system),
and fully client-side image processing — no backend, no uploads.

## Develop

```bash
cd web
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Deploy to Vercel

1. Import the GitHub repo `rakibulism/figma-webp-import` at [vercel.com/new](https://vercel.com/new).
2. Set **Root Directory** to `web`.
3. (Optional) Set env var `NEXT_PUBLIC_SITE_URL` to your final domain (e.g. `https://webp-import.vercel.app`)
   so canonical URLs, OpenGraph and the sitemap use it.
4. Deploy. The framework preset auto-detects as Next.js.

## What's included

- **Pages:** Home, `/convert`, `/remove-background`, `/docs`, `/changelog`
- **Tools:** canvas-based format conversion (batch + zip), on-device background removal (`@imgly/background-removal`)
- **PWA:** `manifest.webmanifest`, service worker (`public/sw.js`), installable, offline-capable
- **SEO/AEO/GEO:** per-page metadata, canonical, OpenGraph + Twitter cards, `robots.ts`, `sitemap.ts`,
  JSON-LD (WebSite, SoftwareApplication, FAQPage, HowTo, BreadcrumbList), `public/llms.txt`
- **Branding:** flat emerald icon set (favicon, apple-icon, 192/512/maskable), OG image
