// Updated layout.tsx with production optimizations
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Provider } from "@/components/ui/provider";
import Header from "@/components/home/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: 'swap',
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "BlogSite - Modern Blogging Platform",
    template: "%s | BlogSite"
  },
  description: "A modern blogging platform built with Next.js, featuring professional articles, insights, and tutorials.",
  keywords: ["blog", "articles", "technology", "tutorials", "insights"],
  authors: [{ name: "BlogSite Team" }],
  creator: "BlogSite",
  publisher: "BlogSite",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://yourblog.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'BlogSite',
    title: 'BlogSite - Modern Blogging Platform',
    description: 'A modern blogging platform built with Next.js',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BlogSite',
    description: 'A modern blogging platform built with Next.js',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'google-adsense-account': 'ca-pub-8810989724086854',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-8810989724086854" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="dns-prefetch" href="//pagead2.googlesyndication.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Provider>
          <Header />
          <main>{children}</main>
        </Provider>
        
        {/* Google AdSense Script - Production Ready */}
        <Script
          id="adsense-script"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8810989724086854"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        
        {/* Web Analytics - Add your analytics here */}
        <Script
          id="analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              // Add Google Analytics, PostHog, or other analytics here
              console.log('Analytics initialized');
            `,
          }}
        />
      </body>
    </html>
  );
}