import { ExternalLink, FileText } from 'lucide-react'
import { googleFormConfigured, googleFormUrl } from '../services/googleForms'

/**
 * Option A: embedded Google Form. Responses are collected in Google Sheets
 * (linked from the form's Responses tab) and can be downloaded as .xlsx.
 * The form URL is configured with VITE_GOOGLE_FORM_URL.
 */
export function GoogleFormEmbed({ loanType, loanAmount }: { loanType?: string; loanAmount?: number }) {
  if (!googleFormConfigured) {
    return (
      <div className="card flex flex-col items-center gap-3 p-8 text-center">
        <FileText className="h-10 w-10 text-gold-600" aria-hidden="true" />
        <p className="font-semibold text-navy-900">Google Form enquiry is not configured yet.</p>
        <p className="max-w-md text-sm text-ink-soft">
          Please use the enquiry form, call or WhatsApp us. (Site administrators: set <code>VITE_GOOGLE_FORM_URL</code> to enable this option.)
        </p>
      </div>
    )
  }
  const src = googleFormUrl({ loanType, loanAmount, embedded: true })
  return (
    <div className="card overflow-hidden">
      <iframe src={src} title="Enquiry form (Google Forms)" loading="lazy" className="h-[1100px] w-full border-0" />
      <div className="border-t border-navy-900/10 p-4 text-center">
        <a href={googleFormUrl({ loanType, loanAmount })} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:underline">
          Open the form in a new tab <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
