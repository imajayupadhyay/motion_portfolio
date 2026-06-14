import { useState, useRef, useCallback } from 'react'

const getInitial = () =>
  (typeof document !== 'undefined' && document.documentElement.dataset.theme) || 'light'

/**
 * Animated light/dark switch. On toggle it uses the View Transitions API to
 * play a circular reveal of the new theme from the button's centre, falling
 * back to a smooth colour cross-fade where unsupported.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState(getInitial)
  const ref = useRef(null)

  const toggle = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      document.documentElement.dataset.theme = next
      try {
        localStorage.setItem('theme', next)
      } catch (e) {
        /* storage blocked — ignore */
      }
      setTheme(next)
    }

    const el = ref.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (document.startViewTransition && el && !reduce) {
      const r = el.getBoundingClientRect()
      const x = r.left + r.width / 2
      const y = r.top + r.height / 2
      const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
      const t = document.startViewTransition(apply)
      t.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`],
          },
          { duration: 680, easing: 'cubic-bezier(0.65,0.05,0.1,1)', pseudoElement: '::view-transition-new(root)' },
        )
      })
    } else {
      document.documentElement.classList.add('theming')
      apply()
      window.setTimeout(() => document.documentElement.classList.remove('theming'), 520)
    }
  }, [theme])

  const isDark = theme === 'dark'

  return (
    <button
      ref={ref}
      className="theme-toggle"
      data-state={isDark ? 'dark' : 'light'}
      onClick={toggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      data-cursor={isDark ? 'Light' : 'Dark'}
    >
      <span className="theme-toggle__icons">
        {/* sun */}
        <svg className="theme-toggle__sun" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="4.2" strokeWidth="1.6" />
          <path
            strokeWidth="1.6"
            strokeLinecap="round"
            d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.1 5.1l1.4 1.4M17.5 17.5l1.4 1.4M18.9 5.1l-1.4 1.4M6.5 17.5l-1.4 1.4"
          />
        </svg>
        {/* moon */}
        <svg className="theme-toggle__moon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor">
          <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M20 14.5A8 8 0 1 1 9.5 4a6.2 6.2 0 0 0 10.5 10.5z" />
        </svg>
      </span>
      <span className="theme-toggle__knob" />
    </button>
  )
}
