"use client"

import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: "🌲",
    title: "Fresh Cut Daily",
    description: "Trees cut within 24 hours of delivery for maximum freshness",
  },
  {
    icon: "🚚",
    title: "Free Delivery",
    description: "Same-day delivery within 20 miles, free for orders over $100",
  },
  {
    icon: "⭐",
    title: "Setup Included",
    description: "We'll set up your tree stand and add water",
  },
  {
    icon: "✅",
    title: "30-Day Guarantee",
    description: "Not happy? Full refund, no questions asked",
  },
]

export function Features() {
  return (
    <section className="py-20 bg-[#FFFAFA]">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#228B22]">
          Why Choose Evergreen?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 border-[#D4AF37] border-2 rounded-xl"
            >
              <CardContent className="p-6 text-center">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-[#228B22]">{feature.title}</h3>
                <p className="text-[#333333] leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
