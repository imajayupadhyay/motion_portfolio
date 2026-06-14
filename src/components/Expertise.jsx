import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'

export default function Expertise({ data }) {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.exp-card', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.expertise__cards', start: 'top 82%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="expertise" id="expertise" ref={root}>
      <div className="shell">
        <div className="expertise__head">
          <span className="eyebrow">{data.expertise.label}</span>
          <h2 className="expertise__title display">{data.expertise.title}</h2>
        </div>

        <div className="expertise__cards">
          {data.expertise.items.map((item) => (
            <article className="exp-card" key={item.no} data-cursor="">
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
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
