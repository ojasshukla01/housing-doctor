import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Devanagari } from "next/font/google";
import { Toaster } from "sonner";
import { buildOrganizationSchema, buildWebSiteSchema } from "@/lib/jsonLd";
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildWebSiteSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildOrganizationSchema()),
          }}
        />
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
