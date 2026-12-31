import { useState, type ReactNode } from 'react'
import { StretchTabs } from '../components/StretchTabs'
import { playground } from '../content/projects'
import { ContrastCheck } from '../experiments/ContrastCheck'
import { DrawnToBuilt } from '../experiments/DrawnToBuilt'
import { HoldButton } from '../experiments/HoldButton'

const views = ['List', 'Board', 'Map'] as const

function TabsDemo() {
  const [view, setView] = useState<(typeof views)[number]>('List')
  return <StretchTabs label="View" options={views} value={view} onChange={setView} className="w-full" />
}

function Experiment({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <article className="flex flex-col bg-blush text-claret">
      <div className="grid min-h-44 flex-1 sm:min-h-60 place-items-center p-5 sm:p-8">{children}</div>
      <div className="border-t border-claret/20 p-5 text-ink sm:px-8">
        <h3 className="text-title font-semibold">{title}</h3>
        <p className="mt-1.5">{note}</p>
      </div>
    </article>
  )
}

/** Original experiments, followed by any finished personal designs from content/projects.ts. */
export function Playground() {
  return (
    <section id="playground" className="wrap pt-(--section)">
      <div className="grid items-end gap-x-10 gap-y-5 lg:grid-cols-12">
        <h2 className="section-title lg:col-span-7">Design Playground</h2>
        <p className="max-w-[48ch] text-lead lg:col-span-5">
          Portfolio experiments, made for this site. They are not company or client work.
        </p>
      </div>

      <div className="mt-10 lg:mt-14">
        <h3 className="display mb-5 text-statement">One button, drawn and built</h3>
        <DrawnToBuilt />
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        <Experiment title="Tabs that stretch" note="The front edge moves first, so you can see where the marker is going.">
          <TabsDemo />
        </Experiment>
        <Experiment title="Hold to delete" note="Letting go early cancels it. The space bar works too.">
          <HoldButton />
        </Experiment>
        <Experiment title="Contrast check" note="The colours of this site, measured with the WCAG contrast formula.">
          <ContrastCheck />
        </Experiment>
      </div>

      {playground.length > 0 && (
        <div className="mt-14 grid items-start gap-x-6 gap-y-14 md:grid-cols-2">
          {playground.map((item) => (
            <article key={item.title} className={item.size === 'large' ? 'md:col-span-2' : ''}>
              <img {...item.image} alt={item.image.alt} loading="lazy" decoding="async" className="h-auto w-full" />
              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="text-title font-semibold">{item.title}</h3>
                <p className="text-muted">{item.kind}</p>
              </div>
              <p className="mt-2 max-w-[58ch]">{item.note}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
