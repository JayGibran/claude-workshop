"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"

const faqs = [
  {
    question: "How fresh are your Christmas trees?",
    answer:
      "All our trees are cut within 24 hours of delivery to ensure maximum freshness. We cut trees daily during the holiday season (November 15 - December 24), so you're guaranteed to receive the freshest possible tree. This means better needle retention and longer-lasting beauty in your home.",
  },
  {
    question: "Do you deliver and set up the Christmas tree?",
    answer:
      "Yes! Free delivery is included for orders over $100 within 20 miles of Portland. Our team will deliver your tree to your home, set it up in your tree stand, and add water. Same-day delivery is available for orders placed before noon.",
  },
  {
    question: "What's the difference between Fraser Fir, Noble Fir, and Nordmann Fir?",
    answer:
      "Fraser Firs ($79-$199) have excellent needle retention and the classic Christmas scent. Noble Firs ($89-$219) feature strong branches perfect for heavy ornaments and have a beautiful blue-green color. Nordmann Firs ($99-$249) have soft needles that don't drop and are ideal for families with children or pets.",
  },
  {
    question: "What sizes do your Christmas trees come in?",
    answer:
      "We offer four standard sizes: 5ft, 6ft, 7ft, and 8ft trees. The 5-6ft trees are perfect for apartments or smaller rooms, while 7-8ft trees work well in homes with standard to high ceilings. We can help you choose the right size based on your space during consultation.",
  },
  {
    question: "What is your 30-day guarantee?",
    answer:
      "We stand behind our trees with a full 30-day satisfaction guarantee. If you're not completely happy with your tree for any reason, contact us within 30 days of delivery for a full refund—no questions asked. We're confident you'll love your Evergreen Christmas tree!",
  },
  {
    question: "How do I keep my Christmas tree fresh longer?",
    answer:
      "Keep your tree in water at all times—a fresh tree can drink up to a gallon of water in the first 24 hours. Place it away from heat sources like fireplaces, radiators, and direct sunlight. We provide detailed care instructions with every tree, and our team is always available to answer questions.",
  },
  {
    question: "Can I order a tree for pickup instead of delivery?",
    answer:
      "Absolutely! You're welcome to visit our farm at 123 Pine Tree Lane, Portland, OR 97201 to select and pick up your tree. We're open Mon-Sun 9AM-8PM from November 15 through December 24. Walk-ins are welcome, or call (503) 555-TREE to reserve a specific tree.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }

  return (
    <section className="py-20 bg-white">
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#228B22]">
          Frequently Asked Questions
        </h2>
        <p className="text-center text-[#333333] text-lg mb-12 max-w-2xl mx-auto">
          Everything you need to know about our premium Christmas trees
        </p>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <Card
              key={index}
              className="border-2 border-[#D4AF37] rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left p-6 flex justify-between items-start gap-4 hover:bg-[#FFFAFA] transition-colors"
              >
                <h3 className="text-lg font-bold text-[#228B22] pr-4">{faq.question}</h3>
                <span
                  className={`text-2xl text-[#228B22] transition-transform flex-shrink-0 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 text-[#333333] leading-relaxed">
                  <p>{faq.answer}</p>
                </div>
              )}
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-[#333333] mb-4">Still have questions?</p>
          <a
            href="#contact"
            className="inline-block bg-[#9B2335] hover:bg-[#7a1c29] text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  )
}
