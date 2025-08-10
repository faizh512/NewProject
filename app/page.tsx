"use client"
import { NetworkBackground } from "@/components/NetworkBackground"
import { Navigation } from "@/components/Navigation"
import { HeroSection } from "@/components/HeroSection"
import { AboutSection } from "@/components/AboutSection"
import { SkillsSection } from "@/components/SkillsSection"
import { ExperienceSection } from "@/components/ExperienceSection"
import { ContactSection } from "@/components/ContactSection"
import { Footer } from "@/components/Footer"
import { Toaster } from "@/components/ui/toaster"
import { ProjectsSection } from "@/components/ProjectsSection"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-900 text-white relative">
      <NetworkBackground />
      <Navigation />

      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
        <Footer />
      </div>

      <Toaster />
    </main>
  )
}
