import { absoluteUrl } from '../components/Seo'
import { business, config } from './site'
import type { QA } from '../data/loans'

/** schema.org structured data helpers */
export const organizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'FinancialService',
  name: business.name,
  description: `Loan advisory and authorised DSA for ${business.dsaOf}, arranging home, mortgage, business and personal loans across ${business.serviceArea}.`,
  url: config.siteUrl,
  logo: `${config.siteUrl}/og-logo.png`,
  image: `${config.siteUrl}/og-logo.png`,
  telephone: business.phones[0].tel,
  email: business.email,
  founder: { '@type': 'Person', name: business.founder },
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.address.line1,
    addressLocality: business.address.city,
    postalCode: business.address.postalCode,
    addressRegion: business.address.state,
    addressCountry: business.address.country,
  },
  areaServed: { '@type': 'State', name: business.serviceArea },
  openingHours: business.hoursSchema,
})

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
})

export const faqSchema = (items: QA[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})
