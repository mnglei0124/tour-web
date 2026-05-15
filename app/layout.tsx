import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nora Tour Mongolia — Discover the Untamed Beauty",
  description:
    "Experience Mongolia like never before with Nora Tour. Expert-guided tours through the Gobi Desert, Khövsgöl Lake, and beyond. Book your adventure today.",
  keywords: [
    "Mongolia tours",
    "Gobi Desert tour",
    "Khövsgöl Lake",
    "Mongolia travel",
    "Nora Tour",
    "nomadic experience",
  ],
  openGraph: {
    title: "Nora Tour Mongolia — Discover the Untamed Beauty",
    description:
      "Experience Mongolia like never before with Nora Tour. Expert-guided tours through the Gobi Desert, Khövsgöl Lake, and beyond.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
