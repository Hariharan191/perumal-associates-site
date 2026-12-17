import { domAnimation, LazyMotion, m, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { FloatingActions } from '../components/FloatingActions'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { trackPageView } from '../services/analytics'

/** Shared page chrome: header, animated page transitions, footer and floating actions. */
export function MainLayout() {
  const location = useLocation()
  const reduce = useReducedMotion()
  const firstRender = useRef(true)

  // Scroll handling: hash links scroll to the anchor, other navigations go to top.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      if (!location.hash) return
    }
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 80)
      return () => window.clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname, location.hash, reduce])

  useEffect(() => {
    trackPageView(location.pathname + location.search, document.title)
  }, [location.pathname, location.search])

  return (
    // LazyMotion with the domAnimation feature set keeps framer-motion's bundle small.
    <LazyMotion features={domAnimation} strict>
    <div className="flex min-h-screen flex-col">
      <Header />
      <m.main
        id="main"
        key={location.pathname}
        // No fade on the very first (prerendered) paint, so content is visible immediately.
        initial={firstRender.current || reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 scroll-mt-24"
      >
        <Outlet />
      </m.main>
      <Footer />
      <FloatingActions />
    </div>
    </LazyMotion>
  )
}
