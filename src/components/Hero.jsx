import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'
import { getLenis } from './SmoothScroll.jsx'

export default function Hero({ data, start }) {
  const root = useRef(null)

  useEffect(() => {
    if (!start) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from('.hero__eyebrow', { y: 20, opacity: 0, duration: 0.9 }, 0.1)
        .from(
          '.hero__line .line-inner',
          { yPercent: 115, duration: 1.25, stagger: 0.12 },
          0.15,
        )
        .from('.hero__intro', { y: 24, opacity: 0, duration: 1 }, 0.7)
        .from('.hero__tag', { y: 16, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.9)
        .from('.hero__foot > *', { y: 16, opacity: 0, duration: 0.8, stagger: 0.1 }, 1)
        .from('.hero__portrait', { clipPath: 'inset(100% 0 0 0)', duration: 1.3 }, 0.4)

      // Subtle parallax on the portrait while scrolling the hero.
      gsap.to('.hero__img', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [start])

  const scrollDown = () => {
    const el = document.getElementById('about')
    const lenis = getLenis()
    if (el && lenis) lenis.scrollTo(el, { duration: 1.4 })
  }

  return (
    <section className="hero" id="top" ref={root}>
      <div className="shell hero__grid">
        <div className="hero__head">
          <span className="hero__eyebrow eyebrow">{data.hero.eyebrow}</span>
          <h1 className="hero__title display">
            <span className="hero__line line-mask">
              <span className="line-inner">{data.hero.headlineTop}</span>
            </span>
            <span className="hero__line line-mask">
              <span className="line-inner">
                {data.hero.headlineBottom}
                <sup className="hero__reg">®</sup>
              </span>
            </span>
          </h1>
        </div>

        <figure className="hero__portrait">
          <div className="hero__portrait-frame">
            <div className="hero__portrait-inner">
              <img className="hero__img" src={data.hero.portrait} alt={data.meta.name} loading="eager" />
            </div>
          </div>
          <figcaption className="hero__portrait-cap mono">{data.hero.portraitCaption}</figcaption>
        </figure>

        <div className="hero__body">
          <p className="hero__intro">{data.hero.intro}</p>
          <ul className="hero__tags">
            {data.hero.tags.map((t) => (
              <li key={t} className="hero__tag">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__foot">
          <button className="hero__scroll" onClick={scrollDown} data-cursor="Scroll">
            <span className="hero__scroll-circle">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor">
                <path d="M12 4v16M6 14l6 6 6-6" strokeWidth="1.4" />
              </svg>
            </span>
            <span>Scroll to explore</span>
          </button>
          <p className="hero__locale mono">
            {data.meta.location} — {data.meta.timezone.replace('_', ' ')}
          </p>
        </div>
      </div>

      <div className="hero__marquee" aria-hidden>
        <div className="hero__marquee-track">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i}>
              AI Governance <i>✦</i> Digital Transformation <i>✦</i> Critical Infrastructure{' '}
              <i>✦</i> Public-Sector IT <i>✦</i>{' '}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
