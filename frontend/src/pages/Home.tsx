import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, BadgeCheck, Calculator, Cloud, Handshake, MapPin, Phone, ShieldCheck, Sun, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import house from '../assets/images/house.webp'
import photo from '../assets/images/photo.webp'
import thawa from '../assets/images/thawa.webp'
import { calculators } from '../calculators/registry'
import { ArticleCard, CalculatorCard, LoanCard } from '../components/Cards'
import { CountUp } from '../components/CountUp'
import { CtaBanner } from '../components/CtaBanner'
import { FaqAccordion } from '../components/FaqAccordion'
import { JourneyIllustrations } from '../components/JourneyIllustrations'
import { ProcessTimeline } from '../components/ProcessTimeline'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Seo } from '../components/Seo'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { organizationSchema } from '../config/schema'
import { business } from '../config/site'
import { articles } from '../data/articles'
import { faqCategories } from '../data/faqs'
import { loans } from '../data/loans'
import { PARTNER_COUNT, partnerGroups } from '../data/partners'
import { useLanguage } from '../i18n/LanguageProvider'
import { GENERAL_MESSAGE } from '../services/whatsapp'

export const WHY_CHOOSE_US = [
  { icon: Users, title: 'One file, many lenders', text: 'Your documents are prepared once and placed with whichever bank or NBFC on our panel fits your case, instead of you restarting at each branch.' },
  { icon: BadgeCheck, title: 'Direct DSA relationships', text: 'We hold authorised DSA codes with each partner, so applications move through official channels and are tracked properly.' },
  { icon: ShieldCheck, title: 'Cover alongside the loan', text: 'Life and health insurance can be arranged in the same conversation, so protection is in place from day one.' },
  { icon: Phone, title: 'Local, reachable, on call', text: 'Based in Hosur and reachable by phone or WhatsApp. No call-centre queue: you speak with the person handling your file.' },
]

export default function Home() {
  const reduce = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const houseParallax = useTransform(scrollYProgress, [0, 1], [0, 34])
  const { t } = useLanguage()
  const allPartners = partnerGroups.flatMap((g) => g.items)
  const featuredFaqs = faqCategories.flatMap((c) => c.items).slice(0, 5)
  const processSteps = [
    { title: t('home.process1Title'), text: t('home.process1Text') },
    { title: t('home.process2Title'), text: t('home.process2Text') },
    { title: t('home.process3Title'), text: t('home.process3Text') },
    { title: t('home.process4Title'), text: t('home.process4Text') },
    { title: t('home.process5Title'), text: t('home.process5Text') },
    { title: t('home.process6Title'), text: t('home.process6Text') },
  ]
  const whyItems = [
    { ...WHY_CHOOSE_US[0], title: t('home.why1Title'), text: t('home.why1Text') },
    { ...WHY_CHOOSE_US[1], title: t('home.why2Title'), text: t('home.why2Text') },
    { ...WHY_CHOOSE_US[2], title: t('home.why3Title'), text: t('home.why3Text') },
    { ...WHY_CHOOSE_US[3], title: t('home.why4Title'), text: t('home.why4Text') },
  ]

  return (
    <>
      <Seo
        title={`${business.name} | ${t('home.titleStart')} ${t('home.titleEnd')}`}
        description={t('home.intro', { business: business.name, count: PARTNER_COUNT })}
        path="/"
        jsonLd={[organizationSchema()]}
      />

      {/* HERO */}
      <section ref={heroRef} className="relative overflow-hidden bg-navy-900 text-white">
        <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="absolute -top-32 right-0 h-[28rem] w-[28rem] rounded-full bg-gold-500/15 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-40 -left-20 h-[26rem] w-[26rem] rounded-full bg-navy-600/50 blur-3xl" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:py-28">
          <m.div data-reveal-item="" className="lg:col-span-7" initial={reduce ? false : { y: 16 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80">
              <MapPin className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" /> {t('home.badge')}
            </p>
            <h1 className="mt-6 text-4xl leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              {t('home.titleStart')} <span className="text-gold-400">{t('home.titleEnd')}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/75">
              {t('home.intro', { business: business.name, count: PARTNER_COUNT })}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact#enquiry" className="btn btn-gold group">{t('home.guidance')} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></Link>
              <WhatsAppButton message={GENERAL_MESSAGE} label={t('home.whatsapp')} />
              <a href={`tel:${business.phones[0].tel}`} className="btn btn-ghost-light"><Phone className="h-4 w-4" aria-hidden="true" />{t('home.call')} {business.phones[0].display}</a>
            </div>
            <p className="mt-8 text-sm text-white/60">{t('home.promise')}</p>
          </m.div>

          <m.div data-reveal-item="" className="relative lg:col-span-5" style={reduce ? undefined : { y: houseParallax }} initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
            <div className="relative rounded-3xl bg-white/5 p-3 ring-1 ring-white/10 backdrop-blur">
              <m.div
                className="pointer-events-none absolute top-8 left-8 z-10 text-white drop-shadow-sm"
                animate={reduce ? undefined : { x: [0, 12, 0], y: [0, -3, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              >
                <Cloud className="h-9 w-9 fill-white/75 stroke-white/90" />
              </m.div>
              <m.div
                className="pointer-events-none absolute top-7 right-8 z-10 text-gold-400 drop-shadow-sm"
                animate={reduce ? undefined : { rotate: [0, 10, 0], scale: [1, 1.06, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              >
                <Sun className="h-11 w-11" />
              </m.div>
              <m.div
                className="pointer-events-none absolute top-16 right-16 z-10 text-white/80 drop-shadow-sm"
                animate={reduce ? undefined : { x: [0, -10, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                aria-hidden="true"
              >
                <Cloud className="h-7 w-7 fill-white/60 stroke-white/80" />
              </m.div>
              <img src={house} alt="Illustration of a family home" width={312} height={171} fetchPriority="high" className="aspect-[312/171] w-full rounded-2xl object-cover" />
              <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white p-4 text-navy-900 shadow-lift sm:-left-8">
                <div className="font-display text-3xl font-semibold"><CountUp to={PARTNER_COUNT} /></div>
                <div className="text-xs text-ink-soft">{t('home.partnerCount')}</div>
              </div>
              <m.div
                className="absolute -top-5 -right-3 hidden items-center gap-2 rounded-full bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-950 shadow-lift sm:flex"
                animate={reduce ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Handshake className="h-4 w-4" aria-hidden="true" /> {t('home.authorisedBadge')}
              </m.div>
            </div>
          </m.div>
        </div>
      </section>

      {/* DSA RIBBON */}
      <section className="border-b border-navy-900/10 bg-white">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-ink-soft">{t('home.ribbon', { bank: business.dsaOf })}</p>
          <img src={thawa} alt={business.dsaOf} width={240} height={39} loading="lazy" className="h-9 w-auto rounded" />
        </div>
      </section>

      {/* DREAM HOME STORY */}
      <section className="section bg-paper">
        <div className="container-x">
          <SectionHeading center kicker={t('home.videoKicker')} title={t('home.videoTitle')} intro={t('home.videoIntro')} />
          <Reveal className="mx-auto max-w-5xl">
            <div className="overflow-hidden rounded-3xl bg-navy-950 shadow-lift ring-1 ring-navy-900/10">
              <video
                className="block h-auto w-full"
                controls
                playsInline
                preload="metadata"
                poster={house}
                aria-label={t('home.videoLabel')}
              >
                <source src="/videos/dream-home-loan-story.mp4" type="video/mp4" />
                {t('home.videoUnsupported')}
              </video>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-white">
        <div className="container-x grid grid-cols-2 gap-px overflow-hidden rounded-b-3xl bg-navy-900/10 lg:grid-cols-4">
          {[
            { v: <CountUp to={PARTNER_COUNT} />, l: t('home.statPartners') },
            { v: <CountUp to={loans.length} />, l: t('home.statLoans') },
            { v: <CountUp to={calculators.length} />, l: t('home.statCalculators') },
            { v: 'Tamil Nadu', l: t('home.statArea') },
          ].map((s, i) => (
            <Reveal key={i} delay={i * 0.05} className="bg-white p-6 text-center sm:p-8">
              <div className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">{s.v}</div>
              <div className="mt-1 text-sm text-ink-soft">{s.l}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LOAN JOURNEYS */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading center kicker={t('home.journeysKicker')} title={t('home.journeysTitle')} intro={t('home.journeysIntro')} />
          <JourneyIllustrations />
        </div>
      </section>

      {/* LOAN PRODUCTS */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading kicker={t('home.productsKicker')} title={t('home.productsTitle')} intro={t('home.productsIntro')} />
            <Reveal className="mb-10 sm:mb-14"><Link to="/loans" className="btn btn-outline">{t('home.allLoans')} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Reveal>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loans.slice(0, 6).map((l, i) => (
              <Reveal key={l.slug} delay={(i % 3) * 0.06}><LoanCard loan={l} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section bg-navy-900 text-white">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading light kicker={t('home.whyKicker')} title={t('home.whyTitle')} intro={t('home.whyIntro')} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {whyItems.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.06} className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-gold-500/50 hover:bg-white/[0.08]">
                <w.icon className="h-7 w-7 text-gold-400 transition-transform group-hover:scale-110" aria-hidden="true" />
                <h3 className="mt-4 text-xl text-white">{w.title}</h3>
                <p className="mt-2 text-sm text-white/70">{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section">
        <div className="container-x">
          <SectionHeading center kicker={t('home.processKicker')} title={t('home.processTitle')} intro={t('home.processIntro')} />
          <ProcessTimeline steps={processSteps} />
        </div>
      </section>

      {/* CALCULATORS */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading kicker={t('home.toolsKicker')} title={t('home.toolsTitle')} intro={t('home.toolsIntro')} />
            <Reveal className="mb-10 sm:mb-14"><Link to="/tools" className="btn btn-outline"><Calculator className="h-4 w-4" aria-hidden="true" />{t('home.allCalculators', { count: calculators.length })}</Link></Reveal>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {['home-loan-emi-calculator', 'loan-eligibility-calculator', 'loan-prepayment-calculator', 'stamp-duty-registration-calculator'].map((slug, i) => {
              const c = calculators.find((x) => x.slug === slug)!
              return <Reveal key={slug} delay={i * 0.05}><CalculatorCard calc={c} /></Reveal>
            })}
          </div>
        </div>
      </section>

      {/* ABOUT / FOUNDER */}
      <section className="section overflow-x-clip">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 -rotate-3 rounded-3xl bg-gold-500/20" aria-hidden="true" />
            <figure className="relative overflow-hidden rounded-3xl bg-white p-3 shadow-lift">
              <img src={photo} alt={business.founder} width={150} height={183} loading="lazy" className="aspect-[150/183] w-full rounded-2xl object-cover" />
              <figcaption className="p-4 text-center">
                <div className="font-display text-lg font-semibold text-navy-900">{business.founder}</div>
                <div className="text-sm text-ink-soft">{business.founderTitle}</div>
              </figcaption>
            </figure>
          </Reveal>
          <div>
            <SectionHeading kicker={t('home.aboutKicker')} title={t('home.aboutTitle')} intro={t('home.aboutIntro', { founder: business.founder, business: business.name, bank: business.dsaOf })} />
            <Reveal className="-mt-6 flex flex-wrap gap-3">
              <Link to="/about" className="btn btn-primary">{t('home.readStory')} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link to="/partners" className="btn btn-outline">{t('home.lenderPartners')}</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PARTNER MARQUEE */}
      <section className="overflow-hidden border-y border-navy-900/10 bg-white py-10" aria-label={t('home.lenderPartners')}>
        <p className="container-x mb-6 text-center text-sm font-medium text-ink-soft">{t('home.partnerPanel', { count: PARTNER_COUNT })}</p>
        <div className="relative [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <m.ul className="flex w-max gap-3" animate={reduce ? undefined : { x: ['0%', '-50%'] }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}>
            {[...allPartners, ...allPartners].map((p, i) => (
              <li key={i} aria-hidden={i >= allPartners.length} className="rounded-full border border-navy-900/10 bg-paper px-4 py-2 text-sm font-medium whitespace-nowrap text-navy-800">{p}</li>
            ))}
          </m.ul>
        </div>
      </section>

      {/* RESOURCES */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading kicker={t('home.resourcesKicker')} title={t('home.resourcesTitle')} />
            <Reveal className="mb-10 sm:mb-14"><Link to="/resources" className="btn btn-outline">{t('home.allArticles')} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Reveal>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((a, i) => <Reveal key={a.slug} delay={i * 0.06}><ArticleCard article={a} /></Reveal>)}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading kicker={t('home.faqKicker')} title={t('home.faqTitle')} />
            <Link to="/faqs" className="btn btn-outline -mt-4">{t('home.seeFaqs')}</Link>
          </div>
          <Reveal className="lg:col-span-8"><FaqAccordion items={featuredFaqs} /></Reveal>
        </div>
      </section>

      <div className="pt-16 sm:pt-20">
        <CtaBanner
          title={t('home.ctaTitle')}
          text={t('home.ctaText', { founder: business.founder })}
        />
      </div>
    </>
  )
}
