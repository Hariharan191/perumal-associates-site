import { trackEvent } from '../services/analytics'
import { whatsappUrl } from '../services/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'

export function WhatsAppButton({ message, label = 'Chat on WhatsApp', className = '' }: { message: string; label?: string; className?: string }) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-whatsapp ${className}`}
      onClick={() => trackEvent('whatsapp_click', { label })}
    >
      <WhatsAppIcon className="h-4.5 w-4.5" />
      {label}
    </a>
  )
}
