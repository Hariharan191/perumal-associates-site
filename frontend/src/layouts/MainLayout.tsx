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
    if (reduce || !('IntersectionObserver' in window)) return

    const main = document.getElementById('main')
    if (!main) return

    const targets = new Map<HTMLElement, number>()
    main.querySelectorAll<HTMLElement>('.container-x').forEach((container) => {
      Array.from(container.children).forEach((child, index) => {
        if (child instanceof HTMLElement && !child.hasAttribute('data-reveal-item')) {
          targets.set(child, Math.min(index, 3) * 70)
        }
      })
    })

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) return
        observer.unobserve(entry.target)
        const animation = entry.target.animate(
          [
            { opacity: 0, translate: '0 18px' },
            { opacity: 1, translate: '0 0' },
          ],
          {
            duration: 600,
            delay: targets.get(entry.target) ?? 0,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'both',
          },
        )
        animation.onfinish = () => animation.cancel()
      })
    }, { rootMargin: '0px 0px -48px 0px' })

    targets.forEach((_, target) => observer.observe(target))
    return () => observer.disconnect()
  }, [location.pathname, reduce])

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
