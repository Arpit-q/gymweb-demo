"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react"

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    goal: "",
    time: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormState(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section ref={sectionRef} id="contact" className="py-32 lg:py-48 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column - Info */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-[1px] bg-accent" />
              <span className="text-accent text-sm font-medium tracking-[0.3em] uppercase">Get in Touch</span>
            </div>
            <h2 className="font-heading text-5xl md:text-7xl tracking-tight mb-6">
              BEGIN YOUR <span className="text-accent">WELLNESS PATH</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-12 leading-relaxed">
              Take the first step towards a life of balance and vitality. 
              Schedule a personal consultation and discover our sanctuary.
            </p>

            {/* Contact Info */}
            <div className="space-y-6 mb-12">
              {[
                { icon: MapPin, label: "Location", value: "123 Elite District, Manhattan, NY 10001" },
                { icon: Phone, label: "Phone", value: "+1 (212) 555-FORGE" },
                { icon: Mail, label: "Email", value: "wellness@forgesanctuary.com" }
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center border border-border">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
                    <p className="text-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Hours */}
            <div className="p-6 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-accent" />
                <span className="font-heading text-lg">Operating Hours</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monday - Friday</span>
                  <span className="text-foreground">7:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saturday - Sunday</span>
                  <span className="text-foreground">8:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Spa Services</span>
                  <span className="text-foreground">By Appointment</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div className="p-8 lg:p-12 border border-border bg-secondary/20">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-accent">
                    <ArrowRight className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-heading text-3xl mb-4">REQUEST RECEIVED</h3>
                  <p className="text-muted-foreground">
                    Our membership team will contact you within 24 hours to schedule your private tour.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="font-heading text-3xl mb-2">REQUEST A CONSULTATION</h3>
                  <p className="text-muted-foreground mb-8">
                    Fill out the form below and our team will reach out to schedule your visit.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm uppercase tracking-wider mb-2">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-background border border-border focus:border-accent focus:outline-none transition-colors text-foreground"
                        placeholder="Your name"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className="block text-sm uppercase tracking-wider mb-2">Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formState.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-background border border-border focus:border-accent focus:outline-none transition-colors text-foreground"
                          placeholder="your@email.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm uppercase tracking-wider mb-2">Phone</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formState.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-background border border-border focus:border-accent focus:outline-none transition-colors text-foreground"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="goal" className="block text-sm uppercase tracking-wider mb-2">Primary Wellness Interest</label>
                      <select
                        id="goal"
                        name="goal"
                        value={formState.goal}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-background border border-border focus:border-accent focus:outline-none transition-colors text-foreground"
                      >
                        <option value="">Select your interest</option>
                        <option value="longevity">Longevity & Anti-Aging</option>
                        <option value="nutrition">Nutritional Wellness</option>
                        <option value="mindfulness">Meditation & Mindfulness</option>
                        <option value="relaxation">Spa & Relaxation</option>
                        <option value="holistic">Holistic Wellness</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="time" className="block text-sm uppercase tracking-wider mb-2">Preferred Visit Time</label>
                      <select
                        id="time"
                        name="time"
                        value={formState.time}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-background border border-border focus:border-accent focus:outline-none transition-colors text-foreground"
                      >
                        <option value="">Select preferred time</option>
                        <option value="morning">Morning (7:00 - 11:00 AM)</option>
                        <option value="midday">Midday (11:00 AM - 2:00 PM)</option>
                        <option value="afternoon">Afternoon (2:00 - 5:00 PM)</option>
                        <option value="evening">Evening (5:00 - 8:00 PM)</option>
                        <option value="flexible">Flexible</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-8 py-4 text-sm font-medium tracking-wider uppercase bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        "Submitting..."
                      ) : (
                        <>
                          Request Consultation
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
