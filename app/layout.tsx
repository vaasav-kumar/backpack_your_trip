import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import "./globals.css";
import { FirebaseAnalytics } from "@/components/FirebaseAnalytics";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import {
  DEFAULT_OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_URL,
  organizationJsonLd,
} from "@/lib/seo";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#173D32",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE.brand} | Vacation Planner & Custom Trip Itineraries`,
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: SITE.brand }],
  creator: SITE.brand,
  publisher: SITE.brand,
  applicationName: SITE.brand,
  category: "travel",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE.brand,
    locale: "en_IN",
    url: SITE_URL,
    title: `${SITE.brand} | Vacation Planner & Custom Trip Itineraries`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE.url,
        alt: DEFAULT_OG_IMAGE.alt,
        width: DEFAULT_OG_IMAGE.width,
        height: DEFAULT_OG_IMAGE.height,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.brand} | Vacation Planner & Custom Trip Itineraries`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE.url,
        alt: DEFAULT_OG_IMAGE.alt,
      },
    ],
  },
  icons: {
    icon: [
      { url: "/assets/favicon-16.png?v=2", sizes: "16x16", type: "image/png" },
      { url: "/assets/favicon-32.png?v=2", sizes: "32x32", type: "image/png" },
      { url: "/assets/favicon.png?v=2", sizes: "64x64", type: "image/png" },
    ],
    apple: [{ url: "/assets/apple-touch-icon.png?v=2" }],
  },
  manifest: "/manifest.webmanifest",
};

const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Manrope:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;1,500&family=Quicksand:wght@500;600;700&display=swap";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="stylesheet" href={FONTS_URL} />
        <link
          rel="describedby"
          href={`${SITE_URL}/llms.txt`}
          type="text/plain"
          title="LLM site summary"
        />
      </head>
      <body id="top" suppressHydrationWarning>
        <JsonLd data={organizationJsonLd()} />
        <FirebaseAnalytics />
        {/* Exposes lib/site.ts + Web3Forms key to script.js (enquiry form). */}
        <Script id="site-config" strategy="beforeInteractive">
          {`window.SITE_CONFIG = ${JSON.stringify({
            ...SITE,
            web3formsAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "",
          })};`}
        </Script>
        {children}
        <Script src="/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
