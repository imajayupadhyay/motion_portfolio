import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap.js'

/**
 * Splits text-bearing children marked with [data-reveal] inside the ref and
 * reveals them on scroll with a masked, staggered rise. Pass `enabled` false
 * during preloading so triggers compute after the layout settles.
 */
export function useReveal(enabled = true) {
  const scope = useRef(null)

  useEffect(() => {
    if (!enabled || !scope.current) return
    const ctx = gsap.context((self) => {
      const items = self.selector('[data-reveal]')
      items.forEach((el) => {
        gsap.from(el, {
          yPercent: 120,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el.closest('[data-reveal-trigger]') || el,
            start: 'top 88%',
          },
        })
      })
    }, scope)
    return () => ctx.revert()
  }, [enabled])

  return scope
}
