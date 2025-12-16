import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Suspense } from "react"
import { Analytics } from "@vercel/analytics/react"
import { ErrorBoundary } from "@/components/error-boundary"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: "Evergreen Christmas Trees - Premium Fraser & Noble Firs | Free Delivery Portland",
  description:
    "Premium Christmas trees delivered to your door in Portland. Fresh-cut Fraser Firs, Noble Firs & Nordmann Firs from $79. Free delivery over $100 + setup included. 30-day guarantee.",
  keywords: [
    "christmas trees",
    "fraser fir",
    "noble fir",
    "nordmann fir",
    "christmas tree delivery",
    "fresh christmas trees",
    "holiday trees",
    "evergreen trees",
    "christmas tree shop",
    "portland christmas trees",
    "christmas tree farm",
    "real christmas trees",
  ],
  authors: [{ name: "Evergreen Christmas Trees" }],
  creator: "Evergreen Christmas Trees",
  publisher: "Evergreen Christmas Trees",
  metadataBase: new URL("https://evergreen-christmas-trees.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://evergreen-christmas-trees.com",
    title: "Evergreen Christmas Trees - Fresh Premium Trees Delivered to Your Door",
    description:
      "Premium Fraser Firs, Noble Firs & Nordmann Firs from $79-$249. Fresh cut daily, free delivery over $100, setup included. Portland's trusted Christmas tree farm since 1973.",
    siteName: "Evergreen Christmas Trees",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Evergreen Christmas Trees - Premium Fraser Fir and Noble Fir trees",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@evergreentrees",
    creator: "@evergreentrees",
    title: "Evergreen Christmas Trees - Fresh Premium Trees Delivered",
    description:
      "Premium Fraser & Noble Firs from $79. Free delivery over $100 in Portland. Fresh cut daily + setup included. 30-day guarantee.",
    images: ["/twitter-image.jpg"],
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
}

export const viewport = {
  themeColor: "#228B22",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased">
        <ErrorBoundary>
          <Suspense fallback={null}>{children}</Suspense>
        </ErrorBoundary>
        <Analytics />
      </body>
    </html>
  )
}
