import { CtaBanner } from '../components/CtaBanner'
import { FaqAccordion } from '../components/FaqAccordion'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { breadcrumbSchema, faqSchema } from '../config/schema'
import { faqCategories } from '../data/faqs'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'FAQs', path: '/faqs' }]

export default function Faqs() {
  return (
    <>
      <Seo title="Frequently Asked Questions" description="Answers on home loans, mortgage loans, personal and business loans, eligibility, documents, EMI and repayment." path="/faqs" jsonLd={[breadcrumbSchema(crumbs), faqSchema(faqCategories.flatMap((c) => c.items))]} />
      <PageHero crumbs={crumbs} kicker="FAQs" title="Frequently asked questions." intro="Quick answers to the questions borrowers ask us most. Can’t find yours? Call or WhatsApp us." />
      <div className="container-x grid grid-cols-1 gap-12 py-14 lg:grid-cols-12 lg:py-20">
        <nav aria-label="FAQ categories" className="lg:col-span-3">
          <ul className="sticky top-28 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {faqCategories.map((c) => (
              <li key={c.id} className="shrink-0">
                <a href={`#${c.id}`} className="block rounded-full bg-white px-4 py-2 text-sm font-medium text-ink-soft ring-1 ring-navy-900/10 hover:text-navy-900 lg:rounded-xl">{c.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-14 lg:col-span-9">
          {faqCategories.map((c) => (
            <Reveal as="section" key={c.id}>
              <h2 id={c.id} className="mb-5 text-2xl sm:text-3xl">{c.title}</h2>
              <FaqAccordion items={c.items} defaultOpen={null} />
            </Reveal>
          ))}
        </div>
      </div>
      <CtaBanner title="Still have questions?" />
    </>
  )
}
