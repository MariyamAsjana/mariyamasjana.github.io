import { certifications, education, experience, skills } from '../content/career'

export function Experience() {
  const [current, ...earlier] = experience
  return (
    <section id="experience" className="wrap pt-(--section)">
      <h2 className="section-title">Experience</h2>

      <article className="mt-10 grid gap-x-10 gap-y-6 border-t-2 border-ink pt-6 lg:mt-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="display text-statement">{current.company}</h3>
          <p className="mt-3 text-lead font-semibold">{current.role}</p>
          <p className="text-muted">{current.dates}</p>
          <p className="text-muted">{current.location}</p>
        </div>
        <ul className="grid content-start gap-3 text-lead lg:col-span-7">
          {current.points.map((point) => (
            <li key={point} className="border-b border-rule pb-3 last:border-0">
              {point}
            </li>
          ))}
        </ul>
      </article>

      {earlier.map((job) => (
        <article
          key={job.company}
          className="mt-10 grid gap-x-10 gap-y-4 border-t border-rule pt-6 lg:mt-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <h3 className="text-title font-semibold">{job.company}</h3>
            <p className="mt-1 font-medium">{job.role}</p>
            <p className="text-muted">{job.dates}</p>
          </div>
          <ul className="grid content-start gap-2 lg:col-span-7">
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="wrap pt-(--section)">
      <h2 className="section-title">Skills</h2>
      <div className="mt-10 grid gap-3 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:mt-14">
        <div className="bg-pink p-5 text-claret sm:p-8">
          <h3 className="text-lead font-semibold text-ink">Design</h3>
          <ul className="display type-mid mt-8 text-statement lg:mt-14">
            {skills.design.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="on-dark bg-claret p-5 text-pink sm:p-8">
          <h3 className="text-lead font-semibold text-paper">Frontend development</h3>
          <ul className="display font-stretch-[104%] mt-8 grid text-statement whitespace-nowrap sm:grid-cols-2 sm:gap-x-6 md:max-lg:grid-cols-1 lg:mt-14">
            {skills.frontend.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-3">
        {skills.supporting.map((group) => (
          <div key={group.name}>
            <h3 className="font-semibold">{group.name}</h3>
            <p className="mt-1 text-muted">{group.items.join(', ')}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className="wrap py-(--section)">
      <h2 className="display text-statement">Education and certifications</h2>
      <div className="mt-8 grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="max-w-[24ch] text-title font-semibold">{education.degree}</h3>
          <p className="mt-2">{education.school}</p>
          <p className="text-muted">{education.dates}</p>
        </div>
        <ul className="border-t border-rule lg:col-span-7">
          {certifications.map((item) => (
            <li
              key={item.name}
              className="grid gap-x-6 border-b border-rule py-3.5 sm:grid-cols-[minmax(0,1fr)_9rem_9.5rem]"
            >
              <span className="font-semibold">{item.name}</span>
              <span>{item.issuer}</span>
              <span className="text-muted sm:text-right">{item.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
