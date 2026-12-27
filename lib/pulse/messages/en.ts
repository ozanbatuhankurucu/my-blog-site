import { PULSE_APP_NAME } from '../../constants'
import type { PulseMessages } from './types'

export const enMessages: PulseMessages = {
  languageLabel: 'Page language',
  video: {
    ariaLabel: `${PULSE_APP_NAME} product walkthrough`,
    playLabel: 'Play walkthrough',
    unsupported: 'Your browser does not support embedded video.',
  },
  landing: {
    metaTitle: `${PULSE_APP_NAME} — Focus timer for iPhone and Mac`,
    metaDescription: `${PULSE_APP_NAME} is a calm Pomodoro timer for iPhone and Mac with Focus History, Daily Focus Goals, Apple and Google sign-in, and offline-first sync across your devices.`,
    heroImageAlt: `${PULSE_APP_NAME} focus timer and weekly history overview`,
    backToProjects: 'Back to projects',
    availableOnAppStore: 'Available on the App Store',
    availabilityLine: 'iOS 17+ · macOS 14.6+',
    eyebrow: 'Focus timer for iPhone and Mac',
    tagline: 'A gentle Pomodoro timer that helps you focus — on iPhone and in your Mac menu bar.',
    description: `Start a Focus session, take a break, and keep your history with you. Sign in with Apple or Google so Daily Focus Goals, Focus History, and synced preferences stay with your account across iPhone and Mac — while the timer still works offline.`,
    downloadCta: 'Download on the App Store',
    watchDemo: 'Watch it in action',
    supportCta: 'Support',
    stats: {
      platformLabel: 'Platforms',
      platformValue: 'iPhone & Mac',
      languagesLabel: 'Languages',
      languagesValue: '13 languages',
      dataLabel: 'Sync',
      dataValue: 'Offline-first',
      builtWithLabel: 'Built with',
      builtWithValue: 'SwiftUI + AppKit',
    },
    demo: {
      eyebrow: 'A quieter way to focus',
      title: 'Your timer is there when you need it—and gone when you do not.',
      description: `On Mac, open ${PULSE_APP_NAME} from the menu bar, choose a session, and close the popover. On iPhone, start Focus from Home and keep going with Live Activities on supported devices. The timer keeps working while you do.`,
      caption:
        'Focus and break timers, Daily Focus Goals, Focus History, streak tracking, 13-language localization, and optional completion alerts.',
    },
    rhythm: {
      eyebrow: 'A rhythm you control',
      title: 'Focus, pause, recover, repeat.',
      description: `${PULSE_APP_NAME} suggests what comes next but never starts a session for you. Every duration can be adjusted to fit your day.`,
    },
    featureShowcases: [
      {
        title: 'Focus',
        badge: '1–120 min',
        description:
          'The countdown runs quietly while you work. Pause, reset, or skip — you stay in control on iPhone and Mac.',
        imageFile: 'focus-running.png',
        alt: `${PULSE_APP_NAME} focus session running with pause controls and countdown`,
      },
      {
        title: 'Menu bar',
        badge: 'Mac',
        description:
          'On Mac, show or hide the remaining time in the menu bar. The fixed-width status item stays put without shifting the popover, up to 120:00.',
        imageFile: 'menubar.png',
        alt: `${PULSE_APP_NAME} countdown displayed in the macOS menu bar`,
      },
      {
        title: 'Customisation',
        badge: 'Your rules',
        description:
          'Flexible durations, Daily Focus Goals, completion sounds and animations, 13 UI languages, and appearance preferences.',
        imageFile: 'settings.png',
        alt: `${PULSE_APP_NAME} settings for durations, completion alerts, language, and goals`,
      },
    ],
    history: {
      eyebrow: 'Progress without pressure',
      title: 'See the work adding up.',
      description:
        'Open Focus History to review totals and streaks. When you are signed in, history can sync across your iPhone and Mac so progress follows you.',
      items: ['Total focus time', 'Completed session count', 'Current streak', 'Best streak', 'Daily Focus Goals'],
      imageAlt: `${PULSE_APP_NAME} weekly focus history with session counts, focused hours, and streak`,
    },
    feedback: {
      eyebrow: 'Gentle feedback, your way',
      title: 'Make finishing feel rewarding.',
      description: `Choose from six calm completion sounds and six animal celebrations, or turn either one off. ${PULSE_APP_NAME} shows the right message when a Focus, Short Break, or Long Break session ends.`,
      items: [
        'Session-aware completion title and subtitle',
        'UI in 13 languages with system-language default',
        'Language and appearance preferences on each device',
        'Optional notifications and Live Activities on iPhone',
      ],
      settingsImageAlt: `${PULSE_APP_NAME} settings for durations, language, completion sounds, and goals`,
      celebrationImageAlt: `${PULSE_APP_NAME} rabbit celebration animation when a session completes`,
      soundNames: ['Forest Birds', 'Crystal Chime', 'Gentle Marimba', 'Rain Drops', 'Soft Bell', 'Zen Gong'],
      animalNames: ['Monkey', 'Koala', 'Cat', 'Fox', 'Panda', 'Rabbit'],
    },
    native: {
      eyebrow: 'Native by design',
      title: 'Built to feel at home on Apple devices.',
      description: `SwiftUI, AppKit, and system conventions keep ${PULSE_APP_NAME} fast and familiar — with VoiceOver labels and Reduce Motion support throughout.`,
      features: [
        {
          title: 'Mac menu bar & iPhone Home',
          description: 'A quiet menu bar companion on Mac, and a focused Home experience on iPhone.',
        },
        {
          title: 'Stays accurate',
          description:
            'Sessions remain correct across sleep, wake, and relaunches, with history recorded at the actual deadline.',
        },
        {
          title: 'Offline-first sync',
          description:
            'Keep focusing without a connection. When you are back online, signed-in changes sync to your account.',
        },
        {
          title: 'Speaks your language',
          description:
            'Full UI in English, Turkish, German, Japanese, Korean, Simplified Chinese, Traditional Chinese, Spanish, Portuguese (Portugal), Italian, Polish, Thai, and Vietnamese, with system-language default and manual override in Settings.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Private by design',
      title: 'Your focus stays yours.',
      description: `${PULSE_APP_NAME} uses an account so history can sync between your devices. We store only what sync needs, never sell your data, and keep product analytics separate from your focus history.`,
      items: [
        'Sign in with Apple or Google',
        'Offline-first focus on each device',
        'Cloud sync for history and synced preferences',
        'No ads inside the app',
        'Delete your account anytime from Settings or the iPhone paywall menu',
      ],
    },
    closing: {
      title: 'Make space for focused work.',
      description: `Get ${PULSE_APP_NAME} on the App Store for iPhone and Mac, or read the privacy policy and support page if you need help.`,
      getSupport: 'Get support',
      privacy: 'Privacy',
    },
  },
  support: {
    metaTitle: `${PULSE_APP_NAME} Support`,
    metaDescription: `Support and FAQ for ${PULSE_APP_NAME} on iPhone and Mac, including the iOS 1.17 Pomodoro Pro subscription, free trial, restore purchases, Focus Protection, sign-in, sync, and account deletion.`,
    title: `${PULSE_APP_NAME} Support`,
    intro: `${PULSE_APP_NAME} is a calm Pomodoro timer for iPhone and Mac. Sign in with Apple or Google to sync Focus History across your devices. Starting with iOS 1.17, an active Pomodoro Pro subscription, eligible free trial, or previously purchased Lifetime entitlement is required to use the main iPhone app. The Mac app keeps its existing access model and does not require a subscription.`,
    gettingStarted: {
      title: 'Getting started',
      items: [
        {
          question: 'How do I start, pause, resume, or complete a Focus session?',
          answer:
            'On Mac, click the app icon in the menu bar, choose Focus, Short Break, or Long Break, then press Start. On iPhone, open the app, choose a session, and press Start. Pause and resume from the running session controls. When the countdown ends, the session completes automatically; you can also stop or skip from the controls. You can leave the app while the timer runs. On iOS 1.17 or later, you need an active Pro entitlement before the main timer is available.',
        },
        {
          question: 'How do Focus and Break timers work?',
          answer:
            'Focus is for deep work. Short Break and Long Break are rest sessions. The app can suggest what comes next after you finish, but it never auto-starts the next session for you. Open Settings to adjust Focus, Short Break, and Long Break lengths, or choose a preset rhythm and fine-tune the minutes.',
        },
        {
          question: 'How do tags and custom tags work?',
          answer:
            'You can label sessions with built-in tags or create custom tags with your own names and colours. The tag you choose is saved with the session and can sync with your account. On iPhone, tags are available with an active Pomodoro Pro entitlement.',
        },
        {
          question: 'How do Daily Focus Goals and streaks work?',
          answer:
            'In Settings, set how many Focus sessions you want each day. Progress appears on Home and in Focus History. Streaks track consecutive days with completed Focus sessions when you are signed in.',
        },
        {
          question: 'How do I view productivity statistics and session history?',
          answer:
            'Open Focus History / Summary to review totals, streaks, weekly progress, past sessions, Tag Insights, and filters. On iPhone, these views require an active Pomodoro Pro entitlement.',
        },
        {
          question: 'How do I change language and appearance?',
          answer:
            'In Settings, choose Language (System or a supported language) and Appearance (System, Light, or Dark). These preferences stay on each device and are not synced. Supported languages are English, Turkish, German, Japanese, Korean, Simplified Chinese, Traditional Chinese, Spanish, Portuguese (Portugal), Italian, Polish, Thai, and Vietnamese.',
        },
      ],
    },
    accounts: {
      title: 'Accounts',
      items: [
        {
          question: 'Why is sign-in required?',
          answer:
            'An account lets Focus History, Daily Focus Goals, and synced preferences stay with you across iPhone and Mac. New installs ask you to sign in before using the timer. Devices upgrading from older versions may keep local history usable until you sign in. Pomodoro Pro purchases on iPhone stay with your signed-in account.',
        },
        {
          question: 'How do I sign in with Apple or Google?',
          answer:
            'On the sign-in screen, choose Continue with Apple or Continue with Google and finish the provider flow. Apple may offer Hide My Email.',
        },
        {
          question: 'How do I sign out?',
          answer:
            'Open Settings → Account → Sign out. If some changes have not synced yet, the app may ask you to sync first or sign out anyway. On the iOS 1.17 paywall, open the account menu at the top right and choose Sign Out. Signing out does not delete your account.',
        },
        {
          question: 'How do I sign back in?',
          answer:
            'Use the same Apple or Google method on the sign-in screen. Your cloud history restores to that account on the device.',
        },
        {
          question: 'What happens if I use a different account?',
          answer:
            'Each account has its own history. Signing into another account does not merge unrelated histories. Choose carefully before confirming a history claim on a device that already has local sessions.',
        },
        {
          question: 'Can I link Apple and Google to the same account?',
          answer:
            'Yes. In Settings → Account you can link the other sign-in method when it is not already used by a different account.',
        },
      ],
    },
    cloudSync: {
      title: 'Cloud synchronization',
      items: [
        {
          question: 'What syncs between devices?',
          answer:
            'Focus and break session history (including the tag you chose and any session notes), the tags you create, Daily Focus Goal records, streak-related account data, and synced preferences such as session lengths, daily goal, sound, animations, completion sound, and celebration animal.',
        },
        {
          question: 'What happens without internet?',
          answer:
            'After you are signed in, you can keep using the timer offline. New sessions and changes stay on the device until a connection is available. On iPhone, an already verified Pro entitlement can keep working offline until the cached entitlement period ends.',
        },
        {
          question: 'What happens when I am back online?',
          answer:
            'The app syncs pending changes with your account. Sync is offline-first and eventually consistent. It is not instantaneous real-time collaboration.',
        },
        {
          question: 'How do I use the same account on iPhone and Mac?',
          answer:
            'Install the app on both devices and sign in with the same Apple or Google account. After restore finishes, Focus History can appear on both. A Pomodoro Pro purchase on iPhone unlocks Pro for that signed-in account on every device that supports Pro features.',
        },
        {
          question: 'What if history is missing?',
          answer:
            'Confirm you are signed into the same account, wait for restore/sync to finish, and check Focus History again. If you signed into a different account, that account will show its own history.',
        },
      ],
    },
    migration: {
      title: 'Upgrading from an older version',
      items: [
        {
          question: 'What happens to my existing local history?',
          answer:
            'Existing local history is not silently deleted. After sign-in, the app asks before adding that history to your account. When you update to iOS 1.17, your session history, tags, and preferences are preserved even though an active subscription becomes required on iPhone.',
        },
        {
          question: 'How should I claim my history?',
          answer:
            'Sign into the account that should own the history, review the Add your history screen, then choose Add to this account. Use a different account if the shown account is wrong. Sessions cannot be moved to another account later.',
        },
        {
          question: 'What if device and account settings differ?',
          answer:
            'The app may ask whether to keep this device’s settings or use account settings. Language, appearance, notification preferences, and Focus Protection choices stay device-local.',
        },
      ],
    },
    notifications: {
      title: 'Notifications and Live Activities',
      items: [
        {
          question: 'How do I enable notifications on iPhone?',
          answer:
            'Open Settings → Notifications and choose Enable, or open system Settings if permission was previously denied. Session-end alerts need notification permission. During the iOS 1.17 trial explanation, the app may also ask for notification permission so it can remind you before a free trial ends.',
        },
        {
          question: 'How do Live Activities work?',
          answer:
            'On supported iPhones, an optional Live Activity can show an active session on the Lock Screen and Dynamic Island. You can turn Live Activities on or off in Settings. Live Activities do not use push notifications from our servers.',
        },
        {
          question: 'What if notifications are disabled?',
          answer:
            'Without notification permission, session-end alerts and the free-trial reminder cannot appear. Use Settings → Notifications → Open Settings to turn them on in iOS Settings.',
        },
      ],
    },
    pomodoroPro: {
      title: 'Pomodoro Pro and subscriptions',
      items: [
        {
          question: 'Do I need a subscription on iPhone?',
          answer:
            'Starting with iOS 1.17, yes. An active Monthly or Annual subscription, an eligible active free trial, or a previously purchased Lifetime entitlement is required to access the main iPhone app. Existing free users need to subscribe to continue on iPhone. Your existing session history, tags, and preferences are preserved. Pomodoro Pro is not an optional upgrade on iOS 1.17.',
        },
        {
          question: 'Does the Mac app require a subscription?',
          answer:
            'No. The Mac app keeps its existing access model and does not require Pomodoro Pro. Sign-in and sync still work the same way. Focus Protection and other iPhone-only features remain available only on iPhone with an active Pro entitlement.',
        },
        {
          question: 'What subscription plans are available?',
          answer:
            'On iPhone, Pomodoro Pro is offered as Monthly and Annual auto-renewable subscriptions through the App Store. Monthly has no introductory free trial. Annual may include a 3-day introductory free trial for eligible Apple Accounts. Current prices are shown in the app and depend on your App Store storefront. Lifetime and Limited Annual are no longer available for new purchases.',
        },
        {
          question: 'Who gets the Annual free trial?',
          answer:
            'Trial eligibility is determined by Apple’s subscription system for your Apple Account. The paywall shows a free trial only when StoreKit confirms you are eligible, and the trial length is shown on the paywall and in the App Store purchase sheet before you confirm. Not every new Pomodoro account receives a free trial. If you are not eligible, standard Annual pricing is shown instead.',
        },
        {
          question: 'What happens to existing subscribers and Lifetime buyers?',
          answer:
            'Existing subscribers keep valid subscription access. Under the approved pricing transition, existing subscribers keep their current renewal price. Users who previously purchased Lifetime keep permanent access and can restore it. Existing Limited Annual subscribers keep their valid subscription rights. Lifetime and Limited Annual can no longer be bought by new customers.',
        },
        {
          question: 'Where do I start a subscription or see my plan?',
          answer:
            'On iPhone, complete sign-in and onboarding if prompted. Eligible accounts see a free-trial explanation, then the paywall where Annual is preselected. After purchase, open Settings → Pomodoro Pro to review your plan. Pro stays with your signed-in account.',
        },
        {
          question: 'How do I restore purchases?',
          answer:
            'On the iOS 1.17 paywall, tap Restore near the bottom (under Purchase issues?), then confirm. After you have access, you can also restore from Settings → Pomodoro Pro. Use the same Apple Account that made the purchase, stay online, and stay signed into your Pomodoro account. Reinstalling the app does not reset introductory offer eligibility.',
        },
      ],
    },
    purchases: {
      title: 'Managing subscriptions and purchases',
      items: [
        {
          question: 'How do I start an eligible Annual free trial?',
          answer:
            'Sign in on iPhone, finish onboarding, review the free-trial explanation if shown, select Annual on the paywall when it offers a free trial, then confirm the App Store purchase sheet. Apple starts the trial only if your Apple Account is eligible. Cancel at least 24 hours before the trial ends if you do not want it to renew into a paid Annual subscription.',
        },
        {
          question: 'How do I manage or cancel a subscription?',
          answer:
            'Subscriptions are billed by Apple. On iPhone, open the paywall account menu (top right) → Manage Subscription, or go to Settings → Pomodoro Pro → Manage Subscription, or open iOS Settings → [your name] → Subscriptions and select Pomodoro. Cancel at least 24 hours before renewal or before a free trial ends. Cancelling does not always end access immediately; you keep access until the remaining trial or paid period ends under Apple’s subscription terms. Official Apple guide: https://support.apple.com/en-us/118428',
        },
        {
          question: 'How do I request a refund?',
          answer:
            'App Store refund requests are handled by Apple, not by Pomodoro. Visit https://reportaproblem.apple.com/, sign in with the Apple Account used for the purchase, find the transaction, and submit a refund request. Refund approval is decided by Apple and is not guaranteed.',
        },
        {
          question: 'Why am I seeing the paywall even though I already paid?',
          answer:
            'Confirm you are signed into the Pomodoro account that should own Pro, and that your device is using the Apple Account that purchased the subscription or Lifetime unlock. Tap Restore on the paywall, wait for a connection, then try again. If payment is pending (for example Ask to Buy), Pro unlocks after approval. For payment problems on an active subscription, update your payment method in App Store settings.',
        },
        {
          question: 'What if Restore does not find my Lifetime purchase?',
          answer:
            'Lifetime was a one-time App Store purchase and is no longer sold, but past buyers keep access. Sign in to Pomodoro, use the same Apple Account that bought Lifetime, tap Restore on the paywall while online, and wait for the confirmation. If the wrong Apple Account is signed into the App Store, switch accounts in iOS Settings and restore again.',
        },
        {
          question: 'Does deleting the app or my Pomodoro account cancel my subscription?',
          answer:
            'No. Deleting the app or deleting your Pomodoro account does not cancel an App Store subscription. Cancel the subscription in Apple’s subscription settings separately. Likewise, cancelling a subscription does not delete your Pomodoro account or focus history.',
        },
      ],
    },
    focusProtection: {
      title: 'Focus Protection',
      items: [
        {
          question: 'What is Focus Protection?',
          answer:
            'Focus Protection is an iPhone feature available with an active Pomodoro Pro entitlement. It uses Apple’s Screen Time APIs to block the apps, categories, or websites you choose while a Focus session runs. Breaks are never blocked. When the session ends, blocked apps unlock automatically. Your block choices stay on that iPhone and are not uploaded or synced.',
        },
        {
          question: 'How do I set it up?',
          answer:
            'With Pro active, open Settings → Focus Protection. Allow Screen Time access when asked, choose what to block, then turn Focus Protection on. Start a Focus session to apply the shields.',
        },
        {
          question: 'How do I turn it off or unlock apps?',
          answer:
            'Open Focus Protection in Settings and turn the feature off, or use the unlock options on the shield screen after a session. To remove the app’s Screen Time access entirely, go to iOS Settings → Screen Time → Apps with Screen Time Access.',
        },
        {
          question: 'What if Focus Protection is not working?',
          answer:
            'Confirm Pro is active, Screen Time access is allowed, and you selected apps or categories to block. Focus Protection only applies during Focus sessions, not breaks. If access was revoked in system Settings, open the app and allow access again. Restarting the iPhone can help after a permission change.',
        },
      ],
    },
    accountPrivacy: {
      title: 'Account and privacy',
      items: [
        {
          question: 'How do I delete my account if I do not have a subscription?',
          answer:
            'On the iOS 1.17 paywall, open the account menu at the top right and choose Delete Account, then confirm. You do not need an active subscription to reach this menu. After you have access to the app, you can also use Settings → Account → Delete account. Deletion requires a network connection and cannot be undone.',
        },
        {
          question: 'What does account deletion affect?',
          answer:
            'Synced cloud data for that account is removed, Sign in with Apple authorization is revoked when stored, the purchase record linked to your account (including any Apple Ads attribution stored with it) is asked to be deleted from our purchase provider, and the account’s data is removed from the device where you delete it. Local copies on other devices can no longer sync; remove the app or clear them there if needed. Provider backups may retain deleted data for a limited recovery window. Apple keeps its own App Store transaction records. Deleting your Pomodoro account does not cancel an App Store subscription.',
        },
        {
          question: 'How do I export my data?',
          answer:
            'Settings → Account → Export my data saves a JSON file with sessions, daily goal targets, synced settings, and account profile. Unclaimed local data can also be exported from the sign-in screen. The delete-account confirmation can also offer an export before deletion.',
        },
        {
          question: 'Where is the Privacy Policy?',
          answer:
            'Open the Privacy Policy from the product website, from the paywall Privacy link, or use the privacy link on this site’s product pages.',
        },
      ],
    },
    requirements: {
      title: 'Requirements',
      body: 'iPhone: iOS 17 or later. Mac: macOS 14.6 or later. Starting with iOS 1.17, Pomodoro Pro (Monthly, Annual, eligible trial, or prior Lifetime) is required to use the main iPhone app. Focus Protection is available on iPhone with Pro. The Mac app does not require a subscription.',
    },
    contact: {
      title: 'Contact',
      body: 'For help, feedback, or bug reports:',
    },
    privacyPolicyLink: 'Privacy Policy',
  },
  privacy: {
    metaTitle: `${PULSE_APP_NAME} Privacy Policy`,
    metaDescription: `Privacy policy for ${PULSE_APP_NAME}, covering Apple and Google sign-in, cloud sync, the iOS 1.17 Pomodoro Pro subscription via RevenueCat, Focus Protection, TelemetryDeck analytics, iPhone advertising measurement, Apple Ads attribution via RevenueCat, account deletion, and privacy rights.`,
    title: 'Privacy Policy',
    subtitle: `${PULSE_APP_NAME} — Pomodoro timer for Mac, iPhone, and iPad`,
    lastUpdated: 'Last updated: 27 December 2026',
    summary: {
      title: 'Summary',
      body: `When you sign in with Apple or Google, your account keeps your focus history, daily goals, and timer settings in sync between your Mac and iPhone. We store only what the app needs for that: your email address, an account identifier, and the focus data you create. We never sell your account or focus data. Starting with iOS 1.17, Pomodoro Pro on iPhone is required to use the main app; Apple processes App Store payments, and RevenueCat keeps purchase and entitlement status linked to your account so Pro works wherever you sign in. Focus Protection’s app choices never leave your iPhone. You can export your data or delete your account at any time from Settings, or from the account menu on the iPhone paywall. Separately, the app may send privacy-preserving product analytics through TelemetryDeck. Starting with iOS 1.17, the iPhone app may also measure whether our own ads lead to installs and subscriptions, as described in Advertising measurement below. The Mac app does not include those advertising measurement kits. Starting with iOS 1.25, after you sign in on iPhone, the app also sends an Apple Ads attribution token generated by Apple, together with your account ID, to RevenueCat so we can see whether an install came from one of our Apple Ads campaigns, as described in Apple Ads attribution below. Starting with iOS 1.21, a running timer can also be shared live between your signed-in iPhone and iPad, using push messages delivered by Apple, as described under Shared timer below.`,
    },
    localData: {
      title: 'Data stored on your device',
      body: 'Your timer settings, session preferences, and focus history are saved locally on your Mac or iPhone using standard system storage, so the timer keeps working offline. Each account signed in on a device has its own separate local store. Your sign-in session is kept in the system Keychain. Language, appearance, Launch at Login, notification preferences, Live Activity preferences, onboarding questionnaire answers, and Focus Protection selections stay on each device and are not synced as raw answers. Focus history content itself is not uploaded to our analytics provider.',
      migrationSafety:
        'When you first sign in on a device that already has focus history, the app asks before moving that history into your account. Until the move is confirmed on our servers, plus 90 days, the app keeps the previous local copy and a local backup file on the device as a safety net, then removes them automatically.',
    },
    accountAndSync: {
      title: 'Your account and synced data',
      intro: 'If you sign in, we process:',
      items: [
        'Contact info: the email address shared by Sign in with Apple (which may be a private relay address via Hide My Email) or Google. We do not request your name.',
        'Identifiers: an account ID created at sign-in, and a random ID for each install, used only to sync, to identify which device made a change, and (on iPhone and iPad) to deliver shared-timer updates to the right device.',
        'Focus data: completed and deleted focus and break sessions (times, durations, local day and time zone, the tag you chose, and any session notes), the tags you create (name and colour), daily goal targets, your best streak, and the synced settings (session lengths, daily goal, sound, animations, completion sound, celebration animal).',
        'Shared timer (iPhone and iPad, starting with iOS 1.21): the state of the session currently running on your account (its phase, start time, planned or elapsed time, the ID of the selected tag, and which device last changed it), kept as a single record that each new session overwrites. To keep the timer and its Live Activity up to date on your other iPhone or iPad, we also store, for each device, the push tokens issued by Apple for background updates and Live Activities, the app’s bundle identifier and build environment, the app language, and technical delivery results (time, status, and Apple’s message ID). The Mac app does not take part in the shared timer.',
      ],
      closing:
        'This data is used only to provide sync, history, and account features. It is linked to your account, is not used for advertising tracking, and is not shared with third parties other than the processors below for those purposes.',
    },
    onboarding: {
      title: 'Onboarding and personalization (iPhone)',
      body: 'Starting with iOS 1.17, the iPhone app includes a redesigned onboarding that helps you build a focus plan. Answers you choose there (such as focus activities, challenges, distraction preferences, daily focus goals, preferred session lengths, and related plan settings) are stored on that device to personalize the plan. The settings that result from your plan (for example selected tags, daily goal, and session duration preferences) can sync with your account like other synced preferences. We do not upload the full onboarding questionnaire as a separate record to analytics or advertising platforms. Product analytics and advertising measurement may record that an onboarding step was shown or completed (for example a step name such as activity or daily_goal), not the text of your answers.',
    },
    processors: {
      title: 'Processors and storage location',
      bodyBeforeSupabase: 'Account and sync data is stored with',
      bodyAfterSupabase:
        '(database and authentication) in the European Union. Sign-in is handled by',
      orWord: 'or',
      bodyAfterProviders:
        ', depending on the option you choose. Pomodoro Pro purchases and entitlements on iPhone, and starting with iOS 1.25 Apple Ads attribution, are managed with',
      bodyAfterRevenueCat:
        '(see Purchases and Apple Ads attribution below). Shared-timer updates for iPhone and iPad are sent from our Supabase servers through the Apple Push Notification service. Advertising measurement processors used on iPhone are described under Advertising measurement. Data is encrypted in transit, and access is restricted so each account can read only its own data.',
    },
    purchases: {
      title: 'Purchases and subscriptions (iPhone)',
      bodyBeforeRevenueCat:
        'Starting with iOS 1.17, Pomodoro Pro on iPhone is sold through the App Store as Monthly and Annual auto-renewable subscriptions. Eligible Apple Accounts may receive a short introductory free trial on Annual only; Monthly has no trial. Lifetime and Limited Annual are no longer offered for new purchase, but existing Lifetime and Limited Annual entitlements continue to unlock Pro. Apple’s StoreKit processes App Store payments and trial eligibility, and we never receive your payment card details. To verify subscription status, manage entitlements, restore previous purchases, and sync eligible purchase rights across supported devices for your signed-in account, the app shares your account ID with',
      bodyAfterRevenueCat:
        ', which keeps purchase and entitlement history (products, purchase and renewal dates, trial or subscription status, and lifetime unlock) linked to that ID. This purchase record is used to grant and restore Pro access. Separately, when advertising measurement is active on iPhone, purchase-related conversion events may be sent as described under Advertising measurement. Starting with iOS 1.25, RevenueCat also receives the Apple Ads attribution token and keeps the resulting campaign attribution with the same purchase record, as described under Apple Ads attribution. Nothing is sent to RevenueCat before you sign in.',
    },
    focusProtection: {
      title: 'Focus Protection (iPhone)',
      body: 'Focus Protection uses Apple’s Screen Time frameworks (including Family Controls, Managed Settings, and Device Activity) to block the apps, categories, and websites you choose while a focus session runs. Apple gives the app only opaque tokens for your choices: we cannot see which apps or websites you picked, how you use them, or any other Screen Time usage information. Your choices stay on that iPhone, are never uploaded or synced to our servers, and are not sent to analytics or advertising measurement providers. We do not collect or sell Screen Time data. You can turn Focus Protection off in the app at any time, or remove the app’s access in Settings → Screen Time → Apps with Screen Time Access.',
    },
    retention: {
      title: 'Retention, backups, and deletion',
      items: [
        'Your synced data is kept for as long as your account exists.',
        'Shared-timer push tokens are removed when you sign out on that device, when Apple reports them as no longer valid, or after 60 days without being refreshed. The shared timer record is kept while your account exists and holds only the latest session.',
        'Delete account permanently deletes your account and all synced data from our live database, revokes the app’s Sign in with Apple authorization when one is stored, asks RevenueCat to delete the purchase record linked to your account (including any Apple Ads attribution stored with it), and removes that account’s data from the device you delete it on. On iOS 1.17 you can reach Delete Account from Settings → Account, or from the account menu on the paywall even without an active subscription. Local copies on your other devices can no longer sync and stay there until you delete the app on those devices, or remove them from the sign-in screen when it offers to.',
        'Our database provider keeps daily backups for 7 days. Deleted data may remain in those backups until they expire; backups are used only for disaster recovery. We may also keep an encrypted weekly backup for up to 90 days for the same purpose.',
        'Deleting your account does not cancel an App Store subscription; manage or cancel it in your Apple Account settings. Apple keeps its own record of your App Store transactions.',
        'Signing out does not delete your synced data; it only removes that device’s shared-timer push tokens. Changes that have not synced yet stay on the device until the same account signs in again.',
        'Product analytics records are handled by TelemetryDeck under its retention practices and are not used to restore your focus history. Advertising measurement partners retain event data under their own policies.',
        'Apple Ads attribution (iPhone, starting with iOS 1.25) is kept by RevenueCat with the purchase record linked to your account for as long as that record exists. Signing out does not remove it. When you delete your account, we ask RevenueCat to permanently delete that record, including the attribution; RevenueCat processes deletion requests asynchronously. The attribution token itself expires 24 hours after Apple generates it.',
      ],
    },
    export: {
      title: 'Export',
      body: 'Settings → Account → Export my data saves a JSON file with your sessions, daily goal targets, synced settings, and account profile. Data that has not been moved into an account yet can also be exported from the sign-in screen. The temporary shared-timer record and push tokens are not included.',
    },
    analytics: {
      title: 'Product analytics',
      introBeforeLink: 'We use',
      introAfterLink:
        ', a privacy-focused analytics service, to understand how the app is used on Mac and iPhone (for example: focus or break sessions started or completed, history opened, settings changes, notification permission results, onboarding step progress, paywall and subscription funnel events, and selected review or migration diagnostics). Signals do not include free-form text, names, emails, session notes, or your focus history contents.',
      identifier:
        'TelemetryDeck identifies installs with a hashed device-scoped identifier and may attach non-personal device metadata (such as model, OS version, and locale). This product analytics data is used to improve the app, is not linked to your identity by us, and is separate from the advertising measurement described below.',
      learnMore: 'Learn more:',
      faqLabel: 'TelemetryDeck Privacy FAQ',
    },
    advertising: {
      title: 'Advertising measurement (iPhone, starting with iOS 1.17)',
      intro:
        'We advertise Pomodoro on platforms such as Google, Instagram, and TikTok. The app does not show ads. Starting with iOS 1.17, the iPhone app includes Google Analytics for Firebase, the Meta SDK, and the TikTok Events SDK so we can measure whether our own ads lead to installs, onboarding completion, paywall views, trials, and subscriptions. These kits are linked only to the iPhone app, not to Mac. Apple Ads attribution through RevenueCat, added in iOS 1.25, works differently and is described in its own section below.',
      items: [
        {
          label: 'For everyone (no tracking):',
          body: 'When tracking is not authorized, eligible installs outside the excluded regions below may still use Google Analytics for Firebase with advertising consents denied. In that mode, events are used to set Apple’s SKAdNetwork conversion values so Apple can report anonymous, delayed install attribution to ad networks (including Meta and TikTok). The TikTok Events SDK starts at launch in a limited mode with tracking disabled; its install and launch events stay on the device and are sent to TikTok only if you later allow tracking. Meta does not receive measurement data in this mode. This limited Google Analytics path is application measurement through Apple’s attribution mechanism, not cross-app tracking with the Identifier for Advertisers (IDFA).',
        },
        {
          label: 'Only if you allow tracking:',
          body: 'After your first completed Focus or Stopwatch session, the app asks for App Tracking Transparency. On iOS 17 through iOS 25, the ATT prompt is shown directly. On iOS 26 or later, Apple’s Declared Age Range sheet is shown first, and the ATT prompt follows only if you share that you are 18 or older. If you allow tracking, the in-app moments below may also be sent to Meta, TikTok, and Google. Data used for tracking when you allow it includes Device ID (IDFA), Product Interaction, Coarse Location, and Purchase History, along with app-scoped device identifiers (such as the identifier for vendor) and basic device information (such as model, OS version, language, time zone, and IP address) so those partners can match them to interactions with our ads. No new data types were added in this version. You can change your choice later in iOS Settings → Privacy & Security → Tracking. Every feature of the app works the same whatever you choose. Ad personalization is always turned off in our Firebase configuration. Starting with iOS 1.25, allowing tracking can also make Apple Ads attribution Detailed, as described under Apple Ads attribution.',
        },
        {
          label: 'The in-app moments:',
          body: 'Moments that may be measured include app open or activation, onboarding progress and completion, paywall presentation, first completed focus session, and free trial, subscription, or Lifetime purchase conversions (including product identifier, price, currency, and App Store transaction identifier when applicable). Subscription funnel diagnostics may also be recorded in Firebase when that provider is enabled.',
        },
        {
          label: 'What is never sent:',
          body: 'What is never sent to advertising measurement partners: your email address, name, Pomodoro account ID, focus history contents, tag names, session notes, or Focus Protection choices. RevenueCat, which manages Pomodoro Pro purchases, receives your account ID together with the Apple Ads attribution token, as described under Apple Ads attribution.',
        },
        {
          label: 'Where measurement is off:',
          body: 'Meta and TikTok receive no data from people who share an age under 18, who decline the age or ATT prompt, installs from TestFlight or App Review, and App Store accounts from the European Economic Area, the United Kingdom, and Switzerland. For those users, Google Analytics for Firebase runs with all advertising consents denied. Install attribution for all users can still happen through Apple’s SKAdNetwork, which is privacy-preserving: Apple sends aggregated, anonymized install postbacks to ad networks (including TikTok and Meta). Google Analytics for Firebase sets the SKAdNetwork conversion values. Standard Apple Ads attribution through RevenueCat is not limited by these exclusions; see Apple Ads attribution below.',
        },
      ],
      learnMore: 'Learn more:',
      googleLinkLabel: 'How Google uses information from apps that use its services',
      metaLinkLabel: 'Meta Privacy Policy',
      tiktokLinkLabel: 'TikTok Privacy Policy',
    },
    appleAdsAttribution: {
      title: 'Apple Ads attribution (iPhone, starting with iOS 1.25)',
      intro:
        'We also advertise Pomodoro with Apple Ads on the App Store. Starting with iOS 1.25, the iPhone app uses RevenueCat, which already manages Pomodoro Pro purchases, to learn whether an install came from one of our Apple Ads campaigns, so we can see which campaigns lead to trials and subscriptions. This uses Apple’s AdServices framework through the RevenueCat SDK (version 5.98.0). The Mac app does not use Apple Ads attribution.',
      items: [
        {
          label: 'What is sent, and when:',
          body: 'After you sign in on iPhone, Apple’s AdServices framework generates an attribution token on your device that is valid for 24 hours. The app sends this token to RevenueCat together with your Pomodoro account ID, the same identifier RevenueCat already uses for your purchases. Like every request from the RevenueCat SDK, this request also includes the app’s identifier for vendor (IDFV) and basic device information (such as model and OS version). Nothing is sent before you sign in. If you are already signed in when you update to iOS 1.25, the token is sent the first time you open the updated app. The token is sent at most once for each account on each installation of the app.',
        },
        {
          label: 'What RevenueCat receives from Apple:',
          body: 'RevenueCat uses the token to request the attribution record from Apple. If the install came from one of our Apple Ads campaigns, RevenueCat stores the values Apple returns, such as the campaign, ad group, keyword, ad, and the campaign’s country or region, with the customer record linked to your account, so trials, subscriptions, and renewals can be attributed to that campaign. If the install did not come from Apple Ads, or Apple cannot match it, no campaign is recorded.',
        },
        {
          label: 'Standard attribution (no tracking permission needed):',
          body: 'Standard attribution does not require App Tracking Transparency (ATT) permission. It is used whatever your tracking choice, including when you decline tracking or are never asked, and it is not limited by the age, region, or TestFlight exclusions described under Advertising measurement. For a new sign-in, the token is sent right after sign-in, before the tracking question that follows your first completed session, so the attribution is usually Standard.',
        },
        {
          label: 'Detailed attribution (only if you allow tracking):',
          body: 'Detailed attribution can also include the date and time you tapped or viewed the ad, when Apple provides it. It is possible only if tracking is already allowed for the app when the token is generated: for example, if you allowed tracking in the existing ATT prompt described under Advertising measurement before the token is sent (including in an earlier version of the app), or if you allow it later while no token has been sent for your account yet because an earlier attempt did not complete. Allowing tracking does not show any additional prompt. The app does not ask people who share an age under 18 for tracking, so Detailed attribution can apply to them only if tracking was already allowed for the app before they shared their age.',
        },
        {
          label: 'What is not used:',
          body: 'Apple Ads attribution does not use the Identifier for Advertisers (IDFA) and does not add any new permission. It does not send your email address, name, focus history, tag names, session notes, or Focus Protection choices.',
        },
        {
          label: 'Retention and deletion:',
          body: 'RevenueCat keeps the attribution with the purchase record linked to your account for as long as that record exists. When you delete your account, we ask RevenueCat to permanently delete that record, including the attribution. Apple handles its own Apple Ads data under Apple’s privacy policy.',
        },
      ],
      learnMore: 'Learn more:',
      revenueCatLinkLabel: 'RevenueCat Privacy Policy',
      appleLinkLabel: 'Apple Advertising & Privacy',
    },
    appStoreUpdates: {
      title: 'App Store updates',
      body: 'If you use “Check for Updates” in Settings, the app may contact Apple to see whether a newer version is available on the App Store.',
    },
    launchAtLogin: {
      title: 'Launch at Login (Mac)',
      body: 'If you enable Launch at Login in Settings on Mac, the app uses macOS system APIs to register as a login item. This preference is controlled by you and can be disabled at any time.',
    },
    notifications: {
      title: 'Notifications and Live Activities (iPhone and iPad)',
      body: 'On iPhone and iPad, optional local notifications and Live Activities help you see when a session ends or keep an active session visible on the Lock Screen and Dynamic Island. Starting with iOS 1.17, the app may also schedule a local reminder before an eligible free trial ends; session-end alerts and trial reminders are local notifications, not push messages from our servers. Permission is requested when you choose to enable related features. Starting with iOS 1.21, when you are signed in on more than one iPhone or iPad, our servers send silent background pushes and Live Activity updates through the Apple Push Notification service so a session started, paused, or stopped on one device is reflected on the others. These pushes contain only timer information (phase, start and end times, paused time, and today’s session counts and focus time), not your email, tag names, or session notes. Delivery is handled by Apple and is not guaranteed. You can turn off Live Activities for the app in iOS Settings.',
    },
    whatWeDoNotDo: {
      title: 'What we do not do',
      items: [
        'No ads shown inside the app',
        'No sale of personal information',
        'No sharing of your email, account ID, focus history, tag names, session notes, or Focus Protection choices with advertising platforms',
        'No access to your contacts, photos, precise location, camera, or microphone for analytics',
        'No collection or upload of Screen Time usage details beyond the opaque tokens Apple provides for Focus Protection on your device',
      ],
    },
    children: {
      title: 'Children',
      body: `${PULSE_APP_NAME} does not knowingly collect personal information from children beyond what an account needs to sync, as described above. Product analytics signals are anonymous and do not include personal content. Starting with iOS 1.17, people who share an age under 18 through Apple’s Declared Age Range sheet are never measured for advertising by Meta, TikTok, or Google, and on iOS 26 or later the App Tracking Transparency prompt is only shown to people who share that they are 18 or older. Starting with iOS 1.25, Standard Apple Ads attribution, which does not require tracking permission, applies to every signed-in iPhone user, including people under 18. Because the app does not ask people who share an age under 18 for tracking, Detailed attribution applies to them only if tracking was already allowed for the app before they shared their age.`,
    },
    privacyRights: {
      title: 'Your privacy rights (including GDPR and KVKK)',
      intro:
        'Depending on where you live, you may have rights under the EU/UK General Data Protection Regulation (GDPR), Turkey’s Personal Data Protection Law (KVKK), and similar laws. Subject to applicable law, these may include the right to:',
      items: [
        'Request access to the personal data we hold about your account',
        'Request correction of inaccurate personal data',
        'Export your data from the app (Settings → Account → Export my data)',
        'Delete your account and synced data (Settings → Account → Delete account, or the iPhone paywall account menu), or ask us to help with deletion',
        'Object to or restrict certain processing where the law provides that right',
        'Lodge a complaint with your local data protection authority',
      ],
      closing:
        'Account and sync data is stored in the European Union with our processor Supabase. To exercise these rights, use the in-app controls where available, or contact us at the email below. We respond to verified requests as required by applicable law. We do not sell personal data.',
    },
    changes: {
      title: 'Changes',
      body: 'If this policy changes, the updated version will be posted at this URL with a new “Last updated” date.',
    },
    contact: {
      title: 'Contact',
      body: 'Questions about this policy or privacy rights:',
    },
  },
}
