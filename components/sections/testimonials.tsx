"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "FORGE gave me back what decades of work took away: peace, vitality, and presence. I finally understand what it means to truly live well.",
    name: "Richard Ashworth",
    role: "Retired Executive",
    image: "/images/member-1.jpg"
  },
  {
    quote: "The holistic approach here changed everything. My sleep improved, stress melted away, and I feel more alive at 45 than I did at 25.",
    name: "Catherine Moore",
    role: "Art Collector",
    image: "/images/member-2.jpg"
  },
  {
    quote: "Longevity isn't about adding years to life, it's about adding life to years. FORGE taught me that, and I've never felt more fulfilled.",
    name: "William Sterling",
    role: "Philanthropist",
    image: "/images/member-3.jpg"
  }
]

export function TestimonialsSection() {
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
    <section ref={sectionRef} className="py-32 lg:py-48 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="inline-flex items-center gap-4 mb-8">
            <div className="w-16 h-[1px] bg-accent" />
            <span className="text-accent text-sm font-medium tracking-[0.3em] uppercase">Success Stories</span>
            <div className="w-16 h-[1px] bg-accent" />
          </div>
          <h2 className="font-heading text-5xl md:text-7xl tracking-tight">
            WELLNESS <span className="text-accent">JOURNEYS</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group relative bg-background p-8 lg:p-10 border border-border hover:border-accent/50 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${(index + 1) * 200}ms` }}
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-accent/30 mb-6" />
              
              {/* Quote Text */}
              <p className="text-foreground/90 leading-relaxed mb-8 text-lg">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 overflow-hidden rounded-full">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <div>
                  <p className="font-heading text-lg">{testimonial.name}</p>
                  <p className="text-sm text-accent">{testimonial.role}</p>
                </div>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-accent/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
