import { calculators, CALCULATOR_DISCLAIMER } from '../calculators/registry'
import { CalculatorCard } from '../components/Cards'
import { CtaBanner } from '../components/CtaBanner'
import { Disclaimer } from '../components/Disclaimer'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { breadcrumbSchema } from '../config/schema'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Financial Tools', path: '/tools' }]

export default function Tools() {
  return (
    <>
      <Seo title="Financial Calculators" description="Free EMI calculators for home, mortgage, LAP, personal and business loans, plus eligibility, prepayment, interest rate, balance transfer and stamp duty estimators." path="/tools" jsonLd={[breadcrumbSchema(crumbs)]} />
      <PageHero crumbs={crumbs} kicker="Financial tools" title="Calculators for every loan decision." intro="Instant results with principal and interest breakdowns, yearly charts and a one-tap way to discuss the numbers with us." />
      <section className="section">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {calculators.map((c, i) => <Reveal key={c.slug} delay={(i % 3) * 0.05}><CalculatorCard calc={c} /></Reveal>)}
          </div>
          <Disclaimer className="mt-10">{CALCULATOR_DISCLAIMER}</Disclaimer>
        </div>
      </section>
      <CtaBanner />
    </>
  )
}
