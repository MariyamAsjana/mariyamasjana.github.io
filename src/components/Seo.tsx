import { profile } from '../content/profile'

interface SeoProps {
  title: string
  description: string
  path: string
  noindex?: boolean
}

/** React hoists these tags into <head>. */
export function Seo({ title, description, path, noindex }: SeoProps) {
  const url = __SITE_URL__ ? `${__SITE_URL__}${path}` : null
  const image = `${__SITE_URL__}/og.png`

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={profile.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Mariyam Asjana, UI/UX Designer and Frontend Developer" />
      <meta name="twitter:card" content="summary_large_image" />
      {url && !noindex && <meta property="og:url" content={url} />}
      {url && !noindex && <link rel="canonical" href={url} />}
    </>
  )
}
