import type { CaseBlock, Tone } from '../content/types'
import { toneClass, toneText } from '../lib/tones'
import { useSettle } from '../lib/useSettle'
import { ConceptFigure } from '../visuals/ConceptFigure'
import { MessageVisual } from '../visuals/MessageVisual'

type BlockOf<T extends CaseBlock['type']> = Extract<CaseBlock, { type: T }>

function TextBlock({ block }: { block: BlockOf<'text'> }) {
  return (
    <section className="wrap grid gap-x-10 gap-y-5 pt-(--section) lg:grid-cols-12">
      <h2 className="display text-statement lg:col-span-5">{block.heading}</h2>
      <div className="grid max-w-[60ch] gap-4 text-lead lg:col-span-7">
        {block.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}

function StatementBlock({ block }: { block: BlockOf<'statement'> }) {
  return (
    <section className="wrap pt-(--section)">
      <p className="display max-w-[26ch] text-section leading-[1.04] text-balance">{block.text}</p>
    </section>
  )
}

function ContributionsBlock({ block, tone }: { block: BlockOf<'contributions'>; tone: Tone }) {
  return (
    <section className="wrap pt-(--section)">
      <h2 className="display text-statement">{block.heading}</h2>
      <div className={`mt-8 grid gap-x-8 gap-y-10 p-5 sm:grid-cols-2 sm:p-8 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none ${toneClass[tone]}`}>
        {block.groups.map((group) => (
          <div key={group.area}>
            <h3 className="display type-mid text-title">{group.area}</h3>
            <ul className={`mt-4 grid gap-3 lg:mt-8 ${toneText[tone]}`}>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function FeaturesBlock({ block }: { block: BlockOf<'features'> }) {
  const ref = useSettle<HTMLElement>()
  return (
    <section ref={ref} className="wrap pt-(--section)">
      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
        <div className="flex flex-col justify-between gap-10 bg-blush p-5 sm:p-8">
          <div>
            <h2 className="display text-statement">{block.heading}</h2>
            <p className="mt-3 text-lead">{block.intro}</p>
          </div>
          <ul className="display type-phone text-section leading-[1.04] text-claret">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <ConceptFigure hint="Send the reply." className="on-dark bg-claret p-5 text-paper sm:p-8">
          <MessageVisual />
        </ConceptFigure>
      </div>
    </section>
  )
}

function LayersBlock({ block }: { block: BlockOf<'layers'> }) {
  return (
    <section className="wrap pt-(--section)">
      <h2 className="display text-statement">{block.heading}</h2>
      <p className="mt-3 text-lead text-muted">{block.intro}</p>
      <ol className="mt-8 grid gap-2">
        {block.layers.map((layer) => (
          <li key={layer.name} className="on-dark grid gap-x-8 gap-y-4 bg-claret p-5 text-paper sm:p-7 lg:grid-cols-12">
            <h3 className="text-title font-semibold text-pink lg:col-span-4">{layer.name}</h3>
            <ul className="flex flex-wrap gap-x-8 gap-y-1.5 text-title font-medium lg:col-span-8">
              {layer.parts.map((part) => (
                <li key={part}>{part}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Block({ block, tone }: { block: CaseBlock; tone: Tone }) {
  switch (block.type) {
    case 'text':
      return <TextBlock block={block} />
    case 'statement':
      return <StatementBlock block={block} />
    case 'contributions':
      return <ContributionsBlock block={block} tone={tone} />
    case 'features':
      return <FeaturesBlock block={block} />
    case 'layers':
      return <LayersBlock block={block} />
  }
}
