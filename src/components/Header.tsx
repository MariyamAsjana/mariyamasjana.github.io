import { Download, Menu, X } from 'lucide-react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { nav, profile } from '../content/profile'
import { useActiveSection } from '../lib/useActiveSection'
import { Wordmark } from './Wordmark'

const sectionIds = nav.map((item) => item.id)

export function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const reduceMotion = useReducedMotion()
  const visible = useActiveSection(sectionIds, pathname)
  const active = pathname === '/' ? (visible ?? 'home') : visible === 'contact' ? 'contact' : 'work'

  // The contact section closes every page, so its link never needs to leave.
  const target = (id: string) => ({
    pathname: id === 'contact' ? pathname : '/',
    hash: id === 'home' ? '' : `#${id}`,
  })

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    const wide = matchMedia('(min-width: 56rem)')
    const onWide = () => setOpen(false)
    addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40 bg-paper">
      <div className="wrap flex h-(--nav-height) items-center justify-between">
        <Link to="/" className="py-3" onClick={() => setOpen(false)}>
          <Wordmark />
          <span className="sr-only"> home</span>
        </Link>

        <nav aria-label="Main" className="hidden min-[56rem]:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.id}>
                <Link
                  to={target(item.id)}
                  aria-current={active === item.id ? 'true' : undefined}
                  className="block rounded-md px-3.5 py-2.5 text-label font-medium transition-colors duration-200 hover:bg-paper-2 aria-[current]:text-focus"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="ml-2">
              <a
                href={profile.resume}
                download
                className="flex items-center gap-2 rounded-md border-[1.5px] border-claret px-4 py-2 text-label font-semibold text-claret transition-colors duration-200 hover:bg-pink"
              >
                Resume
                <Download aria-hidden size={16} strokeWidth={2} />
              </a>
            </li>
          </ul>
        </nav>

        <button
          ref={menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 flex h-12 items-center gap-2 rounded-md px-2 font-semibold min-[56rem]:hidden"
        >
          {open ? 'Close' : 'Menu'}
          {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Main"
            className="on-dark absolute inset-x-0 top-full h-[calc(100dvh-var(--nav-height))] overflow-y-auto bg-claret text-pink min-[56rem]:hidden"
            initial={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.14 } }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <ul className="wrap flex min-h-full flex-col justify-between py-6">
              {nav.map((item, index) => (
                <li key={item.id}>
                  <Link
                    to={target(item.id)}
                    onClick={() => setOpen(false)}
                    className="display block py-2 text-[clamp(2rem,9vw,2.75rem)] leading-none"
                    style={{ fontStretch: `${62 + index * 13}%` }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={profile.resume} download className="button button-primary w-full">
                  Download resume
                  <Download aria-hidden size={18} />
                </a>
              </li>
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
