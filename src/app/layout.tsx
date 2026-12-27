import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const siteUrl = "https://juwok.com";
const siteTitle = "Joshua Ubani-Wokoma | Software Engineer, Web & Mobile";
const siteDescription =
  "Joshua Ubani-Wokoma is a software engineer building web and mobile products with React, React Native and Node.js. See projects and get in touch.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: "Joshua Ubani-Wokoma" }],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/codeblooded.png",
  },
  openGraph: {
    url: siteUrl,
    type: "website",
    title: siteTitle,
    description: siteDescription,
    siteName: "Joshua Ubani-Wokoma",
    images: [
      {
        url: "/preview.png",
        alt: siteDescription,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/preview.png"],
    creator: "@jo_codes",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Joshua Ubani-Wokoma",
  alternateName: "JuszJo",
  url: `${siteUrl}/`,
  jobTitle: "Software Engineer",
  sameAs: [
    "https://github.com/JuszJo",
    "https://www.linkedin.com/in/joshua-ubani-wokoma-560098227",
    "https://twitter.com/jo_codes",
    "https://blog.juwok.com",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`} data-scroll-behavior="smooth">
      <head>
        <meta property="og:logo" content={`${siteUrl}/codeblooded.png`} />
        <meta name="twitter:domain" content="juwok.com" />
        <meta name="twitter:url" content={siteUrl} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
