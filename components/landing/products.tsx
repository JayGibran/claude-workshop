"use client"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const products = [
  {
    name: "Fraser Fir",
    priceRange: "$79 - $199",
    description: "Classic Christmas scent, excellent needle retention",
    sizes: ["5ft", "6ft", "7ft", "8ft"],
    image: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?q=80&w=800",
    alt: "Fresh Fraser Fir Christmas tree with excellent needle retention - perfect traditional Christmas tree",
  },
  {
    name: "Noble Fir",
    priceRange: "$89 - $219",
    description: "Strong branches, perfect for heavy ornaments",
    sizes: ["5ft", "6ft", "7ft", "8ft"],
    image: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=800",
    alt: "Noble Fir Christmas tree with strong branches ideal for heavy ornaments and decorations",
  },
  {
    name: "Nordmann Fir",
    priceRange: "$99 - $249",
    description: "Soft needles, ideal for families with children",
    sizes: ["5ft", "6ft", "7ft", "8ft"],
    image: "https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?q=80&w=800",
    alt: "Nordmann Fir Christmas tree with soft needles perfect for families with children and pets",
  },
]

export function Products() {
  return (
    <section id="products" className="py-20 bg-gradient-to-b from-[#FFFAFA] to-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#228B22]">
          Our Premium Selection
        </h2>
        <p className="text-center text-[#333333] text-lg mb-12 max-w-2xl mx-auto">
          Handpicked trees from our family farm to bring holiday magic to your home
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card
              key={index}
              className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-[#D4AF37] rounded-xl"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width="800"
                  height="600"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl text-[#228B22]">{product.name}</CardTitle>
                <p className="text-2xl font-bold text-[#9B2335]">{product.priceRange}</p>
              </CardHeader>
              <CardContent>
                <p className="text-[#333333] mb-4">{product.description}</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <Badge key={size} variant="outline" className="border-[#228B22] text-[#228B22]">
                      {size}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-[#9B2335] hover:bg-[#7a1c29] text-white font-semibold rounded-lg">
                  Order Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
