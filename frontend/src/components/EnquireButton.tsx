import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

/** Links to the contact page enquiry form, prefilled with the loan type (and amount). */
export function enquiryHref(loanType?: string, amount?: number): string {
  const p = new URLSearchParams()
  if (loanType) p.set('loan', loanType)
  if (amount && amount > 0) p.set('amount', String(Math.round(amount)))
  const q = p.toString()
  return `/contact${q ? `?${q}` : ''}#enquiry`
}

export function EnquireButton({ loanType, amount, label = 'Enquire now', variant = 'primary', className = '' }: { loanType?: string; amount?: number; label?: string; variant?: 'primary' | 'gold' | 'outline' | 'ghost-light'; className?: string }) {
  return (
    <Link to={enquiryHref(loanType, amount)} className={`btn btn-${variant} group ${className}`}>
      {label}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  )
}
