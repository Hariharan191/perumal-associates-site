import { ChevronRight } from 'lucide-react'
import { m, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { FinanceMotion } from './FinanceMotion'

export interface Crumb {
  name: string
  path: string
}

/** Inner-page banner with breadcrumbs. */
export function PageHero({ kicker, title, intro, crumbs, children }: { kicker?: string; title: ReactNode; intro?: ReactNode; crumbs: Crumb[]; children?: ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute -top-40 -right-32 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-48 -left-24 h-96 w-96 rounded-full bg-navy-600/40 blur-3xl" aria-hidden="true" />
      <FinanceMotion />
      <div className="container-x relative z-10 py-14 sm:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-white/60">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="text-white/90">{c.name}</span>
                ) : (
                  <Link to={c.path} className="hover:text-gold-400">{c.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <m.div data-reveal-item="" initial={reduce ? false : { y: 14 }} animate={{ y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="mt-6 max-w-3xl">
          {kicker && <p className="kicker text-gold-400">{kicker}</p>}
          <h1 className="mt-3 text-4xl text-white sm:text-5xl">{title}</h1>
          {intro && <p className="mt-5 text-lg text-white/75">{intro}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </m.div>
      </div>
    </section>
  )
}
