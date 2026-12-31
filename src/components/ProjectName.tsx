import type { Project } from '../content/types'

interface ProjectNameProps {
  project: Project
  width: 'web' | 'phone'
  className?: string
}

/**
 * Letters such as K and E carry more space on their left than W or A.
 * Pulling each line back by its own amount gives stacked names one clean edge.
 */
const bearing: Record<string, number> = { K: 0.075, E: 0.075, S: 0.035, W: 0.012, A: 0.012 }

/** The project name set in lines. Purely visual: pair it with real text for assistive tech. */
export function ProjectName({ project, width, className = '' }: ProjectNameProps) {
  return (
    <span aria-hidden className={`name-${width} display block leading-[0.86] ${className}`}>
      {project.nameLines.map((line) => (
        <span
          key={line}
          className="block"
          style={{ marginLeft: `${-(bearing[line[0]] ?? 0) * (width === 'web' ? 1 : 0.5)}em` }}
        >
          {line}
        </span>
      ))}
    </span>
  )
}
