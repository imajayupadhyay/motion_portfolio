/** Shared SVG gradient definitions referenced by stroked icons/waves. */
export default function AuroraDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
      <defs>
        <linearGradient id="aurora" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0fb5c9" />
          <stop offset="42%" stopColor="#6d4aff" />
          <stop offset="78%" stopColor="#ff5d4d" />
          <stop offset="100%" stopColor="#ffab2e" />
        </linearGradient>
      </defs>
    </svg>
  )
}
