import { ArrowRight, BookOpen, Calculator, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { CalculatorDef } from '../calculators/registry'
import type { Article } from '../data/articles'
import type { LoanProduct } from '../data/loans'
import { useLanguage } from '../i18n/LanguageProvider'
import { LoanIcon } from './Icon'

export function LoanCard({ loan }: { loan: LoanProduct }) {
  const { t } = useLanguage()
  return (
    <Link to={`/loans/${loan.slug}`} className="card card-hover group flex h-full flex-col p-6">
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-800 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-navy-900">
        <LoanIcon name={loan.icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-xl">{loan.name}</h3>
      <p className="mt-2 flex-1 text-sm text-ink-soft">{loan.summary}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
        {t('card.learnMore')} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  )
}

export function CalculatorCard({ calc }: { calc: CalculatorDef }) {
  const { t } = useLanguage()
  return (
    <Link to={`/tools/${calc.slug}`} className="card card-hover group flex h-full flex-col p-6">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-50 text-gold-600 ring-1 ring-gold-500/30 transition-colors group-hover:bg-navy-800 group-hover:text-gold-400">
        <Calculator className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-lg">{calc.name}</h3>
      <p className="mt-2 flex-1 text-sm text-ink-soft">{calc.description}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
        {t('card.openCalculator')} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  )
}

export function ArticleCard({ article }: { article: Article }) {
  const { t } = useLanguage()
  return (
    <Link to={`/resources/${article.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className="relative h-32 overflow-hidden bg-navy-800">
        <div className="bg-grid absolute inset-0" aria-hidden="true" />
        <div className="absolute -right-6 -bottom-10 h-32 w-32 rounded-full bg-gold-500/25 blur-2xl transition-transform duration-500 group-hover:scale-125" aria-hidden="true" />
        <BookOpen className="absolute bottom-4 left-5 h-8 w-8 text-gold-400" aria-hidden="true" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs">
          <span className="rounded-full bg-navy-50 px-2.5 py-1 font-semibold text-navy-700">{article.category}</span>
          <span className="inline-flex items-center gap-1 text-ink-soft"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{article.readMinutes} min read</span>
        </div>
        <h3 className="mt-3 text-lg leading-snug">{article.title}</h3>
        <p className="mt-2 flex-1 text-sm text-ink-soft">{article.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
          {t('card.readArticle')} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
