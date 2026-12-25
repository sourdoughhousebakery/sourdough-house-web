import type { Metadata } from "next";
import { Caveat, DM_Sans, DM_Serif_Display } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StickyOrder } from "@/components/sticky-order";
import { siteConfig } from "@/lib/site";
import { getDisplayMenu } from "@/lib/hotplate/api";
import "./globals.css";

export const dynamic = "force-dynamic";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap"
});

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap"
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap"
});

const ogImage = "/catalog/real/bread-classic-original.webp";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Sourdough House Bakery — Double Oak, TX",
    template: `%s | ${siteConfig.shortName}`
  },
  description: siteConfig.description,
  openGraph: {
    title: "Sourdough House Bakery — Double Oak, TX",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 1200,
        alt: "Small-batch sourdough loaf from Sourdough House Bakery"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Sourdough House Bakery — Double Oak, TX",
    description: siteConfig.description,
    images: [ogImage]
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-icon.svg"
  }
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { orderUrl, bakeStatus } = await getDisplayMenu();
  const ordersOpen = bakeStatus.ordersOpen;

  return (
    <html lang="en" className={`${dmSans.variable} ${dmSerif.variable} ${caveat.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <SiteHeader hotplateUrl={orderUrl} ordersOpen={ordersOpen} />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter ordersOpen={ordersOpen} />
        <StickyOrder hotplateUrl={orderUrl} ordersOpen={ordersOpen} />
      </body>
    </html>
  );
}
