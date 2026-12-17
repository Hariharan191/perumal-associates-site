import { config } from '../config/site'

/** Builds a WhatsApp Click-to-Chat URL with a prefilled message. */
export function whatsappUrl(message: string, number: string = config.whatsappNumber): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function productMessage(product: string): string {
  return `Hello, I am interested in ${product} services. I would like to know more about eligibility, interest rates and the application process.`
}

export const GENERAL_MESSAGE =
  'Hello Perumal Associates, I would like to know more about your loan services.'
