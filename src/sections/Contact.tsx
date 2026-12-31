import { Download } from 'lucide-react'
import { Link } from 'react-router'
import { profile } from '../content/profile'

export function Contact() {
  return (
    <footer id="contact" className="on-dark bg-claret text-pink">
      <div className="wrap pt-20 pb-8 lg:pt-28">
        <h2 className="section-title max-w-[15ch]">Hiring for UI/UX or frontend?</h2>
        <p className="mt-6 max-w-[50ch] text-lead text-paper">
          I am looking for UI/UX Designer and Frontend Developer roles. Email me the details, or start with my
          resume.
        </p>
        <div className="fit mt-14 lg:mt-20">
          <a
            href={`mailto:${profile.email}`}
            className="email-link display inline-block border-b-2 border-current pb-2 leading-none whitespace-nowrap"
          >
            {profile.email}
          </a>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={profile.resume} download className="button button-primary">
            Download resume
            <Download aria-hidden size={18} />
          </a>
          <a href={profile.linkedin} className="link py-2.5 font-medium text-paper">
            LinkedIn
          </a>
          {profile.github && (
            <a href={profile.github} className="link py-2.5 font-medium text-paper">
              GitHub
            </a>
          )}
        </div>
        <div className="mt-20 flex flex-wrap justify-between gap-x-6 gap-y-2 text-label text-paper">
          <p>
            {profile.name}, {profile.location}
          </p>
          <Link to="/" className="link -my-3 py-3">
            Back to the top
          </Link>
        </div>
      </div>
    </footer>
  )
}
