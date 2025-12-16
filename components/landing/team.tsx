"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const teamMembers = [
  {
    name: "Tom & Sarah Mitchell",
    role: "Founders",
    bio: "Third-generation tree farmers bringing 50 years of tradition to your home",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400",
    initials: "TM",
    alt: "Tom and Sarah Mitchell, founders of Evergreen Christmas Trees family farm",
  },
  {
    name: "Jake Rodriguez",
    role: "Head of Delivery",
    bio: "Making sure your tree arrives fresh and on time",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400",
    initials: "JR",
    alt: "Jake Rodriguez, Head of Delivery at Evergreen Christmas Trees",
  },
  {
    name: "Emma Chen",
    role: "Customer Care",
    bio: "Here to help you find the perfect tree",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400",
    initials: "EC",
    alt: "Emma Chen, Customer Care specialist at Evergreen Christmas Trees",
  },
]

export function Team() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#228B22]">
          Meet the Evergreen Family
        </h2>
        <p className="text-center text-[#333333] text-lg mb-12 max-w-2xl mx-auto">
          A dedicated team passionate about bringing joy to your holidays
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-[#D4AF37] border-2 rounded-xl"
            >
              <CardContent className="p-6 text-center">
                <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-[#228B22]">
                  <AvatarImage src={member.image} alt={member.alt} />
                  <AvatarFallback className="bg-[#228B22] text-white text-2xl">
                    {member.initials}
                  </AvatarFallback>
                </Avatar>
                <h3 className="text-xl font-bold mb-2 text-[#228B22]">{member.name}</h3>
                <p className="text-[#9B2335] font-semibold mb-3">{member.role}</p>
                <p className="text-[#333333] leading-relaxed">{member.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
