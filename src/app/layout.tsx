import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import { SITE_URL, INSTAGRAM_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const description =
  "Luxury-inspired fashion jewellery, thoughtfully curated: earrings, bracelets, bangles, kada, and sets. Wear Your Spark. Own Your Style.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Orviana Jewels — Fashion Jewellery, Earrings, Bracelets & Bangles",
    template: "%s | Orviana Jewels",
  },
  description,
  keywords: [
    "Orviana Jewels",
    "fashion jewellery",
    "earrings",
    "bracelets",
    "bangles",
    "kada",
    "anti tarnish jewellery",
    "cat's eye earrings",
    "tulip bracelet",
  ],
  authors: [{ name: "Orviana Jewels" }],
  category: "shopping",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Orviana Jewels",
    title: "Orviana Jewels — Fashion Jewellery, Earrings, Bracelets & Bangles",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Orviana Jewels — Fashion Jewellery, Earrings, Bracelets & Bangles",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#09090b",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Orviana Jewels",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo-icon.webp`,
  sameAs: [INSTAGRAM_URL],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* eslint-disable-next-line react/no-danger */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <div
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `<!--
THESIS: refuses the flat "hero split + static bento grid" every jewelry
site ships; the split hero gets jeweler's-case framing and the gallery
becomes a horizontal display case, not a scroll-past grid.
OWN-WORLD: black ground, warm gold (amber-400/300/200) as sole accent,
Cormorant Garamond display over Geist body, real macro photography only,
rounded-lg cards, full-pill CTAs.
STORY: visitor meets one signature piece held under gold light beside
the promise and one action, then slides by hand through a case of
curated pieces, ending ready to shop.
FIRST VIEWPORT: asymmetric split retained (text ~5/12, photo ~7/12);
photo now framed as a case panel (vignette, corner brackets, gold ring)
instead of full-bleed; tighter headline; new tactile CTA.
FORM: candidate 4 of 7 grounded structures (asymmetric split hero +
horizontal-scroll case gallery), assigned index 4, seed key 086a6aa0;
six dealt challengers (kiosk print, Du Bois data portraits, particle
detector, variable-font specimen, sleeping-city fold, color-chord
canopy) don't carry jewelry-gifting clarity when fused; grounded
structure stands.
FINISH: unreviewed and undocumented is unfinished; this build ends
with the finish review, the verdict, and DESIGN.md.
-->`,
          }}
        />
        <SiteHeader />
        <main className="flex flex-1 flex-col">{children}</main>
      </body>
    </html>
  );
}
