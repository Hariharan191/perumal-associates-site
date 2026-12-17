import { Car, HeartPulse } from 'lucide-react'
import { LoanCard } from '../components/Cards'
import { CtaBanner } from '../components/CtaBanner'
import { EnquireButton } from '../components/EnquireButton'
import { PageHero } from '../components/PageHero'
import { ProcessTimeline } from '../components/ProcessTimeline'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Seo } from '../components/Seo'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { breadcrumbSchema } from '../config/schema'
import { LOAN_PROCESS, loans, otherServices } from '../data/loans'
import { productMessage } from '../services/whatsapp'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Our Services', path: '/services' }]
const icons = [Car, HeartPulse]

export default function Services() {
  return (
    <>
      <Seo title="Our Services" description="Home loans, mortgage loans, loan against property, business and personal loans, car loans and insurance, each placed with the lender best suited to your case." path="/services" jsonLd={[breadcrumbSchema(crumbs)]} />
      <PageHero crumbs={crumbs} kicker="What we arrange" title="Ways we help you borrow the right way." intro="Each case is placed with the lender on our panel best suited to it, for eligibility, turnaround and terms." />

      <section className="section">
        <div className="container-x">
          <SectionHeading kicker="Loan products" title="Loans for homes, property and business." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loans.map((l, i) => <Reveal key={l.slug} delay={(i % 3) * 0.06}><LoanCard loan={l} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading kicker="Also arranged" title="Vehicle finance and protection." />
          <div className="grid gap-6 md:grid-cols-2">
            {otherServices.map((s, i) => {
              const Icon = icons[i]
              return (
                <Reveal key={s.title} delay={i * 0.06} className="card card-hover flex flex-col p-8">
                  <Icon className="h-8 w-8 text-gold-600" aria-hidden="true" />
                  <h3 className="mt-4 text-2xl">{s.title}</h3>
                  <p className="mt-2 text-ink-soft">{s.text}</p>
                  <p className="mt-3 text-sm font-medium text-navy-700">{s.audience}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <EnquireButton loanType={s.enquiryName} />
                    <WhatsAppButton message={productMessage(s.title.replace(/s$/, ''))} label="WhatsApp" />
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading center kicker="How it works" title="From first call to disbursal." />
          <ProcessTimeline steps={LOAN_PROCESS} />
        </div>
      </section>

      <CtaBanner title="Not sure which loan fits your case?" text="Ask us directly. We will look at your requirement and suggest the right product and lender." />
    </>
  )
}
