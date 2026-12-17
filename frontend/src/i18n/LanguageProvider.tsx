import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { languages, messages, type Language, type MessageKeyType } from './messages'

interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: MessageKeyType, values?: Record<string, string | number>) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)
const STORAGE_KEY = 'perumal-associates-language'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en')

  useEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem(STORAGE_KEY)
      const supported = languages.find(({ code }) => code === savedLanguage)
      if (supported) setLanguageState(supported.code)
    } catch (error) {
      console.error('Unable to read the saved language preference.', error)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage)
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLanguage)
    } catch (error) {
      console.error('Unable to save the language preference.', error)
    }
  }, [])

  const t = useCallback((key: MessageKeyType, values: Record<string, string | number> = {}) => {
    const template = messages[language][key]
    return Object.entries(values).reduce(
      (text, [name, value]) => text.replace(`{${name}}`, String(value)),
      template,
    )
  }, [language])

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider.')
  return context
}
