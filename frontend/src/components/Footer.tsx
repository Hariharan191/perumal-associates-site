import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import thawa from '../assets/images/thawa.webp'
import { calculators } from '../calculators/registry'
import { business, fullAddress } from '../config/site'
import { loans } from '../data/loans'
import { useLanguage } from '../i18n/LanguageProvider'
import { Brand } from './Header'

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Brand light />
          <p className="mt-5 max-w-sm text-sm">
            {t('footer.description', { business: business.name, area: business.serviceArea })}
          </p>
          <div className="mt-6 inline-flex items-center gap-3 rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
            <img src={thawa} alt={business.dsaOf} width={168} height={28} loading="lazy" className="h-7 w-auto rounded" />
          </div>
          <p className="mt-3 text-xs text-white/50">{t('footer.authorised', { bank: business.dsaOf })}</p>
        </div>

        <FooterCol title={t('footer.loanProducts')} className="lg:col-span-3">
          {loans.map((l) => (
            <li key={l.slug}><Link to={`/loans/${l.slug}`} className="hover:text-gold-400">{l.name}</Link></li>
          ))}
        </FooterCol>

        <FooterCol title={t('footer.companyTools')} className="lg:col-span-2">
          <li><Link to="/about" className="hover:text-gold-400">{t('footer.about')}</Link></li>
          <li><Link to="/services" className="hover:text-gold-400">{t('footer.services')}</Link></li>
          <li><Link to="/partners" className="hover:text-gold-400">{t('footer.partners')}</Link></li>
          <li><Link to="/resources" className="hover:text-gold-400">{t('footer.resources')}</Link></li>
          <li><Link to="/faqs" className="hover:text-gold-400">{t('footer.faqs')}</Link></li>
          <li><Link to="/tools" className="hover:text-gold-400">{t('footer.calculators', { count: calculators.length })}</Link></li>
          <li><Link to="/contact" className="hover:text-gold-400">{t('footer.contact')}</Link></li>
        </FooterCol>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-white uppercase">{t('footer.getInTouch')}</h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <span>{business.phones.map((p, i) => (<span key={p.tel}>{i > 0 && ' · '}<a href={`tel:${p.tel}`} className="hover:text-white">{p.display}</a></span>))}</span>
            </li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" /><a href={`mailto:${business.email}`} className="break-all hover:text-white">{business.email}</a></li>
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" /><address className="not-italic">{fullAddress}</address></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />{business.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {business.name}. {t('footer.rights')}</p>
          <p className="max-w-2xl md:text-right">
            {t('footer.disclaimer')}{' '}
            <Link to="/disclaimer" className="underline hover:text-white">{t('footer.disclaimerLink')}</Link> · <Link to="/privacy-policy" className="underline hover:text-white">{t('footer.privacy')}</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, children, className = '' }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-white uppercase">{title}</h2>
      <ul className="mt-5 space-y-2.5 text-sm">{children}</ul>
    </div>
  )
}
