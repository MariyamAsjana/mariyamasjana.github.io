import type { Project } from '../content/types'

const columns = [
  { key: 'design', label: 'UI/UX design' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend and integration' },
] as const

/** Read across for a project, or down for a discipline. The verb carries the answer at a glance. */
export function ContributionTable({ projects }: { projects: Project[] }) {
  return (
    <div className="mt-(--section)">
      <div className="grid items-end gap-x-10 gap-y-3 lg:grid-cols-12">
        <h3 className="display text-statement lg:col-span-7">My part in each project</h3>
        <p className="max-w-[48ch] text-lead lg:col-span-5">
          Each entry is my own contribution.
          <span className="max-lg:hidden"> Read across for a project, or down for a skill.</span>
        </p>
      </div>

      <table className="mt-8 w-full table-fixed border-separate border-spacing-0 text-left max-lg:hidden lg:mt-10">
        <thead>
          <tr>
            <td className="w-[22%] border-b-2 border-ink" />
            {columns.map((column) => (
              <th key={column.key} scope="col" className="border-b-2 border-ink px-5 pb-3 text-lead font-semibold">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.slug} className="matrix-row align-top">
              <th scope="row" className="border-b border-rule py-6 pr-5">
                <span className="text-title leading-tight font-semibold">{project.name}</span>
                <span className="mt-1 block font-normal text-muted">{project.platformLabel}</span>
              </th>
              {columns.map((column) => {
                const { did, detail } = project.matrix[column.key]
                return (
                  <td key={column.key} className="border-b border-rule px-5 py-6">
                    <span className="block text-title leading-tight font-semibold text-claret">{did}</span>
                    <span className="mt-1.5 block max-w-[34ch]">{detail}</span>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-8 grid gap-3 lg:hidden">
        {projects.map((project) => (
          <section key={project.slug} className="bg-blush p-5 sm:p-8">
            <h4 className="text-title font-semibold">{project.name}</h4>
            <p className="text-muted">{project.platformLabel}</p>
            <dl className="mt-3 sm:mt-5 sm:grid sm:grid-cols-3 sm:gap-x-6">
              {columns.map((column) => {
                const { did, detail } = project.matrix[column.key]
                return (
                  <div key={column.key} className="border-t border-claret/20 py-3.5 last:pb-0 sm:pb-0">
                    <dt className="text-label text-muted">{column.label}</dt>
                    <dd>
                      <span className="font-semibold text-claret">{did}</span>
                      <span className="block">{detail}</span>
                    </dd>
                  </div>
                )
              })}
            </dl>
          </section>
        ))}
      </div>
    </div>
  )
}
