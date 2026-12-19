import type { Metadata } from "next";
import { Barlow_Condensed, IBM_Plex_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BRAND } from "@/config/brand";
import "./globals.css";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display-loaded",
});

const body = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body-loaded",
});

const title = `${BRAND.name} | Cut-to-size engineering plastics for GTA machine shops`;
const description =
  "Cut-to-size Delrin, Nylon, UHMW, PTFE, Polycarbonate, and PEEK for CNC shops in the GTA and Southern Ontario. No full-sheet minimums. Lot certs included. Same-day quotes. Delivery in 24 to 48 hours.";

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.liveUrl),
  title,
  description,
  applicationName: BRAND.name,
  icons: { icon: "/icon.svg" },
  openGraph: {
    title,
    description,
    url: BRAND.liveUrl,
    siteName: BRAND.name,
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    url: BRAND.liveUrl,
    email: BRAND.email,
    ...(BRAND.phone ? { telephone: BRAND.phone } : {}),
    description,
    areaServed: ["Greater Toronto Area", "Southern Ontario"],
    address: {
      "@type": "PostalAddress",
      addressRegion: "ON",
      addressCountry: "CA",
    },
  };

  return (
    <html lang="en-CA" className={`${display.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
