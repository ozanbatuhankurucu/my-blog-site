import type { PulseLocale } from '../locales'
import { enMessages } from './en'
import { trMessages } from './tr'
import { deMessages } from './de'
import { jaMessages } from './ja'
import { koMessages } from './ko'
import { zhHansMessages } from './zh-Hans'
import { zhHantMessages } from './zh-Hant'
import { esMessages } from './es'
import { ptPTMessages } from './pt-PT'
import { itMessages } from './it'
import { plMessages } from './pl'
import { thMessages } from './th'
import { viMessages } from './vi'
import type { PulseMessages } from './types'

const messages: Record<PulseLocale, PulseMessages> = {
  en: enMessages,
  tr: trMessages,
  de: deMessages,
  ja: jaMessages,
  ko: koMessages,
  'zh-Hans': zhHansMessages,
  'zh-Hant': zhHantMessages,
  es: esMessages,
  'pt-PT': ptPTMessages,
  it: itMessages,
  pl: plMessages,
  th: thMessages,
  vi: viMessages,
}

export function getPulseMessages(locale: PulseLocale): PulseMessages {
  return messages[locale]
}

export function assertPulseMessagesComplete(locale: PulseLocale): void {
  const catalog = messages[locale]
  if (!catalog?.landing?.metaTitle || !catalog?.support?.metaTitle || !catalog?.privacy?.metaTitle) {
    throw new Error(`Incomplete Pulse messages for locale: ${locale}`)
  }
}

export type { PulseMessages }
