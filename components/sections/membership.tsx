"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Shield, Users, Clock, Star } from "lucide-react"

const benefits = [
  {
    icon: Shield,
    title: "Private Sanctuary",
    description: "An intimate space of tranquility. Your personal retreat from the world."
  },
  {
    icon: Users,
    title: "Intimate Community",
    description: "A carefully curated membership of like-minded individuals seeking balance."
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Book sessions, treatments, and consultations at your convenience."
  },
  {
    icon: Star,
    title: "Personal Guidance",
    description: "Dedicated wellness team to support every aspect of your journey."
  }
]

export function MembershipSection() {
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
    <section ref={sectionRef} id="membership" className="py-32 lg:py-48 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-accent rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border border-accent rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="inline-flex items-center gap-4 mb-8">
            <div className="w-16 h-[1px] bg-accent" />
            <span className="text-accent text-sm font-medium tracking-[0.3em] uppercase">Join Our Circle</span>
            <div className="w-16 h-[1px] bg-accent" />
          </div>
          <h2 className="font-heading text-5xl md:text-7xl tracking-tight mb-6">
            A PLACE <span className="text-accent">TO BELONG</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Membership at FORGE is an invitation to slow down, restore balance, 
            and embrace a life of intentional wellness and lasting vitality.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="text-center p-8 border border-border hover:border-accent/50 transition-all duration-300 group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 border border-accent/30 mb-6 group-hover:bg-accent/10 transition-colors duration-300">
                <benefit.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-heading text-xl mb-3">{benefit.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Membership Statement */}
        <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="p-12 lg:p-16 border border-accent/30 bg-secondary/20">
            <p className="font-heading text-3xl md:text-4xl mb-6 leading-tight">
              &ldquo;INVEST IN YOUR WELLBEING. INVEST IN <span className="text-accent">YOUR LIFE</span>.&rdquo;
            </p>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Begin with a personal consultation to explore our sanctuary. 
              Our team will understand your aspirations and create a path toward lasting wellness.
            </p>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-10 py-4 text-sm font-medium tracking-wider uppercase bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300"
            >
              Begin Your Journey
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
