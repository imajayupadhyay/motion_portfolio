import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap.js'

/**
 * Pinned horizontal-scroll gallery. The section pins while the track translates
 * left in sync with vertical scroll (GSAP ScrollTrigger + scrub). A progress
 * bar tracks position. Falls back to native vertical stacking on touch/narrow.
 */
export default function Gallery({ data }) {
  const section = useRef(null)
  const track = useRef(null)
  const bar = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()

    // Horizontal pin only on wider, pointer-capable screens.
    mm.add('(min-width: 861px)', () => {
      const el = track.current
      const distance = () => el.scrollWidth - window.innerWidth

      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => '+=' + distance(),
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`
          },
        },
      })

      // Per-card subtle parallax on the image as it crosses the viewport.
      const imgs = el.querySelectorAll('.gcard__img')
      imgs.forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.18 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.gcard'),
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          },
        )
      })

      return () => tween.kill()
    })

    return () => mm.revert()
  }, [])

  return (
    <section className="gallery" ref={section}>
      <div className="gallery__head shell">
        <span className="eyebrow">{data.gallery.label}</span>
        <h2 className="gallery__title display">{data.gallery.title}</h2>
        <p className="gallery__intro">{data.gallery.intro}</p>
        <span className="gallery__hint mono">Scroll →</span>
      </div>

      <div className="gallery__track" ref={track}>
        {data.gallery.items.map((item, i) => (
          <article className="gcard" key={item.src} data-cursor="View">
            <div className="gcard__frame">
              <img className="gcard__img" src={item.src} alt={item.title} loading="lazy" />
              <span className="gcard__no mono">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="gcard__cap">
              <h3 className="gcard__title">{item.title}</h3>
              <span className="gcard__meta mono">{item.meta}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="gallery__progress">
        <div className="gallery__progress-bar" ref={bar} />
      </div>
    </section>
  )
}
