import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { site, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Documentation — WebP Import plugin & web tools",
  description:
    "How to use WebP Import: install and use the Figma plugin, convert WebP to PNG/JPG/JPEG (and back), remove image backgrounds, keyboard shortcuts, privacy and troubleshooting.",
  alternates: { canonical: "/docs" },
  openGraph: { title: "WebP Import documentation", url: `${SITE_URL}/docs` },
};

const toc = [
  { id: "overview", label: "Overview" },
  { id: "figma-plugin", label: "Figma plugin" },
  { id: "options", label: "Plugin options" },
  { id: "shortcuts", label: "Keyboard shortcuts" },
  { id: "converter", label: "Web converter" },
  { id: "background", label: "Background remover" },
  { id: "privacy", label: "Privacy & data" },
  { id: "troubleshooting", label: "Troubleshooting" },
];

export default function DocsPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Docs", item: `${SITE_URL}/docs` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumb} />
      <div className="mx-auto max-w-6xl px-5 py-14">
        <header className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent">Documentation</div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">How to use WebP Import</h1>
          <p className="mt-3 text-lg text-muted">
            Everything about the Figma plugin and the web tools. Short version: drop images in, get what you need out —
            nothing is ever uploaded.
          </p>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-[220px_1fr]">
          <aside className="hidden lg:block">
            <nav className="sticky top-24 space-y-1 text-sm">
              {toc.map((t) => (
                <a
                  key={t.id}
                  href={`#${t.id}`}
                  className="block rounded-md px-3 py-1.5 text-muted transition-colors hover:bg-surface hover:text-foreground"
                >
                  {t.label}
                </a>
              ))}
            </nav>
          </aside>

          <article className="max-w-2xl space-y-12">
            <Section id="overview" title="Overview">
              <p>
                WebP Import is two things that share one job — making WebP effortless:
              </p>
              <ul>
                <li>
                  <strong>A Figma plugin</strong> that imports <code>.webp</code> images (which Figma can&apos;t open on
                  its own) onto your canvas.
                </li>
                <li>
                  <strong>Web tools</strong> — an image converter and a background remover — that run in your browser.
                </li>
              </ul>
              <p>Both are free and process images entirely on your device.</p>
            </Section>

            <Section id="figma-plugin" title="Figma plugin">
              <p>
                Install from the{" "}
                <a href={site.links.figma} target="_blank" rel="noopener noreferrer">
                  Figma Community
                </a>
                . Then, in any Figma or FigJam file:
              </p>
              <ol>
                <li>Run <strong>Plugins → WebP Import</strong> (or right-click the canvas → Plugins).</li>
                <li>Add images by drag &amp; drop, the <em>browse</em> button, or paste with ⌘/Ctrl+V.</li>
                <li>Review the queue — each file shows a thumbnail, dimensions and output size.</li>
                <li>Choose your options, then click <strong>Import</strong> (or press Enter).</li>
              </ol>
              <p>Images are placed centered in your current view and selected, ready to move.</p>
            </Section>

            <Section id="options" title="Plugin options">
              <table>
                <thead>
                  <tr>
                    <th>Option</th>
                    <th>What it does</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Layout</td>
                    <td>Arrange placed images as a grid, a single row, or an overlapping stack.</td>
                  </tr>
                  <tr>
                    <td>Resize</td>
                    <td>Cap the longest side at 512–4096&nbsp;px. Never upscales; “Original size” keeps full resolution.</td>
                  </tr>
                  <tr>
                    <td>Encode as</td>
                    <td>PNG keeps transparency (lossless); JPEG is smaller (transparency flattened to white).</td>
                  </tr>
                </tbody>
              </table>
              <p>Your last-used options are remembered between runs.</p>
            </Section>

            <Section id="shortcuts" title="Keyboard shortcuts">
              <ul>
                <li><kbd>⌘</kbd> / <kbd>Ctrl</kbd> + <kbd>V</kbd> — paste an image from the clipboard</li>
                <li><kbd>Enter</kbd> — import the current queue</li>
                <li><kbd>Esc</kbd> — close the plugin</li>
              </ul>
            </Section>

            <Section id="converter" title="Web converter">
              <p>
                The <Link href="/convert">converter</Link> turns images between WebP, PNG, JPG and JPEG in both
                directions:
              </p>
              <ol>
                <li>Drop your files (batch supported).</li>
                <li>Pick the output format and, for JPG/JPEG/WebP, a quality level.</li>
                <li>Download individually, or grab everything as a <code>.zip</code>.</li>
              </ol>
              <p>JPG and JPEG are the same format — only the file extension differs.</p>
            </Section>

            <Section id="background" title="Background remover">
              <p>
                The <Link href="/remove-background">background remover</Link> cuts out the subject of an image and gives
                you a transparent PNG. The AI model downloads once, is cached, and then runs locally — no uploads, no
                watermark.
              </p>
            </Section>

            <Section id="privacy" title="Privacy & data">
              <p>
                WebP Import has no backend. The Figma plugin declares{" "}
                <code>networkAccess: none</code> and both web tools process images in the browser. Your images are never
                uploaded or stored on a server. The only thing saved is your own UI preferences, kept locally.
              </p>
            </Section>

            <Section id="troubleshooting" title="Troubleshooting">
              <ul>
                <li>
                  <strong>“Import failed” in Figma.</strong> Update to the latest plugin version — a fixed build sends
                  decoded bytes correctly. Very large images (&gt;4096&nbsp;px) are downscaled by Figma; use the resize
                  option to control this.
                </li>
                <li>
                  <strong>Background removal is slow the first time.</strong> The model downloads on first use, then is
                  cached for instant reuse.
                </li>
                <li>
                  <strong>Transparent areas turned white.</strong> That happens when exporting to JPG/JPEG, which has no
                  alpha channel — choose PNG or WebP to keep transparency.
                </li>
              </ul>
            </Section>
          </article>
        </div>
      </div>
    </>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <div className="prose-docs mt-4 space-y-4 text-muted">{children}</div>
    </section>
  );
}
