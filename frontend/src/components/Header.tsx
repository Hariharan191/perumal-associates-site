import { AnimatePresence, m } from 'framer-motion'
import { ArrowRight, Calculator, ChevronDown, Clock, Mail, Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { calculators } from '../calculators/registry'
import { business } from '../config/site'
import { ARTICLE_CATEGORIES } from '../data/articles'
import { loans } from '../data/loans'
import { useLanguage } from '../i18n/LanguageProvider'
import { languages, type MessageKeyType } from '../i18n/messages'
import { LoanIcon } from './Icon'

interface SubLink {
  label: string
  labelKey?: MessageKeyType
  to: string
}

interface NavItem {
  label: MessageKeyType
  to: string
  menu?: 'about' | 'loans' | 'tools' | 'resources'
}

const NAV: NavItem[] = [
  { label: 'nav.home', to: '/' },
  { label: 'nav.about', to: '/about', menu: 'about' },
  { label: 'nav.services', to: '/services' },
  { label: 'nav.loans', to: '/loans', menu: 'loans' },
  { label: 'nav.tools', to: '/tools', menu: 'tools' },
  { label: 'nav.resources', to: '/resources', menu: 'resources' },
  { label: 'nav.faqs', to: '/faqs' },
  { label: 'nav.contact', to: '/contact' },
]

const ABOUT_LINKS: SubLink[] = [
  { label: '', labelKey: 'nav.story', to: '/about' },
  { label: '', labelKey: 'nav.mission', to: '/about#mission' },
  { label: '', labelKey: 'nav.why', to: '/about#why-choose-us' },
  { label: '', labelKey: 'nav.approach', to: '/about#approach' },
  { label: '', labelKey: 'nav.partners', to: '/partners' },
]

const RESOURCE_LINKS: SubLink[] = [
  { label: '', labelKey: 'nav.allArticles', to: '/resources' },
  ...ARTICLE_CATEGORIES.map((c) => ({ label: c, to: `/resources?category=${encodeURIComponent(c)}` })),
  { label: '', labelKey: 'nav.faqLink', to: '/faqs' },
]

function subLinks(menu: NavItem['menu']): SubLink[] {
  switch (menu) {
    case 'about':
      return ABOUT_LINKS
    case 'loans':
      return [{ label: '', labelKey: 'nav.allLoans', to: '/loans' }, ...loans.map((l) => ({ label: l.name, to: `/loans/${l.slug}` }))]
    case 'tools':
      return [{ label: '', labelKey: 'nav.allCalculators', to: '/tools' }, ...calculators.map((c) => ({ label: c.name, to: `/tools/${c.slug}` }))]
    case 'resources':
      return RESOURCE_LINKS
    default:
      return []
  }
}

export function Brand({ light = false }: { light?: boolean }) {
  const { t } = useLanguage()
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={t('brand.home', { business: business.name })}>
      <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1 shadow-sm ring-1 ring-navy-900/10">
        <img src="/brand-mark.svg" alt="" width={40} height={46} className="h-full w-auto object-contain" />
      </span>
      <span className="leading-tight">
        <span className={`block font-display text-base font-extrabold uppercase ${light ? 'text-white' : 'text-[#1F8A3B]'}`}>Perumal</span>
        <span className={`flex items-center gap-1 text-[8px] font-bold tracking-[0.12em] uppercase ${light ? 'text-rose-200' : 'text-[#C21F27]'}`}>
          <span className={`h-px w-2.5 ${light ? 'bg-rose-200' : 'bg-[#D7262E]'}`} />
          Associates
          <span className={`h-px w-2.5 ${light ? 'bg-rose-200' : 'bg-[#D7262E]'}`} />
        </span>
        <span className={`block whitespace-nowrap text-[6px] font-medium uppercase sm:text-[7px] sm:tracking-[0.06em] ${light ? 'text-white/70' : 'text-ink-soft'}`}>{t('brand.tagline')}</span>
      </span>
    </Link>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState<NavItem['menu'] | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const { t } = useLanguage()
  const closeTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on navigation
  useEffect(() => {
    setOpenMenu(null)
    setMobileOpen(false)
  }, [location.pathname, location.search, location.hash])

  // Escape closes menus; lock body scroll when the mobile drawer is open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const enter = (m: NavItem['menu']) => {
    window.clearTimeout(closeTimer.current)
    setOpenMenu(m)
  }
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 120)
  }

  const isActive = (item: NavItem) =>
    item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to) || (item.menu === 'about' && location.pathname.startsWith('/partners'))

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow">
        {t('header.skip')}
      </a>
      {/* Top bar */}
      <div className="hidden bg-navy-950 text-xs text-white/70 md:block">
        <div className="container-x flex h-9 items-center justify-between">
          <span>{t('header.authorised', { bank: business.dsaOf })}</span>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />{t('header.hours')}</span>
            <a href={`mailto:${business.email}`} className="inline-flex items-center gap-1.5 hover:text-white"><Mail className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />{business.email}</a>
            <a href={`tel:${business.phones[0].tel}`} className="inline-flex items-center gap-1.5 hover:text-white"><Phone className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />{business.phones[0].display}</a>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled ? 'border-navy-900/10 bg-white/90 shadow-sm backdrop-blur-lg' : 'border-transparent bg-paper'}`}>
        <div className="container-x flex h-18 items-center justify-between gap-4">
          <Brand />

          <nav aria-label={t('header.mainNav')} className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {NAV.map((item) => (
                <li key={item.to} className="relative" onMouseEnter={() => item.menu && enter(item.menu)} onMouseLeave={() => item.menu && leave()}>
                  {item.menu ? (
                    <button
                      type="button"
                      aria-expanded={openMenu === item.menu}
                      aria-haspopup="true"
                      onClick={() => setOpenMenu(openMenu === item.menu ? null : item.menu)}
                      className={`relative inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors ${isActive(item) ? 'text-navy-900' : 'text-ink-soft hover:text-navy-900'}`}
                    >
                      {t(item.label)}
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openMenu === item.menu ? 'rotate-180' : ''}`} aria-hidden="true" />
                      {isActive(item) && <ActiveDot />}
                    </button>
                  ) : (
                    <NavLink to={item.to} end={item.to === '/'} className={({ isActive: a }) => `relative inline-flex rounded-full px-3 py-2 text-sm font-medium transition-colors ${a ? 'text-navy-900' : 'text-ink-soft hover:text-navy-900'}`}>
                      {({ isActive: a }) => (
                        <>
                          {t(item.label)}
                          {a && <ActiveDot />}
                        </>
                      )}
                    </NavLink>
                  )}

                  <AnimatePresence>
                    {item.menu && openMenu === item.menu && (
                      <m.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className={`absolute top-full pt-3 ${item.menu === 'loans' || item.menu === 'tools' ? '-left-40' : 'left-0'}`}
                      >
                        {item.menu === 'loans' ? <LoansMega /> : item.menu === 'tools' ? <ToolsMega /> : <SimpleMenu links={subLinks(item.menu)} />}
                      </m.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSelect />
            <Link to="/contact#enquiry" className="btn btn-primary hidden sm:inline-flex">{t('header.enquire')}</Link>
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full text-navy-900 hover:bg-navy-50 xl:hidden" aria-label={t('header.openMenu')} aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}>
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>{mobileOpen && <MobileDrawer onClose={() => setMobileOpen(false)} />}</AnimatePresence>
    </>
  )
}

function ActiveDot() {
  return <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold-500" aria-hidden="true" />
}

function LanguageSelect() {
  const { language, setLanguage, t } = useLanguage()
  return (
    <select
      aria-label={t('language.select')}
      value={language}
      onChange={(event) => {
        const selected = languages.find(({ code }) => code === event.currentTarget.value)
        if (selected) setLanguage(selected.code)
      }}
      className="h-10 w-[72px] rounded-full border border-navy-900/10 bg-white px-2 text-xs font-medium text-navy-900 outline-none focus-visible:ring-2 focus-visible:ring-gold-500 sm:w-24"
    >
      {languages.map(({ code, name }) => <option key={code} value={code}>{name}</option>)}
    </select>
  )
}

function SimpleMenu({ links }: { links: SubLink[] }) {
  const { t } = useLanguage()
  return (
    <ul className="w-64 rounded-2xl border border-navy-900/10 bg-white p-2 shadow-lift">
      {links.map((l) => (
        <li key={l.to}>
          <Link to={l.to} className="block rounded-xl px-3.5 py-2.5 text-sm text-ink-soft transition hover:bg-navy-50 hover:text-navy-900">{l.labelKey ? t(l.labelKey) : l.label}</Link>
        </li>
      ))}
    </ul>
  )
}

function LoansMega() {
  const { t } = useLanguage()
  return (
    <div className="flex w-[760px] overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-lift">
      <ul className="grid flex-1 grid-cols-2 gap-1 p-3">
        {loans.map((l) => (
          <li key={l.slug}>
            <Link to={`/loans/${l.slug}`} className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-navy-50">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-navy-50 text-navy-700 transition group-hover:bg-navy-800 group-hover:text-gold-400">
                <LoanIcon name={l.icon} className="h-4.5 w-4.5" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-navy-900">{l.name}</span>
                <span className="mt-0.5 line-clamp-1 block text-xs text-ink-soft">{l.tagline}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex w-56 flex-col justify-between bg-navy-800 p-5 text-white">
        <div>
          <p className="kicker text-gold-400">{t('menu.notSure')}</p>
          <p className="mt-3 font-display text-lg leading-snug">{t('menu.tellNeed')}</p>
        </div>
        <Link to="/loans" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 hover:text-gold-200">
          {t('nav.allLoans')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

function ToolsMega() {
  const { t } = useLanguage()
  return (
    <div className="w-[620px] rounded-2xl border border-navy-900/10 bg-white p-3 shadow-lift">
      <ul className="grid grid-cols-2 gap-1">
        {calculators.map((c) => (
          <li key={c.slug}>
            <Link to={`/tools/${c.slug}`} className="group flex items-center gap-3 rounded-xl p-2.5 text-sm text-navy-900 transition hover:bg-navy-50">
              <Calculator className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
      <Link to="/tools" className="mt-2 flex items-center justify-between rounded-xl bg-gold-50 px-4 py-3 text-sm font-semibold text-navy-800 hover:bg-gold-200/50">
        {t('menu.viewAllTools')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  )
}

function MobileDrawer({ onClose }: { onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null)
  const { t } = useLanguage()
  return (
    <div className="fixed inset-0 z-[60] xl:hidden" role="dialog" aria-modal="true" aria-label={t('header.menu')}>
      <m.div className="absolute inset-0 bg-navy-950/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <m.div
        className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      >
        <div className="flex items-center justify-between border-b border-navy-900/10 p-4">
          <Brand />
          <LanguageSelect />
          <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full hover:bg-navy-50" aria-label={t('header.closeMenu')}>
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label={t('header.mobileNav')} className="flex-1 overflow-y-auto p-3">
          <ul className="space-y-1">
            {NAV.map((item) => (
              <li key={item.to}>
                {item.menu ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={expanded === item.menu}
                      onClick={() => setExpanded(expanded === item.menu ? null : item.menu!)}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left font-medium text-navy-900 hover:bg-navy-50"
                    >
                      {t(item.label)}
                      <ChevronDown className={`h-4 w-4 transition-transform ${expanded === item.menu ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                    <AnimatePresence initial={false}>
                      {expanded === item.menu && (
                        <m.ul initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden pl-3">
                          {subLinks(item.menu).map((l) => (
                            <li key={l.to}>
                              <Link to={l.to} className="block rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-navy-50 hover:text-navy-900">{l.label}</Link>
                            </li>
                          ))}
                        </m.ul>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => `block rounded-xl px-3 py-3 font-medium ${isActive ? 'bg-navy-50 text-navy-900' : 'text-navy-900 hover:bg-navy-50'}`}>
                    {t(item.label)}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-2 border-t border-navy-900/10 p-4">
          <Link to="/contact#enquiry" className="btn btn-primary w-full">{t('header.enquire')}</Link>
          <a href={`tel:${business.phones[0].tel}`} className="btn btn-outline w-full"><Phone className="h-4 w-4" aria-hidden="true" />{t('header.call')} {business.phones[0].display}</a>
        </div>
      </m.div>
    </div>
  )
}
