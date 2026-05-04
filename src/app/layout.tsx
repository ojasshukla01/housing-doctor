import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Devanagari } from "next/font/google";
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
    icon: "/icon.svg",
    apple: "/icon.svg",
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
      className={`${geistSans.variable} ${geistMono.variable} ${notoDevanagari.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-stone-50 text-slate-950">{children}</body>
    </html>
  );
}
