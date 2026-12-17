import { Link, useParams } from 'react-router-dom'
import { CalculatorView } from '../calculators/Calculators'
import { calculators, getCalculator } from '../calculators/registry'
import { CalculatorCard } from '../components/Cards'
import { PageHero } from '../components/PageHero'
import { Seo } from '../components/Seo'
import { breadcrumbSchema } from '../config/schema'
import NotFound from './NotFound'

export default function ToolDetail() {
  const { slug = '' } = useParams()
  const def = getCalculator(slug)
  if (!def) return <NotFound />
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Financial Tools', path: '/tools' }, { name: def.name, path: `/tools/${def.slug}` }]
  const others = calculators.filter((c) => c.slug !== def.slug).slice(0, 3)

  return (
    <>
      <Seo
        title={def.name}
        description={`${def.description} Free, instant and indicative, with charts and breakdowns.`}
        path={`/tools/${def.slug}`}
        jsonLd={[
          breadcrumbSchema(crumbs),
          { '@context': 'https://schema.org', '@type': 'WebApplication', name: def.name, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } },
        ]}
      />
      <PageHero crumbs={crumbs} kicker="Financial tools" title={def.name} intro={def.description} />
      <section className="py-12 sm:py-16">
        <div className="container-x">
          {/* key resets calculator state when switching between calculators */}
          <CalculatorView key={def.slug} def={def} />
          {def.kind === 'emi' && (
            <div className="card mt-6 p-6 text-sm text-ink-soft">
              <h2 className="font-sans text-base font-semibold text-navy-900">How EMI is calculated</h2>
              <p className="mt-2">EMI = P × R × (1+R)<sup>N</sup> / ((1+R)<sup>N</sup> − 1), where P is the loan amount, R is the monthly interest rate (annual rate ÷ 12 ÷ 100) and N is the number of monthly instalments. At 0% interest, EMI is simply P ÷ N.</p>
            </div>
          )}
        </div>
      </section>
      <section className="pb-16 sm:pb-20">
        <div className="container-x">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="text-2xl">More calculators</h2>
            <Link to="/tools" className="text-sm font-semibold text-navy-700 hover:underline">View all</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">{others.map((c) => <CalculatorCard key={c.slug} calc={c} />)}</div>
        </div>
      </section>
    </>
  )
}
