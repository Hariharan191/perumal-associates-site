import { m, useReducedMotion } from 'framer-motion'
import { ArrowRight, BadgeCheck, Calculator, Handshake, MapPin, Phone, ShieldCheck, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import house from '../assets/images/house.webp'
import photo from '../assets/images/photo.webp'
import thawa from '../assets/images/thawa.webp'
import { calculators } from '../calculators/registry'
import { ArticleCard, CalculatorCard, LoanCard } from '../components/Cards'
import { CountUp } from '../components/CountUp'
import { CtaBanner } from '../components/CtaBanner'
import { FaqAccordion } from '../components/FaqAccordion'
import { ProcessTimeline } from '../components/ProcessTimeline'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Seo } from '../components/Seo'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { organizationSchema } from '../config/schema'
import { business } from '../config/site'
import { articles } from '../data/articles'
import { faqCategories } from '../data/faqs'
import { LOAN_PROCESS, loans } from '../data/loans'
import { PARTNER_COUNT, partnerGroups } from '../data/partners'
import { GENERAL_MESSAGE } from '../services/whatsapp'

export const WHY_CHOOSE_US = [
  { icon: Users, title: 'One file, many lenders', text: 'Your documents are prepared once and placed with whichever bank or NBFC on our panel fits your case, instead of you restarting at each branch.' },
  { icon: BadgeCheck, title: 'Direct DSA relationships', text: 'We hold authorised DSA codes with each partner, so applications move through official channels and are tracked properly.' },
  { icon: ShieldCheck, title: 'Cover alongside the loan', text: 'Life and health insurance can be arranged in the same conversation, so protection is in place from day one.' },
  { icon: Phone, title: 'Local, reachable, on call', text: 'Based in Hosur and reachable by phone or WhatsApp. No call-centre queue: you speak with the person handling your file.' },
]

export default function Home() {
  const reduce = useReducedMotion()
  const allPartners = partnerGroups.flatMap((g) => g.items)
  const featuredFaqs = faqCategories.flatMap((c) => c.items).slice(0, 5)

  return (
    <>
      <Seo
        title={`${business.name} | Home, Mortgage & Business Loans in Hosur, Tamil Nadu`}
        description={`${business.name} arranges home, mortgage, business and personal loans across Tamil Nadu through a panel of ${PARTNER_COUNT} banks and finance companies. Authorised DSA for ${business.dsaOf}.`}
        path="/"
        jsonLd={[organizationSchema()]}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="absolute -top-32 right-0 h-[28rem] w-[28rem] rounded-full bg-gold-500/15 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-40 -left-20 h-[26rem] w-[26rem] rounded-full bg-navy-600/50 blur-3xl" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:py-28">
          <m.div className="lg:col-span-7" initial={reduce ? false : { y: 16 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80">
              <MapPin className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" /> Hosur · Serving all of Tamil Nadu
            </p>
            <h1 className="mt-6 text-4xl leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              A home loan should feel like <span className="text-gold-400">coming home.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/75">
              {business.name} arranges home, business, personal and car loans across Tamil Nadu, with insurance and health insurance cover alongside, backed by a panel of {PARTNER_COUNT} banks and finance companies.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact#enquiry" className="btn btn-gold group">Get free guidance <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></Link>
              <WhatsAppButton message={GENERAL_MESSAGE} />
              <a href={`tel:${business.phones[0].tel}`} className="btn btn-ghost-light"><Phone className="h-4 w-4" aria-hidden="true" />Call {business.phones[0].display}</a>
            </div>
            <p className="mt-8 text-sm text-white/60">Every file is matched to the lender that fits it, not the other way around.</p>
          </m.div>

          <m.div className="relative lg:col-span-5" initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
            <div className="relative rounded-3xl bg-white/5 p-3 ring-1 ring-white/10 backdrop-blur">
              <img src={house} alt="Illustration of a family home" width={312} height={171} fetchPriority="high" className="aspect-[312/171] w-full rounded-2xl object-cover" />
              <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white p-4 text-navy-900 shadow-lift sm:-left-8">
                <div className="font-display text-3xl font-semibold"><CountUp to={PARTNER_COUNT} /></div>
                <div className="text-xs text-ink-soft">partner banks &amp; NBFCs</div>
              </div>
              <m.div
                className="absolute -top-5 -right-3 hidden items-center gap-2 rounded-full bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-950 shadow-lift sm:flex"
                animate={reduce ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Handshake className="h-4 w-4" aria-hidden="true" /> Authorised DSA
              </m.div>
            </div>
          </m.div>
        </div>
      </section>

      {/* DSA RIBBON */}
      <section className="border-b border-navy-900/10 bg-white">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-ink-soft">Authorised DSA in partnership with <strong className="text-navy-900">{business.dsaOf}</strong></p>
          <img src={thawa} alt={business.dsaOf} width={240} height={39} loading="lazy" className="h-9 w-auto rounded" />
        </div>
      </section>

      {/* STATS */}
      <section className="bg-white">
        <div className="container-x grid grid-cols-2 gap-px overflow-hidden rounded-b-3xl bg-navy-900/10 lg:grid-cols-4">
          {[
            { v: <CountUp to={PARTNER_COUNT} />, l: 'Partner banks & NBFCs' },
            { v: <CountUp to={loans.length} />, l: 'Loan products explained' },
            { v: <CountUp to={calculators.length} />, l: 'Free financial calculators' },
            { v: 'Tamil Nadu', l: 'Service area, all districts' },
          ].map((s, i) => (
            <Reveal key={i} delay={i * 0.05} className="bg-white p-6 text-center sm:p-8">
              <div className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">{s.v}</div>
              <div className="mt-1 text-sm text-ink-soft">{s.l}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LOAN PRODUCTS */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading kicker="What we arrange" title="One consultation, the whole loan market." intro="Home, mortgage, business and personal loans, each placed with the lender on our panel best suited to your case." />
            <Reveal className="mb-10 sm:mb-14"><Link to="/loans" className="btn btn-outline">All loan products <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Reveal>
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
            <SectionHeading light kicker="Why clients choose us" title="What working with us looks like." intro="A local team with a wide panel, so you get choice without the running around." />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {WHY_CHOOSE_US.map((w, i) => (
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
          <SectionHeading center kicker="How it works" title="From first call to disbursal." intro="A clear process, with us following up with the lender on your behalf at every step." />
          <ProcessTimeline steps={LOAN_PROCESS} />
        </div>
      </section>

      {/* CALCULATORS */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading kicker="Financial tools" title="Plan your loan with confidence." intro="Free calculators for EMI, eligibility, prepayment, balance transfer and stamp duty, with instant results and charts." />
            <Reveal className="mb-10 sm:mb-14"><Link to="/tools" className="btn btn-outline"><Calculator className="h-4 w-4" aria-hidden="true" />All {calculators.length} calculators</Link></Reveal>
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
      <section className="section">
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
            <SectionHeading kicker="About" title="A local team, a wide panel." intro={`${business.founder} leads ${business.name}, a unit of Home Loans based in Hosur, serving families and businesses across Tamil Nadu as an authorised DSA for ${business.dsaOf}.`} />
            <Reveal className="-mt-6 flex flex-wrap gap-3">
              <Link to="/about" className="btn btn-primary">Read our story <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link to="/partners" className="btn btn-outline">Our lender partners</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PARTNER MARQUEE */}
      <section className="overflow-hidden border-y border-navy-900/10 bg-white py-10" aria-label="Our lender partners">
        <p className="container-x mb-6 text-center text-sm font-medium text-ink-soft">A panel of {PARTNER_COUNT} banks, housing finance companies and NBFCs</p>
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
            <SectionHeading kicker="Knowledge centre" title="Guides to borrow the right way." />
            <Reveal className="mb-10 sm:mb-14"><Link to="/resources" className="btn btn-outline">All articles <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Reveal>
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
            <SectionHeading kicker="FAQs" title="Questions we hear often." />
            <Link to="/faqs" className="btn btn-outline -mt-4">See all FAQs</Link>
          </div>
          <Reveal className="lg:col-span-8"><FaqAccordion items={featuredFaqs} /></Reveal>
        </div>
      </section>

      <div className="pt-16 sm:pt-20"><CtaBanner /></div>
    </>
  )
}
