import type { ReactNode } from 'react'

export function StatusLabel({ children }: { children: ReactNode }) {
  return <p className="mt-5 inline-block bg-vermilion px-3 py-1 font-semibold text-ink">{children}</p>
}
