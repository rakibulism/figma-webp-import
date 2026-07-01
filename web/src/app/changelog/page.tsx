import type { Metadata } from "next";
import { changelog, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Changelog — WebP Import updates & version history",
  description:
    "Version history and release notes for WebP Import: new features, improvements and fixes across the Figma plugin and web tools.",
  alternates: { canonical: "/changelog" },
  openGraph: { title: "WebP Import changelog", url: `${SITE_URL}/changelog` },
};

const tagStyles: Record<string, string> = {
  added: "border-accent/40 bg-accent/10 text-accent",
  improved: "border-border-strong bg-surface text-foreground",
  fixed: "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400",
};

function fmtDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function ChangelogPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14">
      <header>
        <div className="text-xs font-semibold uppercase tracking-widest text-accent">Changelog</div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">What&apos;s new</h1>
        <p className="mt-3 text-lg text-muted">Every release of WebP Import — the plugin and the web tools.</p>
      </header>

      <ol className="mt-12 space-y-10 border-l border-border pl-6">
        {changelog.map((entry) => (
          <li key={entry.version} className="relative">
            <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-accent" />
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-semibold tracking-tight">v{entry.version}</h2>
              <span
                className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${tagStyles[entry.tag]}`}
              >
                {entry.tag}
              </span>
              <time className="text-sm text-muted" dateTime={entry.date}>
                {fmtDate(entry.date)}
              </time>
            </div>
            <p className="mt-1 font-medium text-muted">{entry.title}</p>
            <ul className="mt-3 space-y-2">
              {entry.items.map((it, i) => (
                <li key={i} className="flex gap-2.5 text-sm text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-border-strong" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
