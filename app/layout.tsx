import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Royallio — Africa's Financial Intelligence Platform",
    template: "%s — Royallio",
  },
  description:
    "Bloomberg-grade financial intelligence built for Africa and the world. Real-time data from 30+ exchanges, AI-powered signals, and deep local market integration.",
  keywords: ["Africa finance", "NSE", "JSE", "African stocks", "financial intelligence", "investment Africa"],
  authors: [{ name: "Royallio AG" }],
  creator: "Royallio AG",
  openGraph: {
    type: "website",
    siteName: "Royallio",
    title: "Royallio — Africa's Financial Intelligence Platform",
    description: "Bloomberg-grade financial intelligence for Africa and the world.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@royallio",
    title: "Royallio — Africa's Financial Intelligence Platform",
  },
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='8' fill='%2304080F'/%3E%3Cpolygon points='24,4 44,15 44,33 24,44 4,33 4,15' fill='none' stroke='%2300D4AA' stroke-width='1.5'/%3E%3Cpolygon points='24,4 44,15 24,26 4,15' fill='rgba(0,212,170,0.09)'/%3E%3Cline x1='4' y1='15' x2='24' y2='26' stroke='%2300D4AA' stroke-width='1.5'/%3E%3Cline x1='44' y1='15' x2='24' y2='26' stroke='rgba(0,212,170,0.4)' stroke-width='1.5'/%3E%3Cline x1='24' y1='26' x2='24' y2='44' stroke='%2300D4AA' stroke-width='1.5'/%3E%3Ccircle cx='24' cy='4' r='2.5' fill='%2300D4AA'/%3E%3C/svg%3E",
        type: "image/svg+xml",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#04080F",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
