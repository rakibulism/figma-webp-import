import type { Metadata } from "next";
import { Converter } from "@/components/converter";
import { JsonLd } from "@/components/json-ld";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Convert WebP to PNG, JPG & JPEG online (free, no upload)",
  description:
    "Free online image converter. Convert WebP to PNG, JPG or JPEG — and PNG, JPG, JPEG back to WebP. Batch conversion with a quality slider, all in your browser. No uploads, no sign-up.",
  alternates: { canonical: "/convert" },
  openGraph: {
    title: "Convert WebP ⇄ PNG, JPG & JPEG — free & private",
    description: "Batch-convert images between WebP, PNG, JPG and JPEG in your browser. Nothing is uploaded.",
    url: `${SITE_URL}/convert`,
  },
};

const conversions = [
  "WebP to PNG",
  "WebP to JPG",
  "WebP to JPEG",
  "PNG to WebP",
  "JPG to WebP",
  "JPEG to WebP",
  "PNG to JPG",
  "JPG to PNG",
];

export default function ConvertPage() {
  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to convert WebP to PNG, JPG or JPEG",
    step: [
      { "@type": "HowToStep", name: "Add images", text: "Drop your WebP, PNG or JPG files into the converter." },
      { "@type": "HowToStep", name: "Choose output", text: "Pick PNG, JPG, JPEG or WebP and set the quality." },
      { "@type": "HowToStep", name: "Download", text: "Convert and download a single file or the whole batch as a zip." },
    ],
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Convert", item: `${SITE_URL}/convert` },
    ],
  };

  return (
    <>
      <JsonLd data={[howTo, breadcrumb]} />
      <div className="mx-auto max-w-6xl px-5 py-14">
        <header className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent">Converter</div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Convert WebP ⇄ PNG, JPG &amp; JPEG</h1>
          <p className="mt-3 text-lg text-muted">
            Drop images below and convert between WebP, PNG, JPG and JPEG — in both directions. Everything runs in your
            browser, so your files are never uploaded.
          </p>
        </header>

        <div className="mt-10">
          <Converter />
        </div>

        {/* SEO / AEO supporting content */}
        <section className="mt-16 max-w-3xl">
          <h2 className="text-xl font-semibold">Supported conversions</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {conversions.map((c) => (
              <span key={c} className="rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted">
                {c}
              </span>
            ))}
          </div>

          <h2 className="mt-10 text-xl font-semibold">How to convert WebP to PNG or JPG</h2>
          <ol className="mt-4 space-y-3 text-muted">
            <li>
              <strong className="text-foreground">1. Add images.</strong> Drag &amp; drop or browse for your WebP, PNG,
              JPG or JPEG files. You can add many at once.
            </li>
            <li>
              <strong className="text-foreground">2. Pick a format.</strong> Choose PNG for lossless transparency, JPG or
              JPEG for small photos, or WebP for the smallest modern format. Adjust quality for lossy formats.
            </li>
            <li>
              <strong className="text-foreground">3. Download.</strong> Get one file, or download the whole batch as a
              zip. No account, no watermark.
            </li>
          </ol>

          <h2 className="mt-10 text-xl font-semibold">Is it private?</h2>
          <p className="mt-3 text-muted">
            Yes. This converter uses your browser&apos;s built-in image engine. Images are decoded and re-encoded on your
            device and never sent to a server — it even works offline once the page has loaded.
          </p>
        </section>
      </div>
    </>
  );
}
