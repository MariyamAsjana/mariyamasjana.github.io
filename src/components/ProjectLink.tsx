import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { Project } from '../content/types'

/** Covers its whole `.project` container, and morphs the panel into the case study header. */
export function ProjectLink({ project, children }: { project: Project; children?: ReactNode }) {
  return (
    <Link
      to={`/work/${project.slug}`}
      viewTransition
      className="project-link link inline-block py-2.5 text-lead font-semibold"
    >
      {children ?? (
        <>
          Read the <span className="sr-only">{project.name} </span>case study
        </>
      )}
    </Link>
  )
}
