import { GripVertical } from 'lucide-react'
import { animate } from 'motion/react'
import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { profile } from '../content/profile'
import { anchorCount, dotsPath, letterBox, letterOutline, moveAnchor, noOffsets } from '../lib/letterOutline'

const HANDLE = 28
const [firstName, lastName] = profile.name.split(' ')

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const NARROW = 62
const WIDE = 125
/** Free space around the letter, so its dots can be pulled outwards. */
const MARGIN = 14
/** The dot that is highlighted until another one is chosen: the top of the letter. */
const FIRST_DOT = 22

const dotLabel = (index: number) =>
  `Dot ${index + 1} of ${anchorCount} on the letter a. Arrow keys move it, Enter goes to the next dot.`

const initialOutline = letterOutline(97)
const initialView = [initialOutline.left - 20, letterBox.top - 20, letterBox.width + 40, letterBox.height + 40]

/**
 * The hero panel, with two things to try. The edge between the panels changes the width of a
 * real container: the name moves along the font's width axis and the roles reflow with container
 * queries. The letter beside it is a vector outline, and each of its dots can be pulled to
 * reshape it. Moving the edge also makes the letter wider or narrower.
 */
export function NameResizer() {
  const track = useRef<HTMLDivElement>(null)
  const name = useRef<HTMLHeadingElement>(null)
  const handle = useRef<HTMLDivElement>(null)
  const letter = useRef<SVGSVGElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const marker = useRef<HTMLDivElement>(null)
  const shape = useRef<SVGPathElement>(null)
  const grab = useRef<SVGPathElement>(null)
  const dots = useRef<SVGPathElement>(null)
  const fraction = useRef(0.76)
  const demo = useRef<{ stop: () => void } | null>(null)
  const drag = useRef<{ x: number; width: number } | null>(null)
  const dotDrag = useRef<{ x: number; y: number } | null>(null)
  const stretch = useRef(97)
  const offsets = useRef(noOffsets())
  const activeDot = useRef(FIRST_DOT)
  /** How the letter is placed on screen: pixels per font unit, and the unit at the top left corner. */
  const view = useRef({ scale: 1, x: 0, y: 0, width: 0, height: 0 })
  const room = () => (track.current?.clientWidth ?? 0) - HANDLE
  const startFraction = () => Number(getComputedStyle(track.current!).getPropertyValue('--start')) || 0.76
  const minimum = () => clamp(300 / Math.max(room(), 1), 0.24, 0.62)

  const drawLetter = () => {
    const { clientWidth, clientHeight } = stage.current!
    if (clientWidth <= 2 * MARGIN || clientHeight <= 2 * MARGIN) return
    const outline = letterOutline(stretch.current, offsets.current)
    const scale = Math.min(
      (clientHeight - 2 * MARGIN) / letterBox.height,
      (clientWidth - 2 * MARGIN) / letterBox.width,
    )
    const [width, height] = [clientWidth / scale, clientHeight / scale]
    const x = outline.left - MARGIN / scale
    const y = letterBox.top - (height - letterBox.height) / 2
    view.current = { scale, x, y, width, height }

    letter.current!.setAttribute('viewBox', [x, y, width, height].join(' '))
    shape.current!.setAttribute('d', outline.shape)
    grab.current!.setAttribute('d', outline.shape)
    dots.current!.setAttribute('d', dotsPath(outline.dots, (scale > 0.35 ? 9 : 7) / scale))
    const [dotX, dotY] = outline.dots[activeDot.current]
    marker.current!.style.translate = `${(dotX - x) * scale}px ${(dotY - y) * scale}px`
    marker.current!.dataset.ready = ''
  }

  const apply = (next: number) => {
    const total = room()
    if (total <= 0) return
    fraction.current = clamp(next, minimum(), 1)
    const width = Math.round(total * fraction.current)

    // 62% (condensed) at phone width up to 125% (expanded) at laptop width.
    const progress = clamp((width - 260) / 740, 0, 1)
    const nameStretch = 62 + progress * 63
    track.current!.style.setProperty('--fraction', String(fraction.current))
    name.current!.style.setProperty('--stretch', `${nameStretch}%`)
    name.current!.style.setProperty('--em', String(2.8 + progress * 2.32))

    // The side bearing of the M grows with its width; this keeps both lines on one edge.
    name.current!.style.setProperty('--bearing', String(0.02 + progress * 0.055))

    // The letter opens up as the name closes. Any dots that were moved keep their offset.
    // On phones it sits below the panel at a fixed size, so it follows the drag distance instead.
    const panel = stage.current!.parentElement!.clientWidth
    const stacked = panel > total
    const open = stacked ? (1 - fraction.current) / (1 - minimum()) : (panel - 150) / 450
    stretch.current = NARROW + clamp(open, 0, 1) * (WIDE - NARROW)
    drawLetter()

    const slider = handle.current!
    slider.setAttribute('aria-valuemin', String(Math.round(total * minimum())))
    slider.setAttribute('aria-valuemax', String(total))
    slider.setAttribute('aria-valuenow', String(width))
    slider.setAttribute('aria-valuetext', `${width} pixels wide`)
  }

  useEffect(() => {
    const element = track.current!
    const start = startFraction()
    apply(start)

    // One demonstration on load: the panel narrows and returns, so the reflow is seen.
    // This animates layout on purpose, inside a contained element with four lines of text. The distance is kept
    // short because every step counts towards the page's layout shift score.
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      demo.current = animate(start, [start, Math.max(minimum(), start - 0.16), start], {
        duration: 1.4,
        delay: 0.5,
        times: [0, 0.45, 1],
        ease: [0.45, 0, 0.15, 1],
        onUpdate: apply,
      })
    }

    const observer = new ResizeObserver(() => apply(fraction.current))
    observer.observe(element)

    // Browsers ignore touch-action on shapes inside an SVG, so scrolling is stopped here while a dot is pulled.
    const band = grab.current!
    const keepStill = (event: TouchEvent) => event.preventDefault()
    band.addEventListener('touchstart', keepStill, { passive: false })
    return () => {
      band.removeEventListener('touchstart', keepStill)
      observer.disconnect()
      demo.current?.stop()
    }
    // `apply` and `minimum` read refs only, so the first render's copies stay correct.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const reset = () => {
    demo.current?.stop()
    const from = { panel: fraction.current, offsets: offsets.current }
    const panel = startFraction()
    const step = (t: number) => {
      offsets.current = from.offsets.map((value) => value * (1 - t))
      apply(from.panel + (panel - from.panel) * t)
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) step(1)
    else demo.current = animate(0, 1, { duration: 0.45, ease: [0.2, 0.8, 0.2, 1], onUpdate: step })
  }

  const chooseDot = (index: number) => {
    activeDot.current = index
    marker.current!.setAttribute('aria-label', dotLabel(index))
    drawLetter()
  }

  /** Moves the chosen dot, and keeps it inside the panel so it can always be picked up again. */
  const moveDot = (dx: number, dy: number) => {
    const { scale, x, y, width, height } = view.current
    const [dotX, dotY] = letterOutline(stretch.current, offsets.current).dots[activeDot.current]
    const edge = 6 / scale
    offsets.current = moveAnchor(
      offsets.current,
      activeDot.current,
      clamp(dotX + dx, x + edge, x + width - edge) - dotX,
      clamp(dotY + dy, y + edge, y + height - edge) - dotY,
    )
    drawLetter()
  }

  const pointerPosition = (event: PointerEvent) => {
    const box = stage.current!.getBoundingClientRect()
    const { scale, x, y } = view.current
    return { x: x + (event.clientX - box.x) / scale, y: y + (event.clientY - box.y) / scale }
  }
  const nearestDot = (point: { x: number; y: number }) => {
    const distances = letterOutline(stretch.current, offsets.current).dots.map(([x, y]) =>
      Math.hypot(x - point.x, y - point.y),
    )
    return distances.indexOf(Math.min(...distances))
  }

  const onDotDown = (event: PointerEvent<SVGPathElement>) => {
    if (event.button !== 0) return
    event.preventDefault()
    demo.current?.stop()
    event.currentTarget.setPointerCapture(event.pointerId)
    stage.current!.dataset.dragging = ''
    const point = pointerPosition(event)
    chooseDot(nearestDot(point))
    // Focus follows the dot, so the arrow keys can fine-tune it.
    marker.current!.focus({ preventScroll: true })
    dotDrag.current = point
  }
  const onDotMove = (event: PointerEvent<SVGPathElement>) => {
    const point = pointerPosition(event)
    if (!dotDrag.current) {
      if (event.pointerType === 'mouse') chooseDot(nearestDot(point))
      return
    }
    const before = letterOutline(stretch.current, offsets.current).dots[activeDot.current]
    moveDot(point.x - dotDrag.current.x, point.y - dotDrag.current.y)
    // Only count the distance the dot really moved, so it stays under the pointer at the edges.
    const after = letterOutline(stretch.current, offsets.current).dots[activeDot.current]
    dotDrag.current = {
      x: dotDrag.current.x + after[0] - before[0],
      y: dotDrag.current.y + after[1] - before[1],
    }
  }
  const endDotDrag = () => {
    dotDrag.current = null
    delete stage.current!.dataset.dragging
  }
  const onDotKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = (event.shiftKey ? 12 : 3) / view.current.scale
    const move = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key]
    if (!move && event.key !== 'Enter') return
    event.preventDefault()
    demo.current?.stop()
    if (move) moveDot(move[0], move[1])
    else chooseDot((activeDot.current + (event.shiftKey ? anchorCount - 1 : 1)) % anchorCount)
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    demo.current?.stop()
    event.currentTarget.setPointerCapture(event.pointerId)
    event.currentTarget.dataset.dragging = ''
    drag.current = { x: event.clientX, width: room() * fraction.current }
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    apply((drag.current.width + event.clientX - drag.current.x) / room())
  }
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = null
    delete event.currentTarget.dataset.dragging
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 0.1 : 0.03
    const next = {
      ArrowLeft: fraction.current - step,
      ArrowDown: fraction.current - step,
      ArrowRight: fraction.current + step,
      ArrowUp: fraction.current + step,
      PageDown: fraction.current - 0.15,
      PageUp: fraction.current + 0.15,
      Home: 0,
      End: 1,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    demo.current?.stop()
    apply(next)
  }

  return (
    <div>
      <div ref={track} className="resizer select-none">
        <div id="name-panel" className="resizer-frame">
          <div className="resizer-inner flex h-full flex-col justify-between">
            <h1 ref={name} className="resizer-name display">
              <span className="block ml-[calc(var(--bearing)*-1em)]">{firstName} </span>
              <span className="-ml-[0.015em] block">{lastName}</span>
            </h1>
            <p className="resizer-roles text-title font-medium text-paper">
              <span>{profile.roles[0]}</span>
              <span className="sr-only"> and </span>
              <span>{profile.roles[1]}</span>
            </p>
          </div>
        </div>

        <div
          ref={handle}
          role="slider"
          tabIndex={0}
          aria-label="Panel width"
          aria-controls="name-panel"
          aria-orientation="horizontal"
          aria-valuemin={300}
          aria-valuemax={1300}
          aria-valuenow={1000}
          className="resizer-handle"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onLostPointerCapture={endDrag}
          onKeyDown={onKeyDown}
        >
          <GripVertical aria-hidden size={20} />
        </div>

        <div className="resizer-gap" />
        <div className="resizer-outline">
          <div ref={stage} className="letter-stage">
            <svg
              ref={letter}
              aria-hidden
              preserveAspectRatio="xMinYMid meet"
              viewBox={initialView.join(' ')}
              className="letter"
            >
              <path ref={shape} className="letter-shape" d={initialOutline.shape} pathLength={1} />
              <path ref={dots} className="letter-dots" d={dotsPath(initialOutline.dots, 16)} />
              {/* An invisible band along the outline. It picks up the nearest dot, so nobody has to hit it exactly. */}
              <path
                ref={grab}
                className="letter-grab"
                d={initialOutline.shape}
                onPointerDown={onDotDown}
                onPointerMove={onDotMove}
                onLostPointerCapture={endDotDrag}
              />
            </svg>
            {/* The application role is for widgets with their own keys, which the lint rules do not count as interactive. */}
            {/* eslint-disable jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-noninteractive-tabindex */}
            <div
              ref={marker}
              role="application"
              tabIndex={0}
              aria-label={dotLabel(FIRST_DOT)}
              className="letter-marker"
              onKeyDown={onDotKey}
            />
            {/* eslint-enable jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-noninteractive-tabindex */}
          </div>
          <div className="resizer-caption">
            <p>The “a” in my name as a vector outline. Drag its dots to reshape it.</p>
            <button type="button" onClick={reset} className="link min-h-11 min-w-11 text-left font-semibold">
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
