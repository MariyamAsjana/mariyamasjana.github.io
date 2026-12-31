import { useState } from 'react'

const controls = [
  { key: 'radius', label: 'Corner', min: 0, max: 32, unit: 'px' },
  { key: 'padding', label: 'Padding', min: 16, max: 56, unit: 'px' },
  { key: 'width', label: 'Letter width', min: 62, max: 125, unit: '%' },
] as const

type Values = Record<(typeof controls)[number]['key'], number>

/** One button shown twice from the same three values: as a measured drawing and as a working component. */
export function DrawnToBuilt() {
  const [values, setValues] = useState<Values>({ radius: 12, padding: 36, width: 100 })
  const [saved, setSaved] = useState(false)
  const { radius, padding, width } = values
  const shape = { borderRadius: radius, paddingInline: padding, fontStretch: `${width}%` }

  return (
    <article>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex min-h-72 flex-col gap-6 bg-blush p-5 text-claret sm:min-h-88 sm:p-8">
          <h4 className="text-title font-semibold">Drawn</h4>
          <div className="grid flex-1 place-items-center" aria-hidden>
            <div className="redline">
              <span className="demo-button redline-button" style={shape}>
                Save
              </span>
              {(['left', 'right'] as const).map((side) => (
                <span key={side} className="redline-padding" style={{ [side]: 0, width: padding }}>
                  <span>{padding}</span>
                </span>
              ))}
              <span className="redline-corner" />
              <span className="redline-corner" />
              <span className="redline-corner" />
              <span className="redline-corner" />
              <span className="redline-radius">Corner {radius}</span>
            </div>
          </div>
        </div>
        <div className="on-dark flex min-h-72 flex-col gap-6 bg-claret p-5 text-paper sm:min-h-88 sm:p-8">
          <h4 className="text-title font-semibold text-pink">Built</h4>
          <div className="grid flex-1 place-items-center">
            <button
              type="button"
              aria-pressed={saved}
              onClick={() => setSaved(!saved)}
              className="demo-button built-button"
              style={shape}
            >
              {saved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </div>
      <div className="mt-3 grid items-center gap-x-10 gap-y-6 bg-blush p-5 sm:p-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="grid gap-x-8 gap-y-4 sm:grid-cols-3">
          {controls.map(({ key, label, min, max, unit }) => (
            <label key={key} className="block font-medium">
              <span className="flex justify-between">
                {label}
                <span className="tabular-nums">
                  {values[key]}
                  {unit}
                </span>
              </span>
              <input
                type="range"
                min={min}
                max={max}
                value={values[key]}
                onChange={(event) => setValues({ ...values, [key]: Number(event.target.value) })}
                className="range"
              />
            </label>
          ))}
        </div>
        <code className="code block text-label text-claret">
          {`<SaveButton`}
          <br />
          {`  radius={${radius}}`}
          <br />
          {`  padding={${padding}}`}
          <br />
          {`  width={${width}}`}
          <br />
          {`/>`}
        </code>
      </div>
    </article>
  )
}
