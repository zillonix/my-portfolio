import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { OceanWavesBackground } from "@/components/OceanWavesBackground";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CommandPaletteProvider } from "@/components/ui/CommandPaletteProvider";
import { BackToTop } from "@/components/ui/BackToTop";
import { profile } from "@/data/profile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "arial"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

const SITE_URL = "https://zulhusni.org";
const SITE_TITLE = "Zulhusni Irfan | Full-Stack Developer & AI Automation";
const SITE_DESCRIPTION =
  "Full-Stack & WordPress Developer building reliable web systems, IT infrastructure, and AI workflow automations. Based in Malaysia.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "portfolio",
    "web developer",
    "software engineer",
    "full-stack developer",
    "WordPress developer",
    "AI automation",
    "Make.com",
    "Malaysia",
    "Next.js",
    "Laravel",
    "TypeScript",
    "Zulhusni Irfan",
  ],
  authors: [{ name: profile.name }],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Zulhusni Irfan Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

// Applied synchronously in <head> before React hydrates, preventing any flash
// of the wrong theme (FOUC). Resolution order: stored choice → OS preference →
// dark default. An explicit OS *light* preference only wins when nothing is
// stored; otherwise dark is the default. `color-scheme` is set so native UI
// (scrollbars, form controls) matches immediately too.
const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':!window.matchMedia('(prefers-color-scheme: light)').matches;var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';}catch(e){document.documentElement.classList.add('dark');}})();`;

// Schema.org Person — structured data for Google's Knowledge Graph.
// Surfaced as a JSON-LD script in <head>; invisible to users, consumed by crawlers.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Full-Stack Developer & AI Automation",
  url: SITE_URL,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Petaling Jaya",
    addressRegion: "Selangor",
    addressCountry: "MY",
  },
  sameAs: [profile.linkedin, profile.github],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}>
        <OceanWavesBackground />
        <ScrollProgress />
        <CommandPaletteProvider />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
        >
          Skip to content
        </a>
        <div id="top" aria-hidden="true" />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
