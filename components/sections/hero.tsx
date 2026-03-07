"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-gym.jpg"
          alt="Serene wellness sanctuary interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20">
        <div className="max-w-4xl">
          {/* Overline */}
          <div className="inline-flex items-center gap-3 mb-8 animate-fade-in">
            <div className="w-12 h-[1px] bg-accent" />
            <span className="text-accent text-sm font-medium tracking-[0.3em] uppercase">
              Private Wellness Sanctuary
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl leading-none tracking-tight mb-8 animate-fade-in-up text-balance">
            LIVE
            <br />
            <span className="text-accent">LONGER.</span>
            <br />
            LIVE FULLER.
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-12 leading-relaxed animate-fade-in-up animation-delay-200">
            An exclusive wellness retreat where discerning individuals 
            embrace longevity, balance, and the art of living well.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-400">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium tracking-wider uppercase bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 group"
            >
              Begin Your Journey
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#facilities"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium tracking-wider uppercase border border-foreground/30 text-foreground hover:bg-foreground/10 transition-all duration-300"
            >
              Discover Our Sanctuary
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-bounce">
        <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
      </div>
    </section>
  )
}
