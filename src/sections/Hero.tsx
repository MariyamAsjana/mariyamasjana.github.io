import { Download } from 'lucide-react'
import { NameResizer } from '../components/NameResizer'
import { profile } from '../content/profile'

export function Hero() {
  return (
    <section id="home" className="wrap pt-1 sm:pt-2">
      <NameResizer />
      <div className="grid gap-x-10 gap-y-6 pt-8 lg:grid-cols-12 lg:pt-10">
        <div className="lg:col-span-6">
          <p className="display text-hero text-balance">{profile.headline}</p>
          <a href="#playground" className="link mt-3 inline-block py-2 text-lead font-medium">
            Try it on a button
          </a>
        </div>
        <div className="lg:col-span-6 xl:col-span-5 xl:col-start-8">
          <p className="max-w-[56ch] text-lead">{profile.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3">
            <a href="#work" className="button button-primary">
              View my work
            </a>
            <a href={profile.resume} download className="button button-secondary">
              Download resume
              <Download aria-hidden size={18} />
            </a>
            <span className="flex gap-5 max-sm:basis-full sm:ml-3">
              <a href={profile.linkedin} className="link py-2.5 font-medium">
                LinkedIn
              </a>
              {profile.github && (
                <a href={profile.github} className="link py-2.5 font-medium">
                  GitHub
                </a>
              )}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
