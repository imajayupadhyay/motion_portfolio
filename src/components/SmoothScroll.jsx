import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../lib/gsap.js'

let lenisInstance = null
export const getLenis = () => lenisInstance

/**
 * Wires Lenis smooth scrolling into the GSAP ticker and keeps ScrollTrigger in
 * sync. `paused` halts scrolling while the preloader is on screen.
 */
export default function SmoothScroll({ children, paused }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      lerp: 0.09,
    })
    lenisInstance = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const ticker = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(ticker)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(ticker)
      lenis.destroy()
      lenisInstance = null
    }
  }, [])

  useEffect(() => {
    if (!lenisInstance) return
    if (paused) lenisInstance.stop()
    else lenisInstance.start()
  }, [paused])

  return children
}
