import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'
import Magnetic from './Magnetic.jsx'
import LiveTime from './LiveTime.jsx'
import Wave from './Wave.jsx'

export default function Contact({ data }) {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact__line .line-inner', {
        yPercent: 115,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.contact__headline', start: 'top 85%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const c = data.contact
  const headlineWords = c.headline.split(' ')

  return (
    <section className="contact" id="contact" ref={root}>
      <Wave />
      <div className="shell">
        <span className="eyebrow contact__eyebrow">{c.label}</span>

        <h2 className="contact__headline display">
          {headlineWords.map((w, i) => (
            <span className="contact__line line-mask" key={i}>
              <span className="line-inner">{w}</span>
            </span>
          ))}
        </h2>

        <div className="contact__body">
          <p className="contact__text">{c.text}</p>
          <Magnetic strength={0.5}>
            <a className="contact__cta" href={`mailto:${c.email}`} data-cursor="Email">
              <span>{c.email}</span>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor">
                <path d="M7 17L17 7M9 7h8v8" strokeWidth="1.3" />
              </svg>
            </a>
          </Magnetic>
        </div>

        <div className="contact__grid">
          <div className="contact__item">
            <span className="mono">Phone</span>
            <a href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a>
          </div>
          <div className="contact__item">
            <span className="mono">Social</span>
            <a href={c.linkedin.url} target="_blank" rel="noreferrer" data-cursor="Open">
              {c.linkedin.label} ↗
            </a>
          </div>
          <div className="contact__item">
            <span className="mono">Location</span>
            <span>{data.meta.location}</span>
          </div>
          <div className="contact__item">
            <span className="mono">Local time</span>
            <LiveTime timezone={data.meta.timezone} />
          </div>
        </div>
      </div>
    </section>
  )
}
