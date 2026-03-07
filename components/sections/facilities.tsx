"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Leaf, Waves, Heart } from "lucide-react"

const facilities = [
  {
    title: "Meditation & Yoga Studio",
    description: "A tranquil space for mindfulness, yoga, and inner peace. Designed with natural elements to foster deep relaxation and mental clarity.",
    image: "/images/strength-training.jpg",
    icon: Leaf,
    features: ["Daily Yoga Classes", "Guided Meditation", "Breathwork Sessions", "Private Retreats"]
  },
  {
    title: "Aqua Wellness Pool",
    description: "A serene infinity pool with therapeutic waters, offering aqua therapy, gentle swimming, and meditative floating experiences.",
    image: "/images/cardio-zone.jpg",
    icon: Waves,
    features: ["Heated Infinity Pool", "Aqua Therapy", "Relaxation Loungers", "Garden Views"]
  },
  {
    title: "Holistic Spa & Recovery",
    description: "Restorative treatments designed to rejuvenate body and mind. From massage therapy to aromatherapy, experience complete renewal.",
    image: "/images/recovery-zone.jpg",
    icon: Heart,
    features: ["Massage Therapy", "Aromatherapy", "Body Treatments", "Detox Programs"]
  }
]

export function FacilitiesSection() {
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
    <section ref={sectionRef} id="facilities" className="py-32 lg:py-48 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className={`mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-[1px] bg-accent" />
            <span className="text-accent text-sm font-medium tracking-[0.3em] uppercase">Wellness Spaces</span>
          </div>
          <h2 className="font-heading text-5xl md:text-7xl tracking-tight mb-6">
            NURTURING <span className="text-accent">ENVIRONMENTS</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Thoughtfully designed spaces for restoration, reflection, and renewal. Every element crafted to promote healing.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="space-y-24">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${(index + 1) * 200}ms` }}
            >
              {/* Image */}
              <div className={`relative aspect-[4/3] overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Image
                  src={facility.image}
                  alt={facility.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <facility.icon className="w-8 h-8 text-accent" />
                </div>
              </div>

              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <h3 className="font-heading text-4xl md:text-5xl mb-6">{facility.title}</h3>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">{facility.description}</p>
                <ul className="grid grid-cols-2 gap-4">
                  {facility.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-accent" />
                      <span className="text-sm text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
