import { MotionConfig } from 'framer-motion'
import { useEffect } from 'react'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { About } from './components/sections/About'
import { FinalCTA } from './components/sections/FinalCTA'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Services } from './components/sections/Services'
import { Testimonials } from './components/sections/Testimonials'
import { CustomCursor } from './components/ui/CustomCursor'
import { initSmoothScroll } from './lib/scroll'

export default function App() {
  useEffect(() => initSmoothScroll(), [])

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </MotionConfig>
  )
}
