/// <reference types="vite/client" />

/** Public address of the site, or an empty string when it is not configured. */
declare global {
  const __SITE_URL__: string
}

/** Lets JSX style attributes carry the custom properties used in components.css. */
declare module 'react' {
  interface CSSProperties {
    [name: `--${string}`]: string | number | undefined
  }
}

export {}
