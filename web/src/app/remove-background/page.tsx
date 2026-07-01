import type { Metadata } from "next";
import { BgRemover } from "@/components/bg-remover";
import { JsonLd } from "@/components/json-ld";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Remove image background online — free & on-device",
  description:
    "Remove the background from any image (WebP, PNG, JPG) for free. Runs entirely in your browser with on-device AI — no uploads, no sign-up, no watermark. Download a transparent PNG.",
  alternates: { canonical: "/remove-background" },
  openGraph: {
    title: "Free background remover — private, on-device AI",
    description: "Cut out image backgrounds in your browser. No uploads, no watermark. Transparent PNG in one click.",
    url: `${SITE_URL}/remove-background`,
  },
};

export default function RemoveBackgroundPage() {
  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to remove an image background for free",
    step: [
      { "@type": "HowToStep", name: "Upload", text: "Choose a WebP, PNG or JPG image — it stays on your device." },
      { "@type": "HowToStep", name: "Remove", text: "Click Remove background; on-device AI cuts out the subject." },
      { "@type": "HowToStep", name: "Download", text: "Download a transparent PNG." },
    ],
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Remove Background", item: `${SITE_URL}/remove-background` },
    ],
  };

  return (
    <>
      <JsonLd data={[howTo, breadcrumb]} />
      <div className="mx-auto max-w-6xl px-5 py-14">
        <header className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent">Background remover</div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Remove image backgrounds</h1>
          <p className="mt-3 text-lg text-muted">
            Cut out the background of any image and export a transparent PNG. The AI model runs entirely on your device —
            your images are never uploaded.
          </p>
        </header>

        <div className="mt-10">
          <BgRemover />
        </div>

        <section className="mt-16 max-w-3xl">
          <h2 className="text-xl font-semibold">Free, private, no watermark</h2>
          <p className="mt-3 text-muted">
            Unlike most background removers, this tool never sends your image to a server. A compact AI model is
            downloaded once, cached, and then runs locally in your browser — so it&apos;s free, private, and works even
            without an internet connection afterwards.
          </p>
          <h2 className="mt-10 text-xl font-semibold">Best results</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
            <li>Use a clear subject with reasonable contrast against the background.</li>
            <li>Higher-resolution inputs produce cleaner edges.</li>
            <li>The output is a transparent PNG — perfect for Figma, decks and product shots.</li>
          </ul>
        </section>
      </div>
    </>
  );
}
