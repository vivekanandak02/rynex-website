import type { Metadata, Viewport } from "next";
import {
  Plus_Jakarta_Sans,
  Space_Grotesk,
  JetBrains_Mono,
  Orbitron,
} from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-brand",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080B14",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.siteUrl),
  title: {
    default: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description:
    "RYNEX is a digital technology and innovation studio building custom websites, mobile and web applications, smart NFC & QR Google review stands, and creative digital solutions.",
  keywords: [
    "RYNEX",
    "Website Development",
    "Custom App Development",
    "NFC Google Review Stand",
    "QR Digital Menu",
    "Digital Business Solutions",
    "Creative Digital Services",
    "Video Editing",
    "Presentation Design",
  ],
  authors: [{ name: siteConfig.brand.name }],
  creator: siteConfig.brand.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${siteConfig.brand.name} — ${siteConfig.brand.positioning}`,
    description:
      "We Build Digital Experiences That Move Businesses Forward. Websites, custom applications, smart NFC solutions, and creative digital services.",
    siteName: siteConfig.brand.name,
    images: [
      {
        url: "/images/hero-3d.jpg",
        width: 1200,
        height: 675,
        alt: "RYNEX — Digital Innovation & Technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
    description:
      "From powerful websites and custom applications to smart digital solutions, RYNEX helps businesses transform ideas into reality.",
    images: ["/images/hero-3d.jpg"],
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
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${orbitron.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#080B14] text-white antialiased selection:bg-[#9061FF]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
