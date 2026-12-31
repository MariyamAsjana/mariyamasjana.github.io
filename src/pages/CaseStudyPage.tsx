import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { Block } from '../components/CaseBlocks'
import { ProjectLink } from '../components/ProjectLink'
import { ProjectName } from '../components/ProjectName'
import { Seo } from '../components/Seo'
import { StatusLabel } from '../components/StatusLabel'
import { findProject, missingDetails, publishedProjects } from '../content/projects'
import type { Project } from '../content/types'
import { toneClass } from '../lib/tones'
import { ConceptFigure } from '../visuals/ConceptFigure'
import { DashboardVisual } from '../visuals/DashboardVisual'
import { MatchVisual } from '../visuals/MatchVisual'
import { ScreensVisual } from '../visuals/ScreensVisual'
import { NotFoundPage } from './NotFoundPage'

/** The opening keeps the platform's proportions: one wide panel, one narrow panel, or both. */
function CaseHeader({ project }: { project: Project }) {
  const transition = { viewTransitionName: `project-${project.slug}` }

  if (project.platform === 'mobile') {
    return (
      <div className="grid gap-x-10 gap-y-10 md:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] lg:gap-x-20">
        <div
          className={`flex min-h-96 flex-col justify-between p-5 max-md:max-w-76 sm:p-7 lg:min-h-116 ${toneClass[project.tone]}`}
          style={transition}
        >
          <h1 className="fit">
            <span className="sr-only">{project.name}</span>
            <ProjectName project={project} width="phone" className="text-[length:min(28cqi,4.75rem)]" />
          </h1>
          {project.status && <div><StatusLabel>{project.status}</StatusLabel></div>}
        </div>
        <div className="flex flex-col justify-between gap-10">
          <p className="display text-section leading-[1.02] text-balance">{project.summary}</p>
          <Facts project={project} className="sm:grid-cols-2" />
        </div>
      </div>
    )
  }

  const both = project.platform === 'web-and-mobile'
  return (
    <>
      <div
        className={`grid gap-3 ${both ? 'grid-cols-[minmax(0,1fr)_minmax(0,20%)]' : ''}`}
        style={transition}
      >
        <div className={`p-5 sm:p-8 ${toneClass[project.tone]}`}>
          <h1 className="fit">
            <span className="sr-only">{project.name}</span>
            <ProjectName project={project} width="web" className="text-[length:min(15cqi,7.5rem)]" />
          </h1>
        </div>
        {both && (
          <div className={`p-2 sm:p-4 lg:p-6 ${toneClass.claret}`}>
            <div className="fit">
              <ProjectName project={project} width="phone" className="text-[length:min(28cqi,4.75rem)]" />
            </div>
          </div>
        )}
      </div>
      <div className="grid gap-x-10 gap-y-10 pt-10 lg:grid-cols-12 lg:pt-14">
        <p className="display text-statement text-balance lg:col-span-7">{project.summary}</p>
        <Facts project={project} className="lg:col-span-4 lg:col-start-9" />
      </div>
    </>
  )
}

function Facts({ project, className }: { project: Project; className: string }) {
  const facts = [
    { term: 'My role', detail: project.role },
    { term: 'Platform', detail: project.platformLabel },
    { term: 'Worked with', detail: project.stack.join(', ') },
    // Mobile projects already show their status on the panel.
    ...(project.status && project.platform !== 'mobile' ? [{ term: 'Status', detail: project.status }] : []),
    { term: 'Context', detail: `Professional work at ${project.employer}` },
  ]
  return (
    <dl className={`grid content-start gap-x-8 gap-y-4 ${className}`}>
      {facts.map((fact) => (
        <div key={fact.term}>
          <dt className="text-label text-muted">{fact.term}</dt>
          <dd className="font-medium">{fact.detail}</dd>
        </div>
      ))}
    </dl>
  )
}

/** The project's concept illustration at full width. */
function CaseVisual({ project }: { project: Project }) {
  const panel = 'wrap pt-12 lg:pt-20'
  switch (project.platform) {
    case 'web-and-mobile':
      return (
        <div className={panel}>
          <ConceptFigure hint="Choose a card to find its match." className="bg-pink p-5 text-claret sm:p-8 lg:p-12">
            <MatchVisual />
          </ConceptFigure>
        </div>
      )
    case 'web':
      return (
        <div className={panel}>
          <ConceptFigure
            hint="Change the width to rearrange it."
            className="on-dark bg-claret p-5 text-paper sm:p-8 lg:p-12"
          >
            <DashboardVisual />
          </ConceptFigure>
        </div>
      )
    case 'mobile':
      return (
        <div className={panel}>
          <ConceptFigure hint="Choose a screen to fill it in." className="bg-pink p-4 text-claret sm:p-8 lg:p-12">
            <div className="mx-auto max-w-[58rem]">
              <ScreensVisual />
            </div>
          </ConceptFigure>
        </div>
      )
  }
}

/** Local checklist of what a page still needs. Removed from production builds. */
function DraftChecklist({ project }: { project: Project }) {
  if (!import.meta.env.DEV) return null
  return (
    <aside className="wrap mt-(--section)">
      <div className="grid gap-6 border-2 border-dashed border-muted p-5 sm:p-8 lg:grid-cols-2">
        <div>
          <h2 className="text-title font-semibold">Still needed for this case study</h2>
          <p className="mt-2 max-w-[48ch] text-muted">
            Edit this project in src/content/projects.ts. This list appears only while running locally
            and is left out of the production build.
          </p>
        </div>
        <ul className="list-disc pl-5">
          {(missingDetails[project.slug] ?? []).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

export function CaseStudyPage() {
  const project = findProject(useParams().slug)
  if (!project) return <NotFoundPage />

  const next = publishedProjects[(publishedProjects.indexOf(project) + 1) % publishedProjects.length]

  return (
    <article>
      <Seo
        title={`${project.name} case study, Mariyam Asjana`}
        description={project.metaDescription}
        path={`/work/${project.slug}`}
      />
      <div className="wrap">
        <Link
          to="/#work"
          viewTransition
          className="mb-2 inline-flex items-center gap-2 py-2.5 text-label font-medium underline-offset-4 hover:underline"
        >
          <ArrowLeft aria-hidden size={16} />
          Selected work
        </Link>
        <CaseHeader project={project} />

        {project.links.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-6">
            {project.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link font-semibold">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <CaseVisual project={project} />

      {project.blocks.map((block, index) => (
        <Block key={index} block={block} tone={project.tone} />
      ))}

      <DraftChecklist project={project} />

      <nav aria-label="Next project" className="wrap py-(--section)">
        <p className="text-lead text-muted">Next project</p>
        <div className="project mt-3">
          <p className="fit">
            <ProjectName
              project={next}
              width={next.platform === 'mobile' ? 'phone' : 'web'}
              className={next.platform === 'mobile' ? 'text-[length:min(16cqi,4.5rem)]' : 'text-[length:min(12cqi,4.5rem)]'}
            />
          </p>
          <div className="mt-5">
            <ProjectLink project={next} />
          </div>
        </div>
      </nav>
    </article>
  )
}
