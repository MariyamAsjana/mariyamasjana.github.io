// Writes the finished HTML for every page into dist, plus the sitemap and robots.txt.
// Runs after `vite build` as part of `npm run build`.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = resolve('dist')
const { render, siteUrl, staticPaths } = await import(pathToFileURL(resolve('.ssr/entry-server.js')).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')

const font = (await readdir(join(dist, 'assets'))).find((file) => /^archivo-latin-wdth.*\.woff2$/.test(file))
const preload = font
  ? `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`
  : ''

async function writePage(path, file) {
  let body = await render(path)
  // React places <title>, <meta> and <link> ahead of the markup; move them into <head>.
  const head = body.match(/^(?:<title[^>]*>.*?<\/title>|<(?:meta|link)[^>]*>)+/s)?.[0] ?? ''
  body = body.slice(head.length)
  const html = template.replace('<!--head-->', () => preload + head).replace('<!--app-->', () => body)
  const target = join(dist, file)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, html)
}

for (const path of staticPaths) {
  await writePage(path, path === '/' ? 'index.html' : `${path.slice(1)}.html`)
}
await writePage('/404', '404.html')

const robots = ['User-agent: *', 'Allow: /']
if (siteUrl) {
  const urls = staticPaths.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n')
  await writeFile(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
  robots.push('', `Sitemap: ${siteUrl}/sitemap.xml`)
} else {
  console.warn('VITE_SITE_URL is not set: skipped sitemap.xml, canonical links and social image URLs.')
}
await writeFile(join(dist, 'robots.txt'), robots.join('\n') + '\n')
await rm(resolve('.ssr'), { recursive: true, force: true })

console.log(`Prerendered ${staticPaths.length} pages and 404.html`)
