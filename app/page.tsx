"use client"

import dynamic from "next/dynamic"
import Navigation from "@/components/navigation"
import Footer from "@/components/layout/footer"
import HeroSection from "@/components/sections/hero"
import ServicesSection from "@/components/sections/services"
import WhyUsSection from "@/components/sections/why-us"
import FounderSection from "@/components/sections/founder"
import ProjectsSection from "@/components/sections/projects"
import CampaignsSection from "@/components/sections/campaigns"
import TestimonialsSection from "@/components/sections/testimonials"
import ProcessSection from "@/components/sections/process"
import SeoContentSection from "@/components/sections/seo-content"
import FaqSection from "@/components/sections/faq"
import ContactSection from "@/components/sections/contact"
import MarqueeStrip from "@/components/marquee-strip"
import { ScrollProgressBar, ParallaxSection } from "@/components/scroll-effects"

const Scene3D = dynamic(() => import("@/components/scene-3d"), { ssr: false })

export default function Home() {
  return (
    <main className="relative mesh-bg min-h-screen overflow-x-hidden">
      {/* Scroll progress indicator */}
      <ScrollProgressBar />

      {/* Fixed 3D canvas background */}
      <Scene3D />

      <Navigation />

      {/* Hero — no parallax offset, it's the anchor */}
      <HeroSection />

      <MarqueeStrip />

      {/* Each section gets a gentle vertical parallax */}
      <ParallaxSection speed={0.12} yOffset={50}>
        <ServicesSection />
      </ParallaxSection>

      <ParallaxSection speed={0.10} yOffset={40}>
        <WhyUsSection />
      </ParallaxSection>

      <MarqueeStrip reverse />

      <ParallaxSection speed={0.14} yOffset={55}>
        <FounderSection />
      </ParallaxSection>

      <ParallaxSection speed={0.11} yOffset={45}>
        <ProjectsSection />
      </ParallaxSection>

      <ParallaxSection speed={0.13} yOffset={50}>
        <CampaignsSection />
      </ParallaxSection>

      <ParallaxSection speed={0.10} yOffset={40}>
        <TestimonialsSection />
      </ParallaxSection>

      <ParallaxSection speed={0.12} yOffset={48}>
        <ProcessSection />
      </ParallaxSection>

      <ParallaxSection speed={0.09} yOffset={36}>
        <SeoContentSection />
      </ParallaxSection>

      <ParallaxSection speed={0.10} yOffset={40}>
        <FaqSection />
      </ParallaxSection>

      <ParallaxSection speed={0.08} yOffset={32}>
        <ContactSection />
      </ParallaxSection>

      <Footer />
    </main>
  )
}
