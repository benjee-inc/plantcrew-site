import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BRAND } from "@/config/brand";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-loaded",
});

const title = `${BRAND.name} | Engineering plastics cut to size`;
const description =
  "PlantCrew cuts Delrin, Nylon, UHMW, PTFE, polycarbonate and PEEK to size for machine shops, OEMs and manufacturers in the GTA.";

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
    <html lang="en-CA" className={sans.variable}>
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
