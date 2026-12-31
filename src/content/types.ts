/** Colour family used for a project's panels. Values map to classes in lib/tones.ts. */
export type Tone = 'pink' | 'blush' | 'claret'

/** Where a product runs. Drives the type width used for its name. */
export type Platform = 'web' | 'mobile' | 'web-and-mobile'

/** One discipline within a project: a verb to scan, and the detail behind it. */
export interface Contribution {
  did: 'Designed' | 'Developed' | 'Implemented' | 'Integrated' | 'Contributed'
  detail: string
}

/** Case studies are assembled from these blocks. Use only the ones a project needs. */
export type CaseBlock =
  | { type: 'text'; heading: string; paragraphs: string[] }
  | { type: 'statement'; text: string }
  | { type: 'contributions'; heading: string; groups: { area: string; items: string[] }[] }
  | { type: 'features'; heading: string; intro: string; items: string[] }
  | { type: 'layers'; heading: string; intro: string; layers: { name: string; parts: string[] }[] }

export interface Project {
  slug: string
  name: string
  /** The name split into lines for large settings. */
  nameLines: string[]
  tone: Tone
  platform: Platform
  /** Drafts stay out of the site, the sitemap and the production build output. */
  published: boolean
  /** One line under the name on the home page. */
  summary: string
  /** Short description for search results and social sharing. */
  metaDescription: string
  employer: string
  role: string
  /** Leave out when it has not been confirmed. */
  status?: string
  platformLabel: string
  stack: string[]
  /** One row of the "My part in each project" table. */
  matrix: { design: Contribution; frontend: Contribution; backend: Contribution }
  blocks: CaseBlock[]
  /** Only add links that are approved to be public. */
  links: { label: string; href: string }[]
}

export interface DraftProject {
  slug: string
  name: string
  focus: string
  needs: string[]
}

/** A finished personal design for the Design Playground. Never company or client work. */
export interface PlaygroundItem {
  title: string
  /** For example "Dashboard concept" or "Mobile app concept". */
  kind: string
  /** One or two sentences: what you were trying out. */
  note: string
  /** Large items take the full width. */
  size: 'large' | 'regular'
  image: { src: string; alt: string; width: number; height: number }
}
