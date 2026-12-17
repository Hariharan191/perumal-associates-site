import { m, useReducedMotion } from 'framer-motion'

const coins = [
  { display: 'hidden lg:grid', position: 'right-[8%] top-[22%]', size: 'h-14 w-14 text-lg', tone: 'bg-mint-400/90 text-navy-950 ring-mint-100/40', delay: 0 },
  { display: 'hidden lg:grid', position: 'right-[19%] bottom-[18%]', size: 'h-11 w-11 text-sm', tone: 'bg-gold-400/90 text-navy-950 ring-gold-200/50', delay: 0.7 },
  { display: 'hidden xl:grid', position: 'right-[30%] top-[14%]', size: 'h-9 w-9 text-xs', tone: 'bg-white/15 text-gold-200 ring-white/20', delay: 1.3 },
  { display: 'grid lg:hidden', position: 'right-5 top-3', size: 'h-8 w-8 text-xs', tone: 'bg-mint-400/90 text-navy-950 ring-mint-100/40', delay: 0.3 },
]

export function FinanceMotion({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion()

  return (
    <div className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`} aria-hidden="true">
      {coins.map((coin) => (
        <m.span
          key={coin.position}
          className={`absolute ${coin.display} place-items-center rounded-full font-bold shadow-lg ring-4 ${coin.position} ${coin.size} ${coin.tone}`}
          animate={reduce ? undefined : { y: [0, -11, 0], rotate: [0, 9, 0] }}
          transition={{ duration: 5.5, delay: coin.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          ₹
        </m.span>
      ))}
    </div>
  )
}
