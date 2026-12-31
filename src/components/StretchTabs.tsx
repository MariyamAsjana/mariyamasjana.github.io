import { useId, useState } from 'react'

interface StretchTabsProps<T extends string> {
  label: string
  options: readonly T[]
  value: T
  onChange: (value: T) => void
  className?: string
}

/**
 * A segmented control built on native radio buttons. The leading edge of the marker
 * moves faster than the trailing one, so it stretches towards the new choice.
 */
export function StretchTabs<T extends string>({ label, options, value, onChange, className = '' }: StretchTabsProps<T>) {
  const name = useId()
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')
  const index = options.indexOf(value)
  const share = 100 / options.length

  return (
    <fieldset
      className={`stretch-tabs ${className}`}
      data-direction={direction}
      style={{
        '--tab-left': `${index * share}%`,
        '--tab-right': `${(options.length - 1 - index) * share}%`,
        '--tab-count': options.length,
      }}
    >
      <legend className="sr-only">{label}</legend>
      {options.map((option) => (
        <label key={option}>
          <input
            type="radio"
            name={name}
            checked={option === value}
            onChange={() => {
              setDirection(options.indexOf(option) > index ? 'forward' : 'back')
              onChange(option)
            }}
          />
          {option}
        </label>
      ))}
      <span aria-hidden className="stretch-tabs-marker">
        {options.map((option) => (
          <span key={option}>{option}</span>
        ))}
      </span>
    </fieldset>
  )
}
