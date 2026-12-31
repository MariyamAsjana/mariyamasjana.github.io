import { useState } from 'react'

/** Half shapes on the inner edge of a card. Each left half has one right half that completes it. */
const halves = [
  { left: 'M132 16A40 40 0 0 0 132 96Z', right: 'M0 16A40 40 0 0 1 0 96Z' },
  { left: 'M132 12L88 56L132 100Z', right: 'M0 12L44 56L0 100Z' },
  { left: 'M132 16H110V36H90V76H110V96H132Z', right: 'M0 16H22V36H42V76H22V96H0Z' },
]

type Point = [x: number, y: number]

interface Arrangement {
  width: number
  height: number
  card: number
  left: Point[]
  right: Point[]
}

const wide: Arrangement = {
  width: 920,
  height: 404,
  card: 132,
  left: [[0, 24], [156, 212], [312, 48]],
  right: [[476, 200], [632, 28], [788, 188]],
}

const narrow: Arrangement = {
  width: 320,
  height: 422,
  card: 98,
  left: [[0, 0], [0, 148], [0, 296]],
  right: [[222, 148], [222, 296], [222, 0]],
}

const CARD_RATIO = 168 / 132

function Card({ pair, side }: { pair: number; side: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 132 168" className="block w-full overflow-visible" aria-hidden>
      <rect width="132" height="168" className="shape shape-body" />
      <rect width="132" height="112" className="shape shape-tile" />
      <path d={halves[pair][side]} className="shape shape-mark" />
      <circle cx="21" cy="135" r="9" className="shape shape-tile" />
      <path d="M40 131H96M40 141H76" className="stroke-line" />
      <path d="M12 156H44M52 156H76" className="stroke-line opacity-60" />
    </svg>
  )
}

function Board({ arrangement, className }: { arrangement: Arrangement; className: string }) {
  const [pair, setPair] = useState(0)
  const { width, height, card, left, right } = arrangement
  const isWide = arrangement === wide
  const [fromX, fromY] = [left[pair][0] + card, left[pair][1] + (card * 56) / 132]
  const [toX, toY] = [right[pair][0], right[pair][1] + (card * 56) / 132]
  const middle = (fromX + toX) / 2

  const place = ([x, y]: Point) => ({
    left: `${(x / width) * 100}%`,
    top: `${(y / height) * 100}%`,
    width: `${(card / width) * 100}%`,
    aspectRatio: String(1 / CARD_RATIO),
  })

  return (
    <div className={`relative ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      {/* Below the cards, so the line passes behind the ones it does not belong to. */}
      <svg viewBox={`0 0 ${width} ${height}`} className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden>
        <path
          key={pair}
          d={`M${fromX} ${fromY}C${middle} ${fromY} ${middle} ${toY} ${toX} ${toY}`}
          pathLength={1}
          className="match-line"
        />
      </svg>
      {(['left', 'right'] as const).map((side) =>
        arrangement[side].map((position, index) => (
          <button
            key={side + index}
            type="button"
            aria-label={`Profile ${side === 'left' ? index + 1 : index + 4}`}
            aria-pressed={pair === index}
            onClick={() => setPair(index)}
            className={`concept-card absolute ${pair === index ? 'is-built' : ''}`}
            style={place(position)}
          >
            <Card pair={index} side={side} />
          </button>
        )),
      )}
      <svg viewBox={`0 0 ${width} ${height}`} className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden>
        <rect x={middle - 5} y={(fromY + toY) / 2 - 5} width="10" height="10" className="match-knot" />
        {isWide && (
          <>
            {/* The lens shows the two halves as one. */}
            <circle cx="532" cy="76" r="50" className="stroke-line" />
            <path d="M568 111L594 137" className="stroke-line" strokeWidth={6} />
            <g key={`lens-${pair}`} className="lens-mark" transform="translate(532 76) scale(0.62)">
              <path d={halves[pair].left} transform="translate(-132 -56)" />
              <path d={halves[pair].right} transform="translate(0 -56)" />
            </g>
            <path d="M0 262H132V336H40L18 358V336H0Z" className="stroke-line" />
            <path d="M18 286H104M18 304H78" className="stroke-line" />
            <path d="M788 48H920V122H902V144L880 122H788Z" className="fill-claret" />
            <path d="M806 72H890M806 90H862" className="stroke-pink" strokeWidth={6} />
          </>
        )}
      </svg>
    </div>
  )
}

/** Matchmaking, reduced to shapes: choose a profile and it finds the half that completes it. */
export function MatchVisual() {
  return (
    <div role="group" aria-label="Abstract profile cards. Choosing one connects it to its match.">
      <Board arrangement={wide} className="max-lg:hidden" />
      <Board arrangement={narrow} className="mx-auto max-w-96 lg:hidden" />
    </div>
  )
}
