import type { Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import "./globals.css";
import { SITE } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#173D32",
};

const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Manrope:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;1,500&family=Quicksand:wght@500;600;700&display=swap";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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
          rel="icon"
          href="/assets/favicon-16.png?v=2"
          type="image/png"
          sizes="16x16"
        />
        <link
          rel="icon"
          href="/assets/favicon-32.png?v=2"
          type="image/png"
          sizes="32x32"
        />
        <link
          rel="icon"
          href="/assets/favicon.png?v=2"
          type="image/png"
          sizes="64x64"
        />
        <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png?v=2" />
      </head>
      <body id="top">
        {/* Exposes lib/site.ts to script.js (contact details + enquiry form inbox). */}
        <Script id="site-config" strategy="beforeInteractive">
          {`window.SITE_CONFIG = ${JSON.stringify(SITE)};`}
        </Script>
        {children}
        <Script src="/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
