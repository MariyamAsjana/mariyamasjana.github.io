import { useState } from 'react'
import { contrastRatio } from '../lib/contrast'

/** Copies of the site colours in styles/tokens.css, so the ratio can be worked out before the page loads. */
const colors = [
  { name: 'Burgundy', value: 'oklch(33% 0.115 10)' },
  { name: 'Orange', value: 'oklch(69% 0.195 37)' },
  { name: 'Pink', value: 'oklch(86% 0.068 355)' },
  { name: 'Lime', value: 'oklch(89% 0.115 122)' },
  { name: 'Paper', value: 'oklch(97% 0.006 340)' },
]

function Swatches({ label, value, onChange }: { label: string; value: number; onChange: (index: number) => void }) {
  return (
    <fieldset className="flex min-w-0 flex-wrap items-center justify-between gap-x-4">
      <legend className="float-left font-medium">{label}</legend>
      <div className="flex">
        {colors.map((color, index) => (
          <label key={color.name} className="swatch">
            <input
              type="radio"
              name={label}
              checked={value === index}
              onChange={() => onChange(index)}
              className="sr-only"
            />
            <span className="sr-only">{color.name}</span>
            <span aria-hidden style={{ background: color.value }} />
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/** The palette of this site, checked against the WCAG contrast ratio. */
export function ContrastCheck() {
  const [text, setText] = useState(0)
  const [background, setBackground] = useState(2)
  const ratio = contrastRatio(colors[text].value, colors[background].value)
  const verdict = ratio >= 4.5 ? 'Passes for all text' : ratio >= 3 ? 'Large text only' : 'Too low for text'

  return (
    <div className="grid w-full gap-3">
      <div
        className="contrast-sample flex items-end justify-between gap-4 p-4"
        style={{ color: colors[text].value, background: colors[background].value }}
        aria-hidden
      >
        <span className="display type-web text-section">Aa</span>
        <span className="text-title font-semibold tabular-nums">{ratio.toFixed(1)}</span>
      </div>
      <p role="status" className="font-semibold">
        <span className="sr-only">Contrast ratio {ratio.toFixed(1)}. </span>
        {verdict}
      </p>
      <div>
        <Swatches label="Text" value={text} onChange={setText} />
        <Swatches label="Background" value={background} onChange={setBackground} />
      </div>
    </div>
  )
}
