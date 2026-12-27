import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { SITE_URL } from '../constants'
import {
  getPulseAppPath,
  getPulseImageDir,
  getPulseLanguageAlternates,
  isPulseLocale,
  isPulseRetiredLocale,
  negotiatePulseLocale,
  normalizePulseLocale,
  PULSE_LOCALES,
  PULSE_LOCALE_CONFIG,
  PULSE_RETIRED_LOCALES,
  PULSE_RTL_LOCALES,
} from './locales'
import { assertPulseMessagesComplete, getPulseMessages } from './messages'

const PAGES = ['', 'support', 'privacy'] as const

const SUPPORT_SECTIONS = [
  'gettingStarted',
  'accounts',
  'cloudSync',
  'migration',
  'notifications',
  'pomodoroPro',
  'purchases',
  'focusProtection',
  'accountPrivacy',
] as const

const EXPECTED_LOCALE_COUNT = 13
const EXPECTED_ROUTE_COUNT = EXPECTED_LOCALE_COUNT * PAGES.length

describe('Pulse locales', () => {
  it(`supports exactly ${EXPECTED_LOCALE_COUNT} locales matching iOS 1.25`, () => {
    assert.deepEqual(
      [...PULSE_LOCALES],
      ['en', 'tr', 'de', 'ja', 'ko', 'zh-Hans', 'zh-Hant', 'es', 'pt-PT', 'it', 'pl', 'th', 'vi']
    )
    assert.equal(PULSE_LOCALES.length, EXPECTED_LOCALE_COUNT)
  })

  it('keeps no RTL locales in the supported set', () => {
    assert.equal(PULSE_RTL_LOCALES.size, 0)
    assert.equal(PULSE_LOCALE_CONFIG.en.dir, 'ltr')
  })

  it('keeps English unprefixed and other locales prefixed', () => {
    assert.equal(getPulseAppPath('en'), '/pomodoro-work-study-timer')
    assert.equal(getPulseAppPath('tr', 'support'), '/tr/pomodoro-work-study-timer/support')
    assert.equal(getPulseAppPath('de', 'privacy'), '/de/pomodoro-work-study-timer/privacy')
    assert.equal(getPulseAppPath('ja', 'support'), '/ja/pomodoro-work-study-timer/support')
    assert.equal(getPulseAppPath('ko'), '/ko/pomodoro-work-study-timer')
    assert.equal(getPulseAppPath('zh-Hans'), '/zh-Hans/pomodoro-work-study-timer')
    assert.equal(getPulseAppPath('zh-Hant', 'privacy'), '/zh-Hant/pomodoro-work-study-timer/privacy')
    assert.equal(getPulseAppPath('es', 'privacy'), '/es/pomodoro-work-study-timer/privacy')
    assert.equal(getPulseAppPath('pt-PT', 'support'), '/pt-PT/pomodoro-work-study-timer/support')
    assert.equal(getPulseAppPath('it'), '/it/pomodoro-work-study-timer')
    assert.equal(getPulseAppPath('pl', 'privacy'), '/pl/pomodoro-work-study-timer/privacy')
    assert.equal(getPulseAppPath('th', 'support'), '/th/pomodoro-work-study-timer/support')
    assert.equal(getPulseAppPath('vi', 'privacy'), '/vi/pomodoro-work-study-timer/privacy')
  })

  it(`resolves all ${EXPECTED_ROUTE_COUNT} page/locale route combinations`, () => {
    const paths = new Set<string>()

    for (const locale of PULSE_LOCALES) {
      for (const suffix of PAGES) {
        const path = getPulseAppPath(locale, suffix)
        assert.ok(path.includes('pomodoro-work-study-timer'))
        assert.equal(paths.has(path), false, `duplicate path: ${path}`)
        paths.add(path)
      }
    }

    assert.equal(paths.size, EXPECTED_ROUTE_COUNT)
  })

  it('builds hreflang alternates for every locale plus x-default', () => {
    for (const suffix of PAGES) {
      const alternates = getPulseLanguageAlternates(suffix)
      assert.equal(alternates['x-default'], `${SITE_URL}${getPulseAppPath('en', suffix)}`)
      assert.equal(alternates['en-GB'], `${SITE_URL}${getPulseAppPath('en', suffix)}`)

      for (const locale of PULSE_LOCALES) {
        const tag = PULSE_LOCALE_CONFIG[locale].languageTag
        assert.equal(alternates[tag], `${SITE_URL}${getPulseAppPath(locale, suffix)}`)
      }

      assert.equal(alternates.es, `${SITE_URL}${getPulseAppPath('es', suffix)}`)
      assert.equal(alternates['pt-PT'], `${SITE_URL}${getPulseAppPath('pt-PT', suffix)}`)
      assert.equal(Object.keys(alternates).length, EXPECTED_LOCALE_COUNT + 1)
      assert.equal(Object.keys(alternates).includes('fr-FR'), false)
      assert.equal(Object.keys(alternates).includes('ar'), false)
    }
  })

  it('falls back screenshot assets to English when locale-specific images are missing', () => {
    assert.equal(getPulseImageDir('en'), '/images/pulse-pomodoro')
    assert.equal(getPulseImageDir('tr'), '/images/pulse-pomodoro/tr')
    assert.equal(getPulseImageDir('ja'), '/images/pulse-pomodoro')
    assert.equal(getPulseImageDir('de'), '/images/pulse-pomodoro')
    assert.equal(getPulseImageDir('ko'), '/images/pulse-pomodoro')
    assert.equal(getPulseImageDir('th'), '/images/pulse-pomodoro')
  })

  it('keeps the six iOS 1.25 languages out of the retired redirect list', () => {
    for (const locale of ['es', 'pt-PT', 'it', 'pl', 'th', 'vi']) {
      assert.equal(isPulseLocale(locale), true, locale)
      assert.equal(isPulseRetiredLocale(locale), false, locale)
    }
    for (const locale of PULSE_LOCALES) {
      assert.equal(isPulseRetiredLocale(locale), false, locale)
    }
  })

  it('normalizes and negotiates locales with graceful English fallback', () => {
    assert.equal(isPulseLocale('ja'), true)
    assert.equal(isPulseLocale('zh-Hant'), true)
    assert.equal(isPulseLocale('fr'), false)
    assert.equal(isPulseLocale('ar'), false)
    assert.equal(isPulseRetiredLocale('fr'), true)
    assert.equal(isPulseRetiredLocale('tr'), false)
    assert.ok(PULSE_RETIRED_LOCALES.includes('fr'))
    assert.equal(normalizePulseLocale('en-GB'), 'en')
    assert.equal(normalizePulseLocale('en-US'), 'en')
    assert.equal(normalizePulseLocale('zh-CN'), 'zh-Hans')
    assert.equal(normalizePulseLocale('zh-TW'), 'zh-Hant')
    assert.equal(normalizePulseLocale('zh-HK'), 'zh-Hant')
    assert.equal(normalizePulseLocale('de-DE'), 'de')
    assert.equal(normalizePulseLocale('tr-TR'), 'tr')
    assert.equal(normalizePulseLocale('ja-JP'), 'ja')
    assert.equal(normalizePulseLocale('ko-KR'), 'ko')
    assert.equal(normalizePulseLocale('es-ES'), 'es')
    assert.equal(normalizePulseLocale('es-MX'), 'es')
    assert.equal(normalizePulseLocale('es-419'), 'es')
    assert.equal(normalizePulseLocale('pt'), 'pt-PT')
    assert.equal(normalizePulseLocale('pt-PT'), 'pt-PT')
    assert.equal(normalizePulseLocale('pt-BR'), 'pt-PT')
    assert.equal(normalizePulseLocale('it-IT'), 'it')
    assert.equal(normalizePulseLocale('pl-PL'), 'pl')
    assert.equal(normalizePulseLocale('th-TH'), 'th')
    assert.equal(normalizePulseLocale('vi-VN'), 'vi')
    assert.equal(normalizePulseLocale('fr'), null)
    assert.equal(normalizePulseLocale('xx'), null)
    assert.equal(negotiatePulseLocale('de-DE,de;q=0.9,en;q=0.8'), 'de')
    assert.equal(negotiatePulseLocale('fr-FR,fr;q=0.9,en;q=0.8'), 'en')
    assert.equal(negotiatePulseLocale('ja-JP,ja;q=0.9'), 'ja')
    assert.equal(negotiatePulseLocale('es-AR,es;q=0.9,en;q=0.8'), 'es')
    assert.equal(negotiatePulseLocale('vi-VN,vi;q=0.9'), 'vi')
    assert.equal(negotiatePulseLocale('xx-YY'), 'en')
    assert.equal(negotiatePulseLocale(null), 'en')
  })
})

describe('Pulse message catalogs', () => {
  it(`provides complete catalogs for all ${EXPECTED_LOCALE_COUNT} locales and three pages`, () => {
    for (const locale of PULSE_LOCALES) {
      assertPulseMessagesComplete(locale)
      const messages = getPulseMessages(locale)

      assert.ok(messages.languageLabel.length > 0)
      assert.ok(messages.landing.metaTitle.length > 0)
      assert.ok(messages.landing.availabilityLine.length > 0)
      assert.ok(messages.support.metaTitle.length > 0)
      assert.ok(messages.privacy.metaTitle.length > 0)
      assert.equal(messages.landing.featureShowcases.length, 3)
      assert.equal(messages.landing.native.features.length, 4)
      assert.equal(messages.landing.history.items.length, 5)
      assert.match(messages.landing.stats.languagesValue, /13/)
      assert.ok(messages.privacy.lastUpdated.length > 0)
      assert.ok(messages.privacy.summary.body.length > 0)
      assert.ok(messages.privacy.localData.migrationSafety.length > 0)
      assert.ok(messages.privacy.accountAndSync.items.length >= 3)
      assert.ok(messages.privacy.retention.items.length >= 5)
      assert.ok(messages.privacy.analytics.introBeforeLink.length > 0)
      assert.ok(messages.privacy.analytics.introAfterLink.length > 0)
      assert.ok(messages.privacy.onboarding.title.length > 0)
      assert.ok(messages.privacy.onboarding.body.length > 0)
      assert.ok(messages.privacy.advertising.title.length > 0)
      assert.ok(messages.privacy.advertising.intro.length > 0)
      assert.equal(messages.privacy.advertising.items.length, 5)
      assert.ok(messages.privacy.appleAdsAttribution.title.length > 0)
      assert.ok(messages.privacy.appleAdsAttribution.intro.length > 0)
      assert.equal(messages.privacy.appleAdsAttribution.items.length, 6)
      assert.ok(messages.privacy.appleAdsAttribution.learnMore.length > 0)
      assert.ok(messages.privacy.appleAdsAttribution.revenueCatLinkLabel.length > 0)
      assert.ok(messages.privacy.appleAdsAttribution.appleLinkLabel.length > 0)
      assert.ok(messages.privacy.advertising.googleLinkLabel.length > 0)
      assert.ok(messages.privacy.advertising.metaLinkLabel.length > 0)
      assert.ok(messages.privacy.advertising.tiktokLinkLabel.length > 0)
      assert.equal(messages.privacy.whatWeDoNotDo.items.length, 5)
      assert.ok(messages.privacy.processors.bodyBeforeSupabase.length > 0)
      assert.ok(messages.privacy.processors.bodyAfterSupabase.length > 0)
      assert.ok(messages.privacy.processors.orWord.length > 0)
      assert.ok(messages.privacy.processors.bodyAfterProviders.length > 0)
      assert.ok(messages.privacy.processors.bodyAfterRevenueCat.length > 0)
      assert.ok(messages.privacy.purchases.title.length > 0)
      assert.ok(messages.privacy.purchases.bodyBeforeRevenueCat.length > 0)
      assert.ok(messages.privacy.purchases.bodyAfterRevenueCat.length > 0)
      assert.ok(messages.privacy.focusProtection.title.length > 0)
      assert.ok(messages.privacy.focusProtection.body.length > 0)
      assert.ok(messages.privacy.privacyRights.title.length > 0)
      assert.ok(messages.privacy.privacyRights.intro.length > 0)
      assert.ok(messages.privacy.privacyRights.items.length >= 5)
      assert.ok(messages.privacy.privacyRights.closing.length > 0)

      for (const sectionKey of SUPPORT_SECTIONS) {
        const section = messages.support[sectionKey]
        assert.ok(section.title.length > 0, `${locale} support.${sectionKey}.title`)
        assert.ok(section.items.length >= 3, `${locale} support.${sectionKey}.items`)
        for (const item of section.items) {
          assert.ok(item.question.length > 0)
          assert.ok(item.answer.length > 0)
        }
      }

      assert.equal(messages.support.gettingStarted.items.length, 6)
      assert.equal(messages.support.notifications.items.length, 3)
      assert.equal(messages.support.pomodoroPro.items.length, 7)
      assert.equal(messages.support.purchases.items.length, 6)
      assert.ok(messages.support.privacyPolicyLink.length > 0)
    }
  })

  it('keeps account, sync, TelemetryDeck, mandatory Pro, trial, advertising, and deletion disclosures', () => {
    for (const locale of PULSE_LOCALES) {
      const privacy = getPulseMessages(locale).privacy
      const support = getPulseMessages(locale).support
      assert.match(privacy.analytics.identifier, /TelemetryDeck/)
      assert.match(privacy.summary.body, /Apple|Google|Supabase|TelemetryDeck|RevenueCat/i)
      assert.match(privacy.summary.body, /RevenueCat|Focus Protection|Pomodoro Pro/i)
      assert.match(privacy.summary.body, /1\.17/)
      assert.match(
        privacy.advertising.intro + privacy.advertising.items.map((item) => item.body).join(' '),
        /Firebase|Meta|TikTok|Google Analytics|SKAdNetwork|메타|틱톡/i
      )
      assert.match(
        privacy.purchases.bodyBeforeRevenueCat,
        /Lifetime|Limited Annual|Limited-Annual|期間限定|한정|限时|限時|Sınırlı Yıllık|Lebenszeit|買い切り|De por vida|Vitalício|A vita|Na zawsze|ตลอดชีพ|Trọn đời/i
      )
      assert.ok(privacy.contact.body.length > 0)
      assert.ok(privacy.children.body.length > 0)
      assert.ok(privacy.export.body.length > 0)
      assert.ok(privacy.onboarding.body.length > 0)
      assert.match(privacy.privacyRights.title, /GDPR|KVKK|DSGVO|RGPD|RODO|개인정보|隐私|隱私|プライバシー|Gizlilik|Datenschutz/i)
      assert.match(privacy.focusProtection.body, /Screen Time|Bildschirmzeit|スクリーンタイム|스크린 타임|屏幕使用时间|螢幕使用時間|Ekran Süresi|Tiempo de uso|Tempo de ecrã|Tempo di utilizzo|Czas przed ekranem|เวลาหน้าจอ|Thời gian sử dụng/i)
      assert.ok(support.pomodoroPro.items.length >= 7, `missing Pomodoro Pro FAQ in ${locale}`)
      assert.ok(support.purchases.items.length >= 6, `missing purchases FAQ in ${locale}`)
      assert.ok(support.focusProtection.items.length >= 3, `missing Focus Protection FAQ in ${locale}`)
      assert.ok(
        support.pomodoroPro.items.some((item) =>
          /1\.17|subscription|Abonnement|abonelik|サブスクリプション|구독|订阅|訂閱|suscripción|assinatura|abbonamento|subskrypcj|การสมัครรับ|gói đăng ký/i.test(
            `${item.question} ${item.answer}`
          )
        ),
        `missing mandatory subscription guidance in ${locale}`
      )
      assert.ok(
        support.pomodoroPro.items.some((item) =>
          /Lifetime|Limited Annual|Limited-Annual|期間限定年間|한정 연간|限时年|限時年|Sınırlı Yıllık|Lebenszeit|De por vida|Vitalício|A vita|Na zawsze|ตลอดชีพ|Trọn đời/i.test(
            `${item.question} ${item.answer}`
          )
        ),
        `missing Lifetime or Limited Annual retention guidance in ${locale}`
      )
      assert.ok(
        support.pomodoroPro.items.some((item) =>
          /free trial|ücretsiz deneme|kostenlose Testphase|kostenlose Testversion|無料トライアル|무료 체험|免费试用|免費試用|prueba gratuita|avaliação gratuita|período experimental gratuito|prova gratuita|okres próbny|ทดลองใช้ฟรี|dùng thử miễn phí|3-day|3.?g[uü]n|3.?Tage|3.?日|3.?일|3.?天|3 días|3 dias|3 giorni|3 dni|3 วัน|3 ngày/i.test(
            `${item.question} ${item.answer}`
          )
        ),
        `missing free trial guidance in ${locale}`
      )
      assert.ok(
        support.purchases.items.some((item) =>
          /support\.apple\.com\/en-us\/118428|reportaproblem\.apple\.com/i.test(`${item.question} ${item.answer}`)
        ),
        `missing Apple subscription or refund link in ${locale}`
      )
      assert.ok(
        support.accountPrivacy.items.some((item) => {
          const text = `${item.question} ${item.answer}`
          return /Delete account|Hesabı sil|Konto löschen|アカウントを削除|계정 삭제|删除账户|删除帐户|刪除帳戶|刪除帳號|Delete Account|Eliminar cuenta|Apagar conta|Elimina account|Usuń konto|ลบบัญชี|Xóa tài khoản/i.test(
            text
          )
        }),
        `missing deletion guidance in ${locale}`
      )
      assert.equal(
        /(?<!not an )optional upgrade|(?<!kein )optionales Upgrade|ücretsiz s[uü]r[uü]m|Free includes the Focus|Keep Tracking|7-day free trial|7.?g[uü]nl[uü]k deneme|dismissible paywall/i.test(
          JSON.stringify(support)
        ),
        false,
        `obsolete freemium or trial copy remains in ${locale}`
      )
    }
  })

  it('does not leave obvious untranslated English placeholders in non-English catalogs', () => {
    const englishLandingTitle = getPulseMessages('en').landing.metaTitle
    const englishPrivacySummary = getPulseMessages('en').privacy.summary.body

    for (const locale of PULSE_LOCALES) {
      if (locale === 'en') {
        continue
      }

      const title = getPulseMessages(locale).landing.metaTitle
      assert.notEqual(title, englishLandingTitle, `landing title still English for ${locale}`)
      assert.notEqual(
        getPulseMessages(locale).privacy.summary.body,
        englishPrivacySummary,
        `privacy summary still English for ${locale}`
      )
    }
  })

  it('avoids outdated local-only, freemium, and 48-language claims', () => {
    for (const locale of PULSE_LOCALES) {
      const landing = getPulseMessages(locale).landing
      const privacy = getPulseMessages(locale).privacy
      const support = getPulseMessages(locale).support
      const banned =
        /No sign-in|No cloud sync|No accounts(?![\s\S]*sync)|Keine Anmeldung|Pas de synchronisation cloud|无云同步|クラウド同期なし|サインイン不要|48 languages|48 dil|48 Sprachen|48言語|48개 언어|48 种语言|48 種語言|No advertising networks|Keine Werbenetzwerke|Reklam ağı yok|Keep Tracking/i

      for (const item of landing.privacy.items) {
        assert.equal(banned.test(item), false, `outdated landing privacy claim in ${locale}: ${item}`)
      }
      assert.equal(banned.test(landing.privacy.description), false, `outdated landing privacy copy in ${locale}`)
      assert.equal(banned.test(landing.stats.languagesValue), false, `outdated language count in ${locale}`)
      assert.equal(banned.test(landing.demo.caption), false, `outdated demo caption in ${locale}`)
      assert.equal(
        /No account or sign-in|does not require an account|Kein Konto oder|Aucun compte/i.test(privacy.summary.body),
        false,
        `outdated privacy summary in ${locale}`
      )
      assert.ok(
        privacy.whatWeDoNotDo.items.every(
          (item) => !/No account or sign-in|Kein Konto oder|Aucun compte|No advertising networks/i.test(item)
        )
      )
      assert.equal(
        /Motivation reminders|Motivasyon hatırlat|Motivationserinnerungen|モチベーション通知|동기 부여 알림|激励提醒|激勵提醒/i.test(
          JSON.stringify(support.notifications)
        ),
        false,
        `outdated motivation reminder copy in ${locale}`
      )
      assert.equal(
        /What is free versus|ücretsiz ile Pomodoro Pro|Free includes the Focus|dismissible|7-day free trial|7.?Tage.*Test/i.test(
          JSON.stringify(support.pomodoroPro)
        ),
        false,
        `obsolete optional Pro or 7-day trial copy in ${locale}`
      )
    }
  })
})

function collectCatalogShape(value: unknown, path: string, shape: Map<string, string>) {
  if (typeof value === 'string') {
    shape.set(path, 'string')
    return
  }
  if (Array.isArray(value)) {
    shape.set(path, `array:${value.length}`)
    value.forEach((item, index) => collectCatalogShape(item, `${path}[${index}]`, shape))
    return
  }
  if (value && typeof value === 'object') {
    shape.set(path, 'object')
    for (const [key, child] of Object.entries(value)) {
      collectCatalogShape(child, path ? `${path}.${key}` : key, shape)
    }
  }
}

function collectStrings(value: unknown, path: string, strings: Map<string, string>) {
  if (typeof value === 'string') {
    strings.set(path, value)
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => collectStrings(item, `${path}[${index}]`, strings))
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      collectStrings(child, path ? `${path}.${key}` : key, strings)
    }
  }
}

describe('Pulse catalog parity across 13 languages', () => {
  const englishShape = new Map<string, string>()
  collectCatalogShape(getPulseMessages('en'), '', englishShape)
  const englishStrings = new Map<string, string>()
  collectStrings(getPulseMessages('en'), '', englishStrings)

  it('gives every locale the same keys and list lengths as English, with no empty strings', () => {
    for (const locale of PULSE_LOCALES) {
      const shape = new Map<string, string>()
      collectCatalogShape(getPulseMessages(locale), '', shape)
      assert.deepEqual(Array.from(shape.entries()), Array.from(englishShape.entries()), `catalog shape differs for ${locale}`)

      const strings = new Map<string, string>()
      collectStrings(getPulseMessages(locale), '', strings)
      for (const [path, text] of Array.from(strings)) {
        assert.ok(text.trim().length > 0, `${locale} ${path} is empty`)
        assert.equal(text.includes('\uFFFD'), false, `${locale} ${path} has a replacement character`)
      }
    }
  })

  it('does not fall back to English sentences in non-English catalogs', () => {
    for (const locale of PULSE_LOCALES) {
      if (locale === 'en') {
        continue
      }
      const strings = new Map<string, string>()
      collectStrings(getPulseMessages(locale), '', strings)
      for (const [path, text] of Array.from(strings)) {
        const english = englishStrings.get(path) ?? ''
        if (english.length >= 40) {
          assert.notEqual(text, english, `${locale} ${path} is still English`)
        }
      }
    }
  })

  it('uses native scripts for Thai and Vietnamese', () => {
    const thai = JSON.stringify(getPulseMessages('th'))
    const vietnamese = JSON.stringify(getPulseMessages('vi'))
    assert.ok((thai.match(/[\u0E00-\u0E7F]/g) ?? []).length > 5000, 'Thai catalog is missing Thai script')
    assert.ok(
      (vietnamese.match(/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/gi) ?? []).length > 2000,
      'Vietnamese catalog is missing Vietnamese diacritics'
    )
    assert.equal(thai.normalize('NFC'), thai, 'Thai catalog is not NFC-normalized')
    assert.equal(vietnamese.normalize('NFC'), vietnamese, 'Vietnamese catalog is not NFC-normalized')
  })

  it('discloses iOS 1.25 Apple Ads attribution consistently in every language', () => {
    for (const locale of PULSE_LOCALES) {
      const privacy = getPulseMessages(locale).privacy
      const section = privacy.appleAdsAttribution
      const sectionText = `${section.title} ${section.intro} ${section.items.map((item) => `${item.label} ${item.body}`).join(' ')}`

      assert.match(privacy.lastUpdated, /27/, `${locale} revision date`)
      assert.match(section.title, /1\.25/, `${locale} section title version`)
      assert.match(section.title, /Apple Ads/, `${locale} section title`)
      assert.match(section.intro, /RevenueCat/, `${locale} RevenueCat role`)
      assert.match(section.intro, /5\.98\.0/, `${locale} SDK version`)
      assert.match(section.intro, /AdServices/, `${locale} AdServices`)
      assert.match(sectionText, /IDFA/, `${locale} IDFA statement`)
      assert.match(sectionText, /ATT/, `${locale} ATT statement`)
      assert.match(sectionText, /18/, `${locale} under-18 statement`)
      assert.match(sectionText, /24/, `${locale} token lifetime or retention`)
      assert.match(privacy.summary.body, /1\.25/, `${locale} summary mentions 1.25`)
      assert.match(privacy.summary.body, /Apple Ads/, `${locale} summary mentions Apple Ads`)
      assert.match(privacy.children.body, /1\.25/, `${locale} children section mentions 1.25`)
      assert.match(privacy.purchases.bodyAfterRevenueCat, /Apple Ads/, `${locale} purchases mention attribution`)
      assert.match(privacy.processors.bodyAfterProviders, /Apple Ads/, `${locale} processors mention attribution`)
      assert.ok(
        privacy.retention.items.some((item) => /Apple Ads/.test(item) && /RevenueCat/.test(item)),
        `${locale} retention covers attribution`
      )
      assert.match(privacy.metaDescription, /Apple Ads/, `${locale} meta description`)
    }
  })
})
