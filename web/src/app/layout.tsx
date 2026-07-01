import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PwaRegister } from "@/components/pwa-register";
import { JsonLd } from "@/components/json-ld";
import { site, SITE_URL } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-face", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "WebP Import — Convert WebP to PNG, JPG & import into Figma",
    template: "%s · WebP Import",
  },
  description: site.description,
  applicationName: site.name,
  category: "technology",
  keywords: [
    "webp import",
    "webp to png",
    "webp to jpg",
    "webp to jpeg",
    "png to webp",
    "jpg to webp",
    "convert webp",
    "webp converter",
    "remove background",
    "figma webp plugin",
    "import webp figma",
    "image converter",
  ],
  authors: [{ name: site.author, url: site.links.x }],
  creator: site.author,
  publisher: site.author,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: SITE_URL,
    title: "WebP Import — Convert WebP to PNG, JPG & import into Figma",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "WebP Import — Convert WebP ⇄ PNG, JPG · Figma plugin",
    description: site.description,
    site: site.links.xHandle,
    creator: site.links.xHandle,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: SITE_URL,
    description: site.description,
    publisher: { "@type": "Person", name: site.author, url: site.links.x },
  };

  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <PwaRegister />
          <JsonLd data={websiteLd} />
          <div className="flex min-h-dvh flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
