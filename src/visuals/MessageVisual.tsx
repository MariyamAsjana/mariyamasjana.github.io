import { useState } from 'react'

/** Bubbles alternate sides. Received ones are drawn, sent ones are solid. */
const bubbles = [
  { sent: false, y: 0, width: 190, lines: [130, 84] },
  { sent: true, y: 76, width: 160, lines: [104, 66] },
  { sent: false, y: 152, width: 220, lines: [158, 112] },
  { sent: true, y: 228, width: 132, lines: [82, 50] },
]

/** A conversation without words. The button adds and clears the last reply. */
export function MessageVisual() {
  const [replied, setReplied] = useState(false)
  return (
    <div className="relative">
      <svg viewBox="0 0 300 366" className="block w-full overflow-visible" aria-hidden>
        {bubbles.map(({ sent, y, width, lines }, index) => {
          const x = sent ? 300 - width : 0
          const edge = sent
            ? `M${x} ${y}H300V${y + 60}H${x}Z`
            : `M0 ${y}H${width}V${y + 60}H0Z`
          return (
            <g
              key={y}
              className={`bubble ${index === bubbles.length - 1 && !replied ? 'is-waiting' : ''}`}
            >
              <path d={edge} className={sent ? 'fill-pink' : 'fill-none stroke-pink stroke-[1.5]'} />
              {lines.map((length, row) => (
                <path
                  key={length}
                  d={`M${x + 18} ${y + 23 + row * 15}h${length}`}
                  strokeWidth={5}
                  className={sent ? 'stroke-claret' : 'stroke-pink'}
                />
              ))}
            </g>
          )
        })}
        <path d="M0 314H236V366H0Z" className="fill-none stroke-pink/60 stroke-[1.5]" />
        <path d={`M18 340h${replied ? 6 : 82}`} strokeWidth={5} className="stroke-pink transition-[d]" />
      </svg>
      <button
        type="button"
        aria-pressed={replied}
        aria-label="Send the reply"
        onClick={() => setReplied(!replied)}
        className="send-button absolute right-0 bottom-0 grid aspect-square w-[17.4%] place-items-center bg-pink text-claret"
      >
        <svg viewBox="0 0 24 24" className="w-1/2" aria-hidden>
          <path d="M12 20V5M5 12L12 5L19 12" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </button>
    </div>
  )
}
