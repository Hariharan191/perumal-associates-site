import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EnquiryForm } from '../components/EnquiryForm'
import { GoogleFormEmbed } from '../components/GoogleFormEmbed'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { WhatsAppIcon } from '../components/WhatsAppIcon'
import { breadcrumbSchema, organizationSchema } from '../config/schema'
import { business, config, fullAddress } from '../config/site'
import { googleFormConfigured } from '../services/googleForms'
import { GENERAL_MESSAGE, productMessage } from '../services/whatsapp'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Contact Us', path: '/contact' }]

export default function Contact() {
  const [params] = useSearchParams()
  const [prefill, setPrefill] = useState<{ loan?: string; amount?: number }>({})
  useEffect(() => {
    const amount = Number(params.get('amount'))
    setPrefill({ loan: params.get('loan') ?? undefined, amount: Number.isFinite(amount) && amount > 0 ? amount : undefined })
  }, [params])

  // Show both options when both are configured; otherwise whichever is enabled.
  const showCustom = config.enquiryApi.enabled || !googleFormConfigured
  const [tab, setTab] = useState<'custom' | 'google'>(showCustom ? 'custom' : 'google')
  const both = config.enquiryApi.enabled && googleFormConfigured

  return (
    <>
      <Seo title="Contact Us" description={`Call ${business.phones[0].display}, WhatsApp or send an enquiry to ${business.name}, ${business.address.city}. ${business.hours}.`} path="/contact" jsonLd={[organizationSchema(), breadcrumbSchema(crumbs)]} />
      <PageHero crumbs={crumbs} kicker="Get in touch" title="Talk to us about your loan." intro="Call, WhatsApp, or send your details below and we’ll call you back." />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          {/* Contact details */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal className="card p-6 sm:p-8">
              <h2 className="text-2xl">Reach {business.founder}</h2>
              <ul className="mt-6 space-y-5">
                <ContactRow icon={<Phone className="h-5 w-5" />} label="Call">
                  {business.phones.map((p, i) => (<span key={p.tel}>{i > 0 && ' · '}<a href={`tel:${p.tel}`} className="hover:text-navy-700 hover:underline">{p.display}</a></span>))}
                </ContactRow>
                <ContactRow icon={<WhatsAppIcon className="h-5 w-5" />} label="WhatsApp">
                  <a href={`https://wa.me/${config.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:underline">+{config.whatsappNumber.replace(/^91/, '91 ')}</a>
                </ContactRow>
                <ContactRow icon={<Mail className="h-5 w-5" />} label="Email">
                  <a href={`mailto:${business.email}`} className="break-all hover:underline">{business.email}</a>
                </ContactRow>
                <ContactRow icon={<Clock className="h-5 w-5" />} label="Business hours">{business.hours}</ContactRow>
                <ContactRow icon={<MapPin className="h-5 w-5" />} label="Address"><address className="not-italic">{fullAddress}</address></ContactRow>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`tel:${business.phones[0].tel}`} className="btn btn-primary"><Phone className="h-4 w-4" aria-hidden="true" />Call now</a>
                <a href={business.mapLinkUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><MapPin className="h-4 w-4" aria-hidden="true" />Get directions</a>
              </div>
            </Reveal>

            <Reveal className="rounded-2xl bg-whatsapp/10 p-6 ring-1 ring-whatsapp/30">
              <h2 className="flex items-center gap-2 text-xl"><WhatsAppIcon className="h-6 w-6 text-[#128c7e]" />Prefer WhatsApp?</h2>
              <p className="mt-2 text-sm text-ink-soft">Message us anytime. Pick a topic to start with a ready-written message.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <WhatsAppButton message={GENERAL_MESSAGE} label="General enquiry" />
                {['Home Loan', 'Loan Against Property', 'Business Loan'].map((p) => (
                  <a key={p} href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(productMessage(p))}`} target="_blank" rel="noopener noreferrer" className="btn border border-whatsapp/40 bg-white text-[#128c7e] hover:bg-whatsapp/10">{p}</a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Enquiry */}
          <div id="enquiry" className="lg:col-span-7">
            <Reveal>
              <h2 className="text-3xl">Send your details</h2>
              <p className="mt-2 mb-6 text-ink-soft">Tell us what you need and we will call you back.</p>
              {both && (
                <div className="mb-6 inline-flex rounded-full bg-white p-1 ring-1 ring-navy-900/10" role="tablist" aria-label="Enquiry form type">
                  <button type="button" role="tab" aria-selected={tab === 'custom'} onClick={() => setTab('custom')} className={`rounded-full px-4 py-2 text-sm font-medium ${tab === 'custom' ? 'bg-navy-800 text-white' : 'text-ink-soft'}`}>Quick enquiry</button>
                  <button type="button" role="tab" aria-selected={tab === 'google'} onClick={() => setTab('google')} className={`rounded-full px-4 py-2 text-sm font-medium ${tab === 'google' ? 'bg-navy-800 text-white' : 'text-ink-soft'}`}>Google Form</button>
                </div>
              )}
              {tab === 'custom' && showCustom ? (
                <EnquiryForm initialLoanType={prefill.loan} initialAmount={prefill.amount} />
              ) : (
                <GoogleFormEmbed loanType={prefill.loan} loanAmount={prefill.amount} />
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16 sm:pb-20">
        <div className="container-x">
          <div className="overflow-hidden rounded-3xl border border-navy-900/10 shadow-card">
            <iframe src={business.mapEmbedUrl} title={`Map showing ${business.name}, ${business.address.city}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[380px] w-full border-0" />
          </div>
        </div>
      </section>
    </>
  )
}

function ContactRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy-700" aria-hidden="true">{icon}</span>
      <div>
        <div className="text-xs font-semibold tracking-wider text-gold-600 uppercase">{label}</div>
        <div className="mt-0.5 text-navy-900">{children}</div>
      </div>
    </li>
  )
}
