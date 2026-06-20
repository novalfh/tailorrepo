import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteName = "Maison à Domicile — Home Visit Tailor";

export const metadata: Metadata = {
  metadataBase: new URL("https://homevisit-tailor.example.com"),
  title: {
    default: siteName,
    template: `%s · ${siteName}`,
  },
  description:
    "A master tailor who comes to your home. Bespoke suits, dresses, alterations and repairs — measured, fitted and delivered at your door.",
  keywords: [
    "home visit tailor",
    "mobile tailor",
    "bespoke suits",
    "alterations at home",
    "made to measure",
    "tailor near me",
  ],
  openGraph: {
    title: siteName,
    description:
      "A master tailor who comes to your home. Bespoke suits, dresses, alterations and repairs at your door.",
    type: "website",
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
      className={`${geistSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        {children}
      </body>
    </html>
  );
}
