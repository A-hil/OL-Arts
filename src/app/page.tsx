"use client";

import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Timeline from '../components/Timeline'
import Gallery from '../components/Gallery'
import Services from '../components/Services'
import Events from '../components/Events'
import ContactForm from '../components/ContactForm'
import Footer from '../components/Footer'
import Timeline2 from '../components/Timeline2';
import type { GalleryItem } from '../types/gallery'


// ─── App ─────────────────────────────────────────────────────────────────────

export default function Page() {
  const [selectedArtwork, setSelectedArtwork] = useState<{ item: GalleryItem; href: string } | null>(null)
  const { data: session, status } = useSession()
  useEffect(() => {
    console.log('Состояние авторизации:', { status, session })
  }, [session, status])

  const handleOrderArtwork = (item: GalleryItem) => {
    setSelectedArtwork({
      item,
      href: `${window.location.origin}${window.location.pathname}#artwork-${item.id}`,
    })
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Timeline />
        <Gallery onOrderArtwork={handleOrderArtwork} />
        <Services />
        <Events />
        <ContactForm
          selectedArtwork={selectedArtwork}
          onClearArtwork={() => setSelectedArtwork(null)}
        />
      </main>
      <Footer />
    </div>
  )
}
