import { useEffect, useRef } from 'react'

/**
 * Content below the fold starts narrow and opens to its full width once visible:
 * project names settle, and elements marked `opens` unfold from their left edge.
 * The markup ships in its final state, so the effect is skipped without JavaScript or when reduced motion is requested.
 */
export function useSettle<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (element.getBoundingClientRect().top < innerHeight) return

    element.classList.add('pending')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        element.classList.remove('pending')
        observer.disconnect()
      },
      { threshold: 0.15 },
    )
    observer.observe(element)
    return () => {
      observer.disconnect()
      element.classList.remove('pending')
    }
  }, [])

  return ref
}
