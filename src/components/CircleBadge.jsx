/**
 * Rotating circular text badge. The ring text, the centre disc, and the arrow
 * all live in the same SVG coordinate space (centre = 100,100), so they are
 * mathematically concentric regardless of element box sizing.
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

        {/* spinning ring text */}
        <g className="badge__rot">
          <text className="badge__text">
            <textPath href="#badge-circle" startOffset="0">
              {text}
            </textPath>
          </text>
        </g>

        {/* concentric centre disc + arrow */}
        <circle className="badge__disc" cx="100" cy="100" r="42" stroke="url(#aurora)" strokeWidth="1.6" />
        <path
          className="badge__arrow"
          d="M88,112 L112,88 M97,88 H112 V103"
          fill="none"
          stroke="url(#aurora)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
