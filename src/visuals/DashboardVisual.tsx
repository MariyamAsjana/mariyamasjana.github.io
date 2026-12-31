import { animate, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { StretchTabs } from '../components/StretchTabs'

type Rect = [x: number, y: number, width: number, height: number]
type Layout = Record<'rail' | 'main' | 'ring' | 'bars' | 'rows', Rect>

const widths = ['Desktop', 'Tablet', 'Phone'] as const
type Width = (typeof widths)[number]

const GAP = 12

/** The same five modules, placed for each width. */
function place(width: Width, canvasWidth: number, height: number): Layout {
  if (width === 'Phone') {
    const w = Math.max(canvasWidth * 0.27, 170)
    const nav = 44
    const usable = height - nav - GAP * 4
    const [a, b, c] = [usable * 0.32, usable * 0.24, usable * 0.2]
    return {
      main: [0, 0, w, a],
      ring: [0, a + GAP, w, b],
      bars: [0, a + b + GAP * 2, w, c],
      rows: [0, a + b + c + GAP * 3, w, usable - a - b - c],
      rail: [0, height - nav, w, nav],
    }
  }

  const rail = canvasWidth > 600 ? 60 : 40
  const x = rail + GAP
  if (width === 'Tablet') {
    const w = canvasWidth * 0.64 - x
    const half = (w - GAP) / 2
    const [a, b] = [height * 0.42, height * 0.28]
    return {
      rail: [0, 0, rail, height],
      main: [x, 0, w, a],
      ring: [x, a + GAP, half, b],
      bars: [x + half + GAP, a + GAP, half, b],
      rows: [x, a + b + GAP * 2, w, height - a - b - GAP * 2],
    }
  }

  const w = canvasWidth - x - GAP
  const top = height * 0.58
  return {
    rail: [0, 0, rail, height],
    main: [x, 0, w * 0.66, top],
    ring: [x + w * 0.66 + GAP, 0, w * 0.34, top],
    bars: [x, top + GAP, w * 0.42, height - top - GAP],
    rows: [x + w * 0.42 + GAP, top + GAP, w * 0.58, height - top - GAP],
  }
}

const mix = (from: Layout, to: Layout, t: number) =>
  Object.fromEntries(
    Object.entries(to).map(([key, rect]) => [
      key,
      rect.map((value, i) => from[key as keyof Layout][i] + (value - from[key as keyof Layout][i]) * t),
    ]),
  ) as Layout

const trend = [0.72, 0.5, 0.6, 0.32, 0.42, 0.14]
const columns = [0.45, 0.7, 0.55, 0.9, 0.65, 0.8]

function Rail({ rect: [x, y, w, h] }: { rect: Rect }) {
  const vertical = h > w
  const step = Math.min((vertical ? h : w) / 4.4, 58)
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} className="module-drawn" />
      {[0, 1, 2, 3].map((i) => {
        const offset = vertical ? 34 + i * step : (w - step * 3) / 2 + i * step
        const [cx, cy] = vertical ? [w / 2, offset] : [offset, h / 2]
        return i % 2 ? (
          <circle key={i} cx={cx} cy={cy} r="8" className="module-line" />
        ) : (
          <rect key={i} x={cx - 8} y={cy - 8} width="16" height="16" className={i ? 'module-line' : 'fill-pink'} />
        )
      })}
    </g>
  )
}

function Trend({ rect: [x, y, w, h] }: { rect: Rect }) {
  const pad = Math.min(24, w * 0.08)
  const top = Math.min(54, h * 0.3)
  const points = trend.map((value, i) => [
    pad + (i / (trend.length - 1)) * (w - pad * 2),
    top + value * (h - top - pad),
  ])
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} className="fill-pink" />
      <path d={`M${pad} ${pad}h${w * 0.3}`} strokeWidth={7} className="stroke-claret" />
      {[0.25, 0.5, 0.75, 1].map((level) => (
        <path
          key={level}
          d={`M${pad} ${top + level * (h - top - pad)}H${w - pad}`}
          className="stroke-claret/25"
        />
      ))}
      <polyline points={points.join(' ')} fill="none" strokeWidth={3} className="stroke-claret" />
      {points.map(([px, py]) => (
        <rect
          key={px}
          x={px - 5}
          y={py - 5}
          width="10"
          height="10"
          strokeWidth={1.5}
          className="fill-pistachio stroke-claret"
        />
      ))}
    </g>
  )
}

function Ring({ rect: [x, y, w, h] }: { rect: Rect }) {
  const radius = Math.max(Math.min(w, h) / 2 - 24, 12)
  const beside = w > h * 1.35
  const cx = beside ? radius + 28 : w / 2
  const stroke = Math.min(18, radius * 0.42)
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} className="fill-claret-2" />
      <circle cx={cx} cy={h / 2} r={radius} fill="none" strokeWidth={stroke} className="stroke-pink/25" />
      <circle
        cx={cx}
        cy={h / 2}
        r={radius}
        fill="none"
        strokeWidth={stroke}
        pathLength={100}
        strokeDasharray="68 100"
        transform={`rotate(-90 ${cx} ${h / 2})`}
        className="stroke-pink"
      />
      {beside && (
        <path
          d={`M${cx + radius + 30} ${h / 2 - 12}H${w - 20}M${cx + radius + 30} ${h / 2 + 8}H${w - 20 - w * 0.12}`}
          strokeWidth={6}
          className="stroke-pink/70"
        />
      )}
    </g>
  )
}

function Bars({ rect: [x, y, w, h] }: { rect: Rect }) {
  const pad = Math.min(20, h * 0.18)
  const step = (w - pad * 2) / columns.length
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} className="module-drawn" />
      {columns.map((value, i) => {
        const height = value * (h - pad * 2)
        return (
          <rect
            key={value}
            x={pad + i * step + step * 0.14}
            y={h - pad - height}
            width={step * 0.72}
            height={height}
            className={i === 3 ? 'fill-pink' : 'module-line'}
          />
        )
      })}
    </g>
  )
}

function Rows({ rect: [x, y, w, h] }: { rect: Rect }) {
  const pad = Math.min(20, h * 0.16)
  const step = (h - pad * 2) / 3
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} className="fill-blush" />
      {[0.8, 0.55, 0.35].map((value, i) => {
        const cy = pad + step * (i + 0.5)
        const start = pad + 30
        const track = w - start - pad
        return (
          <g key={value}>
            <rect x={pad} y={cy - 7} width="14" height="14" className={i ? 'fill-none stroke-claret' : 'fill-claret'} />
            <path d={`M${start} ${cy}h${track}`} strokeWidth={7} className="stroke-claret/20" />
            <path d={`M${start} ${cy}h${track * value}`} strokeWidth={7} className="stroke-claret" />
          </g>
        )
      })}
    </g>
  )
}

function Canvas({ view, width, height, className }: { view: Width; width: number; height: number; className: string }) {
  const [layout, setLayout] = useState(() => place(view, width, height))
  const current = useRef(layout)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const from = current.current
    const to = place(view, width, height)
    const controls = animate(0, 1, {
      duration: reduceMotion ? 0 : 0.7,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (t) => {
        current.current = mix(from, to, t)
        setLayout(current.current)
      },
    })
    return () => controls.stop()
  }, [view, width, height, reduceMotion])

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={`w-full overflow-visible ${className}`} aria-hidden>
      <rect width={width} height={height} className="module-ghost" />
      <Rail rect={layout.rail} />
      <Bars rect={layout.bars} />
      <Ring rect={layout.ring} />
      <Rows rect={layout.rows} />
      <Trend rect={layout.main} />
    </svg>
  )
}

/** Five abstract dashboard modules that rearrange for each screen width. The shapes hold no real data. */
export function DashboardVisual() {
  const [view, setView] = useState<Width>('Desktop')
  return (
    <div>
      <Canvas view={view} width={860} height={430} className="block max-sm:hidden" />
      <Canvas view={view} width={440} height={440} className="block sm:hidden" />
      <StretchTabs label="Layout width" options={widths} value={view} onChange={setView} className="mt-5 max-w-96" />
    </div>
  )
}
