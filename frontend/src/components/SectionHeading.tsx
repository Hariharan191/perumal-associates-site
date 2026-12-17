import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function SectionHeading({ kicker, title, intro, center = false, light = false }: { kicker?: string; title: ReactNode; intro?: ReactNode; center?: boolean; light?: boolean }) {
  return (
    <Reveal className={`mb-10 max-w-3xl sm:mb-14 ${center ? 'mx-auto text-center' : ''}`}>
      {kicker && <p className={`kicker ${light ? 'text-gold-400' : ''}`}>{kicker}</p>}
      <h2 className={`mt-3 text-3xl sm:text-4xl ${light ? 'text-white' : ''}`}>{title}</h2>
      {intro && <p className={`mt-4 text-lg ${light ? 'text-white/70' : 'text-ink-soft'}`}>{intro}</p>}
    </Reveal>
  )
}
