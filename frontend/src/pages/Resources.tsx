import { AnimatePresence, m } from 'framer-motion'
import { Search } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArticleCard } from '../components/Cards'
import { CtaBanner } from '../components/CtaBanner'
import { PageHero } from '../components/PageHero'
import { Seo } from '../components/Seo'
import { breadcrumbSchema } from '../config/schema'
import { ARTICLE_CATEGORIES, articles } from '../data/articles'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Resources', path: '/resources' }]

export default function Resources() {
  const [params, setParams] = useSearchParams()
  // Category from the URL is applied after hydration so prerendered HTML lists all articles.
  const [category, setCategory] = useState<string>('All')
  const [query, setQuery] = useState('')
  useEffect(() => {
    const c = params.get('category')
    setCategory(c && (ARTICLE_CATEGORIES as readonly string[]).includes(c) ? c : 'All')
  }, [params])

  const pick = (c: string) => {
    setCategory(c)
    setParams(c === 'All' ? {} : { category: c }, { replace: true, preventScrollReset: true })
  }

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return articles.filter((a) => (category === 'All' || a.category === category) && (!q || `${a.title} ${a.excerpt}`.toLowerCase().includes(q)))
  }, [category, query])

  return (
    <>
      <Seo title="Resources & Loan Guides" description="Guides on home loans, mortgage loans, eligibility, credit scores, documents, property buying and financial planning." path="/resources" jsonLd={[breadcrumbSchema(crumbs)]} />
      <PageHero crumbs={crumbs} kicker="Knowledge centre" title="Learn before you borrow." intro="Plain-language guides to help you understand loans, prepare documents and make confident decisions." />
      <section className="section">
        <div className="container-x">
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {['All', ...ARTICLE_CATEGORIES].map((c) => (
                <button key={c} type="button" aria-pressed={category === c} onClick={() => pick(c)} className={`rounded-full px-4 py-2 text-sm font-medium transition ${category === c ? 'bg-navy-800 text-white shadow' : 'bg-white text-ink-soft ring-1 ring-navy-900/10 hover:text-navy-900 hover:ring-navy-700'}`}>
                  {c}
                </button>
              ))}
            </div>
            <label className="relative block lg:w-72">
              <span className="sr-only">Search articles</span>
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles" className="field pl-10" />
            </label>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence initial={false}>
              {list.map((a) => (
                <m.div key={a.slug} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }}>
                  <ArticleCard article={a} />
                </m.div>
              ))}
            </AnimatePresence>
          </div>
          {!list.length && <p className="py-12 text-center text-ink-soft">No articles match your search.</p>}
        </div>
      </section>
      <CtaBanner title="Have a question we haven’t covered?" />
    </>
  )
}
