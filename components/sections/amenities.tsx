"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Leaf, Sparkles, Coffee, Sun } from "lucide-react"

const amenities = [
  {
    title: "Organic Wellness Cafe",
    description: "Fresh juices, nourishing smoothies, and plant-based cuisine crafted by our nutritionists to fuel your vitality.",
    image: "/images/supplement-bar.jpg",
    icon: Leaf,
    items: ["Cold-Pressed Juices", "Superfood Smoothies", "Organic Teas", "Plant-Based Meals"]
  },
  {
    title: "Thermal Spa Suite",
    description: "Finnish sauna, steam room, and relaxation chambers designed to detoxify, restore, and deeply relax.",
    image: "/images/locker-room.jpg",
    icon: Sparkles,
    items: ["Finnish Sauna", "Steam Room", "Relaxation Lounge", "Aromatherapy"]
  }
]

export function AmenitiesSection() {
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
        <div className={`mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-[1px] bg-accent" />
            <span className="text-accent text-sm font-medium tracking-[0.3em] uppercase">Beyond Wellness</span>
          </div>
          <h2 className="font-heading text-5xl md:text-7xl tracking-tight mb-6">
            REFINED <span className="text-accent">COMFORTS</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Every detail curated to elevate your experience. From nourishing cuisine to restorative spaces.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {amenities.map((amenity, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${(index + 1) * 200}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={amenity.image}
                  alt={amenity.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                
                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <amenity.icon className="w-8 h-8 text-accent mb-4" />
                  <h3 className="font-heading text-3xl md:text-4xl mb-3">{amenity.title}</h3>
                  <p className="text-foreground/80 mb-6 max-w-md">{amenity.description}</p>
                  <div className="flex flex-wrap gap-3">
                    {amenity.items.map((item, itemIndex) => (
                      <span
                        key={itemIndex}
                        className="px-3 py-1 text-xs tracking-wider uppercase bg-accent/10 border border-accent/30 text-accent"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Features */}
        <div className={`grid md:grid-cols-3 gap-8 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {[
            { icon: Coffee, title: "Herbal Tea Lounge", description: "Premium organic teas and quiet contemplation spaces" },
            { icon: Sun, title: "Garden Terrace", description: "Outdoor meditation and nature connection" },
            { icon: Sparkles, title: "Personal Concierge", description: "Dedicated support for your wellness journey" }
          ].map((feature, index) => (
            <div key={index} className="p-8 border border-border hover:border-accent/50 transition-colors duration-300">
              <feature.icon className="w-6 h-6 text-accent mb-4" />
              <h4 className="font-heading text-xl mb-2">{feature.title}</h4>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
