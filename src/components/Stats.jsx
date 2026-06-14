import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'

export default function Stats({ data }) {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.stat__num-value').forEach((el) => {
        const target = Number(el.dataset.value)
        const obj = { v: 0 }
        gsap.to(obj, {
          v: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => {
            el.textContent = Math.round(obj.v)
          },
        })
      })
      gsap.from('.stat', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 80%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="stats" ref={root}>
      <div className="shell stats__grid">
        {data.stats.map((s, i) => (
          <div className="stat" key={i}>
            <div className="stat__num display">
              <span data-value={s.value} className="stat__num-value">
                0
              </span>
              <span className="stat__suffix">{s.suffix}</span>
            </div>
            <p className="stat__label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
