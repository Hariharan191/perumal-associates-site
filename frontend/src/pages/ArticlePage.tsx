import { ArrowLeft, Calculator, Clock } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { getCalculator } from '../calculators/registry'
import { ArticleCard } from '../components/Cards'
import { CtaBanner } from '../components/CtaBanner'
import { Disclaimer } from '../components/Disclaimer'
import { EnquireButton } from '../components/EnquireButton'
import { PageHero } from '../components/PageHero'
import { Seo } from '../components/Seo'
import { breadcrumbSchema } from '../config/schema'
import { business, config } from '../config/site'
import { articles, getArticle } from '../data/articles'
import { getLoan } from '../data/loans'
import NotFound from './NotFound'

export default function ArticlePage() {
  const { slug = '' } = useParams()
  const article = getArticle(slug)
  if (!article) return <NotFound />
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Resources', path: '/resources' }, { name: article.title, path: `/resources/${article.slug}` }]
  const loan = article.relatedLoan ? getLoan(article.relatedLoan) : undefined
  const tool = article.relatedTool ? getCalculator(article.relatedTool) : undefined
  const more = articles.filter((a) => a.slug !== article.slug && a.category === article.category).concat(articles.filter((a) => a.slug !== article.slug && a.category !== article.category)).slice(0, 3)

  return (
    <>
      <Seo
        title={article.title}
        description={article.excerpt}
        path={`/resources/${article.slug}`}
        type="article"
        jsonLd={[
          breadcrumbSchema(crumbs),
          { '@context': 'https://schema.org', '@type': 'Article', headline: article.title, description: article.excerpt, articleSection: article.category, author: { '@type': 'Organization', name: business.name }, publisher: { '@type': 'Organization', name: business.name, logo: { '@type': 'ImageObject', url: `${config.siteUrl}/og-logo.png` } }, mainEntityOfPage: `${config.siteUrl}/resources/${article.slug}` },
        ]}
      />
      <PageHero crumbs={crumbs} kicker={article.category} title={article.title} intro={article.excerpt} />
      <div className="container-x grid gap-12 py-14 lg:grid-cols-12 lg:py-20">
        <article className="prose-article lg:col-span-8">
          <p className="!mb-8 flex items-center gap-2 text-sm !text-ink-soft"><Clock className="h-4 w-4" aria-hidden="true" />{article.readMinutes} min read</p>
          {article.sections.map((s, i) => (
            <section key={i}>
              {s.heading && <h2>{s.heading}</h2>}
              {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {s.list && <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
            </section>
          ))}
          <Disclaimer className="mt-10">This article is general information, not financial, legal or tax advice. Lender policies, regulations and tax rules change; please confirm details for your situation.</Disclaimer>
          <Link to="/resources" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-700 hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Back to all articles</Link>
        </article>
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            {tool && (
              <Link to={`/tools/${tool.slug}`} className="card card-hover block p-6">
                <Calculator className="h-6 w-6 text-gold-600" aria-hidden="true" />
                <p className="mt-3 font-semibold text-navy-900">{tool.name}</p>
                <p className="mt-1 text-sm text-ink-soft">{tool.description}</p>
              </Link>
            )}
            <div className="rounded-2xl bg-navy-800 p-6 text-white">
              <p className="font-display text-xl">{loan ? `Exploring ${loan.name.toLowerCase()}?` : 'Talk to us about your loan'}</p>
              <p className="mt-2 text-sm text-white/70">Get guidance on lenders, eligibility and documents for your case.</p>
              <EnquireButton loanType={loan?.enquiryName} variant="gold" className="mt-4" />
            </div>
          </div>
        </aside>
      </div>
      <section className="pb-16">
        <div className="container-x">
          <h2 className="mb-6 text-2xl">More articles</h2>
          <div className="grid gap-6 md:grid-cols-3">{more.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
        </div>
      </section>
      <CtaBanner loanType={loan?.enquiryName} />
    </>
  )
}
