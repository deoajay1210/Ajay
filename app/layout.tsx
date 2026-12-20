import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Dancing_Script, Great_Vibes, Quicksand } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const hand = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dancing",
  display: "swap",
});

const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-vibes",
  display: "swap",
});

const body = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "24.12 — A Secret World Made Only For Her ❤️",
  description: "A little secret world, made with love. Only someone special knows the date.",
  // A private gift: keep it out of search engines.
  robots: { index: false, follow: false },
  openGraph: {
    title: "24.12 ❤️",
    description: "I have a little surprise for you...",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFC0CB",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${hand.variable} ${script.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
