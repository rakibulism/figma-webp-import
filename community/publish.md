# Figma Community — Plugin Submission

Copy‑paste ready. Character counts are shown for the length‑limited fields.

---

## name*
> Max 100 characters (including spaces). SEO‑optimized for the Figma Community search **and** Google.

```
WebP Import: Convert & Import .webp Images into Figma
```
*(52 characters — leads with the "WebP" keyword, includes "Convert", "Import", ".webp", and "Figma".)*

---

## tagline*
> Max 100 characters (including spaces).

```
Drag, drop & place any WebP on your canvas — batch import, resize, PNG or JPEG. No uploads.
```
*(90 characters.)*

---

## description*

```
Figma still won't open .webp files — WebP Import fixes that. Drag in one image or a
whole batch, and the plugin decodes each WebP right inside Figma and drops it onto your
canvas as a native image fill. No account, no uploads, no waiting.

WHAT YOU CAN DO
• Import .webp images that Figma can't open on its own
• Batch import — queue dozens of files and place them all at once
• Keep transparency with lossless PNG, or shrink files with JPEG
• Resize on import — cap the max dimension at 512 / 1024 / 2048 / 4096 px (never upscales)
• Auto‑arrange placed images in a grid, a single row, or a neat stack
• Paste straight from your clipboard (⌘/Ctrl+V) and press Enter to import
• Live thumbnails, dimensions and file sizes before you commit
• Static and animated WebP supported (animated files import their first frame)

HOW IT WORKS
Everything runs locally in your browser. WebP is decoded in the plugin window and placed
via Figma's image API — nothing is ever sent to a server. That's why it's instant and
private.

PERFECT FOR
Designers pulling product photos, marketing assets, screenshots or icons that were
exported as WebP, and anyone tired of converting .webp to .png by hand just to use it
in Figma.

WEBSITE
Docs, demo and details: https://rakibulism.github.io/figma-webp-import/

──────────────────────────────
Made by @rakibulism.
Follow on X/Twitter for more Figma tools → https://x.com/rakibulism
```

---

## Category & Subcategory
> One category, one subcategory (best match).

- **Category:** `design tools`
- **Subcategory:** `Import & export`

*Rationale: the plugin is a utility whose single job is bringing an external file format (.webp) into Figma — a textbook Import & export design tool.*

---

## Custom tags*
> Up to 5, comma‑separated. Chosen for Figma Community + Google search intent.

```
webp, webp to png, image import, convert image, batch import
```

---

## Data handling

**1. Do you host a backend service for your plugin/widget?** *(radio)*
- [x] **a.** No, I do not host a backend service for my plugin/widget.
- [ ] b. Yes, but no Figma plugin API data is sent to it.
- [ ] c. Yes, and Figma plugin API data is sent to it.

**2. Does your plugin/widget make any network requests with services you do not host?** *(checkboxes)*
- [x] **a.** My plugin/widget does not make any network requests.
- [ ] b. Static assets (fonts, images) …
- [ ] c. Analytics tools …
- [ ] d. Other …

*(The manifest sets `networkAccess: { allowedDomains: ["none"] }` — the plugin literally cannot make network requests.)*

**3. Does your plugin/widget use any user authentication?** *(radio)*
- [x] **a.** No, my plugin/widget does not require or use any user authentication.
- [ ] b. Third‑party identity provider …
- [ ] c. Self‑hosted auth …

**4. Do you store any data read/derived from Figma's plugin API?** *(checkboxes)*
- [ ] a. No.
- [x] **b.** Yes, locally only — via `figma.clientStorage`.
- [ ] c. Stored in a way not captured above.

*(Only the user's own UI preferences — chosen layout, encode format, and resize cap — are
saved locally with `figma.clientStorage` so they persist between runs. No canvas content,
selection, or image data is stored or transmitted.)*
