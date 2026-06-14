/**
 * Rotating circular text badge with a gradient arrow at its centre.
 * The ring text spins continuously (CSS); the arrow nods on hover.
 */
export default function CircleBadge({ text }) {
  return (
    <div className="badge" data-cursor="">
      <svg viewBox="0 0 200 200" className="badge__svg">
        <defs>
          <path
            id="badge-circle"
            d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0"
          />
        </defs>
        <g className="badge__rot">
          <text className="badge__text">
            <textPath href="#badge-circle" startOffset="0">
              {text}
            </textPath>
          </text>
        </g>
      </svg>
      <span className="badge__center">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="url(#aurora)">
          <path d="M7 17L17 7M9 7h8v8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  )
}
