import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const vercelDomain = env.VERCEL_PROJECT_PRODUCTION_URL
  const siteUrl = (env.VITE_SITE_URL || (vercelDomain ? `https://${vercelDomain}` : '')).replace(/\/$/, '')

  return {
    plugins: [react(), tailwindcss()],
    define: { __SITE_URL__: JSON.stringify(siteUrl) },
    // Bundle dependencies into the server build so prerendering needs no extra setup.
    ssr: { noExternal: true as const },
  }
})
