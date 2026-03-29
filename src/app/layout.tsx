import type { Metadata } from "next";
import Script from "next/script";
import { Syne, Space_Mono, Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import LenisProvider from "@/providers/LenisProvider";
import { CursorProvider } from "@/providers/CursorProvider";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-syne",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://kashyap-portfolio.vercel.app";
const faviconVersion = "v2";

export const metadata: Metadata = {
  title: "Kashyap Patel — Software Engineer | Full Stack · Cloud · AI/ML",
  description:
    "Software Engineer building production applications with React/Next.js, .NET, Azure, and AI/ML. IEEE published with a filed patent. Sole developer at Gentell serving 4,000+ healthcare facilities.",
  openGraph: {
    title: "Kashyap Patel — Software Engineer | Full Stack · Cloud · AI/ML",
    description:
      "Software Engineer building production applications with React/Next.js, .NET, Azure, and AI/ML.",
    url: siteUrl,
    siteName: "Kashyap Patel Portfolio",
    locale: "en_IN",
    type: "website",
  },
  metadataBase: new URL(siteUrl),
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      {
        url: `/favicon.svg?${faviconVersion}`,
        type: "image/svg+xml",
        sizes: "any",
      },
    ],
    shortcut: [`/favicon.svg?${faviconVersion}`],
    apple: [
      {
        url: `/apple-touch-icon.svg?${faviconVersion}`,
        type: "image/svg+xml",
        sizes: "180x180",
      },
    ],
  },
  alternates: {
    canonical: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kashyap Patel — Software Engineer",
    description:
      "Full Stack, Cloud, and AI/ML engineer building high-performance systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Kashyap Patel",
    jobTitle: "Software Engineer",
    email: "kashyappatel2673@gmail.com",
    url: siteUrl,
    sameAs: [
      "https://www.linkedin.com/in/kashyap-patel2673",
      "https://github.com/DeAtHfIrE26",
      "https://leetcode.com/u/Kashyap_patel26/",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${syne.variable} ${mono.variable} ${outfit.variable}`}>
        <Script
          id="person-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <div className="ambient-orb-1" aria-hidden="true" />
        <div className="ambient-orb-2" aria-hidden="true" />
        <div className="ambient-orb-3" aria-hidden="true" />
        <LenisProvider>
          <CursorProvider>{children}</CursorProvider>
        </LenisProvider>
        <Analytics />
      </body>
    </html>
  );
}
