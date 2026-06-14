import { useEffect, useState } from 'react'
import { getLenis } from './SmoothScroll.jsx'
import LiveTime from './LiveTime.jsx'
import ThemeToggle from './ThemeToggle.jsx'

export default function Navbar({ data }) {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)

  // Hide the bar on scroll-down, reveal on scroll-up.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 240)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (target) => {
    setOpen(false)
    const el = document.getElementById(target)
    const lenis = getLenis()
    if (el && lenis) lenis.scrollTo(el, { offset: -20, duration: 1.4 })
    else if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`nav ${hidden ? 'is-hidden' : ''}`}>
      <div className="nav__inner shell">
        <button className="nav__brand" onClick={() => go('top')} data-cursor="Top">
          <span className="nav__mark">SN</span>
          <span className="nav__name">
            {data.meta.firstName} {data.meta.lastName}
          </span>
        </button>

        <nav className="nav__links">
          {data.nav.map((item) => (
            <button key={item.target} onClick={() => go(item.target)} className="nav__link">
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="nav__aside">
          {data.meta.available && (
            <span className="nav__status">
              <i /> Available
            </span>
          )}
          <span className="nav__clock mono">
            {data.meta.location.split(',')[0]} · <LiveTime timezone={data.meta.timezone} />
          </span>
        </div>

        <div className="nav__controls">
          <ThemeToggle />
          <button
            className={`nav__burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <span /><span />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      <div className={`nav__overlay ${open ? 'is-open' : ''}`}>
        {data.nav.map((item, i) => (
          <button
            key={item.target}
            onClick={() => go(item.target)}
            style={{ transitionDelay: `${0.05 * i}s` }}
          >
            <span className="mono">0{i + 1}</span> {item.label}
          </button>
        ))}
      </div>
    </header>
  )
}
