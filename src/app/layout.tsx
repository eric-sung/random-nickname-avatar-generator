import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from '@next/third-parties/google';

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Random Nickname & Pixel Avatar Generator | Human & Pet Names",
  description: "Generate unique pixel-style avatars and creative nicknames for humans and pets with just one click. Perfect for gaming profiles, social media accounts, or just for fun!",
  keywords: ["random nickname", "pixel avatar", "avatar generator", "nickname generator", "gaming profile", "pet name generator", "username generator", "pixel art"],
  authors: [{ name: "Random Nickname Generator" }],
  creator: "Random Nickname Generator",
  publisher: "Random Nickname Generator",
  openGraph: {
    title: "Random Nickname & Pixel Avatar Generator",
    description: "Generate unique pixel-style avatars and creative nicknames for humans and pets with just one click.",
    url: "https://random-nickname-avatar.com",
    siteName: "Random Nickname & Avatar Generator",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Random Nickname & Pixel Avatar Generator",
    description: "Generate unique pixel-style avatars and creative nicknames for humans and pets with just one click.",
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
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          {children}
        </main>
        <Footer />
      </body>
      <GoogleAnalytics gaId="G-Z3CCKS28744" />
    </html>
  );
}
