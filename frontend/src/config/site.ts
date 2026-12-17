/**
 * Central business + integration configuration.
 *
 * Business details come from the original Perumal Associates website.
 * Integration values come from VITE_* environment variables (see .env.example),
 * so they can be changed per environment without touching code.
 * Everything here is public; secrets belong only in the backend.
 */

const env = import.meta.env

function str(value: string | undefined, fallback = ''): string {
  return value && value.trim() ? value.trim() : fallback
}

export const business = {
  name: 'Perumal Associates',
  tagline: 'Loan & Finance Consultants',
  founder: 'Dr. R. Perumal Samy',
  founderTitle: 'Founder, Perumal Associates',
  dsaOf: 'Thawa Financial Service Pvt Ltd',
  serviceArea: 'Tamil Nadu',
  phones: [
    { display: '94447 36254', tel: '+919444736254' },
    { display: '63836 62235', tel: '+916383662235' },
  ],
  email: 'rperumal1967@gmail.com',
  address: {
    line1: '#1 Gunam Hospital Back Side, Shanthi Nagar',
    city: 'Hosur',
    postalCode: '635109',
    district: 'Krishnagiri Dt.',
    state: 'Tamil Nadu',
    country: 'IN',
  },
  hours: 'Monday – Saturday, 9:30 AM – 7:00 PM',
  hoursSchema: 'Mo-Sa 09:30-19:00',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Gunam+Hospital+Shanthi+Nagar+Hosur+635109&output=embed',
  mapLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Gunam+Hospital+Shanthi+Nagar+Hosur+635109',
} as const

export const fullAddress = `${business.address.line1}, ${business.address.city} – ${business.address.postalCode}, ${business.address.district}, ${business.address.state}`

export const config = {
  siteUrl: str(env.VITE_SITE_URL, 'https://www.example.com').replace(/\/$/, ''),
  whatsappNumber: str(env.VITE_WHATSAPP_NUMBER, '916383662235').replace(/\D/g, ''),
  googleForm: {
    url: str(env.VITE_GOOGLE_FORM_URL),
    entryLoanType: str(env.VITE_GOOGLE_FORM_ENTRY_LOAN_TYPE),
    entryLoanAmount: str(env.VITE_GOOGLE_FORM_ENTRY_LOAN_AMOUNT),
  },
  enquiryApi: {
    enabled: str(env.VITE_ENQUIRY_API_ENABLED, 'true') === 'true',
    baseUrl: str(env.VITE_ENQUIRY_API_BASE_URL).replace(/\/$/, ''),
  },
  gaMeasurementId: str(env.VITE_GA_MEASUREMENT_ID),
} as const

export const LOAN_TYPE_OPTIONS = [
  'Home Loan',
  'Mortgage Loan',
  'Loan Against Property',
  'Personal Loan',
  'Business Loan',
  'Property Purchase Loan',
  'Balance Transfer',
  'Home Loan Top-Up',
  'Commercial Property Loan',
  'Construction Loan',
  'Car Loan',
  'Insurance / Health Insurance',
  'Other',
] as const

export const EMPLOYMENT_OPTIONS = [
  'Salaried',
  'Self-employed professional',
  'Self-employed business',
  'Retired / Pensioner',
  'Other',
] as const

export const CONTACT_METHOD_OPTIONS = ['Phone call', 'WhatsApp', 'Email'] as const
