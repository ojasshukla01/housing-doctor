/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/layout
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Noto_Sans_Devanagari } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
});

export const metadata: Metadata = {
  title: {
    default: "Housing Doctor | Maharashtra Housing Society Guidance",
    template: "%s | Housing Doctor",
  },
  description:
    "Practical guidance, FAQs, checklists, and expert help for cooperative housing societies in Mumbai, suburbs, and Maharashtra.",
  applicationName: "Housing Doctor",
  manifest: "/manifest.webmanifest",
  keywords: [
    "housing society",
    "Mumbai society",
    "deemed conveyance",
    "redevelopment",
    "society audit",
    "Maharashtra cooperative society",
  ],
  openGraph: {
    title: "Housing Doctor",
    description:
      "Guidance and expert help for Maharashtra cooperative housing societies.",
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${notoDevanagari.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-slate-50 text-slate-950">
        <Script
          id="jsonld-website"
          type="application/ld+json"
          src="/jsonld/website"
          strategy="beforeInteractive"
        />
        <Script
          id="jsonld-organization"
          type="application/ld+json"
          src="/jsonld/organization"
          strategy="beforeInteractive"
        />
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
