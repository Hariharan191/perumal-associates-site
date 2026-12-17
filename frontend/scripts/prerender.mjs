/**
 * Static site generation: renders every route to dist/<route>/index.html with
 * page-specific <title>, meta, Open Graph and JSON-LD, then writes sitemap.xml,
 * robots.txt and 404.html. Run after `vite build` and the SSR build.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8')
const { render, getRoutePaths, config } = await import(pathToFileURL(ssrEntry).href)

const noscript = '<noscript><style>[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}</style></noscript>'

async function writePage(route, outFile) {
  const { html, head } = await render(route)
  const page = template.replace('<!--app-head-->', `${head}\n    ${noscript}`).replace('<!--app-html-->', html)
  await fs.mkdir(path.dirname(outFile), { recursive: true })
  await fs.writeFile(outFile, page)
}

const routes = getRoutePaths()
for (const route of routes) {
  const out = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html')
  await writePage(route, out)
}
await writePage('/__not-found__', path.join(dist, '404.html'))

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => `  <url><loc>${config.siteUrl}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod><priority>${r === '/' ? '1.0' : r.split('/').length > 2 ? '0.7' : '0.8'}</priority></url>`)
  .join('\n')}
</urlset>
`
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap)
await fs.writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${config.siteUrl}/sitemap.xml\n`)
await fs.rm(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`Prerendered ${routes.length} routes + 404.html, sitemap.xml and robots.txt`)
