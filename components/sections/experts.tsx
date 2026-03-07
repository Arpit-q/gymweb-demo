"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

const experts = [
  {
    name: "Julian Rivers",
    role: "Wellness Director",
    specialty: "Holistic Health & Meditation",
    image: "/images/trainer-1.jpg",
    credentials: ["Certified Yoga Therapist", "15+ Years Experience", "Ayurvedic Practitioner"]
  },
  {
    name: "Sophia Laurent",
    role: "Lead Yoga Instructor",
    specialty: "Restorative & Mindfulness",
    image: "/images/trainer-2.jpg",
    credentials: ["RYT-500 Certified", "Meditation Guide", "Breathwork Specialist"]
  },
  {
    name: "Dr. Helena Pearce",
    role: "Longevity Physician",
    specialty: "Integrative Medicine",
    image: "/images/physician.jpg",
    credentials: ["MD Integrative Medicine", "Anti-Aging Specialist", "Functional Medicine"]
  },
  {
    name: "Dr. Maya Sterling",
    role: "Holistic Nutritionist",
    specialty: "Nourishment & Vitality",
    image: "/images/dietician.jpg",
    credentials: ["PhD Nutritional Science", "Gut Health Expert", "Plant-Based Wellness"]
  }
]

export function ExpertsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="team" className="py-32 lg:py-48 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="inline-flex items-center gap-4 mb-8">
            <div className="w-16 h-[1px] bg-accent" />
            <span className="text-accent text-sm font-medium tracking-[0.3em] uppercase">Our Guides</span>
            <div className="w-16 h-[1px] bg-accent" />
          </div>
          <h2 className="font-heading text-5xl md:text-7xl tracking-tight mb-6">
            YOUR WELLNESS <span className="text-accent">TEAM</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A carefully selected team of holistic practitioners dedicated to guiding you toward optimal wellbeing and lasting vitality.
          </p>
        </div>

        {/* Experts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {experts.map((expert, index) => (
            <div
              key={index}
              className={`group transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-[3/4] mb-6 overflow-hidden">
                <Image
                  src={expert.image}
                  alt={expert.name}
                  fill
                  className="object-cover transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div>
                <h3 className="font-heading text-2xl mb-1">{expert.name}</h3>
                <p className="text-accent text-sm tracking-wider uppercase mb-2">{expert.role}</p>
                <p className="text-muted-foreground text-sm mb-4">{expert.specialty}</p>
                
                {/* Credentials */}
                <div className="space-y-2">
                  {expert.credentials.map((credential, credIndex) => (
                    <div key={credIndex} className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-accent" />
                      <span className="text-xs text-muted-foreground">{credential}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
