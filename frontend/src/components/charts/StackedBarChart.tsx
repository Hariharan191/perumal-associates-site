import { useState } from 'react'
import { formatINR, formatINRCompact } from '../../services/format'

export interface BarDatum {
  label: string
  values: number[]
}

/** Responsive stacked bar chart (SVG) with a hover tooltip and a data table for screen readers. */
export function StackedBarChart({ data, series, title }: { data: BarDatum[]; series: { label: string; color: string }[]; title: string }) {
  const [hover, setHover] = useState<number | null>(null)
  if (!data.length) return <p className="text-sm text-ink-soft">Enter valid values to see the chart.</p>

  const W = 640
  const H = 260
  const pad = { l: 56, r: 8, t: 12, b: 28 }
  const max = Math.max(...data.map((d) => d.values.reduce((a, b) => a + b, 0)), 1)
  const niceMax = niceCeil(max)
  const iw = W - pad.l - pad.r
  const ih = H - pad.t - pad.b
  const bw = iw / data.length
  const barW = Math.max(Math.min(bw * 0.7, 36), 2)
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * niceMax)
  const labelEvery = Math.ceil(data.length / 12)

  return (
    <figure>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={title}>
          {ticks.map((t) => {
            const y = pad.t + ih - (t / niceMax) * ih
            return (
              <g key={t}>
                <line x1={pad.l} x2={W - pad.r} y1={y} y2={y} stroke="var(--color-navy-100)" />
                <text x={pad.l - 8} y={y + 4} textAnchor="end" fontSize="11" fill="var(--color-ink-soft)">{formatINRCompact(t)}</text>
              </g>
            )
          })}
          {data.map((d, i) => {
            const x = pad.l + i * bw + (bw - barW) / 2
            let y = pad.t + ih
            return (
              <g key={d.label} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                <rect x={pad.l + i * bw} y={pad.t} width={bw} height={ih} fill={hover === i ? 'var(--color-navy-50)' : 'transparent'} />
                {d.values.map((v, si) => {
                  const h = (v / niceMax) * ih
                  y -= h
                  return <rect key={si} x={x} y={y} width={barW} height={Math.max(h, 0)} rx={si === d.values.length - 1 ? 3 : 0} fill={series[si].color} style={{ transition: 'all 0.4s ease' }} />
                })}
                {i % labelEvery === 0 && (
                  <text x={x + barW / 2} y={H - 8} textAnchor="middle" fontSize="11" fill="var(--color-ink-soft)">{d.label}</text>
                )}
              </g>
            )
          })}
        </svg>
        {hover !== null && (
          <div className="pointer-events-none absolute top-2 rounded-lg bg-navy-900 px-3 py-2 text-xs text-white shadow-lg" style={{ left: `${Math.min(((pad.l + hover * bw + bw) / W) * 100, 70)}%` }}>
            <div className="font-semibold">{data[hover].label}</div>
            {series.map((s, si) => (
              <div key={s.label} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-sm" style={{ background: s.color }} />
                {s.label}: {formatINR(data[hover].values[si])}
              </div>
            ))}
          </div>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap gap-4 text-xs text-ink-soft">
        {series.map((s) => (
          <span key={s.label} className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color }} aria-hidden="true" />
            {s.label}
          </span>
        ))}
      </figcaption>
      <table className="sr-only block">
        <caption>{title}</caption>
        <thead>
          <tr><th>Period</th>{series.map((s) => <th key={s.label}>{s.label}</th>)}</tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}><td>{d.label}</td>{d.values.map((v, i) => <td key={i}>{formatINR(v)}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}

function niceCeil(v: number): number {
  const exp = Math.pow(10, Math.floor(Math.log10(v)))
  const f = v / exp
  const nf = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10
  return nf * exp
}
