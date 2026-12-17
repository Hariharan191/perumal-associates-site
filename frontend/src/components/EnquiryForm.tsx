import { AnimatePresence, m } from 'framer-motion'
import { CircleCheck, LoaderCircle, Send } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { CONTACT_METHOD_OPTIONS, EMPLOYMENT_OPTIONS, LOAN_TYPE_OPTIONS, config } from '../config/site'
import { trackEvent } from '../services/analytics'
import { EnquiryError, submitEnquiry, type EnquiryPayload } from '../services/enquiryService'
import { formatINR } from '../services/format'
import { whatsappUrl } from '../services/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'

interface FormState {
  fullName: string
  mobileNumber: string
  email: string
  city: string
  loanType: string
  loanAmount: string
  employmentType: string
  preferredContactMethod: string
  message: string
  website: string
}

type Errors = Partial<Record<keyof FormState, string>>

const EMPTY: FormState = {
  fullName: '',
  mobileNumber: '',
  email: '',
  city: '',
  loanType: '',
  loanAmount: '',
  employmentType: '',
  preferredContactMethod: '',
  message: '',
  website: '',
}

/** Indian mobile: 10 digits starting 6–9, optional +91 / 91 / 0 prefix, spaces or dashes allowed. */
export function normaliseMobile(v: string): string | null {
  const digits = v.replace(/[\s-]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, '')
  return /^[6-9]\d{9}$/.test(digits) ? digits : null
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateEnquiry(f: FormState): Errors {
  const e: Errors = {}
  const name = f.fullName.trim()
  if (!name) e.fullName = 'Please enter your full name.'
  else if (name.length < 2 || name.length > 100) e.fullName = 'Name should be 2 to 100 characters.'
  else if (!/^[\p{L}][\p{L} .'-]*$/u.test(name)) e.fullName = 'Name can contain letters, spaces, dots and hyphens only.'
  if (!f.mobileNumber.trim()) e.mobileNumber = 'Please enter your mobile number.'
  else if (!normaliseMobile(f.mobileNumber)) e.mobileNumber = 'Enter a valid 10-digit Indian mobile number.'
  if (!f.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(f.email.trim()) || f.email.length > 254) e.email = 'Enter a valid email address.'
  if (!f.city.trim()) e.city = 'Please enter your city.'
  else if (f.city.trim().length > 80) e.city = 'City name is too long.'
  if (!f.loanType) e.loanType = 'Please select a loan type.'
  const amt = Number(f.loanAmount.replace(/[,\s₹]/g, ''))
  if (!f.loanAmount.trim()) e.loanAmount = 'Please enter the loan amount you need.'
  else if (!Number.isFinite(amt) || amt < 10000 || amt > 1000000000) e.loanAmount = 'Enter an amount between ₹10,000 and ₹100 crore.'
  if (!f.employmentType) e.employmentType = 'Please select your employment type.'
  if (!f.preferredContactMethod) e.preferredContactMethod = 'Please choose how we should contact you.'
  if (f.message.length > 1000) e.message = 'Message should be under 1000 characters.'
  return e
}

function toPayload(f: FormState): EnquiryPayload {
  return {
    fullName: f.fullName.trim(),
    mobileNumber: normaliseMobile(f.mobileNumber) ?? f.mobileNumber.trim(),
    email: f.email.trim(),
    city: f.city.trim(),
    loanType: f.loanType,
    loanAmount: Number(f.loanAmount.replace(/[,\s₹]/g, '')) || null,
    employmentType: f.employmentType,
    preferredContactMethod: f.preferredContactMethod,
    message: f.message.trim(),
    website: f.website,
  }
}

function whatsappSummary(f: FormState): string {
  const amt = Number(f.loanAmount.replace(/[,\s₹]/g, ''))
  return [
    `Hello, I would like to enquire about a ${f.loanType || 'loan'}.`,
    `Name: ${f.fullName}`,
    `City: ${f.city}`,
    amt ? `Loan amount: ${formatINR(amt)}` : '',
    f.employmentType ? `Employment: ${f.employmentType}` : '',
    f.message ? `Message: ${f.message}` : '',
  ]
    .filter(Boolean)
    .join('\n')
}

export function EnquiryForm({ initialLoanType, initialAmount }: { initialLoanType?: string; initialAmount?: number }) {
  const [form, setForm] = useState<FormState>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'handoff'>('idle')
  const [serverMsg, setServerMsg] = useState('')
  const [reference, setReference] = useState('')
  const lastSubmitted = useRef<string>('')
  const idBase = useId()

  // Prefill from the "Enquire now" buttons (applied after hydration to keep SSR markup stable).
  useEffect(() => {
    setForm((f) => ({
      ...f,
      loanType: initialLoanType && (LOAN_TYPE_OPTIONS as readonly string[]).includes(initialLoanType) ? initialLoanType : f.loanType,
      loanAmount: initialAmount ? String(Math.round(initialAmount)) : f.loanAmount,
    }))
  }, [initialLoanType, initialAmount])

  const set = (k: keyof FormState) => (e: { target: { value: string } }) => {
    const value = e.target.value
    setForm((f) => ({ ...f, [k]: value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    if (status === 'submitting') return
    const errs = validateEnquiry(form)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      document.getElementById(`${idBase}-${first}`)?.focus()
      return
    }

    if (!config.enquiryApi.enabled) {
      setStatus('handoff')
      return
    }

    const payload = toPayload(form)
    const fingerprint = JSON.stringify(payload)
    if (fingerprint === lastSubmitted.current) {
      setStatus('success')
      return
    }

    setStatus('submitting')
    setServerMsg('')
    try {
      const res = await submitEnquiry(payload)
      lastSubmitted.current = fingerprint
      setReference(res.enquiryId)
      setServerMsg(res.message)
      setStatus('success')
      trackEvent('generate_lead', { loan_type: payload.loanType })
    } catch (err) {
      const e = err instanceof EnquiryError ? err : new EnquiryError('Something went wrong.', 0)
      const fe: Errors = {}
      for (const [k, v] of Object.entries(e.fieldErrors)) if (k in EMPTY) fe[k as keyof FormState] = v[0]
      setErrors(fe)
      setServerMsg(e.message)
      setStatus('error')
    }
  }

  const reset = () => {
    setForm(EMPTY)
    setErrors({})
    setStatus('idle')
    setReference('')
    lastSubmitted.current = ''
  }

  if (status === 'success') {
    return (
      <m.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="card p-8 text-center" role="status">
        <CircleCheck className="mx-auto h-14 w-14 text-emerald-600" aria-hidden="true" />
        <h3 className="mt-4 text-2xl">Thank you, we have received your enquiry.</h3>
        {reference && (
          <p className="mt-3 text-ink-soft">
            Your reference number is <strong className="font-mono text-navy-900">{reference}</strong>.
          </p>
        )}
        <p className="mt-2 text-ink-soft">{serverMsg || 'We will contact you shortly using your preferred contact method.'}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn btn-outline">Send another enquiry</button>
          <a href={whatsappUrl(`${whatsappSummary(form)}${reference ? `\nReference: ${reference}` : ''}`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            <WhatsAppIcon className="h-4 w-4" /> Follow up on WhatsApp
          </a>
        </div>
      </m.div>
    )
  }

  const field = (k: keyof FormState) => ({
    id: `${idBase}-${k}`,
    name: k,
    value: form[k],
    onChange: set(k),
    'aria-invalid': Boolean(errors[k]),
    'aria-describedby': errors[k] ? `${idBase}-${k}-err` : undefined,
    className: `field ${errors[k] ? 'field-error' : ''}`,
  })

  const err = (k: keyof FormState) =>
    errors[k] ? (
      <p id={`${idBase}-${k}-err`} className="mt-1.5 text-xs text-maroon-700">{errors[k]}</p>
    ) : null

  const label = (k: keyof FormState, children: string, optional = false) => (
    <label htmlFor={`${idBase}-${k}`} className="field-label">
      {children} {optional ? <span className="font-normal text-ink-soft">(optional)</span> : <span className="text-maroon-700" aria-hidden="true">*</span>}
    </label>
  )

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6 sm:p-8" aria-describedby={`${idBase}-req`}>
      <p id={`${idBase}-req`} className="text-xs text-ink-soft">Fields marked <span className="text-maroon-700">*</span> are required.</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          {label('fullName', 'Full name')}
          <input {...field('fullName')} type="text" autoComplete="name" maxLength={100} required />
          {err('fullName')}
        </div>
        <div>
          {label('mobileNumber', 'Mobile number')}
          <input {...field('mobileNumber')} type="tel" autoComplete="tel" inputMode="tel" placeholder="10-digit mobile" maxLength={16} required />
          {err('mobileNumber')}
        </div>
        <div>
          {label('email', 'Email address')}
          <input {...field('email')} type="email" autoComplete="email" maxLength={254} required />
          {err('email')}
        </div>
        <div>
          {label('city', 'City')}
          <input {...field('city')} type="text" autoComplete="address-level2" maxLength={80} required />
          {err('city')}
        </div>
        <div>
          {label('loanType', 'Loan type')}
          <select {...field('loanType')} required>
            <option value="">Select loan type</option>
            {LOAN_TYPE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
          {err('loanType')}
        </div>
        <div>
          {label('loanAmount', 'Required loan amount (₹)')}
          <input {...field('loanAmount')} type="text" inputMode="numeric" placeholder="e.g. 2500000" maxLength={14} required />
          {err('loanAmount')}
        </div>
        <div>
          {label('employmentType', 'Employment type')}
          <select {...field('employmentType')} required>
            <option value="">Select employment type</option>
            {EMPLOYMENT_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
          {err('employmentType')}
        </div>
        <fieldset>
          <legend className="field-label">Preferred contact method <span className="text-maroon-700" aria-hidden="true">*</span></legend>
          <div className="flex flex-wrap gap-2" id={`${idBase}-preferredContactMethod`} tabIndex={-1}>
            {CONTACT_METHOD_OPTIONS.map((o) => (
              <label key={o} className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition ${form.preferredContactMethod === o ? 'border-navy-800 bg-navy-800 text-white' : 'border-navy-900/15 bg-white text-ink-soft hover:border-navy-700'}`}>
                <input type="radio" name="preferredContactMethod" value={o} className="sr-only" checked={form.preferredContactMethod === o} onChange={set('preferredContactMethod')} />
                {o}
              </label>
            ))}
          </div>
          {err('preferredContactMethod')}
        </fieldset>
      </div>
      <div>
        {label('message', 'Additional message', true)}
        <textarea {...field('message')} rows={4} maxLength={1000} />
        {err('message')}
      </div>
      {/* Honeypot field for bots: hidden from people and assistive tech */}
      <div className="hidden" aria-hidden="true">
        <label>Website<input tabIndex={-1} autoComplete="off" name="website" value={form.website} onChange={set('website')} /></label>
      </div>

      <AnimatePresence>
        {status === 'error' && (
          <m.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="rounded-xl border border-maroon-700/30 bg-maroon-700/5 p-4 text-sm text-maroon-700">
            {serverMsg}{' '}
            <a href={whatsappUrl(whatsappSummary(form))} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Send via WhatsApp instead</a>.
          </m.div>
        )}
        {status === 'handoff' && (
          <m.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} role="status" className="rounded-xl border border-navy-900/10 bg-navy-50 p-4 text-sm">
            <p className="font-medium text-navy-900">Almost done. Send your details to us on WhatsApp:</p>
            <a href={whatsappUrl(whatsappSummary(form))} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-3">
              <WhatsAppIcon className="h-4 w-4" /> Send on WhatsApp
            </a>
          </m.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-soft">By submitting, you agree that we may contact you about your enquiry. See our <a href="/privacy-policy" className="underline">privacy policy</a>.</p>
        <button type="submit" className="btn btn-primary shrink-0" disabled={status === 'submitting'}>
          {status === 'submitting' ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
          {status === 'submitting' ? 'Sending…' : 'Send enquiry'}
        </button>
      </div>
    </form>
  )
}
