import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'

export default function Expertise({ data }) {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Clip-path wipe entrance, staggered.
      gsap.from('.exp-card', {
        yPercent: 14,
        clipPath: 'inset(0 0 100% 0)',
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.expertise__cards', start: 'top 84%' },
        clearProps: 'clipPath',
      })

      // Header underline draws in.
      gsap.from('.expertise__rule span', {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.expertise__head', start: 'top 82%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  // Cursor-following spotlight: write pointer position into CSS vars.
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <section className="expertise" id="expertise" ref={root}>
      <div className="shell">
        <div className="expertise__head">
          <span className="eyebrow">{data.expertise.label}</span>
          <h2 className="expertise__title display">{data.expertise.title}</h2>
          <div className="expertise__rule" aria-hidden>
            <span />
          </div>
        </div>

        <div className="expertise__cards">
          {data.expertise.items.map((item) => (
            <article className="exp-card" key={item.no} data-cursor="" onMouseMove={onMove}>
              <div className="exp-card__top">
                <span className="exp-card__no mono">{item.no}</span>
                <span className="exp-card__arrow">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor">
                    <path d="M7 17L17 7M9 7h8v8" strokeWidth="1.3" />
                  </svg>
                </span>
              </div>
              <h3 className="exp-card__title">{item.title}</h3>
              <p className="exp-card__text">{item.text}</p>
              <span className="exp-card__bar" aria-hidden />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
