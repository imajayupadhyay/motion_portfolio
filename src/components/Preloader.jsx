import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap.js'

/**
 * Full-screen intro: a counter races 0 → 100 while greetings cycle in multiple
 * languages, then the panel slides up to reveal the site. Calls onDone() when
 * the curtain has fully cleared.
 */
export default function Preloader({ greetings, onDone }) {
  const root = useRef(null)
  const countRef = useRef(null)
  const greetRef = useRef(null)
  const barRef = useRef(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } })

    // Cycle greetings.
    greetings.forEach((g, i) => {
      tl.set(greetRef.current, { textContent: g }, i === 0 ? 0.2 : `+=0.32`)
      tl.fromTo(greetRef.current, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.34 }, '<')
      if (i < greetings.length - 1) {
        tl.to(greetRef.current, { y: -22, opacity: 0, duration: 0.28 }, '+=0.18')
      }
    })

    // Counter + progress bar.
    const counter = { v: 0 }
    tl.to(
      counter,
      {
        v: 100,
        duration: 2.4,
        ease: 'power1.inOut',
        onUpdate: () => setCount(Math.round(counter.v)),
      },
      0.2,
    )
    tl.to(barRef.current, { scaleX: 1, duration: 2.4, ease: 'power1.inOut' }, 0.2)

    // Curtain reveal.
    tl.to('.preloader__panel', {
      yPercent: -101,
      duration: 1,
      ease: 'expo.inOut',
      stagger: 0.08,
    })
    tl.to(root.current, { autoAlpha: 0, duration: 0.01, onComplete: onDone }, '>-0.1')

    return () => tl.kill()
  }, [greetings, onDone])

  return (
    <div className="preloader" ref={root}>
      <div className="preloader__panels" aria-hidden>
        <div className="preloader__panel" />
        <div className="preloader__panel" />
        <div className="preloader__panel" />
      </div>
      <div className="preloader__content">
        <span className="preloader__greet display" ref={greetRef}>
          {greetings[0]}
        </span>
        <div className="preloader__meta">
          <span ref={countRef} className="preloader__count">
            {String(count).padStart(3, '0')}
          </span>
          <span>—</span>
          <span>Loading portfolio</span>
        </div>
      </div>
      <div className="preloader__bar">
        <div className="preloader__bar-fill" ref={barRef} />
      </div>
    </div>
  )
}
