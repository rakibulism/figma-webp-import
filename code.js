// WebP Import — Figma plugin (main thread)
//
// The main thread cannot decode WebP (figma.createImage only accepts PNG/JPG/GIF
// bytes). So all decoding happens in the UI iframe (a real browser context that
// natively decodes WebP via <canvas>). The UI sends us already-decoded PNG bytes
// plus the original pixel dimensions; here we just place them on the canvas.

figma.showUI(__html__, { width: 380, height: 520, themeColors: true });

// Spacing between placed images when laying out a batch in a grid.
const GRID_GAP = 40;

// Restore the user's last-used options.
(async () => {
  try {
    const saved = await figma.clientStorage.getAsync('webp-import-options');
    if (saved) figma.ui.postMessage({ type: 'restore-options', options: saved });
  } catch (e) {
    // Non-fatal — just start with defaults.
  }
})();

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'save-options') {
    try {
      await figma.clientStorage.setAsync('webp-import-options', msg.options);
    } catch (e) {
      // Ignore storage failures.
    }
    return;
  }

  if (msg.type === 'resize') {
    figma.ui.resize(Math.max(320, msg.width | 0), Math.max(400, msg.height | 0));
    return;
  }

  if (msg.type === 'cancel') {
    figma.closePlugin();
    return;
  }

  if (msg.type === 'import') {
    await handleImport(msg.images, msg.placement);
    return;
  }
};

async function handleImport(images, placement) {
  if (!images || images.length === 0) {
    figma.ui.postMessage({ type: 'done', created: 0 });
    return;
  }

  // Anchor the layout near the center of the current viewport so imported
  // images land where the user is looking rather than at the origin.
  const startX = Math.round(figma.viewport.center.x);
  const startY = Math.round(figma.viewport.center.y);

  // Column count for grid placement: roughly square.
  const cols = placement === 'grid'
    ? Math.max(1, Math.ceil(Math.sqrt(images.length)))
    : images.length; // 'row' => single row

  const created = [];
  let cursorX = startX;
  let cursorY = startY;
  let rowMaxHeight = 0;
  let colIndex = 0;

  const errors = [];

  for (let i = 0; i < images.length; i++) {
    const img = images[i];
    try {
      const bytes = new Uint8Array(img.bytes);
      const image = figma.createImage(bytes);

      const rect = figma.createRectangle();
      rect.name = img.name || `WebP image ${i + 1}`;
      rect.resize(img.width, img.height);
      rect.fills = [{ type: 'IMAGE', imageHash: image.hash, scaleMode: 'FILL' }];

      rect.x = cursorX;
      rect.y = cursorY;

      figma.currentPage.appendChild(rect);
      created.push(rect);

      rowMaxHeight = Math.max(rowMaxHeight, img.height);
      colIndex++;

      if (placement === 'stack') {
        // Overlap: nudge each slightly so they're distinguishable.
        cursorX += 24;
        cursorY += 24;
      } else if (colIndex >= cols) {
        // Wrap to next row.
        cursorX = startX;
        cursorY += rowMaxHeight + GRID_GAP;
        rowMaxHeight = 0;
        colIndex = 0;
      } else {
        cursorX += img.width + GRID_GAP;
      }
    } catch (e) {
      errors.push({ name: img.name, message: String(e && e.message ? e.message : e) });
    }

    // Progress ping so the UI can update its bar for large batches.
    figma.ui.postMessage({ type: 'progress', done: i + 1, total: images.length });
  }

  if (created.length > 0) {
    figma.currentPage.selection = created;
    figma.viewport.scrollAndZoomIntoView(created);
  }

  figma.ui.postMessage({
    type: 'done',
    created: created.length,
    errors,
  });

  const noun = created.length === 1 ? 'image' : 'images';
  if (created.length > 0) {
    figma.notify(`Imported ${created.length} WebP ${noun}` +
      (errors.length ? ` (${errors.length} failed)` : ''));
  } else if (errors.length) {
    figma.notify('Import failed — see the plugin window for details', { error: true });
  }
}
