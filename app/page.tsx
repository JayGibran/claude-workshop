import { Hero } from "@/components/landing/hero"
import { Features } from "@/components/landing/features"
import { Products } from "@/components/landing/products"
import { Team } from "@/components/landing/team"
import { FAQ } from "@/components/landing/faq"
import { Contact } from "@/components/landing/contact"
import { Footer } from "@/components/landing/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Evergreen Christmas Trees - Find Your Perfect Tree",
  description:
    "Premium Fraser Firs, Noble Firs & Nordmann Firs delivered to your door. Fresh cut daily, free delivery, setup included, and 30-day guarantee.",
}

export default function Home() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://evergreen-christmas-trees.com/#business",
    name: "Evergreen Christmas Trees",
    description: "Premium Christmas tree farm delivering fresh Fraser Firs, Noble Firs & Nordmann Firs to Portland area. Family-owned since 1973.",
    url: "https://evergreen-christmas-trees.com",
    telephone: "(503) 555-8733",
    priceRange: "$79-$249",
    image: "https://images.unsplash.com/photo-1512389098783-66b81f86e199?q=80&w=1200",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Pine Tree Lane",
      addressLocality: "Portland",
      addressRegion: "OR",
      postalCode: "97201",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 45.5152,
      longitude: -122.6784,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "09:00",
        closes: "20:00",
        validFrom: "2024-11-15",
        validThrough: "2024-12-24",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "247",
    },
    sameAs: [
      "https://facebook.com/evergreenchristmastrees",
      "https://instagram.com/evergreenchristmastrees",
      "https://tiktok.com/@evergreentrees",
    ],
  }

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://evergreen-christmas-trees.com/#organization",
    name: "Evergreen Christmas Trees",
    url: "https://evergreen-christmas-trees.com",
    logo: "https://evergreen-christmas-trees.com/logo.png",
    description: "Third-generation family Christmas tree farm providing premium Fraser Firs, Noble Firs, and Nordmann Firs with delivery and setup services.",
    foundingDate: "1973",
    founders: [
      {
        "@type": "Person",
        name: "Tom Mitchell",
      },
      {
        "@type": "Person",
        name: "Sarah Mitchell",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-503-555-8733",
      contactType: "customer service",
      availableLanguage: ["English"],
      areaServed: "Portland Metro Area",
    },
  }

  const products = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Fraser Fir Christmas Tree",
      description: "Classic Fraser Fir with excellent needle retention and traditional Christmas scent. Perfect for families.",
      image: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?q=80&w=800",
      brand: {
        "@type": "Brand",
        name: "Evergreen Christmas Trees",
      },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: "79",
        highPrice: "199",
        offerCount: "4",
        availability: "https://schema.org/InStock",
        url: "https://evergreen-christmas-trees.com/#products",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        reviewCount: "124",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Noble Fir Christmas Tree",
      description: "Noble Fir with strong branches perfect for heavy ornaments. Beautiful blue-green color.",
      image: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=800",
      brand: {
        "@type": "Brand",
        name: "Evergreen Christmas Trees",
      },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: "89",
        highPrice: "219",
        offerCount: "4",
        availability: "https://schema.org/InStock",
        url: "https://evergreen-christmas-trees.com/#products",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "98",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Nordmann Fir Christmas Tree",
      description: "Nordmann Fir with soft needles, ideal for families with children. Excellent needle retention.",
      image: "https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?q=80&w=800",
      brand: {
        "@type": "Brand",
        name: "Evergreen Christmas Trees",
      },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: "99",
        highPrice: "249",
        offerCount: "4",
        availability: "https://schema.org/InStock",
        url: "https://evergreen-christmas-trees.com/#products",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "87",
      },
    },
  ]

  return (
    <>
      {/* Structured Data - LocalBusiness */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* Structured Data - Organization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      {/* Structured Data - Products */}
      {products.map((product, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }}
        />
      ))}

      <main className="min-h-screen">
        <Hero />
        <Features />
        <Products />
        <Team />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
