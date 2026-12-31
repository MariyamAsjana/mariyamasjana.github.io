import { useEffect, useRef, useState } from 'react'

const HOLD = 900

/** A button for actions that should not happen by accident. Works with a pointer, the keyboard and assistive tech. */
export function HoldButton() {
  const [state, setState] = useState<'idle' | 'holding' | 'done'>('idle')
  const timer = useRef<number>(undefined)
  const usedKeyboard = useRef(false)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const start = () => {
    if (state !== 'idle') return
    setState('holding')
    timer.current = window.setTimeout(() => setState('done'), HOLD)
  }
  const release = () => {
    window.clearTimeout(timer.current)
    setState((current) => (current === 'holding' ? 'idle' : current))
  }

  return (
    <div className="relative">
      <button
        type="button"
        className={`hold-button is-${state}`}
        style={{ '--hold': `${HOLD}ms` }}
        aria-disabled={state === 'done'}
        onPointerDown={(event) => event.button === 0 && start()}
        onPointerUp={release}
        onPointerLeave={release}
        onPointerCancel={release}
        onContextMenu={(event) => event.preventDefault()}
        onKeyDown={(event) => {
          if (event.key !== ' ' && event.key !== 'Enter') return
          usedKeyboard.current = true
          if (!event.repeat) start()
        }}
        onKeyUp={release}
        onBlur={release}
        onClick={(event) => {
          // Screen readers send a click without holding, so that confirms at once.
          if (event.detail === 0 && !usedKeyboard.current) setState('done')
          usedKeyboard.current = false
        }}
      >
        <span>{state === 'done' ? 'Deleted' : 'Hold to delete'}</span>
        <span aria-hidden className="hold-fill">
          {state === 'done' ? 'Deleted' : 'Hold to delete'}
        </span>
      </button>
      <button
        type="button"
        onClick={() => setState('idle')}
        className={`link absolute top-full left-1/2 mt-3 -translate-x-1/2 px-1 py-2 font-medium ${state === 'done' ? '' : 'invisible'}`}
      >
        Undo
      </button>
      <span role="status" className="sr-only">
        {state === 'done' ? 'Deleted. Undo is available.' : ''}
      </span>
    </div>
  )
}
