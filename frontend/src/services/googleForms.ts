import { config } from '../config/site'

export const googleFormConfigured = Boolean(config.googleForm.url)

/**
 * Returns the Google Form URL, prefilled with loan type / amount when the
 * corresponding entry IDs are configured. `embedded` adds `embedded=true`.
 */
export function googleFormUrl(opts: { loanType?: string; loanAmount?: number; embedded?: boolean } = {}): string {
  if (!config.googleForm.url) return ''
  const url = new URL(config.googleForm.url)
  if (opts.embedded) url.searchParams.set('embedded', 'true')
  const hasPrefill =
    (opts.loanType && config.googleForm.entryLoanType) ||
    (opts.loanAmount && config.googleForm.entryLoanAmount)
  if (hasPrefill) url.searchParams.set('usp', 'pp_url')
  if (opts.loanType && config.googleForm.entryLoanType) {
    url.searchParams.set(normaliseEntry(config.googleForm.entryLoanType), opts.loanType)
  }
  if (opts.loanAmount && config.googleForm.entryLoanAmount) {
    url.searchParams.set(normaliseEntry(config.googleForm.entryLoanAmount), String(Math.round(opts.loanAmount)))
  }
  return url.toString()
}

function normaliseEntry(id: string): string {
  return id.startsWith('entry.') ? id : `entry.${id}`
}
