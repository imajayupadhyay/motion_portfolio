import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap.js'

export default function Experience({ data }) {
  const root = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.role').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const roles = data.experience.roles

  return (
    <section className="experience" id="experience" ref={root}>
      <div className="shell">
        <div className="experience__head">
          <span className="eyebrow">{data.experience.label}</span>
          <h2 className="experience__title display">{data.experience.title}</h2>
        </div>

        <div className="experience__list">
          {roles.map((role, i) => (
            <article
              className={`role ${active === i ? 'is-active' : ''}`}
              key={i}
              onMouseEnter={() => setActive(i)}
            >
              <div className="role__bar">
                <div className="role__head">
                  <span className="role__period mono">{role.period}</span>
                  <h3 className="role__company display">{role.company}</h3>
                </div>
                <div className="role__meta">
                  <span className="role__role">{role.title}</span>
                  <span className="role__org mono">{role.org}</span>
                </div>
                <span className="role__plus" aria-hidden>
                  <i /><i />
                </span>
              </div>

              <div className="role__detail">
                <div className="role__detail-inner">
                  <ul>
                    {role.points.map((p, j) => (
                      <li key={j}>{p}</li>
                    ))}
                  </ul>
                  <span className="role__loc mono">{role.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
