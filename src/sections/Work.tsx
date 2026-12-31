import type { ReactNode } from 'react'
import { ContributionTable } from '../components/ContributionTable'
import { ProjectLink } from '../components/ProjectLink'
import { ProjectName } from '../components/ProjectName'
import { StatusLabel } from '../components/StatusLabel'
import { publishedProjects } from '../content/projects'
import type { Project } from '../content/types'
import { toneClass, toneText } from '../lib/tones'
import { useSettle } from '../lib/useSettle'
import { ConceptFigure } from '../visuals/ConceptFigure'
import { DashboardVisual } from '../visuals/DashboardVisual'
import { MatchVisual } from '../visuals/MatchVisual'
import { MessageVisual } from '../visuals/MessageVisual'
import { ScreensVisual } from '../visuals/ScreensVisual'

const transitionName = (project: Project) => ({ viewTransitionName: `project-${project.slug}` })

function Title({ project, children }: { project: Project; children: ReactNode }) {
  return (
    <h3 className="fit">
      <span className="sr-only">{project.name}</span>
      {children}
    </h3>
  )
}

/** Website and app: a wide panel and a phone-width panel, each with its own drawing. */
function WebAndMobileProject({ project }: { project: Project }) {
  const ref = useSettle<HTMLElement>()
  return (
    <article
      ref={ref}
      className="project grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,15rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]"
      style={transitionName(project)}
    >
      <div className={`opens flex flex-col gap-8 p-5 sm:p-8 lg:gap-10 ${toneClass[project.tone]}`}>
        <div className="grid gap-x-10 gap-y-5 lg:grid-cols-2">
          <Title project={project}>
            <ProjectName project={project} width="web" className="text-[length:min(15cqi,4.5rem)]" />
          </Title>
          <div className={toneText[project.tone]}>
            <p className="max-w-[46ch] text-lead">{project.summary}</p>
            {project.status && <StatusLabel>{project.status}</StatusLabel>}
            <div className="mt-3">
              <ProjectLink project={project} />
            </div>
          </div>
        </div>
        <ConceptFigure hint="Choose a card to find its match." className="mt-auto">
          <MatchVisual />
        </ConceptFigure>
      </div>
      <div
        className={`opens on-dark flex flex-col justify-between gap-10 p-5 max-md:hidden lg:p-8 ${toneClass.claret}`}
        style={{ '--delay': '120ms' }}
      >
        <div className="fit">
          <ProjectName project={project} width="phone" className="text-[length:min(28cqi,4.25rem)]" />
        </div>
        <ConceptFigure hint="Send the reply.">
          <MessageVisual />
        </ConceptFigure>
      </div>
    </article>
  )
}

/** Web platform: text beside one large layout. */
function WebProject({ project }: { project: Project }) {
  const ref = useSettle<HTMLElement>()
  return (
    <article ref={ref} className="project" style={transitionName(project)}>
      <div
        className={`opens grid gap-x-12 gap-y-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:p-10 ${toneClass[project.tone]}`}
      >
        <div className="flex flex-col justify-between gap-6">
          <div>
            <Title project={project}>
              <ProjectName project={project} width="web" className="text-[length:min(16.5cqi,4.5rem)]" />
            </Title>
            <p className={`mt-6 max-w-[46ch] text-lead ${toneText[project.tone]}`}>{project.summary}</p>
          </div>
          <ProjectLink project={project} />
        </div>
        <ConceptFigure hint="Change the width to rearrange it." className="text-paper">
          <DashboardVisual />
        </ConceptFigure>
      </div>
    </article>
  )
}

/** Mobile app: phone-width screens, stepped like a flow. */
function MobileProject({ project }: { project: Project }) {
  const ref = useSettle<HTMLElement>()
  return (
    <article ref={ref} className="project" style={transitionName(project)}>
      <div
        className={`opens grid gap-x-12 gap-y-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:p-10 ${toneClass[project.tone]}`}
      >
        <div className="flex flex-col items-start justify-between gap-6">
          <div className="w-full">
            <Title project={project}>
              <ProjectName project={project} width="phone" className="text-[length:min(27cqi,5.5rem)]" />
            </Title>
            <p className={`mt-6 max-w-[40ch] text-lead ${toneText[project.tone]}`}>{project.summary}</p>
            {project.status && <StatusLabel>{project.status}</StatusLabel>}
          </div>
          <ProjectLink project={project} />
        </div>
        <ConceptFigure hint="Choose a screen to fill it in." className="w-full max-w-[40rem] lg:justify-self-end">
          <ScreensVisual stepped />
        </ConceptFigure>
      </div>
    </article>
  )
}

const layouts = {
  'web-and-mobile': WebAndMobileProject,
  web: WebProject,
  mobile: MobileProject,
}

export function Work() {
  return (
    <section id="work" className="wrap pt-(--section)">
      <div className="grid items-end gap-x-10 gap-y-5 lg:grid-cols-12">
        <h2 className="section-title lg:col-span-7">Selected Work</h2>
        <p className="max-w-[48ch] text-lead lg:col-span-5">
          Professional work at Spurrin Innovation. The products belong to the company and its clients, so these
          are original illustrations of each type of product, not screenshots.
        </p>
      </div>
      <div className="mt-10 grid gap-8 lg:mt-14 lg:gap-12">
        {publishedProjects.map((project) => {
          const ProjectLayout = layouts[project.platform]
          return <ProjectLayout key={project.slug} project={project} />
        })}
      </div>
      <ContributionTable projects={publishedProjects} />
    </section>
  )
}
