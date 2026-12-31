import type { Tone } from '../content/types'

/** Panel background and text colour for each project tone. Every pair passes 4.5:1. */
export const toneClass: Record<Tone, string> = {
  pink: 'bg-pink text-claret',
  blush: 'bg-blush text-claret',
  claret: 'on-dark bg-claret text-pink',
}

/** Running text on each tone. */
export const toneText: Record<Tone, string> = {
  pink: 'text-ink',
  blush: 'text-ink',
  claret: 'text-paper',
}
