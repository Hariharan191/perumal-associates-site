import { m } from 'framer-motion'
import { useState } from 'react'
import { formatINR } from '../../services/format'

export interface Slice {
  label: string
  value: number
  color: string
}

/** Accessible SVG donut chart with hover/focus highlighting. */
export function DonutChart({ data, centerLabel, centerValue, size = 220 }: { data: Slice[]; centerLabel?: string; centerValue?: string; size?: number }) {
  const [active, setActive] = useState<number | null>(null)
  const total = data.reduce((s, d) => s + Math.max(d.value, 0), 0)
  const r = 80
  const stroke = 28
  const c = 2 * Math.PI * r
  let offset = 0

  return (
    <figure className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-8">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 200 200" width={size} height={size} role="img" aria-label={data.map((d) => `${d.label}: ${formatINR(d.value)}`).join(', ')} className="-rotate-90">
          <circle cx="100" cy="100" r={r} fill="none" stroke="var(--color-navy-100)" strokeWidth={stroke} />
          {total > 0 &&
            data.map((d, i) => {
              const len = (Math.max(d.value, 0) / total) * c
              const el = (
                <m.circle
                  key={d.label}
                  cx="100"
                  cy="100"
                  r={r}
                  fill="none"
                  stroke={d.color}
                  strokeWidth={active === i ? stroke + 6 : stroke}
                  strokeDasharray={`${len} ${c - len}`}
                  initial={false}
                  animate={{ strokeDashoffset: -offset }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  style={{ transition: 'stroke-width 0.2s' }}
                />
              )
              offset += len
              return el
            })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          {active !== null ? (
            <>
              <span className="text-xs text-ink-soft">{data[active].label}</span>
              <span className="font-display text-lg font-semibold text-navy-900">{formatINR(data[active].value)}</span>
              <span className="text-xs text-ink-soft">{total ? ((data[active].value / total) * 100).toFixed(1) : 0}%</span>
            </>
          ) : (
            <>
              {centerLabel && <span className="text-xs text-ink-soft">{centerLabel}</span>}
              {centerValue && <span className="font-display text-lg font-semibold text-navy-900">{centerValue}</span>}
            </>
          )}
        </div>
      </div>
      <figcaption>
        <ul className="space-y-3">
          {data.map((d, i) => (
            <li key={d.label} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} className="flex items-center gap-3 text-sm">
              <span className="h-3 w-3 rounded-sm" style={{ background: d.color }} aria-hidden="true" />
              <span className="text-ink-soft">{d.label}</span>
              <span className="ml-auto pl-4 font-semibold text-navy-900">{formatINR(d.value)}</span>
              <span className="w-12 text-right text-xs text-ink-soft">{total ? Math.round((d.value / total) * 100) : 0}%</span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  )
}
