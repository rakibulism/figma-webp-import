export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://webp-import.vercel.app";

export const site = {
  name: "WebP Import",
  shortName: "WebP Import",
  tagline: "Import & convert WebP — in Figma and your browser",
  description:
    "WebP Import opens what Figma can't. Import .webp into Figma, and convert WebP ⇄ PNG, JPG and JPEG or remove image backgrounds right in your browser — free, private, no uploads.",
  url: SITE_URL,
  author: "rakibulism",
  email: "manikstk@gmail.com",
  locale: "en_US",
  links: {
    figma: "https://www.figma.com/community/plugin/1654152431006162468",
    github: "https://github.com/rakibulism/figma-webp-import",
    x: "https://x.com/rakibulism",
    xHandle: "@rakibulism",
  },
} as const;

export const nav = [
  { href: "/convert", label: "Convert" },
  { href: "/remove-background", label: "Remove BG" },
  { href: "/docs", label: "Docs" },
  { href: "/changelog", label: "Changelog" },
] as const;

export type ChangelogEntry = {
  version: string;
  date: string; // ISO
  title: string;
  tag: "added" | "improved" | "fixed";
  items: string[];
};

export const changelog: ChangelogEntry[] = [
  {
    version: "1.1.0",
    date: "2026-07-01",
    title: "Web toolkit + new site",
    tag: "added",
    items: [
      "New website with a browser-based image converter: WebP ⇄ PNG, JPG and JPEG.",
      "Background remover that runs entirely on-device — no uploads.",
      "Full documentation, changelog, dark / light / system themes and PWA install.",
    ],
  },
  {
    version: "1.0.1",
    date: "2026-07-01",
    title: "Import reliability fix",
    tag: "fixed",
    items: [
      "Fixed a rare “Import failed” error by sending decoded bytes as a typed array across the plugin bridge.",
      "The plugin window now surfaces the real error message when a file can't be placed.",
    ],
  },
  {
    version: "1.0.0",
    date: "2026-06-30",
    title: "Initial release",
    tag: "added",
    items: [
      "Import .webp images into Figma as native image fills.",
      "Batch import, drag & drop, browse and ⌘V paste.",
      "Grid / row / stack layout, resize on import, and PNG or JPEG output.",
    ],
  },
];

export const faqs = [
  {
    q: "Can Figma import WebP files?",
    a: "Not natively — Figma ignores .webp when you drag it in. WebP Import adds that support: the plugin decodes WebP locally and places it on your canvas as a normal image fill, and this site converts WebP to PNG, JPG or JPEG in your browser.",
  },
  {
    q: "How do I convert WebP to PNG or JPG?",
    a: "Open the Convert tool, drop your .webp files, pick PNG, JPG or JPEG as the output, and download. It runs entirely in your browser, so nothing is uploaded and it works offline.",
  },
  {
    q: "Can I convert PNG or JPG back to WebP?",
    a: "Yes. The converter works both ways — choose WebP as the output format to turn PNG, JPG or JPEG images into smaller .webp files, with an adjustable quality slider.",
  },
  {
    q: "Is the background remover free and private?",
    a: "Yes. Background removal runs on-device using an in-browser AI model. Your images never leave your computer and there is no sign-up or watermark.",
  },
  {
    q: "Does WebP Import upload my images to a server?",
    a: "No. Both the Figma plugin and the web tools process images locally on your device. There is no backend and no network upload of your files.",
  },
];
