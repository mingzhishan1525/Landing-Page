import type { Metadata } from "next";
import { Suspense } from "react";
import Analytics from "./components/Analytics";
import SiteFooter from "./components/SiteFooter";
import { siteConfig } from "./config";
import sitemap from "./sitemap";
import "./globals.css";

export const metadata: Metadata = {
  title: "China Supply Radar | Free Shopify Inventory & 2027 CNY Reorder Planner",
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": `${siteConfig.url}/feed.xml`,
    },
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "China Supply Radar | Free Shopify Inventory & 2027 CNY Reorder Planner",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "China Supply Radar Shopify inventory & CNY reorder planner preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "China Supply Radar | Free Shopify Inventory & 2027 CNY Reorder Planner",
    description: siteConfig.description,
    images: ["/og-image.png"],
  },
  verification: siteConfig.googleSiteVerification
    ? {
        google: siteConfig.googleSiteVerification,
      }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="China Supply Radar RSS feed"
          href="/feed.xml"
        />
      </head>
      <body>
        {children}
        <SiteFooter />
        <Suspense fallback={null}>
          <Analytics paths={sitemap().map(({ url }) => new URL(url).pathname)} />
        </Suspense>
      </body>
    </html>
  );
}
