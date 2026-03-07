"use client"

import { useEffect, useRef, useState } from "react"
import { Sun, Salad, Moon, Heart } from "lucide-react"

const programs = [
  {
    icon: Heart,
    title: "Longevity Program",
    duration: "Ongoing",
    description: "A comprehensive approach to extending healthspan and lifespan through personalized wellness protocols, nutrition, and lifestyle optimization.",
    features: ["Biomarker Tracking", "Anti-Aging Protocols", "Personalized Nutrition", "Stress Reduction"]
  },
  {
    icon: Salad,
    title: "Nutritional Wellness",
    duration: "12 Weeks",
    description: "Transform your relationship with food through mindful eating, personalized meal planning, and nutritional education for lasting vitality.",
    features: ["Custom Meal Plans", "Cooking Workshops", "Gut Health Focus", "Supplement Guidance"]
  },
  {
    icon: Moon,
    title: "Rest & Restore",
    duration: "8 Weeks",
    description: "Reclaim quality sleep and deep relaxation. Master the art of rest through sleep optimization and restorative practices.",
    features: ["Sleep Analysis", "Relaxation Techniques", "Evening Rituals", "Recovery Protocols"]
  },
  {
    icon: Sun,
    title: "Mindful Living",
    duration: "Ongoing",
    description: "Cultivate presence, reduce stress, and find balance through meditation, mindfulness practices, and intentional living.",
    features: ["Daily Meditation", "Mindfulness Training", "Stress Management", "Life Coaching"]
  }
]

export function ProgramsSection() {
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
    <section ref={sectionRef} id="programs" className="py-32 lg:py-48 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="inline-flex items-center gap-4 mb-8">
            <div className="w-16 h-[1px] bg-accent" />
            <span className="text-accent text-sm font-medium tracking-[0.3em] uppercase">Wellness Programs</span>
            <div className="w-16 h-[1px] bg-accent" />
          </div>
          <h2 className="font-heading text-5xl md:text-7xl tracking-tight mb-6">
            CURATED <span className="text-accent">JOURNEYS</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Holistic programs designed to nurture your body, calm your mind, and enrich your life. Each journey is tailored to your unique path.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className={`group p-8 lg:p-10 border border-border bg-background hover:border-accent/50 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 flex items-center justify-center border border-accent/30 group-hover:bg-accent/10 transition-colors duration-300">
                  <program.icon className="w-6 h-6 text-accent" />
                </div>
                <span className="text-sm text-accent uppercase tracking-wider">{program.duration}</span>
              </div>

              {/* Content */}
              <h3 className="font-heading text-3xl mb-4">{program.title}</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">{program.description}</p>

              {/* Features */}
              <div className="grid grid-cols-2 gap-3">
                {program.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-accent" />
                    <span className="text-sm text-foreground/80">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
