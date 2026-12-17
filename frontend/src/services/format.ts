const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })

/** ₹12,34,567 */
export function formatINR(value: number): string {
  if (!Number.isFinite(value)) return '₹0'
  return `₹${inr.format(Math.round(value))}`
}

/** Compact Indian notation: ₹12.5 L, ₹1.2 Cr */
export function formatINRCompact(value: number): string {
  if (!Number.isFinite(value)) return '₹0'
  const abs = Math.abs(value)
  if (abs >= 1e7) return `₹${trim(value / 1e7)} Cr`
  if (abs >= 1e5) return `₹${trim(value / 1e5)} L`
  if (abs >= 1e3) return `₹${trim(value / 1e3)} K`
  return `₹${Math.round(value)}`
}

function trim(n: number): string {
  return n.toFixed(2).replace(/\.?0+$/, '')
}

export function formatMonths(months: number): string {
  const m = Math.round(months)
  const y = Math.floor(m / 12)
  const r = m % 12
  const parts: string[] = []
  if (y) parts.push(`${y} yr${y > 1 ? 's' : ''}`)
  if (r) parts.push(`${r} mo`)
  return parts.join(' ') || '0 mo'
}
