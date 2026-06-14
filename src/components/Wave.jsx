/**
 * Decorative aurora wave — a nod to water (Bhakra) meeting power & AI.
 * Two layered, gently animated gradient-stroked sine paths.
 */
export default function Wave() {
  return (
    <div className="wave" aria-hidden>
      <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="wave__svg">
        <path className="wave__path wave__path--a" fill="none" stroke="url(#aurora)" strokeWidth="2"
          d="M0,120 C240,40 480,200 720,120 C960,40 1200,200 1440,120" />
        <path className="wave__path wave__path--b" fill="none" stroke="url(#aurora)" strokeWidth="1.4" opacity="0.5"
          d="M0,150 C240,80 480,220 720,150 C960,80 1200,220 1440,150" />
        <path className="wave__path wave__path--c" fill="none" stroke="url(#aurora)" strokeWidth="1" opacity="0.3"
          d="M0,90 C240,20 480,160 720,90 C960,20 1200,160 1440,90" />
      </svg>
    </div>
  )
}
