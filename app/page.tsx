'use client'

import { useState } from 'react'
import { Nav } from '@/components/nav'
import { Hero } from '@/components/hero'
import { BeersSection } from '@/components/beers-section'
import { AboutSection } from '@/components/about-section'
import { LocationsSection } from '@/components/locations-section'
import { AssistantModal } from '@/components/assistant-modal'
import { Footer } from '@/components/footer'

export default function Home() {
  const [assistantOpen, setAssistantOpen] = useState(false)

  return (
    <>
      <Nav onOpenAssistant={() => setAssistantOpen(true)} />
      <Hero onOpenAssistant={() => setAssistantOpen(true)} />
      <AboutSection />
      <BeersSection />
      <LocationsSection />
      <Footer />
      <AssistantModal
        isOpen={assistantOpen}
        onClose={() => setAssistantOpen(false)}
      />
    </>
  )
}
