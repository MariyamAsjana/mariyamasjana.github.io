import { Link } from 'react-router'
import { Seo } from '../components/Seo'

export function NotFoundPage() {
  return (
    <section className="wrap py-24 lg:py-36">
      <Seo title="Page not found, Mariyam Asjana" description="This page does not exist." path="/404" noindex />
      <h1 className="section-title max-w-[14ch]">There is no page at this address</h1>
      <p className="mt-6 text-lead">The link may be old or mistyped.</p>
      <Link to="/#work" className="button button-primary mt-8">
        See selected work
      </Link>
    </section>
  )
}
