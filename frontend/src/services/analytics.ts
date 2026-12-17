import { config } from '../config/site'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

let loaded = false

/** Loads Google Analytics 4 only when a measurement ID is configured. */
export function initAnalytics(): void {
  const id = config.gaMeasurementId
  if (!id || loaded || typeof window === 'undefined') return
  loaded = true
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', id, { send_page_view: false })
}

export function trackPageView(path: string, title: string): void {
  window.gtag?.('event', 'page_view', { page_path: path, page_title: title })
}

export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  window.gtag?.('event', name, params)
}
