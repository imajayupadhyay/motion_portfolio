import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'

export default function About({ data }) {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Word-by-word ink reveal on the statement.
      const words = gsap.utils.toArray('.about__word')
      gsap.fromTo(
        words,
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: {
            trigger: '.about__statement',
            start: 'top 78%',
            end: 'bottom 60%',
            scrub: true,
          },
        },
      )
    }, root)
    return () => ctx.revert()
  }, [])

  const words = data.about.statement.split(' ')

  return (
    <section className="about" id="about" ref={root}>
      <div className="shell about__grid">
        <div className="about__aside">
          <span className="eyebrow">{data.about.label}</span>
          <span className="about__index mono">(01)</span>
        </div>

        <div className="about__main">
          <h2 className="about__statement display">
            {words.map((w, i) => (
              <span key={i} className="about__word">
                {w}{' '}
              </span>
            ))}
          </h2>

          <div className="about__cols">
            {data.about.body.map((p, i) => (
              <p key={i} data-reveal-trigger>
                <span data-reveal style={{ display: 'inline-block' }}>
                  {p}
                </span>
              </p>
            ))}
            <p className="about__sign mono">— {data.about.signature}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
