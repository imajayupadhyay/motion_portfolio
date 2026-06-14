import { useEffect, useState, useCallback } from 'react'
import { ScrollTrigger } from './lib/gsap.js'
import { fetchPortfolio } from './services/api.js'

import SmoothScroll from './components/SmoothScroll.jsx'
import Cursor from './components/Cursor.jsx'
import Preloader from './components/Preloader.jsx'
import GradientField from './components/GradientField.jsx'
import AuroraDefs from './components/AuroraDefs.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Stats from './components/Stats.jsx'
import Expertise from './components/Expertise.jsx'
import Experience from './components/Experience.jsx'
import Gallery from './components/Gallery.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [data, setData] = useState(null)
  const [loaded, setLoaded] = useState(false) // preloader finished

  useEffect(() => {
    fetchPortfolio().then(setData)
  }, [])

  // Once the preloader clears, recalc ScrollTrigger against the real layout.
  const handleDone = useCallback(() => {
    setLoaded(true)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])

  if (!data) return null

  return (
    <SmoothScroll paused={!loaded}>
      <Cursor />
      <AuroraDefs />
      <GradientField />
      {!loaded && <Preloader greetings={data.greetings} onDone={handleDone} />}

      <Navbar data={data} />

      <main>
        <Hero data={data} start={loaded} />
        <About data={data} />
        <Stats data={data} />
        <Expertise data={data} />
        <Experience data={data} />
        <Gallery data={data} />
        <Skills data={data} />
        <Contact data={data} />
      </main>

      <Footer data={data} />
    </SmoothScroll>
  )
}
