import { createContext, useContext, useEffect } from 'react'
import { business, config } from '../config/site'

export interface HeadData {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
  jsonLd?: object[]
}

/**
 * During prerendering a collector is provided and the <Seo> props are captured
 * so the build script can write real <title>/<meta> tags into each HTML file.
 * In the browser the same component updates document.head on navigation.
 */
export const HeadCollectorContext = createContext<{ data?: HeadData } | null>(null)

export function fullTitle(title: string): string {
  return title.includes(business.name) ? title : `${title} | ${business.name}`
}

export function absoluteUrl(path: string): string {
  return `${config.siteUrl}${path === '/' ? '/' : path.replace(/\/$/, '')}`
}

export function Seo(props: HeadData) {
  const collector = useContext(HeadCollectorContext)
  if (collector) collector.data = props

  useEffect(() => {
    applyHead(props)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.title, props.description, props.path])

  return null
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function applyHead(d: HeadData) {
  const title = fullTitle(d.title)
  const url = absoluteUrl(d.path)
  document.title = title
  setMeta('name', 'description', d.description)
  setMeta('name', 'robots', d.noindex ? 'noindex, follow' : 'index, follow')
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', d.description)
  setMeta('property', 'og:url', url)
  setMeta('property', 'og:type', d.type ?? 'website')
  setMeta('property', 'og:image', d.image ?? `${config.siteUrl}/og-logo.png`)
  setMeta('name', 'twitter:card', 'summary')
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = url
  document.head.querySelectorAll('script[data-seo-jsonld]').forEach((s) => s.remove())
  for (const obj of d.jsonLd ?? []) {
    const s = document.createElement('script')
    s.type = 'application/ld+json'
    s.dataset.seoJsonld = ''
    s.textContent = JSON.stringify(obj)
    document.head.appendChild(s)
  }
}

/** Serialises head data to HTML (used by the prerender script). */
export function renderHeadTags(d: HeadData): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const title = fullTitle(d.title)
  const url = absoluteUrl(d.path)
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(d.description)}" />`,
    `<meta name="robots" content="${d.noindex ? 'noindex, follow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:site_name" content="${esc(business.name)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(d.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:type" content="${d.type ?? 'website'}" />`,
    `<meta property="og:image" content="${esc(d.image ?? `${config.siteUrl}/og-logo.png`)}" />`,
    `<meta name="twitter:card" content="summary" />`,
  ]
  for (const obj of d.jsonLd ?? []) {
    tags.push(`<script type="application/ld+json" data-seo-jsonld>${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`)
  }
  return tags.join('\n    ')
}
