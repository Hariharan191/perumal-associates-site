import { Phone } from 'lucide-react'
import { business } from '../config/site'
import { GENERAL_MESSAGE } from '../services/whatsapp'
import { useLanguage } from '../i18n/LanguageProvider'
import { EnquireButton } from './EnquireButton'
import { Reveal } from './Reveal'
import { WhatsAppButton } from './WhatsAppButton'

export function CtaBanner({ title = 'Ready to talk about your loan?', text = `Speak with ${business.founder} directly. Call, WhatsApp or send an enquiry and we will get back to you.`, loanType, whatsappMessage = GENERAL_MESSAGE }: { title?: string; text?: string; loanType?: string; whatsappMessage?: string }) {
  const { t } = useLanguage()
  return (
    <section className="section pt-0">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy-800 px-6 py-12 text-white sm:px-12 sm:py-14">
            <div className="bg-grid absolute inset-0 opacity-50" aria-hidden="true" />
            <div className="absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-gold-500/20 blur-3xl" aria-hidden="true" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-3xl text-white sm:text-4xl">{title}</h2>
                <p className="mt-3 text-white/75">{text}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <EnquireButton loanType={loanType} label={t('header.enquire')} variant="gold" />
                <WhatsAppButton message={whatsappMessage} label="WhatsApp" />
                <a href={`tel:${business.phones[0].tel}`} className="btn btn-ghost-light">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {business.phones[0].display}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
