import { lazy, Suspense, type ReactNode } from 'react'
import { Route, Routes } from 'react-router-dom'
import { calculators } from './calculators/registry'
import { articles } from './data/articles'
import { loans } from './data/loans'
import { LanguageProvider } from './i18n/LanguageProvider'
import { MainLayout } from './layouts/MainLayout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

// Route-level code splitting keeps the first load small.
const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const Partners = lazy(() => import('./pages/Partners'))
const Loans = lazy(() => import('./pages/Loans'))
const LoanDetail = lazy(() => import('./pages/LoanDetail'))
const Tools = lazy(() => import('./pages/Tools'))
const ToolDetail = lazy(() => import('./pages/ToolDetail'))
const Resources = lazy(() => import('./pages/Resources'))
const ArticlePage = lazy(() => import('./pages/ArticlePage'))
const Faqs = lazy(() => import('./pages/Faqs'))
const Contact = lazy(() => import('./pages/Contact'))
const DisclaimerPage = lazy(() => import('./pages/Legal').then((m) => ({ default: m.DisclaimerPage })))
const PrivacyPage = lazy(() => import('./pages/Legal').then((m) => ({ default: m.PrivacyPage })))

function PageFallback() {
  return (
    <div className="grid min-h-[60vh] place-items-center" role="status" aria-label="Loading">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-navy-100 border-t-gold-500" />
    </div>
  )
}

const page = (el: ReactNode) => <Suspense fallback={<PageFallback />}>{el}</Suspense>

export default function App() {
  return (
    <LanguageProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={page(<About />)} />
          <Route path="services" element={page(<Services />)} />
          <Route path="partners" element={page(<Partners />)} />
          <Route path="loans" element={page(<Loans />)} />
          <Route path="loans/:slug" element={page(<LoanDetail />)} />
          <Route path="tools" element={page(<Tools />)} />
          <Route path="tools/:slug" element={page(<ToolDetail />)} />
          <Route path="resources" element={page(<Resources />)} />
          <Route path="resources/:slug" element={page(<ArticlePage />)} />
          <Route path="faqs" element={page(<Faqs />)} />
          <Route path="contact" element={page(<Contact />)} />
          <Route path="disclaimer" element={page(<DisclaimerPage />)} />
          <Route path="privacy-policy" element={page(<PrivacyPage />)} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </LanguageProvider>
  )
}

/** Every indexable URL. Used by the prerender script and to build sitemap.xml. */
export function getRoutePaths(): string[] {
  return [
    '/',
    '/about',
    '/services',
    '/partners',
    '/loans',
    ...loans.map((l) => `/loans/${l.slug}`),
    '/tools',
    ...calculators.map((c) => `/tools/${c.slug}`),
    '/resources',
    ...articles.map((a) => `/resources/${a.slug}`),
    '/faqs',
    '/contact',
    '/disclaimer',
    '/privacy-policy',
  ]
}
