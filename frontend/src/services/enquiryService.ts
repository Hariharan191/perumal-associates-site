import { config } from '../config/site'

export interface EnquiryPayload {
  fullName: string
  mobileNumber: string
  email: string
  city: string
  loanType: string
  loanAmount: number | null
  employmentType: string
  preferredContactMethod: string
  message: string
  /** Honeypot: must stay empty. Bots tend to fill every field. */
  website?: string
}

export interface EnquiryResult {
  enquiryId: string
  duplicate: boolean
  message: string
}

export class EnquiryError extends Error {
  fieldErrors: Record<string, string[]>
  status: number
  constructor(message: string, status: number, fieldErrors: Record<string, string[]> = {}) {
    super(message)
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

/** Abstracts the enquiry transport so the backend can change without touching UI code. */
export async function submitEnquiry(payload: EnquiryPayload, signal?: AbortSignal): Promise<EnquiryResult> {
  let res: Response
  try {
    res = await fetch(`${config.enquiryApi.baseUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal,
    })
  } catch {
    throw new EnquiryError('We could not reach our server. Please check your connection or contact us on WhatsApp.', 0)
  }

  const body = await res.json().catch(() => null)
  if (res.ok && body) return body as EnquiryResult

  if (res.status === 429) {
    throw new EnquiryError('Too many submissions from your network. Please wait a minute and try again.', 429)
  }
  const fieldErrors: Record<string, string[]> = {}
  if (body?.errors && typeof body.errors === 'object') {
    for (const [k, v] of Object.entries(body.errors as Record<string, string[]>)) {
      fieldErrors[k.charAt(0).toLowerCase() + k.slice(1)] = v
    }
  }
  throw new EnquiryError(body?.title ?? 'Something went wrong while sending your enquiry.', res.status, fieldErrors)
}
