import { LazyMotion, domAnimation } from 'motion/react'
import { Outlet, ScrollRestoration } from 'react-router'
import { Contact } from '../sections/Contact'
import { Header } from './Header'

export function Layout() {
  return (
    <LazyMotion features={domAnimation} strict>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-claret px-4 py-3 font-semibold text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Contact />
      <ScrollRestoration />
    </LazyMotion>
  )
}
