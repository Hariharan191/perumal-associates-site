import { Info } from 'lucide-react'
import type { ReactNode } from 'react'

export function Disclaimer({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div role="note" className={`flex gap-3 rounded-xl border border-gold-500/30 bg-gold-50 p-4 text-sm text-ink-soft ${className}`}>
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
      <div>{children}</div>
    </div>
  )
}
