import { LoanCard } from '../components/Cards'
import { CtaBanner } from '../components/CtaBanner'
import { Disclaimer } from '../components/Disclaimer'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { breadcrumbSchema } from '../config/schema'
import { LOAN_DISCLAIMER, loans } from '../data/loans'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Loan Products', path: '/loans' }]

export default function Loans() {
  return (
    <>
      <Seo title="Loan Products" description="Home loans, mortgage loans, loan against property, personal, business, construction, commercial property loans, balance transfer and top-up: eligibility, documents and process explained." path="/loans" jsonLd={[breadcrumbSchema(crumbs)]} />
      <PageHero crumbs={crumbs} kicker="Loan products" title="Find the loan that fits your plan." intro="Understand what each loan is, who can apply, the documents needed and how the process works. Then talk to us about your case." />
      <section className="section">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loans.map((l, i) => <Reveal key={l.slug} delay={(i % 3) * 0.06}><LoanCard loan={l} /></Reveal>)}
          </div>
          <Disclaimer className="mt-10">{LOAN_DISCLAIMER}</Disclaimer>
        </div>
      </section>
      <CtaBanner />
    </>
  )
}
