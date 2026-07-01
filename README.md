# WebP Import — Figma Plugin

Import `.webp` images into Figma. Figma's native image importer doesn't accept
WebP, so this plugin decodes WebP in the plugin window (using the browser's
built-in WebP decoder) and places the result on your canvas as normal image
fills.

## Features

- **Drag & drop** or browse to add multiple `.webp` files at once
- **Static & animated WebP** (animated files import their first frame)
- **Transparency preserved** when encoding as PNG
- **Resize on import** — cap the max dimension at 512 / 1024 / 2048 / 4096 px, or keep original
- **PNG (lossless) or JPEG (smaller)** output
- **Layout options** — grid, single row, or stacked
- Live thumbnails, dimensions, and file sizes before you import
- Remembers your last-used settings
- Placed images land in the center of your current viewport and are auto-selected

## How it works

Figma's `figma.createImage()` only accepts PNG/JPEG/GIF bytes. The plugin's UI
iframe is a real Chromium context that natively decodes WebP, so:

1. **UI (`ui.html`)** decodes each `.webp` via `createImageBitmap`, draws it to a
   `<canvas>`, and re-encodes to PNG/JPEG bytes (applying any resize).
2. **Main thread (`code.js`)** receives the bytes, calls `figma.createImage()`,
   and creates a rectangle with an image fill sized to the image.

No network access is used — everything happens locally in the plugin.

## Install (development)

1. In the Figma desktop app: **Plugins → Development → Import plugin from manifest…**
2. Select `manifest.json` in this folder.
3. Run it from **Plugins → Development → WebP Import**.

There is no build step — the plugin is plain JS/HTML.

## Files

| File | Purpose |
|------|---------|
| `manifest.json` | Plugin manifest |
| `code.js` | Main thread — places decoded images on the canvas |
| `ui.html` | Plugin window — decoding, encoding, and options UI |

## Notes

- Figma caps images at **4096 px** per side; larger images are downscaled by
  Figma automatically. Use the resize option to control this yourself.
- Animated WebP only imports the first frame (Figma image fills are static;
  animated GIF import would be a separate feature).
