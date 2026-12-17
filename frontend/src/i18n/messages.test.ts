import { describe, expect, it } from 'vitest'
import { languages, messages } from './messages'

describe('language messages', () => {
  it('provides the same message keys in every supported language', () => {
    const englishKeys = Object.keys(messages.en).sort()

    for (const { code } of languages) {
      expect(Object.keys(messages[code]).sort()).toEqual(englishKeys)
    }
  })

  it('keeps interpolation placeholders consistent across languages', () => {
    const keys = Object.keys(messages.en) as (keyof typeof messages.en)[]
    const placeholders = (message: string) => [...message.matchAll(/\{([^}]+)\}/g)].map((match) => match[1]).sort()

    for (const key of keys) {
      const expected = placeholders(messages.en[key])
      for (const { code } of languages) {
        expect(placeholders(messages[code][key])).toEqual(expected)
      }
    }
  })
})
