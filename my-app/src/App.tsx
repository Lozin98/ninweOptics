import { MotionConfig } from 'framer-motion'
import { useEffect } from 'react'
import Collection from './components/Collection'
import { CursorGlow, Intro, Toast } from './components/Effects'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import OverlayHost from './components/OverlayHost'
import {
  BrandMarquee,
  FinalCTA,
  Spotlight,
  Technology,
  Testimonials,
} from './components/StorySections'
import { BRAND } from './lib/config'

export default function App() {
  useEffect(() => {
    document.title = `${BRAND.name} — A new perspective in eyewear`
  }, [])
  return (
    <MotionConfig reducedMotion="user">
      <div id="app-shell">
        <a href="#collections" className="skip-link">
          Skip to collection
        </a>
        <Navbar />
        <main>
          <Hero />
          <Collection />
          <Spotlight />
          <Technology />
          <Testimonials />
          <BrandMarquee />
          <FinalCTA />
        </main>
        <Footer />
      </div>
      <CursorGlow />
      <OverlayHost />
      <Toast />
      <Intro />
    </MotionConfig>
  )
}
