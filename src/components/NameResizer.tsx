import { GripVertical } from 'lucide-react'
import { animate } from 'motion/react'
import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { profile } from '../content/profile'
import { letterOutline } from '../lib/letterOutline'

const HANDLE = 28
const [firstName, lastName] = profile.name.split(' ')

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const initialOutline = letterOutline(70)

/**
 * The hero panel. Dragging its edge changes the width of a real container:
 * the name moves along the font's width axis and the roles reflow with
 * container queries. Beside it, a letter from the same name is shown as a
 * vector outline, redrawn at the width left over: the drawing next to the build.
 */
export function NameResizer() {
  const track = useRef<HTMLDivElement>(null)
  const name = useRef<HTMLHeadingElement>(null)
  const handle = useRef<HTMLDivElement>(null)
  const letter = useRef<SVGSVGElement>(null)
  const letterParts = useRef<Record<string, SVGPathElement | null>>({})
  const fraction = useRef(0.76)
  const demo = useRef<{ stop: () => void } | null>(null)
  const drag = useRef<{ x: number; width: number } | null>(null)

  const room = () => (track.current?.clientWidth ?? 0) - HANDLE
  const minimum = () => clamp(300 / Math.max(room(), 1), 0.24, 0.62)

  const apply = (next: number) => {
    const total = room()
    if (total <= 0) return
    fraction.current = clamp(next, minimum(), 1)
    const width = Math.round(total * fraction.current)

    // 62% (condensed) at phone width up to 125% (expanded) at laptop width.
    const progress = clamp((width - 260) / 740, 0, 1)
    const stretch = 62 + progress * 63
    track.current!.style.setProperty('--fraction', String(fraction.current))
    name.current!.style.setProperty('--stretch', `${stretch}%`)
    name.current!.style.setProperty('--em', String(2.8 + progress * 2.32))

    // The side bearing of the M grows with its width; this keeps both lines on one edge.
    name.current!.style.setProperty('--bearing', String(0.02 + progress * 0.055))

    // The outline takes the opposite width: it opens up as the name closes.
    // On phones it sits below the panel at a fixed size, so it follows the drag distance instead.
    const panel = letter.current!.parentElement!.clientWidth
    const stacked = panel > total
    const open = stacked ? (1 - fraction.current) / (1 - minimum()) : (panel - 150) / 450
    const outline = letterOutline(62 + clamp(open, 0, 1) * 63)
    letter.current!.setAttribute('viewBox', outline.viewBox)
    for (const [part, element] of Object.entries(letterParts.current)) {
      element?.setAttribute('d', outline[part as 'shape'])
    }

    const slider = handle.current!
    slider.setAttribute('aria-valuemin', String(Math.round(total * minimum())))
    slider.setAttribute('aria-valuemax', String(total))
    slider.setAttribute('aria-valuenow', String(width))
    slider.setAttribute('aria-valuetext', `${width} pixels wide`)
  }

  useEffect(() => {
    const element = track.current!
    fraction.current = Number(getComputedStyle(element).getPropertyValue('--fraction')) || 0.76
    const start = fraction.current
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

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    demo.current?.stop()
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { x: event.clientX, width: room() * fraction.current }
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    apply((drag.current.width + event.clientX - drag.current.x) / room())
  }
  const endDrag = () => {
    drag.current = null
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
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={onKeyDown}
        >
          <GripVertical aria-hidden size={20} />
        </div>

        <div className="resizer-gap" />
        <div className="resizer-outline" aria-hidden>
          <svg ref={letter} preserveAspectRatio="xMinYMid meet" viewBox={initialOutline.viewBox} className="letter">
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
          <p className="resizer-caption">The “a” in my name as a vector outline. Drag the edge to reshape both.</p>
        </div>
      </div>
    </div>
  )
}
