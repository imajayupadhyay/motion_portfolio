import { getLenis } from './SmoothScroll.jsx'

export default function Footer({ data }) {
  const year = new Date().getFullYear()
  const toTop = () => {
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, { duration: 1.6 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <div className="footer__big display">
          <span>{data.meta.firstName}</span>
          <span>{data.meta.lastName}</span>
        </div>

        <div className="footer__row">
          <div className="footer__col">
            <span className="mono footer__cap">Index</span>
            {data.nav.map((n) => (
              <a
                key={n.target}
                onClick={() => {
                  const el = document.getElementById(n.target)
                  const lenis = getLenis()
                  if (el && lenis) lenis.scrollTo(el, { duration: 1.4 })
                }}
              >
                {n.label}
              </a>
            ))}
          </div>
          <div className="footer__col">
            <span className="mono footer__cap">Connect</span>
            <a href={`mailto:${data.contact.email}`}>Email</a>
            <a href={data.contact.linkedin.url} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`tel:${data.contact.phone.replace(/\s/g, '')}`}>Phone</a>
          </div>
          <div className="footer__col footer__col--note">
            <span className="mono footer__cap">Colophon</span>
            <p>
              Designed &amp; built with intent. Type set in Fraunces, Archivo &amp; JetBrains Mono.
            </p>
          </div>
        </div>

        <div className="footer__base">
          <span className="mono">© {year} {data.meta.name}. All rights reserved.</span>
          <button className="footer__top mono" onClick={toTop} data-cursor="Up">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
