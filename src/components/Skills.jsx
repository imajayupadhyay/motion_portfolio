import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'

export default function Skills({ data }) {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skillgroup, .edu-item', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 80%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="skills" ref={root}>
      <div className="shell skills__grid">
        <div className="skills__col">
          <span className="eyebrow">{data.skills.label}</span>
          <div className="skills__groups">
            {data.skills.groups.map((g) => (
              <div className="skillgroup" key={g.name}>
                <h3 className="skillgroup__name">{g.name}</h3>
                <ul className="skillgroup__items">
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="skills__col">
          <span className="eyebrow">{data.education.label}</span>
          <div className="edu">
            {data.education.items.map((e, i) => (
              <div className="edu-item" key={i}>
                <span className="edu-item__period mono">{e.period}</span>
                <h3 className="edu-item__degree">{e.degree}</h3>
                <p className="edu-item__school">
                  {e.school} · {e.place}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
