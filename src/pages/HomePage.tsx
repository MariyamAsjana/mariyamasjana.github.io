import { Seo } from '../components/Seo'
import { profile, seo } from '../content/profile'
import { About } from '../sections/About'
import { Education, Experience, Skills } from '../sections/Experience'
import { Hero } from '../sections/Hero'
import { Playground } from '../sections/Playground'
import { Work } from '../sections/Work'

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.roles.join(' & '),
  email: `mailto:${profile.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Bangalore', addressCountry: 'IN' },
  sameAs: [profile.linkedin, profile.github].filter(Boolean),
}

export function HomePage() {
  return (
    <>
      <Seo title={seo.title} description={seo.description} path="/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Hero />
      <Work />
      <Playground />
      <About />
      <Experience />
      <Skills />
      <Education />
    </>
  )
}
