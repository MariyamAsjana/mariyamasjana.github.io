import type { ReactNode } from 'react'

interface ConceptFigureProps {
  /** What a visitor can do with the drawing. */
  hint: string
  className?: string
  children: ReactNode
}

/**
 * Every project visual sits in this figure, so each one is labelled as an illustration.
 * It is raised above the project link so its controls can be used.
 */
export function ConceptFigure({ hint, className = '', children }: ConceptFigureProps) {
  return (
    <figure className={`relative z-10 ${className}`}>
      {children}
      <figcaption className="mt-4 text-label">
        <span className="font-semibold">Conceptual illustration, not a product screenshot.</span>{' '}
        <span className="inline-block">{hint}</span>
      </figcaption>
    </figure>
  )
}
