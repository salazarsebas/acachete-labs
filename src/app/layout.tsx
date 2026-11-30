import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { founder, labWork, SITE_URL } from "@/data/site";
import "./globals.css";

const serif = localFont({
  variable: "--font-newsreader",
  display: "swap",
  src: [
    { path: "../assets/fonts/newsreader-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/newsreader-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
});

const sans = localFont({
  variable: "--font-plex-sans",
  display: "swap",
  src: [
    { path: "../assets/fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../assets/fonts/ibm-plex-sans-latin-500-normal.woff2", weight: "500" },
  ],
});

const mono = localFont({
  variable: "--font-plex-mono",
  display: "swap",
  src: [
    { path: "../assets/fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../assets/fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500" },
  ],
});

const TITLE = "Acachete Labs";
const DESCRIPTION =
  "An open-source software laboratory in Costa Rica building infrastructure for blockchain, zero-knowledge cryptography, and AI. Home of LumenWipe, Akkuea, Cougr, and stellar-zk.";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2efe7" },
    { media: "(prefers-color-scheme: dark)", color: "#11100c" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s · Acachete Labs" },
  description: DESCRIPTION,
  alternates: { canonical: SITE_URL },
  robots: { index: true, follow: true },
  keywords: [
    "Acachete Labs",
    "Sebastián Salazar",
    "Stellar",
    "Soroban",
    "zero-knowledge",
    "real-world assets",
    "developer tooling",
    "open source",
    "LumenWipe",
    "Akkuea",
    "Cougr",
    "stellar-zk",
  ],
  authors: [{ name: founder.name, url: founder.github }],
  creator: founder.name,
  openGraph: {
    title: TITLE,
    siteName: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: SITE_URL,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@salazarsebas_cr",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Acachete Labs",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
      description: DESCRIPTION,
      foundingDate: "2025",
      address: { "@type": "PostalAddress", addressLocality: "Cartago", addressCountry: "CR" },
      sameAs: [founder.github],
      founder: { "@id": `${SITE_URL}/#founder` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#founder`,
      name: founder.name,
      jobTitle: "Founder",
      worksFor: { "@id": `${SITE_URL}/#organization` },
      sameAs: [founder.github, founder.linkedin, founder.x],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: TITLE,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    ...labWork.map((w) => ({
      "@type": "SoftwareSourceCode",
      name: w.name,
      description: w.summary,
      codeRepository: w.source,
      ...(w.live ? { url: w.live } : {}),
      author: { "@id": `${SITE_URL}/#organization` },
    })),
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body className="bg-paper font-sans text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
