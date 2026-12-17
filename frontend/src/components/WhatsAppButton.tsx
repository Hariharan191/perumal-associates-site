import { trackEvent } from '../services/analytics'
import { useLanguage } from '../i18n/LanguageProvider'
import { whatsappUrl } from '../services/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'

export function WhatsAppButton({ message, label, className = '' }: { message: string; label?: string; className?: string }) {
  const { t } = useLanguage()
  const displayLabel = label ?? t('cta.whatsapp')
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-whatsapp ${className}`}
      onClick={() => trackEvent('whatsapp_click', { label: displayLabel })}
    >
      <WhatsAppIcon className="h-4.5 w-4.5" />
      {displayLabel}
    </a>
  )
}
