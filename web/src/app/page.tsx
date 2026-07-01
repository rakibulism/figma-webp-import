import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Eraser,
  FileImage,
  Gauge,
  Layers,
  Lock,
  Repeat2,
  Wand2,
} from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { faqs, site, SITE_URL } from "@/lib/site";

const features = [
  { icon: Repeat2, title: "Convert both ways", desc: "WebP → PNG, JPG, JPEG — and PNG/JPG back to WebP. One tool, every direction." },
  { icon: Eraser, title: "Remove backgrounds", desc: "AI cut-outs that run on your device. No sign-up, no watermark, no uploads." },
  { icon: FileImage, title: "Opens WebP in Figma", desc: "The plugin decodes .webp locally and drops it on your canvas as a native fill." },
  { icon: Boxes, title: "Batch everything", desc: "Queue dozens of files and download them together as a .zip." },
  { icon: Gauge, title: "Instant & offline", desc: "Everything runs in your browser — fast, private, and works without a connection." },
  { icon: Lock, title: "Private by design", desc: "No backend. Your images never leave your machine. Ever." },
];

const steps = [
  { n: "01", title: "Add your images", desc: "Drag & drop, browse, or paste. WebP, PNG, JPG and JPEG are all welcome." },
  { n: "02", title: "Pick a format", desc: "Choose PNG, JPG, JPEG or WebP — with a quality slider for lossy formats." },
  { n: "03", title: "Download", desc: "Grab one file or the whole batch as a zip. No account required." },
];

export default function Home() {
  const softwareLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web, Figma",
    description: site.description,
    url: SITE_URL,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@type": "Person", name: site.author, url: site.links.x },
    featureList: [
      "Convert WebP to PNG, JPG and JPEG",
      "Convert PNG, JPG and JPEG to WebP",
      "Remove image backgrounds in the browser",
      "Import WebP into Figma",
      "Batch conversion",
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const howToLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to convert WebP to PNG or JPG",
    step: steps.map((s) => ({ "@type": "HowToStep", name: s.title, text: s.desc })),
  };

  return (
    <>
      <JsonLd data={[softwareLd, faqLd, howToLd]} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 text-center sm:py-28">
          <Link
            href="/changelog"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted transition-colors hover:text-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            v1.1 — web converter + background remover
            <ArrowRight size={12} />
          </Link>

          <h1 className="mx-auto mt-6 max-w-4xl text-balance text-4xl font-extrabold tracking-tight sm:text-6xl">
            Import & convert <span className="text-accent">WebP</span> — anywhere.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg text-muted">
            Figma can&apos;t open <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.85em]">.webp</code> — WebP
            Import can. Convert WebP ⇄ PNG, JPG and JPEG, remove backgrounds, and drop images straight onto your Figma
            canvas. Free, private, no uploads.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/convert"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
            >
              Convert an image <ArrowRight size={16} />
            </Link>
            <a
              href={site.links.figma}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold hover:bg-surface"
            >
              Get the Figma plugin
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted">
            <span>No sign-up</span>
            <span className="h-1 w-1 rounded-full bg-border-strong" />
            <span>No uploads</span>
            <span className="h-1 w-1 rounded-full bg-border-strong" />
            <span>Works offline</span>
            <span className="h-1 w-1 rounded-full bg-border-strong" />
            <span>Open source</span>
          </div>
        </div>
      </section>

      {/* Quick tools */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-4 md:grid-cols-3">
          <ToolCard href="/convert" icon={Repeat2} title="Image converter" desc="WebP ⇄ PNG, JPG, JPEG — batch, quality control, zip download." />
          <ToolCard href="/remove-background" icon={Wand2} title="Background remover" desc="On-device AI cut-outs. Transparent PNG in one click." />
          <ToolCard href={site.links.figma} external icon={Layers} title="Figma plugin" desc="Import .webp onto your canvas with layout & resize options." />
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">One toolkit for WebP</h2>
            <p className="mt-3 text-lg text-muted">Everything the format needs — in the browser and in Figma.</p>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="bg-background p-7">
                <div className="grid h-11 w-11 place-items-center rounded-lg border border-border bg-surface text-accent">
                  <f.icon size={20} />
                </div>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Three steps. Seconds.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="rounded-xl border border-border bg-card p-6">
              <div className="font-mono text-sm font-semibold text-accent">{s.n}</div>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Plugin demo */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 lg:grid-cols-2">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">Figma plugin</div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">See it inside Figma</h2>
            <p className="mt-3 text-lg text-muted">
              Drag WebP in, choose a layout, and the plugin places every image on your canvas — decoded locally, no
              uploads.
            </p>
            <a
              href={site.links.figma}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
            >
              Open in Figma Community <ArrowRight size={16} />
            </a>
          </div>
          <div className="overflow-hidden rounded-xl border border-border bg-black">
            <video
              className="w-full"
              src="/demo.mp4"
              poster="/demo-poster.png"
              controls
              muted
              loop
              playsInline
              preload="none"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">Frequently asked</h2>
        <div className="mt-10 divide-y divide-border overflow-hidden rounded-2xl border border-border">
          {faqs.map((f) => (
            <details key={f.q} className="group bg-card p-5 open:bg-surface">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {f.q}
                <span className="text-muted transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="rounded-2xl border border-border bg-surface px-6 py-14 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Start with WebP Import</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Convert, cut out, and import — free forever. No account, no catch.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/convert"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
            >
              Open the converter <ArrowRight size={16} />
            </Link>
            <Link href="/docs" className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold hover:bg-background">
              Read the docs
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function ToolCard({
  href,
  icon: Icon,
  title,
  desc,
  external,
}: {
  href: string;
  icon: React.ComponentType<{ size?: number }>;
  title: string;
  desc: string;
  external?: boolean;
}) {
  const inner = (
    <>
      <div className="grid h-11 w-11 place-items-center rounded-lg border border-border bg-surface text-accent">
        <Icon size={20} />
      </div>
      <h3 className="mt-4 flex items-center gap-1.5 font-semibold">
        {title}
        <ArrowRight size={15} className="text-muted transition-transform group-hover:translate-x-0.5" />
      </h3>
      <p className="mt-1.5 text-sm text-muted">{desc}</p>
    </>
  );
  const cls = "group rounded-xl border border-border bg-card p-6 transition-colors hover:border-border-strong";
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
