import { Calculator, CircleCheck, FileText, Percent, UserCheck, Users } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { getCalculator } from '../calculators/registry'
import { LoanCard } from '../components/Cards'
import { CtaBanner } from '../components/CtaBanner'
import { Disclaimer } from '../components/Disclaimer'
import { EnquireButton } from '../components/EnquireButton'
import { FaqAccordion } from '../components/FaqAccordion'
import { LoanIcon } from '../components/Icon'
import { PageHero } from '../components/PageHero'
import { ProcessTimeline } from '../components/ProcessTimeline'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { breadcrumbSchema, faqSchema } from '../config/schema'
import { business, config } from '../config/site'
import { getLoan, LOAN_DISCLAIMER, LOAN_PROCESS } from '../data/loans'
import { productMessage } from '../services/whatsapp'
import NotFound from './NotFound'

const TOC = [
  ['introduction', 'Introduction'],
  ['what-is-it', 'What is this loan?'],
  ['who-can-apply', 'Who can apply?'],
  ['eligibility', 'Eligibility criteria'],
  ['documents', 'Documents required'],
  ['benefits', 'Benefits'],
  ['process', 'Application process'],
  ['interest-rates', 'Factors affecting interest rates'],
  ['faqs', 'FAQs'],
] as const

export default function LoanDetail() {
  const { slug = '' } = useParams()
  const loan = getLoan(slug)
  if (!loan) return <NotFound />
  const calc = getCalculator(loan.calculatorSlug)
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Loan Products', path: '/loans' }, { name: loan.name, path: `/loans/${loan.slug}` }]
  const msg = productMessage(loan.enquiryName)

  return (
    <>
      <Seo
        title={loan.name}
        description={`${loan.summary} Eligibility, documents, process and FAQs, with help from ${business.name}.`}
        path={`/loans/${loan.slug}`}
        jsonLd={[
          breadcrumbSchema(crumbs),
          faqSchema(loan.faqs),
          { '@context': 'https://schema.org', '@type': 'Service', serviceType: loan.name, name: loan.name, description: loan.summary, provider: { '@type': 'FinancialService', name: business.name, url: config.siteUrl }, areaServed: business.serviceArea },
        ]}
      />
      <PageHero crumbs={crumbs} kicker="Loan products" title={loan.name} intro={loan.tagline}>
        <EnquireButton loanType={loan.enquiryName} variant="gold" />
        <WhatsAppButton message={msg} />
      </PageHero>

      <div className="container-x grid gap-12 py-14 lg:grid-cols-12 lg:py-20">
        {/* Sticky table of contents */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-28 space-y-6">
            <nav aria-label="On this page" className="card p-5">
              <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-gold-600 uppercase">On this page</p>
              <ul className="space-y-1.5 text-sm">
                {TOC.map(([id, label]) => (
                  <li key={id}><a href={`#${id}`} className="block rounded-md px-2 py-1 text-ink-soft hover:bg-navy-50 hover:text-navy-900">{label}</a></li>
                ))}
              </ul>
            </nav>
            {calc && (
              <Link to={`/tools/${calc.slug}`} className="card card-hover block p-5">
                <Calculator className="h-6 w-6 text-gold-600" aria-hidden="true" />
                <p className="mt-2 font-semibold text-navy-900">{calc.name}</p>
                <p className="mt-1 text-xs text-ink-soft">Estimate your EMI in seconds.</p>
              </Link>
            )}
          </div>
        </aside>

        <article className="space-y-16 lg:col-span-9">
          <Section id="introduction" title="Introduction">
            <div className="flex gap-5">
              <span className="hidden h-14 w-14 shrink-0 place-items-center rounded-2xl bg-navy-800 text-gold-400 sm:grid"><LoanIcon name={loan.icon} className="h-7 w-7" /></span>
              <p className="text-lg text-ink-soft">{loan.intro}</p>
            </div>
          </Section>

          <Section id="what-is-it" title={`What is ${/^[aeiou]/i.test(loan.enquiryName) ? 'an' : 'a'} ${loan.enquiryName.toLowerCase()}?`}>
            <div className="space-y-4 text-ink-soft">{loan.what.map((p) => <p key={p}>{p}</p>)}</div>
          </Section>

          <div className="grid gap-6 md:grid-cols-2">
            <Section id="who-can-apply" title="Who can apply?" card icon={<Users className="h-6 w-6" />}>
              <CheckList items={loan.whoCanApply} />
            </Section>
            <Section id="eligibility" title="Eligibility criteria" card icon={<UserCheck className="h-6 w-6" />}>
              <CheckList items={loan.eligibility} />
              <p className="mt-4 text-xs text-ink-soft">Criteria vary between lenders. Final eligibility is decided by the lending institution.</p>
            </Section>
          </div>

          <Section id="documents" title="Documents required" icon={<FileText className="h-6 w-6" />}>
            <div className="grid gap-4 sm:grid-cols-2">
              {loan.documents.map((d) => (
                <Reveal key={d.group} className="card p-5">
                  <h3 className="font-sans text-sm font-semibold text-navy-900">{d.group}</h3>
                  <CheckList items={d.items} small />
                </Reveal>
              ))}
            </div>
            <p className="mt-3 text-xs text-ink-soft">The exact list depends on the lender and your profile. We will share a specific checklist for your case.</p>
          </Section>

          <Section id="benefits" title="Benefits">
            <div className="grid gap-4 sm:grid-cols-2">
              {loan.benefits.map((b, i) => (
                <Reveal key={b.title} delay={i * 0.05} className="card card-hover p-5">
                  <h3 className="text-lg">{b.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{b.text}</p>
                </Reveal>
              ))}
            </div>
          </Section>

          <Section id="process" title="Loan application process">
            <ProcessTimeline steps={LOAN_PROCESS} />
          </Section>

          <Section id="interest-rates" title="Factors affecting interest rates" icon={<Percent className="h-6 w-6" />}>
            <CheckList items={loan.rateFactors} />
          </Section>

          {/* Mid-page CTA */}
          <Reveal className="flex flex-col gap-5 rounded-3xl bg-navy-800 p-8 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-2xl">Interested in a {loan.enquiryName.toLowerCase()}?</p>
              <p className="mt-1 text-white/70">Share your requirement and we will suggest suitable lenders.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <EnquireButton loanType={loan.enquiryName} variant="gold" />
              <WhatsAppButton message={msg} label="WhatsApp" />
            </div>
          </Reveal>

          <Section id="faqs" title="Frequently asked questions">
            <FaqAccordion items={loan.faqs} />
          </Section>

          <Disclaimer>{LOAN_DISCLAIMER}</Disclaimer>

          <div>
            <h2 className="mb-6 text-2xl">Related loans</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {loan.related.map((s) => getLoan(s)).filter(Boolean).map((l) => <LoanCard key={l!.slug} loan={l!} />)}
            </div>
          </div>
        </article>
      </div>

      <CtaBanner loanType={loan.enquiryName} whatsappMessage={msg} />
    </>
  )
}

function Section({ id, title, children, card = false, icon }: { id: string; title: string; children: React.ReactNode; card?: boolean; icon?: React.ReactNode }) {
  return (
    <Reveal as="section" className={card ? 'card p-6 sm:p-8' : ''}>
      <div id={id} className="mb-5 flex items-center gap-3">
        {icon && <span className="text-gold-600" aria-hidden="true">{icon}</span>}
        <h2 className="text-2xl sm:text-3xl">{title}</h2>
      </div>
      {children}
    </Reveal>
  )
}

function CheckList({ items, small = false }: { items: string[]; small?: boolean }) {
  return (
    <ul className={`space-y-2.5 ${small ? 'mt-3 text-sm' : ''}`}>
      {items.map((it) => (
        <li key={it} className="flex gap-2.5 text-ink-soft">
          <CircleCheck className={`mt-0.5 shrink-0 text-emerald-600 ${small ? 'h-4 w-4' : 'h-5 w-5'}`} aria-hidden="true" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  )
}
