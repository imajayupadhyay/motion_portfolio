import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'

/**
 * Custom cursor: a small dot that trails a hollow ring. The ring grows and
 * shows a label when hovering elements with [data-cursor] (value = label text).
 */
export default function Cursor() {
  const ring = useRef(null)
  const dot = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    // Skip on touch devices.
    if (window.matchMedia('(hover: none)').matches) return

    const xRing = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' })
    const yRing = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })
    const xDot = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' })
    const yDot = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' })

    const move = (e) => {
      xRing(e.clientX)
      yRing(e.clientY)
      xDot(e.clientX)
      yDot(e.clientY)
    }

    const over = (e) => {
      const t = e.target.closest('[data-cursor], a, button')
      if (!t) return
      const text = t.getAttribute('data-cursor')
      gsap.to(ring.current, { scale: text ? 2.6 : 1.9, duration: 0.4, ease: 'power3' })
      if (text) {
        label.current.textContent = text
        gsap.to(label.current, { opacity: 1, duration: 0.3 })
      }
    }
    const out = (e) => {
      const t = e.target.closest('[data-cursor], a, button')
      if (!t) return
      gsap.to(ring.current, { scale: 1, duration: 0.4, ease: 'power3' })
      gsap.to(label.current, { opacity: 0, duration: 0.2 })
    }

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden>
        <span ref={label} className="cursor-label" />
      </div>
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  )
}
