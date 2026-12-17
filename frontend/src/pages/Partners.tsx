import { Building2 } from 'lucide-react'
import thawa from '../assets/images/thawa.webp'
import { CountUp } from '../components/CountUp'
import { CtaBanner } from '../components/CtaBanner'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { breadcrumbSchema } from '../config/schema'
import { business } from '../config/site'
import { PARTNER_COUNT, partnerGroups } from '../data/partners'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about' }, { name: 'Our Partners', path: '/partners' }]

export default function Partners() {
  return (
    <>
      <Seo title="Our Lender Partners" description={`${business.name} works with ${PARTNER_COUNT} banks, housing finance companies and NBFCs, giving you one point of contact across the panel.`} path="/partners" jsonLd={[breadcrumbSchema(crumbs)]} />
      <PageHero crumbs={crumbs} kicker="Our lender panel" title={<><CountUp to={PARTNER_COUNT} /> banks and finance companies, one point of contact.</>} intro="We hold direct DSA codes with each of the institutions below, so applications go in correctly the first time." />
      <section className="section">
        <div className="container-x space-y-14">
          {partnerGroups.map((g) => (
            <div key={g.title}>
              <Reveal className="mb-6 flex items-baseline justify-between gap-4 border-b border-navy-900/10 pb-3">
                <h2 className="text-2xl">{g.title}</h2>
                <span className="text-sm text-ink-soft">{g.items.length} partners</span>
              </Reveal>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {g.items.map((p, i) => (
                  <Reveal as="li" key={p} delay={(i % 4) * 0.04} className="card card-hover flex items-center gap-3 p-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-navy-50 text-navy-700"><Building2 className="h-4.5 w-4.5" aria-hidden="true" /></span>
                    <span className="text-sm font-medium text-navy-900">{p}</span>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
          <Reveal className="card flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:text-left">
            <img src={thawa} alt={business.dsaOf} width={240} height={39} loading="lazy" className="h-10 w-auto rounded" />
            <p className="text-ink-soft">{business.name} operates as an authorised DSA for <strong className="text-navy-900">{business.dsaOf}</strong>, from the trusted family of Thawa.</p>
          </Reveal>
          <p className="text-xs text-ink-soft">Lender names are listed for information about our DSA relationships. Each institution’s products, eligibility rules and rates are its own.</p>
        </div>
      </section>
      <CtaBanner title="Want to know which lender fits your case?" />
    </>
  )
}
