import { Compass, Eye, HeartHandshake, Layers, ListChecks, Target } from 'lucide-react'
import photo from '../assets/images/photo.webp'
import { CountUp } from '../components/CountUp'
import { CtaBanner } from '../components/CtaBanner'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Seo } from '../components/Seo'
import { breadcrumbSchema, organizationSchema } from '../config/schema'
import { business } from '../config/site'
import { PARTNER_COUNT } from '../data/partners'
import { WHY_CHOOSE_US } from './Home'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about' }]

const BENEFITS = [
  'A single point of contact across a wide panel of banks and finance companies',
  'Applications reviewed first, then placed with the lender best suited to them',
  'Paperwork prepared and submitted correctly the first time, through official DSA channels',
  'Follow-up with the lender on your behalf until sanction and disbursal',
  'Life and health insurance arranged alongside your loan',
  'A local office in Hosur, reachable by phone or WhatsApp',
]

export default function About() {
  return (
    <>
      <Seo title="About Us" description={`${business.name} is led by ${business.founder} in Hosur, serving families and businesses across Tamil Nadu as an authorised DSA for ${business.dsaOf}.`} path="/about" jsonLd={[organizationSchema(), breadcrumbSchema(crumbs)]} />
      <PageHero crumbs={crumbs} kicker="About us" title="Built on a simple idea: one contact, the whole panel." intro={`${business.name} was set up so that a family or a business owner in Tamil Nadu never has to queue at one branch and hope for the best.`} />

      {/* Story */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="mx-auto w-full max-w-xs lg:col-span-4">
            <figure className="rounded-3xl bg-white p-3 shadow-lift">
              <img src={photo} alt={business.founder} width={150} height={183} className="aspect-[150/183] w-full rounded-2xl object-cover" />
              <figcaption className="p-4 text-center">
                <div className="font-display text-lg font-semibold text-navy-900">{business.founder}</div>
                <div className="text-sm text-ink-soft">{business.founderTitle}</div>
              </figcaption>
            </figure>
          </Reveal>
          <div className="lg:col-span-8">
            <SectionHeading kicker="Our story" title="A local team, a wide panel." />
            <Reveal className="-mt-6 space-y-4 text-lg text-ink-soft">
              <p>{business.founder} leads {business.name}, a unit of Home Loans based in Hosur and serving families and businesses across Tamil Nadu.</p>
              <p>The firm operates as an authorised direct selling agent for {business.dsaOf}, giving clients a single point of contact across a wide panel of banks and finance companies rather than a queue at one branch. Every application is reviewed first, then placed with the lender best suited to it, for eligibility, turnaround and terms.</p>
            </Reveal>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { v: <CountUp to={PARTNER_COUNT} />, l: 'Partner banks & NBFCs' },
                { v: <CountUp to={5} />, l: 'Loan & insurance categories' },
                { v: 'Tamil Nadu', l: 'Service area, all districts' },
                { v: 'Hosur', l: 'Head office, Krishnagiri Dt.' },
              ].map((s, i) => (
                <Reveal key={i} delay={i * 0.05} className="card p-4 text-center">
                  <div className="font-display text-2xl font-semibold text-navy-900">{s.v}</div>
                  <div className="mt-1 text-xs text-ink-soft">{s.l}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section id="mission" className="section bg-white">
        <div className="container-x">
          <SectionHeading center kicker="Mission & vision" title="Why we do this work." />
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="card card-hover p-8">
              <Target className="h-8 w-8 text-gold-600" aria-hidden="true" />
              <h3 className="mt-4 text-2xl">Our mission</h3>
              <p className="mt-3 text-ink-soft">To give every family and business owner we serve a single, reachable point of contact to the wider loan market, and to place each application with the lender that genuinely fits it, on eligibility, turnaround and terms.</p>
            </Reveal>
            <Reveal delay={0.08} className="card card-hover p-8">
              <Eye className="h-8 w-8 text-gold-600" aria-hidden="true" />
              <h3 className="mt-4 text-2xl">Our vision</h3>
              <p className="mt-3 text-ink-soft">A Tamil Nadu where no borrower has to queue at one branch and hope for the best, and where taking a loan, with the right protection alongside it, feels as straightforward as coming home.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section id="why-choose-us" className="section">
        <div className="container-x">
          <SectionHeading kicker="Why choose us" title="What working with us looks like." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.06} className="card card-hover p-6">
                <w.icon className="h-7 w-7 text-gold-600" aria-hidden="true" />
                <h3 className="mt-4 text-lg">{w.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach, benefits, commitment */}
      <section id="approach" className="section bg-navy-900 text-white">
        <div className="container-x grid gap-8 lg:grid-cols-3">
          <Reveal className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <Compass className="h-8 w-8 text-gold-400" aria-hidden="true" />
            <h2 className="mt-4 text-2xl text-white">Our approach</h2>
            <p className="mt-3 text-white/70">Review first, then place. We understand your requirement, income and documents, shortlist the lenders on our panel that suit the case, and prepare the file so it goes in correctly the first time.</p>
          </Reveal>
          <Reveal delay={0.06} className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <ListChecks className="h-8 w-8 text-gold-400" aria-hidden="true" />
            <h2 className="mt-4 text-2xl text-white">Customer benefits</h2>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              {BENEFITS.map((b) => (
                <li key={b} className="flex gap-2"><Layers className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />{b}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.12} className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <HeartHandshake className="h-8 w-8 text-gold-400" aria-hidden="true" />
            <h2 className="mt-4 text-2xl text-white">Our commitment</h2>
            <p className="mt-3 text-white/70">You speak with the person handling your file. We tell you honestly what is realistic for your profile, keep you informed at each step, and follow up with the lender until your loan is sanctioned and disbursed.</p>
          </Reveal>
        </div>
      </section>

      <div className="pt-16 sm:pt-20"><CtaBanner title="Have a loan in mind?" text={`Talk to ${business.founder} about your requirement.`} /></div>
    </>
  )
}
