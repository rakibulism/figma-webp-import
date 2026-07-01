# Community submission assets

Everything needed to publish **WebP Import** on the Figma Community.

| File | Purpose | Spec |
|------|---------|------|
| `icon.png` | Plugin icon | 128×128, no corner radius |
| `cover.png` | Plugin cover / thumbnail | 1920×1080 |
| `carousel-1.png` … `carousel-8.png` | Community carousel gallery | 1920×1080 |
| `demo.mp4` | Product demo video (with sound) | 1920×1080, H.264+AAC, 21.9s, 2.6 MB |
| `publish.md` | Copy‑paste submission fields (name, tagline, description, category, tags, data‑handling answers) | — |
| `how-to-use.md` | User‑facing "how to use" resource | — |
| `og.png` | Open Graph / Twitter card image | 1200×630 |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | PWA / favicon icons | — |
| `site/` | Marketing landing page (SEO + PWA) | deploy to GitHub Pages |

## Video

`demo.mp4` is a hand‑coded canvas animation (not a slideshow): faithful plugin UI in
motion, the real Figma logo, synced UI sound design. Under the Figma limits (≤30s, ≤104 MB).

## Website

`site/` is a self‑contained static site with OpenGraph + Twitter cards, JSON‑LD, a web
manifest and a service worker (installable PWA). Intended URL:
**https://rakibulism.github.io/figma-webp-import/**

Before submitting, update the "Open in Figma Community" link in `site/index.html` and the
website URLs in `publish.md` once the plugin's Community page is live.
