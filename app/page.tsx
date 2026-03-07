import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/sections/hero"
import { IdentitySection } from "@/components/sections/identity"
import { FacilitiesSection } from "@/components/sections/facilities"
import { ExpertsSection } from "@/components/sections/experts"
import { ProgramsSection } from "@/components/sections/programs"
import { AmenitiesSection } from "@/components/sections/amenities"
import { MembershipSection } from "@/components/sections/membership"
import { TestimonialsSection } from "@/components/sections/testimonials"
import { ContactSection } from "@/components/sections/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <IdentitySection />
      <FacilitiesSection />
      <ProgramsSection />
      <ExpertsSection />
      <AmenitiesSection />
      <MembershipSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
