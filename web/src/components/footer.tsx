import Link from "next/link";
import { Logo } from "./logo";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <Logo size={26} />
            <span>{site.name}</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-muted">
            The missing WebP toolkit for Figma and the web. Free, private, no uploads.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Tools</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Product</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <a href={site.links.figma} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                Figma plugin
              </a>
            </li>
            <li>
              <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                GitHub
              </a>
            </li>
            <li>
              <Link href="/docs" className="hover:text-foreground">
                Documentation
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Made by</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <a href={site.links.x} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                {site.links.xHandle} on X
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-sm text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>
            Built by{" "}
            <a href={site.links.x} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:text-accent">
              {site.links.xHandle}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
