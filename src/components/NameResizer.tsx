import { GripVertical } from 'lucide-react'
import { animate } from 'motion/react'
import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { profile } from '../content/profile'
import { letterHeight, letterOutline, letterWidth, stretchForWidth } from '../lib/letterOutline'

const HANDLE = 28
const [firstName, lastName] = profile.name.split(' ')

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const initialOutline = letterOutline(70)

const NARROW = 62
const WIDE = 125
/** Space kept to the left of the letter for its anchor points, and to the right for its handle. */
const BEFORE = 8
const AFTER = 30

/**
 * The hero panel, with two controls. The edge between the panels changes the width of a real
 * container: the name moves along the font's width axis and the roles reflow with container
 * queries. The letter beside it is a vector outline that can be stretched directly, by dragging
 * the letter or its handle. Moving the edge also gives the letter more or less room.
 */
export function NameResizer() {
  const track = useRef<HTMLDivElement>(null)
  const name = useRef<HTMLHeadingElement>(null)
  const handle = useRef<HTMLDivElement>(null)
  const letter = useRef<SVGSVGElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const letterHandle = useRef<HTMLDivElement>(null)
  const letterParts = useRef<Record<string, SVGPathElement | null>>({})
  const fraction = useRef(0.76)
  const demo = useRef<{ stop: () => void } | null>(null)
  const drag = useRef<{ x: number; width: number } | null>(null)
  const letterDrag = useRef<{ x: number; width: number } | null>(null)
  /** The chosen letter width, and the part of it that follows the panel edge. */
  const stretch = useRef<number | null>(null)
  const following = useRef(0)
  const scale = useRef(1)

  const room = () => (track.current?.clientWidth ?? 0) - HANDLE
  const startFraction = () => Number(getComputedStyle(track.current!).getPropertyValue('--start')) || 0.76
  const minimum = () => clamp(300 / Math.max(room(), 1), 0.24, 0.62)

  /** Draws the letter at a size that leaves room for its widest form, and puts its handle on the edge. */
  const drawLetter = (next: number) => {
    const { clientWidth, clientHeight } = stage.current!
    const space = clientWidth - BEFORE - AFTER
    if (space <= 0 || clientHeight <= 0) return
    const shown = clamp(next, NARROW, WIDE)
    stretch.current = shown

    scale.current = Math.min((clientHeight - 2 * BEFORE) / letterHeight.height, space / letterWidth(WIDE))
    const outline = letterOutline(shown)
    const height = clientHeight / scale.current
    const top = letterHeight.top - (height - letterHeight.height) / 2
    letter.current!.setAttribute(
      'viewBox',
      [outline.left - BEFORE / scale.current, top, clientWidth / scale.current, height].join(' '),
    )
    for (const [part, element] of Object.entries(letterParts.current)) {
      element?.setAttribute('d', outline[part as 'shape'])
    }

    const slider = letterHandle.current!
    slider.style.translate = `${BEFORE + letterWidth(shown) * scale.current}px 0`
    slider.dataset.ready = ''
    slider.setAttribute('aria-valuenow', String(Math.round(shown)))
    slider.setAttribute('aria-valuetext', `${Math.round(shown)}% of normal width`)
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

    // The letter opens up as the name closes, on top of any width chosen by dragging it.
    // On phones it sits below the panel at a fixed size, so it follows the drag distance instead.
    const panel = stage.current!.parentElement!.clientWidth
    const stacked = panel > total
    const open = stacked ? (1 - fraction.current) / (1 - minimum()) : (panel - 150) / 450
    const follow = NARROW + clamp(open, 0, 1) * (WIDE - NARROW)
    const chosen = stretch.current === null ? follow : stretch.current + follow - following.current
    following.current = follow
    drawLetter(chosen)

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
    return () => {
      observer.disconnect()
      demo.current?.stop()
    }
    // `apply` and `minimum` read refs only, so the first render's copies stay correct.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const reset = () => {
    demo.current?.stop()
    const from = { panel: fraction.current, letter: stretch.current! }
    const panel = startFraction()
    // Where the letter ends up once the panel is back: undo everything that was dragged.
    apply(panel)
    const letterEnd = following.current
    apply(from.panel)
    const step = (t: number) => {
      apply(from.panel + (panel - from.panel) * t)
      drawLetter(from.letter + (letterEnd - from.letter) * t)
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) step(1)
    else demo.current = animate(0, 1, { duration: 0.45, ease: [0.2, 0.8, 0.2, 1], onUpdate: step })
  }

  const onLetterDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    demo.current?.stop()
    event.currentTarget.setPointerCapture(event.pointerId)
    event.currentTarget.dataset.dragging = ''
    // Focus moves to the handle, so the arrow keys carry on from here.
    letterHandle.current!.focus({ preventScroll: true })
    event.preventDefault()
    letterDrag.current = { x: event.clientX, width: letterWidth(stretch.current!) * scale.current }
  }
  const onLetterMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!letterDrag.current) return
    const width = letterDrag.current.width + event.clientX - letterDrag.current.x
    drawLetter(stretchForWidth(width / scale.current))
  }
  const endLetterDrag = (event: PointerEvent<HTMLDivElement>) => {
    letterDrag.current = null
    delete event.currentTarget.dataset.dragging
  }
  const onLetterKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const now = stretch.current!
    const step = event.shiftKey ? 10 : 3
    const next = {
      ArrowLeft: now - step,
      ArrowDown: now - step,
      ArrowRight: now + step,
      ArrowUp: now + step,
      PageDown: now - 15,
      PageUp: now + 15,
      Home: NARROW,
      End: WIDE,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    demo.current?.stop()
    drawLetter(next)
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
          <div
            ref={stage}
            className="letter-stage"
            onPointerDown={onLetterDown}
            onPointerMove={onLetterMove}
            onLostPointerCapture={endLetterDrag}
          >
            <svg
              ref={letter}
              aria-hidden
              preserveAspectRatio="xMinYMid meet"
              viewBox={initialOutline.viewBox}
              className="letter"
            >
              {(['handles', 'shape', 'controls', 'anchors'] as const).map((part) => (
                <path
                  key={part}
                  ref={(element) => {
                    letterParts.current[part] = element
                  }}
                  className={`letter-${part}`}
                  d={initialOutline[part]}
                  pathLength={part === 'shape' ? 1 : undefined}
                />
              ))}
            </svg>
            <div
              ref={letterHandle}
              role="slider"
              tabIndex={0}
              aria-label="Width of the letter a"
              aria-orientation="horizontal"
              aria-valuemin={NARROW}
              aria-valuemax={WIDE}
              aria-valuenow={100}
              className="letter-handle"
              onKeyDown={onLetterKey}
            >
              <span className="letter-grip">
                <GripVertical aria-hidden size={20} />
              </span>
            </div>
          </div>
          <div className="resizer-caption">
            <p>The “a” in my name as a vector outline. Drag it to change its width.</p>
            <button type="button" onClick={reset} className="link min-h-11 min-w-11 text-left font-semibold">
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
