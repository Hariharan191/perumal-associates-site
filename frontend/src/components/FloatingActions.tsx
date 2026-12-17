import { AnimatePresence, m } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/LanguageProvider'
import { trackEvent } from '../services/analytics'
import { GENERAL_MESSAGE, whatsappUrl } from '../services/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'

/** Floating WhatsApp button (always visible) and back-to-top button (after scrolling). */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false)
  const { t } = useLanguage()
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {showTop && (
          <m.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="grid h-11 w-11 place-items-center rounded-full bg-white text-navy-800 shadow-lift ring-1 ring-navy-900/10 transition hover:bg-navy-800 hover:text-white"
            aria-label={t('action.backToTop')}
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </m.button>
        )}
      </AnimatePresence>
      <a
        href={whatsappUrl(GENERAL_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { label: 'floating' })}
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-lift transition hover:scale-105"
        aria-label={t('action.chatWhatsapp')}
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp/40 [animation-duration:2.5s] motion-reduce:hidden" aria-hidden="true" />
        <WhatsAppIcon className="relative h-7 w-7" />
        <span className="pointer-events-none absolute right-full mr-3 hidden rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow transition group-hover:opacity-100 sm:block">
          {t('action.chatWhatsappShort')}
        </span>
      </a>
    </div>
  )
}
