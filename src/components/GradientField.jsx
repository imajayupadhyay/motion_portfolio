/**
 * Fixed atmospheric layer: large blurred gradient orbs that drift slowly behind
 * all content. Pure CSS animation — cheap and smooth. Sits at z-index 0; the
 * main content and footer are lifted to z-index 1 (see index.css).
 */
export default function GradientField() {
  return (
    <div className="gfield" aria-hidden>
      <span className="gfield__orb gfield__orb--teal" />
      <span className="gfield__orb gfield__orb--indigo" />
      <span className="gfield__orb gfield__orb--coral" />
      <span className="gfield__orb gfield__orb--amber" />
      <div className="gfield__grid" />
    </div>
  )
}
