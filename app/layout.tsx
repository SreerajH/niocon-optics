import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const deva = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  variable: "--font-deva",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Niocon Optics | Designer Frames & Eye Care in Kalbadevi, Mumbai — Since 1936",
  description:
    "A heritage Kalbadevi optician since 1936. Designer frames (Versace, Burberry & more), Crizal progressive and blue-light lenses, free eye check-up. Owner-guided service in South Mumbai.",
  openGraph: {
    title:
      "Niocon Optics — Designer Frames & Eye Care in Kalbadevi, since 1936",
    description:
      "Four generations of South Mumbai opticians. Designer frames, Crizal lenses, free eye check-up on Kalbadevi Road.",
    type: "website",
    locale: "en_IN",
  },
  metadataBase: new URL("https://niocon-optics.example"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${deva.variable}`}
    >
      <body className="font-body bg-ivory text-ink">{children}</body>
    </html>
  );
}
