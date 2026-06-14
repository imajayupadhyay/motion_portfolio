import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'
import CircleBadge from './CircleBadge.jsx'

/** Returns a Set of word indices that fall inside any emphasis phrase. */
function emphasisIndices(words, phrases = []) {
  const clean = (w) => w.toLowerCase().replace(/[^a-z]/g, '')
  const set = new Set()
  phrases.forEach((phrase) => {
    const tokens = phrase.toLowerCase().split(' ').map(clean)
    for (let i = 0; i <= words.length - tokens.length; i++) {
      if (tokens.every((t, j) => clean(words[i + j]) === t)) {
        for (let k = 0; k < tokens.length; k++) set.add(i + k)
      }
    }
  })
  return set
}

export default function About({ data }) {
  const root = useRef(null)
  const words = data.about.statement.split(' ')
  const emph = emphasisIndices(words, data.about.emphasis)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Word-by-word reveal scrubbed to scroll.
      gsap.fromTo(
        '.about__word',
        { opacity: 0.1, y: 10 },
        {
          opacity: 1,
          y: 0,
          ease: 'none',
          stagger: 0.06,
          scrollTrigger: {
            trigger: '.about__statement',
            start: 'top 80%',
            end: 'bottom 62%',
            scrub: true,
          },
        },
      )

      // Vertical guide line draws in.
      gsap.from('.about__line span', {
        scaleY: 0,
        transformOrigin: 'top',
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about__body', start: 'top 80%' },
      })

      // Paragraphs + facts rise with a stagger.
      gsap.from('.about__reveal', {
        y: 34,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.about__body', start: 'top 78%' },
      })

      // Subtle float on the badge as the section scrolls.
      gsap.to('.about__badge', {
        yPercent: -22,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="about" id="about" ref={root}>
      <div className="shell about__grid">
        <aside className="about__aside">
          <div className="about__aside-top">
            <span className="eyebrow">{data.about.label}</span>
            <span className="about__index mono">(01)</span>
          </div>
          <div className="about__badge">
            <CircleBadge text={data.about.badge} />
          </div>
        </aside>

        <div className="about__main">
          <h2 className="about__statement display">
            {words.map((w, i) => (
              <span key={i} className={`about__word${emph.has(i) ? ' is-emph' : ''}`}>
                {w}{' '}
              </span>
            ))}
          </h2>

          <div className="about__body">
            <div className="about__line" aria-hidden>
              <span />
            </div>

            <div className="about__copy">
              {data.about.body.map((p, i) => (
                <p key={i} className="about__reveal">
                  {p}
                </p>
              ))}
            </div>

            <ul className="about__facts">
              {data.about.facts.map((f) => (
                <li key={f.k} className="about__fact about__reveal">
                  <span className="mono about__fact-k">{f.k}</span>
                  <span className="about__fact-v">{f.v}</span>
                </li>
              ))}
            </ul>

            <p className="about__sign about__reveal mono">— {data.about.signature}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
