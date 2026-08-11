import type { Metadata } from "next";
import { Great_Vibes, Cormorant_Garamond, Amiri } from "next/font/google";
import "./globals.css";

const scriptFont = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const serifFont = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const arabicFont = Amiri({
  weight: ["400", "700"],
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shahana & Rashid | Wedding Invitation",
  description:
    "With hearts full of gratitude and joy, we invite you to witness our union — a sacred beginning, blessed by family and cherished by all those we hold dear.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${scriptFont.variable} ${serifFont.variable} ${arabicFont.variable} font-serif`}
      >
        {children}
      </body>
    </html>
  );
}
