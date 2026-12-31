import type { RouteObject } from 'react-router'
import { Layout } from './components/Layout'
import { publishedProjects } from './content/projects'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/work/:slug', element: <CaseStudyPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]

/** Pages written to disk by scripts/prerender.mjs. */
export const staticPaths = ['/', ...publishedProjects.map((project) => `/work/${project.slug}`)]
