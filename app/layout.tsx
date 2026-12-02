import type { Metadata, Viewport } from "next";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ActionBar } from "@/components/ActionBar";
import { site } from "@/lib/site";
import { siteScript } from "@/lib/site-script";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sam's Services | Electrical, AC, Plumbing & Handyman in Placencia, Belize",
    template: "%s | Sam's Services, Placencia Belize",
  },
  description:
    "Electrical, air conditioning, plumbing and handyman repairs and installs for homes, rentals and businesses in Placencia Village and Southern Belize. Call 622-1813.",
  openGraph: {
    type: "website",
    siteName: "Sam's Services",
    images: [{ url: "/images/generator.webp", width: 1050, height: 1400 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#1c2550",
  width: "device-width",
  initialScale: 1,
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.fullName,
  url: site.url,
  telephone: site.phones.map((p) => p.tel),
  address: { "@type": "PostalAddress", addressLocality: "Placencia Village", addressRegion: "Stann Creek", addressCountry: "BZ" },
  areaServed: "Southern Belize",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ActionBar />
        <script type="application/ld+json" data-keep dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
        <script id="site-js" data-keep dangerouslySetInnerHTML={{ __html: siteScript }} />
      </body>
    </html>
  );
}
