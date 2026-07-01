# How to use WebP Import

Bring `.webp` images into Figma in a few seconds. Everything runs locally — no
account, no uploads.

## Quick start

1. **Run the plugin** — right‑click the canvas → **Plugins → WebP Import**, or find
   it from the Plugins menu.
2. **Add your images** — three ways:
   - **Drag & drop** one or many `.webp` files onto the window.
   - Click **browse files** and pick them.
   - **Paste** a copied image with **⌘V / Ctrl+V**.
3. **Review the queue** — each file shows a live thumbnail, its dimensions, and the
   output size. Remove any with the **×**.
4. **Pick your options** (optional — see below).
5. **Click Import** (or press **Enter**). The images are placed on your canvas,
   centered in your current view, and selected so you can move them right away.

## Options

| Option | What it does |
|--------|--------------|
| **Layout on canvas** | `Grid` (auto square‑ish grid), `Row` (single row), or `Stack` (overlapping cascade). |
| **Resize (max dimension)** | Cap the longest side at 512 / 1024 / 2048 / 4096 px. Never upscales. `Original size` keeps the WebP's full resolution. |
| **Encode as** | `PNG` — lossless and keeps transparency. `JPEG` — much smaller, transparency is flattened onto white. |

Your last‑used options are remembered between runs.

## Keyboard shortcuts

- **⌘V / Ctrl+V** — paste an image from the clipboard into the queue
- **Enter** — import the current queue
- **Esc** — close the plugin

## Tips

- **Batch it.** Drop a whole folder of `.webp` at once — they'll be placed together
  using your chosen layout.
- **Big images.** Figma caps images at 4096 px per side. Use the resize option to
  control the exact size yourself instead of letting Figma downscale.
- **Transparency.** Keep **PNG** selected to preserve alpha. Switch to **JPEG** only
  when file size matters more than the transparent background.
- **Animated WebP.** The first frame is imported (Figma image fills are static).

## Frequently asked

**Is anything uploaded to a server?**
No. WebP is decoded inside the plugin window using your browser's built‑in decoder,
then placed with Figma's image API. The plugin has no network access at all.

**Why not just drag the .webp straight into Figma?**
Figma's importer doesn't recognize the WebP format — the file is ignored. This plugin
decodes it first, so Figma receives a format it understands.

**Does it work in FigJam?**
Yes.

---

Made by [@rakibulism](https://x.com/rakibulism) · Website:
https://rakibulism.github.io/figma-webp-import/
