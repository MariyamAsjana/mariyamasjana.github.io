import { useState, type ReactNode } from 'react'

/** Study material as a stack of cards. */
const lessons = (
  <>
    <path d="M44 62H156M34 74H166" className="stroke-line" />
    <rect x="24" y="86" width="152" height="150" className="shape shape-mark" />
    <path d="M24 236A76 76 0 0 1 176 236Z" className="shape shape-accent" />
    <circle cx="136" cy="126" r="18" className="shape shape-accent" />
    <path d="M24 262H140M24 280H104" className="stroke-line" strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={24 + i * 31} y="306" width="28" height="8" className={`shape ${i < 3 ? 'shape-mark' : ''}`} />
    ))}
  </>
)

/** Progress as a route with stops. */
const nodes = [[52, 78], [146, 122], [58, 176], [142, 232], [72, 290]]
const route = (
  <>
    <path d="M52 78C52 110 146 90 146 122S58 144 58 176S142 200 142 232S72 258 72 290" className="stroke-line" strokeWidth={3} />
    {nodes.map(([x, y], i) => (
      <g key={y}>
        <rect
          x={x - (i === 3 ? 22 : 15)}
          y={y - (i === 3 ? 22 : 15)}
          width={i === 3 ? 44 : 30}
          height={i === 3 ? 44 : 30}
          className={`shape shape-stop ${i < 3 ? 'shape-mark' : ''}`}
        />
        {i === 3 && <circle cx={x} cy={y} r="9" className="shape shape-signal" />}
      </g>
    ))}
  </>
)

/** Practice as a question with one chosen answer. */
const practice = (
  <>
    <path d="M24 68H150M24 86H112" className="stroke-line" strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x="24" y={114 + i * 54} width="152" height="42" className={`shape ${i === 1 ? 'shape-mark' : ''}`} />
        <circle cx="46" cy={135 + i * 54} r="8" className={`shape ${i === 1 ? 'shape-accent' : ''}`} />
        <path d={`M66 ${135 + i * 54}h${[70, 84, 54, 76][i]}`} strokeWidth={6} className={i === 1 ? 'stroke-on-mark' : 'stroke-line'} />
      </g>
    ))}
  </>
)

const screens: { name: string; content: ReactNode }[] = [
  { name: 'Learning cards', content: lessons },
  { name: 'Progress route', content: route },
  { name: 'Practice question', content: practice },
]

/** The three navigation markers, in the order of the screens. */
const markers = [
  <rect key="square" x="42" y="358" width="16" height="16" />,
  <circle key="circle" cx="100" cy="366" r="9" />,
  <path key="diamond" d="M150 355L161 366L150 377L139 366Z" />,
]

/** Three phone-width screens. Choosing one turns its outline into a solid screen. */
export function ScreensVisual({ stepped = false }: { stepped?: boolean }) {
  const [active, setActive] = useState(0)
  const steps = stepped ? ['', 'mt-[12%]', 'mt-[24%]'] : ['', '', '']
  return (
    <div role="group" aria-label="Abstract mobile screens" className="grid grid-cols-3 items-start gap-2 sm:gap-5">
      {screens.map(({ name, content }, index) => (
        <button
          key={name}
          type="button"
          aria-label={name}
          aria-pressed={active === index}
          onClick={() => setActive(index)}
          className={`concept-screen ${steps[index]} ${active === index ? 'is-built' : ''}`}
        >
          <svg viewBox="0 0 200 400" className="block w-full overflow-visible">
            <rect width="200" height="400" className="shape shape-screen" />
            <path d="M24 34H84" className="stroke-line" strokeWidth={8} />
            <circle cx="166" cy="34" r="10" className="stroke-line" />
            {content}
            <path d="M0 334H200" className="stroke-line" />
            {markers.map((marker, i) => (
              <g key={i} className={i === index ? 'marker-active' : 'stroke-line'}>
                {marker}
              </g>
            ))}
          </svg>
        </button>
      ))}
    </div>
  )
}
