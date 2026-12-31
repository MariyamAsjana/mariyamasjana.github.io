import { about } from '../content/profile'
import { useSettle } from '../lib/useSettle'

const steps = [
  'bg-blush text-claret sm:w-[28%] lg:w-[31%] type-phone',
  'bg-pink text-claret sm:w-[42%] lg:w-[50%] type-mid',
  'bg-claret-2 text-pink sm:w-[60%] lg:w-[73%] font-stretch-[108%]',
  'bg-claret text-pink w-full type-web',
]

export function About() {
  const stages = useSettle<HTMLOListElement>()
  return (
    <section id="about" className="wrap pt-(--section)">
      <h2 className="section-title">About me</h2>
      <div className="mt-8 grid gap-x-10 gap-y-8 lg:mt-12 lg:grid-cols-12">
        <p className="display text-statement text-balance lg:col-span-7">{about.statement}</p>
        <div className="grid max-w-[58ch] gap-4 lg:col-span-5">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <h3 className="display mt-20 text-statement lg:mt-28">From the first flow to the release</h3>
      <ol ref={stages} className="mt-8 grid gap-2">
        {about.steps.map((step, index) => {
          const [background, text, ...rest] = steps[index].split(' ')
          const stretch = rest.pop()
          return (
            <li key={step.name} className="grid items-center gap-x-8 gap-y-2 sm:flex">
              <div
                className={`opens flex-none px-5 pt-5 pb-4 lg:px-7 lg:pt-7 lg:pb-6 ${background} ${text} ${rest.join(' ')}`}
                style={{ '--delay': `${index * 110}ms` }}
              >
                <p className={`display text-[clamp(2rem,3.6vw,3.25rem)] leading-[0.9] ${stretch}`}>{step.name}</p>
                {index === steps.length - 1 && <p className="mt-3 text-lead text-paper">{step.detail}</p>}
              </div>
              {index < steps.length - 1 && <p className="max-w-[34ch] text-lead max-sm:mb-4">{step.detail}</p>}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
