"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ fullName: "", email: "", phone: "", message: "" })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-20 bg-[#FFFAFA]">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#228B22]">
          Get In Touch
        </h2>
        <p className="text-center text-[#333333] text-lg mb-12 max-w-2xl mx-auto">
          Have questions? We're here to help you find your perfect tree
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="shadow-lg border-2 border-[#D4AF37] rounded-xl">
            <CardContent className="p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="text-2xl font-bold text-[#228B22] mb-2">Thank You!</h3>
                  <p className="text-[#333333]">We'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="fullName" className="text-[#228B22] font-semibold">
                      Full Name *
                    </Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="mt-2 border-[#228B22] focus:ring-[#228B22]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-[#228B22] font-semibold">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="mt-2 border-[#228B22] focus:ring-[#228B22]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-[#228B22] font-semibold">
                      Phone
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="mt-2 border-[#228B22] focus:ring-[#228B22]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="message" className="text-[#228B22] font-semibold">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="mt-2 border-[#228B22] focus:ring-[#228B22]"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-[#9B2335] hover:bg-[#7a1c29] text-white font-semibold py-6 text-lg rounded-lg"
                  >
                    Send Message
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="shadow-lg border-2 border-[#D4AF37] rounded-xl">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">📍</div>
                  <div>
                    <h3 className="text-xl font-bold text-[#228B22] mb-2">Address</h3>
                    <p className="text-[#333333]">
                      123 Pine Tree Lane
                      <br />
                      Portland, OR 97201
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-2 border-[#D4AF37] rounded-xl">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">📞</div>
                  <div>
                    <h3 className="text-xl font-bold text-[#228B22] mb-2">Phone</h3>
                    <p className="text-[#333333]">(503) 555-TREE</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-2 border-[#D4AF37] rounded-xl">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">🕐</div>
                  <div>
                    <h3 className="text-xl font-bold text-[#228B22] mb-2">Hours</h3>
                    <p className="text-[#333333]">
                      Mon-Sun: 9AM - 8PM
                      <br />
                      (Nov 15 - Dec 24)
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
