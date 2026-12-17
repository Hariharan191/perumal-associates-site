import { m, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type Tag = 'div' | 'li' | 'article' | 'section'

/** Scroll-triggered fade/slide-in, played once. Respects reduced-motion preferences. */
export function Reveal({ children, delay = 0, className, y = 24, as = 'div' }: { children: ReactNode; delay?: number; className?: string; y?: number; as?: Tag }) {
  const reduce = useReducedMotion()
  const M = m[as]
  return (
    <M
      className={className}
      data-reveal-item=""
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  )
}
