import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PT. Inti Aryatama Mandiri - Professional Web Development Services",
  description:
    "Professional web development and IT solutions company in Bekasi. We create modern, responsive, and SEO-optimized websites for businesses. Expert in Next.js, React, TypeScript, and e-commerce development.",
  keywords:
    "web development, website design, IT solutions, Bekasi, company profile website, e-commerce development, responsive design, SEO optimization, Next.js, React, TypeScript",
  authors: [{ name: "PT. Inti Aryatama Mandiri" }],
  creator: "PT. Inti Aryatama Mandiri",
  publisher: "PT. Inti Aryatama Mandiri",
  metadataBase: new URL("https://intiaryatamamandiri.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://intiaryatamamandiri.com",
    siteName: "PT. Inti Aryatama Mandiri",
    title: "PT. Inti Aryatama Mandiri - Professional Web Development Services",
    description:
      "Professional web development and IT solutions company in Bekasi. We create modern, responsive, and SEO-optimized websites for businesses.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PT. Inti Aryatama Mandiri - Professional Web Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PT. Inti Aryatama Mandiri - Professional Web Development Services",
    description:
      "Professional web development and IT solutions company in Bekasi. We create modern, responsive, and SEO-optimized websites for businesses.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#2563eb" />
        <meta name="msapplication-TileColor" content="#2563eb" />
        <Script
          src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"
          strategy="beforeInteractive"
        />
      </head>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
