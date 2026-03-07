"use client"

import { useEffect, useRef, useState } from "react"

export function IdentitySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-32 lg:py-48 px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {/* Overline */}
          <div className="flex items-center gap-4 mb-12">
            <div className="w-16 h-[1px] bg-accent" />
            <span className="text-accent text-sm font-medium tracking-[0.3em] uppercase">Our Philosophy</span>
          </div>

          {/* Main Statement */}
          <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight mb-16 max-w-5xl">
            WELLNESS IS
            <br />
            <span className="text-accent">A WAY OF LIFE.</span>
          </h2>

          {/* Supporting Text */}
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
            <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed">
              FORGE is a sanctuary for those who seek balance, longevity, and inner peace. 
              A private wellness retreat where relaxation meets rejuvenation.
            </p>
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                We believe that true wellness extends far beyond exercise. It encompasses 
                mindful nutrition, restorative practices, stress management, and a commitment 
                to living fully. Our ecosystem of holistic practitioners, nutritionists, and 
                wellness experts work in harmony to nurture your best self.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Membership is reserved for individuals who understand that investing in 
                their wellbeing is the key to a longer, richer, more fulfilling life.
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className={`mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {[
            { value: "150+", label: "Members" },
            { value: "12", label: "Wellness Experts" },
            { value: "7AM-9PM", label: "Serene Hours" },
            { value: "100%", label: "Life Satisfaction" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-heading text-4xl md:text-5xl text-accent mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground tracking-wider uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
