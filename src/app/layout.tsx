import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { AnalyticsClient } from "@/components/analytics/AnalyticsClient";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "OMNIKA PARTS — Automotive parts sourcing for Europe & Canada",
    template: "%s | OMNIKA PARTS",
  },
  description:
    "OEM and aftermarket automotive parts sourcing across the EU and Canada. Quote-based supply for workshops, fleets, and trading partners.",
  keywords: [
    "automotive parts",
    "OEM parts",
    "aftermarket",
    "Europe",
    "Canada",
    "B2B sourcing",
    "quote",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "OMNIKA PARTS",
    title: "OMNIKA PARTS — Automotive parts sourcing",
    description:
      "OEM & aftermarket parts. Fast sourcing. Direct quotes. EU & Canada.",
  },
  twitter: {
    card: "summary_large_image",
    title: "OMNIKA PARTS",
    description:
      "Automotive parts supply across Europe & Canada — quote-based sourcing.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#07080b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="flex min-h-full flex-col bg-[var(--bg-deep)] antialiased">
        <AnalyticsClient />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
