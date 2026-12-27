import { PULSE_APP_NAME } from '../../constants'
import type { PulseMessages } from './types'

export const zhHansMessages: PulseMessages = {
  languageLabel: '页面语言',
  video: {
    ariaLabel: `${PULSE_APP_NAME} 产品演示`,
    playLabel: '播放演示',
    unsupported: '您的浏览器不支持嵌入式视频。',
  },
  landing: {
    metaTitle: `${PULSE_APP_NAME} — 适用于 iPhone 和 Mac 的专注计时器`,
    metaDescription: `${PULSE_APP_NAME} 是一款面向 iPhone 和 Mac 的平静番茄钟计时器，提供 Focus History、Daily Focus Goals、Apple 与 Google 登录，以及跨设备的离线优先同步。`,
    heroImageAlt: `${PULSE_APP_NAME} 专注计时器与每周历史概览`,
    backToProjects: '返回项目',
    availableOnAppStore: '可在 App Store 获取',
    availabilityLine: 'iOS 17+ · macOS 14.6+',
    eyebrow: '适用于 iPhone 和 Mac 的专注计时器',
    tagline: '一款帮助你专注的温和番茄钟计时器 — 可用于 iPhone 和 Mac 菜单栏。',
    description: `开始一次专注会话，休息一下，并把历史记录随身携带。使用 Apple 或 Google 登录后，Daily Focus Goals、Focus History 以及已同步的偏好设置会随你的账户保留在 iPhone 和 Mac 上 — 同时计时器在离线时仍可运行。`,
    downloadCta: '在 App Store 下载',
    watchDemo: '观看实际演示',
    supportCta: '支持',
    stats: {
      platformLabel: '平台',
      platformValue: 'iPhone 与 Mac',
      languagesLabel: '语言',
      languagesValue: '13 种语言',
      dataLabel: '同步',
      dataValue: '离线优先',
      builtWithLabel: '技术栈',
      builtWithValue: 'SwiftUI + AppKit',
    },
    demo: {
      eyebrow: '更安静的专注方式',
      title: '需要时在身旁，不需要时就退场。',
      description: `在 Mac 上从菜单栏打开 ${PULSE_APP_NAME}，选择一次会话，然后关闭弹出窗口。在 iPhone 上从主屏幕开始专注，并在支持的设备上通过 Live Activities 继续。你工作的同时，计时器也在运行。`,
      caption:
        '专注与休息计时器、Daily Focus Goals、Focus History、连续记录、13 种语言本地化，以及可选的完成提醒。',
    },
    rhythm: {
      eyebrow: '由你掌控的节奏',
      title: '专注、暂停、恢复、重复。',
      description: `${PULSE_APP_NAME} 会建议接下来做什么，但绝不会替你开始会话。每项时长都可按当天安排调整。`,
    },
    featureShowcases: [
      {
        title: '专注',
        badge: '1–120 分钟',
        description:
          '倒计时在你工作时安静运行。暂停、重置或跳过 — 在 iPhone 和 Mac 上，控制权始终在你手中。',
        imageFile: 'focus-running.png',
        alt: `${PULSE_APP_NAME} 正在运行的专注会话，含暂停控件与倒计时`,
      },
      {
        title: '菜单栏',
        badge: 'Mac',
        description:
          '在 Mac 上可在菜单栏显示或隐藏剩余时间。固定宽度的状态项保持位置稳定，不会推移弹出窗口，最长显示至 120:00。',
        imageFile: 'menubar.png',
        alt: `${PULSE_APP_NAME} 倒计时显示在 macOS 菜单栏`,
      },
      {
        title: '自定义',
        badge: '你的规则',
        description:
          '灵活时长、Daily Focus Goals、完成音效与动画、13 种界面语言，以及外观偏好。',
        imageFile: 'settings.png',
        alt: `${PULSE_APP_NAME} 关于时长、完成提醒、语言和目标的设置`,
      },
    ],
    history: {
      eyebrow: '没有压力的进度',
      title: '看见工作的积累。',
      description:
        '打开 Focus History 查看总计与连续记录。登录后，历史可在 iPhone 与 Mac 之间同步，进度会跟随你。',
      items: ['总专注时间', '已完成会话数', '当前连续记录', '最佳连续记录', 'Daily Focus Goals'],
      imageAlt: `${PULSE_APP_NAME} 每周专注历史，含会话数、专注小时数与连续记录`,
    },
    feedback: {
      eyebrow: '温和反馈，按你的方式',
      title: '让完成更有成就感。',
      description: `可从六种平静完成音效和六种动物庆祝动画中选择，也可全部关闭。当专注、短休息或长休息会话结束时，${PULSE_APP_NAME} 会显示相应消息。`,
      items: [
        '针对会话的完成标题与副标题',
        '支持 13 种语言的界面，默认跟随系统语言',
        '每台设备上的语言与外观偏好',
        'iPhone 上可选的通知与 Live Activities',
      ],
      settingsImageAlt: `${PULSE_APP_NAME} 关于时长、语言、完成音效和目标的设置`,
      celebrationImageAlt: `${PULSE_APP_NAME} 会话完成时的兔子庆祝动画`,
      soundNames: ['Forest Birds', 'Crystal Chime', 'Gentle Marimba', 'Rain Drops', 'Soft Bell', 'Zen Gong'],
      animalNames: ['猴子', '考拉', '猫', '狐狸', '熊猫', '兔子'],
    },
    native: {
      eyebrow: '原生设计',
      title: '为在 Apple 设备上自然好用而生。',
      description: `SwiftUI、AppKit 与系统惯例让 ${PULSE_APP_NAME} 快速而熟悉 — 全程提供 VoiceOver 标签与 Reduce Motion 支持。`,
      features: [
        {
          title: 'Mac 菜单栏与 iPhone 主屏幕',
          description: 'Mac 上安静的菜单栏伴侣，以及 iPhone 上专注的主屏幕体验。',
        },
        {
          title: '保持准确',
          description:
            '会话在睡眠、唤醒与重新启动后仍保持正确，历史在实际截止时刻记录。',
        },
        {
          title: '离线优先同步',
          description:
            '没有网络也能继续专注。重新上线后，已登录的更改会同步到你的账户。',
        },
        {
          title: '说你的语言',
          description:
            '完整界面支持英语、土耳其语、德语、日语、韩语、简体中文、繁体中文、西班牙语、葡萄牙语（葡萄牙）、意大利语、波兰语、泰语与越南语，默认跟随系统语言，也可在设置中手动覆盖。',
        },
      ],
    },
    privacy: {
      eyebrow: '隐私优先设计',
      title: '你的专注只属于你。',
      description: `${PULSE_APP_NAME} 使用账户以便历史在设备间同步。我们只存储同步所需内容，从不出售你的数据，并将分析与专注历史分开。`,
      items: [
        '使用 Apple 或 Google 登录',
        '每台设备上的离线优先专注',
        '历史与已同步偏好的云同步',
        '应用内无广告',
        '可随时在设置或 iPhone 付费墙菜单中删除账户',
      ],
    },
    closing: {
      title: '为专注工作留出空间。',
      description: `在 App Store 获取适用于 iPhone 和 Mac 的 ${PULSE_APP_NAME}；如需帮助，可阅读隐私政策与支持页面。`,
      getSupport: '获取支持',
      privacy: '隐私',
    },
  },
  support: {
    metaTitle: `${PULSE_APP_NAME} 支持`,
    metaDescription: `${PULSE_APP_NAME} 在 iPhone 与 Mac 上的支持与常见问题，包括 iOS 1.17 的 Pomodoro Pro 订阅、免费试用、恢复购买、Focus Protection、登录、同步与账户删除。`,
    title: `${PULSE_APP_NAME} 支持`,
    intro: `${PULSE_APP_NAME} 是适用于 iPhone 与 Mac 的平和 Pomodoro 计时器。使用 Apple 或 Google 登录，即可在设备间同步 Focus History。自 iOS 1.17 起，使用主 iPhone 应用需要有效的 Pomodoro Pro 订阅、符合条件的免费试用，或此前购买的 Lifetime 权益。Mac 应用保持现有访问模式，不需要订阅。`,
    gettingStarted: {
      title: '开始使用',
      items: [
        {
          question: '如何开始、暂停、继续或完成专注时段？',
          answer:
            '在 Mac 上，点击菜单栏中的应用图标，选择专注、短休息或长休息，然后按开始。在 iPhone 上，打开应用，选择时段并按开始。可从正在进行的时段控件中暂停与继续。倒计时结束时时段会自动完成；也可从控件中停止或跳过。计时器运行时可以离开应用。在 iOS 1.17 或更高版本上，主计时器可用前需要有效的 Pro 权益。',
        },
        {
          question: '专注与休息计时器如何工作？',
          answer:
            '专注用于深度工作。短休息与长休息是休息时段。应用可在结束后建议下一步，但绝不会替你自动开始下一时段。打开设置以调整专注、短休息与长休息时长，或选择预设节奏并微调分钟数。',
        },
        {
          question: '标签与自定义标签如何工作？',
          answer:
            '你可以用内置标签标记时段，或用自己的名称与颜色创建自定义标签。所选标签会随时段保存，并可与账户同步。在 iPhone 上，标签需有效的 Pomodoro Pro 权益才可用。',
        },
        {
          question: 'Daily Focus Goals 与连续记录如何工作？',
          answer:
            '在设置中设定每天想要完成的专注时段数量。进度会显示在主页与 Focus History 中。登录后，连续记录会追踪完成专注时段的连续天数。',
        },
        {
          question: '如何查看效率统计与时段历史？',
          answer:
            '打开 Focus History / 摘要，查看合计、连续记录、每周进度、过往时段、Tag Insights 与筛选。在 iPhone 上，这些视图需要有效的 Pomodoro Pro 权益。',
        },
        {
          question: '如何更改语言与外观？',
          answer:
            '在设置中选择语言（系统或受支持语言）与外观（系统、浅色或深色）。这些偏好保留在每台设备上，不会同步。受支持语言为英语、土耳其语、德语、日语、韩语、简体中文、繁体中文、西班牙语、葡萄牙语（葡萄牙）、意大利语、波兰语、泰语与越南语。',
        },
      ],
    },
    accounts: {
      title: '账户',
      items: [
        {
          question: '为什么需要登录？',
          answer:
            '账户可让 Focus History、Daily Focus Goals 与已同步偏好在 iPhone 与 Mac 上跟随你。新安装会在使用计时器前要求登录。从旧版本升级的设备可在登录前继续使用本地历史。iPhone 上的 Pomodoro Pro 购买会归属已登录账户。',
        },
        {
          question: '如何使用 Apple 或 Google 登录？',
          answer:
            '在登录屏幕选择通过 Apple 继续或通过 Google 继续，并完成提供方流程。Apple 可能提供隐藏我的电子邮件。',
        },
        {
          question: '如何退出登录？',
          answer:
            '打开设置 → 账户 → 退出登录。若仍有未同步更改，应用可能请你先同步或仍要退出。在 iOS 1.17 付费墙上，打开右上角账户菜单并选择退出登录。退出登录不会删除账户。',
        },
        {
          question: '如何重新登录？',
          answer:
            '在登录屏幕使用相同的 Apple 或 Google 方式。该账户的云端历史会恢复到设备上。',
        },
        {
          question: '使用其他账户会怎样？',
          answer:
            '每个账户有各自的历史。登录另一账户不会合并无关历史。在已有本地时段的设备上确认历史认领前请谨慎选择。',
        },
        {
          question: '可以把 Apple 与 Google 关联到同一账户吗？',
          answer:
            '可以。在设置 → 账户中，若另一登录方式尚未被其他账户使用，即可关联。',
        },
      ],
    },
    cloudSync: {
      title: '云同步',
      items: [
        {
          question: '设备间同步哪些内容？',
          answer:
            '专注与休息时段历史（包括所选标签与任何时段备注）、你创建的标签、Daily Focus Goal 记录、与连续相关的账户数据，以及时段时长、每日目标、声音、动画、完成音与庆祝动物等已同步偏好。',
        },
        {
          question: '没有网络时会怎样？',
          answer:
            '登录后可在离线时继续使用计时器。新时段与更改会保留在设备上，直到有连接。在 iPhone 上，已验证的 Pro 权益可在缓存权益期结束前继续离线工作。',
        },
        {
          question: '重新联网后会怎样？',
          answer:
            '应用会将待同步更改同步到你的账户。同步为离线优先并最终一致，并非即时实时协作。',
        },
        {
          question: '如何在 iPhone 与 Mac 上使用同一账户？',
          answer:
            '在两台设备上安装应用，并用相同的 Apple 或 Google 账户登录。恢复完成后，Focus History 可出现在两台设备上。在 iPhone 上购买的 Pomodoro Pro 会为该已登录账户在所有支持 Pro 功能的设备上解锁 Pro。',
        },
        {
          question: '如果历史缺失怎么办？',
          answer:
            '确认已登录同一账户，等待恢复/同步完成，然后再次查看 Focus History。若登录了其他账户，该账户会显示其自有历史。',
        },
      ],
    },
    migration: {
      title: '从旧版本升级',
      items: [
        {
          question: '现有本地历史会怎样？',
          answer:
            '现有本地历史不会被悄悄删除。登录后，应用会在将该历史加入账户前询问。更新到 iOS 1.17 时，即使 iPhone 开始要求有效订阅，时段历史、标签与偏好仍会保留。',
        },
        {
          question: '应如何认领历史？',
          answer:
            '登录应拥有该历史的账户，查看添加你的历史屏幕，然后选择添加到此账户。若显示的账户不正确，请使用其他账户。时段之后无法移到另一账户。',
        },
        {
          question: '若设备与账户设置不同怎么办？',
          answer:
            '应用可能询问是保留此设备的设置还是使用账户设置。语言、外观、通知偏好与 Focus Protection 选择保留在设备本地。',
        },
      ],
    },
    notifications: {
      title: '通知与 Live Activities',
      items: [
        {
          question: '如何在 iPhone 上启用通知？',
          answer:
            '打开设置 → 通知并选择启用；若此前拒绝过权限，则打开系统设置。时段结束提醒需要通知权限。在 iOS 1.17 试用说明期间，应用也可能请求通知权限，以便在免费试用结束前提醒你。',
        },
        {
          question: 'Live Activities 如何工作？',
          answer:
            '在受支持的 iPhone 上，可选的 Live Activity 可在锁定屏幕与 Dynamic Island 上显示进行中的时段。可在设置中开关 Live Activities。Live Activities 不使用我们服务器的推送通知。',
        },
        {
          question: '如果通知已关闭怎么办？',
          answer:
            '没有通知权限时，时段结束提醒与免费试用提醒无法显示。使用设置 → 通知 → 打开设置，在 iOS 设置中开启。',
        },
      ],
    },
    pomodoroPro: {
      title: 'Pomodoro Pro 与订阅',
      items: [
        {
          question: 'iPhone 上需要订阅吗？',
          answer:
            '自 iOS 1.17 起需要。访问主 iPhone 应用需要有效的月度或年度订阅、符合条件的有效免费试用，或此前购买的 Lifetime 权益。现有免费用户需订阅才能在 iPhone 上继续使用。现有时段历史、标签与偏好会保留。Pomodoro Pro 在 iOS 1.17 上不是可选升级。',
        },
        {
          question: 'Mac 应用需要订阅吗？',
          answer:
            '不需要。Mac 应用保持现有访问模式，不需要 Pomodoro Pro。登录与同步方式不变。Focus Protection 及其他仅限 iPhone 的功能仍仅在具备有效 Pro 权益的 iPhone 上可用。',
        },
        {
          question: '有哪些订阅方案？',
          answer:
            '在 iPhone 上，Pomodoro Pro 通过 App Store 以月度与年度自动续订订阅提供。月度没有介绍性免费试用。年度可能为符合条件的 Apple 账户提供 3 天介绍性免费试用。当前价格在应用中显示，并取决于你的 App Store 店面。Lifetime 与 Limited Annual 不再面向新购买提供。',
        },
        {
          question: '谁可以获得年度免费试用？',
          answer:
            '试用资格由 Apple 订阅系统针对你的 Apple 账户决定。仅当 StoreKit 确认你符合条件时，付费墙才会显示免费试用；试用时长会在确认前显示在付费墙与 App Store 购买表中。并非每个新的 Pomodoro 账户都会获得免费试用。若不符合条件，将显示标准年度价格。',
        },
        {
          question: '现有订阅者与 Lifetime 购买者会怎样？',
          answer:
            '现有订阅者保留有效订阅访问。在已批准的价格过渡下，现有订阅者保留当前续订价格。此前购买 Lifetime 的用户保留永久访问并可恢复。现有 Limited Annual 订阅者保留其有效订阅权利。Lifetime 与 Limited Annual 不再可由新客户购买。',
        },
        {
          question: '在哪里开始订阅或查看方案？',
          answer:
            '在 iPhone 上按提示完成登录与引导。符合条件的账户会先看到免费试用说明，然后是预选年度的付费墙。购买后打开设置 → Pomodoro Pro 查看方案。Pro 归属已登录账户。',
        },
        {
          question: '如何恢复购买？',
          answer:
            '在 iOS 1.17 付费墙底部点按恢复（位于购买问题？下方），然后确认。获得访问后，也可从设置 → Pomodoro Pro 恢复。使用完成购买的同一 Apple 账户，保持在线，并保持登录 Pomodoro 账户。重新安装应用不会重置介绍优惠资格。',
        },
      ],
    },
    purchases: {
      title: '管理订阅与购买',
      items: [
        {
          question: '如何开始符合条件的年度免费试用？',
          answer:
            '在 iPhone 上登录，完成引导，如有显示则查看免费试用说明，在付费墙提供免费试用时选择年度，然后确认 App Store 购买表。仅当你的 Apple 账户符合条件时，Apple 才会开始试用。若不希望续订为付费年度订阅，请至少在试用结束前 24 小时取消。',
        },
        {
          question: '如何管理或取消订阅？',
          answer:
            '订阅由 Apple 计费。在 iPhone 上，打开付费墙账户菜单（右上角）→ 管理订阅，或前往设置 → Pomodoro Pro → 管理订阅，或打开 iOS 设置 → [你的姓名] → 订阅并选择 Pomodoro。至少在续订或免费试用结束前 24 小时取消。取消并不总是立即结束访问；根据 Apple 订阅条款，你可在剩余试用或付费期结束前继续访问。官方 Apple 指南：https://support.apple.com/en-us/118428',
        },
        {
          question: '如何申请退款？',
          answer:
            'App Store 退款请求由 Apple 处理，而非 Pomodoro。访问 https://reportaproblem.apple.com/，使用购买所用的 Apple 账户登录，找到交易并提交退款请求。退款是否获批由 Apple 决定，不保证通过。',
        },
        {
          question: '我已付款为何仍看到付费墙？',
          answer:
            '确认你已登录应拥有 Pro 的 Pomodoro 账户，且设备使用的是购买订阅或 Lifetime 解锁的 Apple 账户。在付费墙上点按恢复，等待连接后再试。若付款待处理（例如“询问购买”），批准后会解锁 Pro。若有效订阅出现付款问题，请在 App Store 设置中更新付款方式。',
        },
        {
          question: '若恢复找不到我的 Lifetime 购买怎么办？',
          answer:
            'Lifetime 曾是一次性 App Store 购买，现已停售，但过往购买者仍保留访问。登录 Pomodoro，使用购买 Lifetime 的同一 Apple 账户，在在线时于付费墙点按恢复并等待确认。若 App Store 登录了错误的 Apple 账户，请在 iOS 设置中切换账户后再次恢复。',
        },
        {
          question: '删除应用或 Pomodoro 账户会取消订阅吗？',
          answer:
            '不会。删除应用或删除 Pomodoro 账户不会取消 App Store 订阅。请在 Apple 订阅设置中另行取消。同样，取消订阅也不会删除你的 Pomodoro 账户或专注历史。',
        },
      ],
    },
    focusProtection: {
      title: 'Focus Protection',
      items: [
        {
          question: '什么是 Focus Protection？',
          answer:
            'Focus Protection 是在具备有效 Pomodoro Pro 权益时可在 iPhone 上使用的功能。它使用 Apple 的 Screen Time API，在专注时段运行时屏蔽你选择的应用、类别或网站。休息时段永不屏蔽。时段结束后，被屏蔽应用会自动解锁。你的屏蔽选择保留在该 iPhone 上，不会上传或同步。',
        },
        {
          question: '如何设置？',
          answer:
            '在 Pro 有效时，打开设置 → Focus Protection。按提示允许 Screen Time 访问，选择要屏蔽的内容，然后开启 Focus Protection。开始专注时段即可应用屏蔽。',
        },
        {
          question: '如何关闭或解锁应用？',
          answer:
            '在设置中打开 Focus Protection 并关闭该功能，或在时段结束后的屏蔽屏幕上使用解锁选项。要完全移除应用的 Screen Time 访问，请前往 iOS 设置 → 屏幕使用时间 → 具有屏幕使用时间访问权限的 App。',
        },
        {
          question: '若 Focus Protection 无效怎么办？',
          answer:
            '确认 Pro 有效、已允许 Screen Time 访问，并已选择要屏蔽的应用或类别。Focus Protection 仅在专注时段生效，不在休息时段生效。若在系统设置中撤销了访问，请打开应用并再次允许。权限更改后重启 iPhone 可能有帮助。',
        },
      ],
    },
    accountPrivacy: {
      title: '账户与隐私',
      items: [
        {
          question: '没有订阅时如何删除账户？',
          answer:
            '在 iOS 1.17 付费墙上，打开右上角账户菜单并选择删除账户，然后确认。无需有效订阅即可进入此菜单。获得应用访问后，也可使用设置 → 账户 → 删除账户。删除需要网络连接且无法撤销。',
        },
        {
          question: '删除账户会影响什么？',
          answer:
            '该账户的已同步云数据会被移除；若已存储，Sign in with Apple 授权会被撤销；会请求购买提供方删除与账户关联的购买记录（包括与之一同存储的任何 Apple Ads 归因）；并在你执行删除的设备上移除该账户数据。其他设备上的本地副本无法再同步；如需可在那些设备上移除应用或清除。提供方备份可能在有限恢复窗口内保留已删数据。Apple 保留其自有的 App Store 交易记录。删除 Pomodoro 账户不会取消 App Store 订阅。',
        },
        {
          question: '如何导出我的数据？',
          answer:
            '设置 → 账户 → 导出我的数据会保存包含时段、每日目标、已同步设置与账户资料的 JSON 文件。尚未认领的本地数据也可从登录屏幕导出。删除账户确认也可在删除前提供导出。',
        },
        {
          question: '隐私政策在哪里？',
          answer:
            '可从产品网站、付费墙上的隐私链接，或本站产品页上的隐私链接打开隐私政策。',
        },
      ],
    },
    requirements: {
      title: '系统要求',
      body: 'iPhone：iOS 17 或更高版本。Mac：macOS 14.6 或更高版本。自 iOS 1.17 起，使用主 iPhone 应用需要 Pomodoro Pro（月度、年度、符合条件的试用或此前的 Lifetime）。Focus Protection 在具备 Pro 的 iPhone 上可用。Mac 应用不需要订阅。',
    },
    contact: {
      title: '联系',
      body: '如需帮助、反馈或错误报告：',
    },
    privacyPolicyLink: '隐私政策',
  },
  privacy: {
    metaTitle: `${PULSE_APP_NAME} 隐私政策`,
    metaDescription: `${PULSE_APP_NAME} 隐私政策，涵盖 Apple 与 Google 登录、云同步、通过 RevenueCat 提供的 iOS 1.17 Pomodoro Pro 订阅、Focus Protection、TelemetryDeck 分析、iPhone 广告衡量、通过 RevenueCat 进行的 Apple Ads 归因、账户删除与隐私权利。`,
    title: '隐私政策',
    subtitle: `${PULSE_APP_NAME} — 适用于 Mac、iPhone 与 iPad 的 Pomodoro 计时器`,
    lastUpdated: '最后更新：2026 年 12 月 27 日',
    summary: {
      title: '摘要',
      body: `当你使用 Apple 或 Google 登录时，账户会在 Mac 与 iPhone 之间同步专注历史、每日目标与计时器设置。我们只存储应用为此所需的内容：你的电子邮件地址、账户标识符，以及你创建的专注数据。我们从不出售你的账户或专注数据。自 iOS 1.17 起，使用主应用需要在 iPhone 上使用 Pomodoro Pro；Apple 处理 App Store 付款，RevenueCat 将购买与权益状态关联到你的账户，以便你在任何登录处都能使用 Pro。Focus Protection 的应用选择永不离开你的 iPhone。你可以随时从设置或 iPhone 付费墙的账户菜单导出数据或删除账户。另外，应用可能通过 TelemetryDeck 发送注重隐私的产品分析。自 iOS 1.17 起，iPhone 应用也可能按下方广告衡量所述，衡量我们自己的广告是否带来安装与订阅。Mac 应用不包含这些广告衡量套件。自 iOS 1.25 起，你在 iPhone 上登录后，应用还会将 Apple 生成的 Apple Ads 归因令牌连同你的账户 ID 发送给 RevenueCat，以便我们了解某次安装是否来自我们的某个 Apple Ads 广告系列，详见下方 Apple Ads 归因。自 iOS 1.21 起，正在运行的计时器还可通过 Apple 投递的推送消息，在你已登录的 iPhone 与 iPad 之间实时共享，详见下方共享计时器。`,
    },
    localData: {
      title: '存储在设备上的数据',
      body: '你的计时器设置、时段偏好与专注历史使用标准系统存储保存在 Mac 或 iPhone 本地，以便计时器可离线工作。每台设备上登录的每个账户都有独立的本地存储。登录会话保存在系统钥匙串中。语言、外观、登录时打开、通知偏好、Live Activity 偏好、引导问卷答案与 Focus Protection 选择保留在每台设备上，不会作为原始答案同步。专注历史内容本身不会上传到我们的分析提供方。',
      migrationSafety:
        '当你首次在已有专注历史的设备上登录时，应用会在将该历史移入账户前询问。在我们的服务器确认移动之前，外加 90 天，应用会将先前本地副本与设备上的本地备份文件作为安全网保留，然后自动移除。',
    },
    accountAndSync: {
      title: '你的账户与已同步数据',
      intro: '若你登录，我们会处理：',
      items: [
        '联系信息：Sign in with Apple（可能是通过隐藏我的电子邮件提供的私人中继地址）或 Google 共享的电子邮件地址。我们不请求你的姓名。',
        '标识符：登录时创建的账户 ID，以及每次安装的随机 ID，仅用于同步、识别哪台设备进行了更改，以及（在 iPhone 与 iPad 上）将共享计时器更新送达正确的设备。',
        '专注数据：已完成与已删除的专注与休息时段（时间、时长、本地日期与时区、所选标签与任何时段备注）、你创建的标签（名称与颜色）、每日目标、最佳连续记录，以及已同步设置（时段时长、每日目标、声音、动画、完成音、庆祝动物）。',
        '共享计时器（iPhone 与 iPad，自 iOS 1.21 起）：你的账户上当前运行时段的状态（阶段、开始时间、计划或已用时间、所选标签的 ID，以及最后更改它的设备），以单条记录保存，每个新时段都会将其覆盖。为使计时器及其 Live Activity 在你的其他 iPhone 或 iPad 上保持最新，我们还会为每台设备存储 Apple 为后台更新与 Live Activities 签发的推送令牌、应用的 Bundle ID 与构建环境、应用语言，以及技术性投递结果（时间、状态与 Apple 的消息 ID）。Mac 应用不参与共享计时器。',
      ],
      closing:
        '这些数据仅用于提供同步、历史与账户功能。它们与你的账户关联，不用于广告跟踪，也不会为这些目的与下方处理者以外的第三方共享。',
    },
    onboarding: {
      title: '引导与个性化（iPhone）',
      body: '自 iOS 1.17 起，iPhone 应用包含重新设计的引导，帮助你制定专注计划。你在其中选择的答案（例如专注活动、挑战、分心偏好、每日专注目标、偏好时段时长及相关计划设置）会存储在该设备上以个性化计划。由计划产生的设置（例如所选标签、每日目标与时段时长偏好）可像其他已同步偏好一样与账户同步。我们不会将完整引导问卷作为单独记录上传到分析或广告平台。产品分析与广告衡量可能记录某个引导步骤已显示或完成（例如步骤名称如 activity 或 daily_goal），而不是你的答案文本。',
    },
    processors: {
      title: '处理者与存储位置',
      bodyBeforeSupabase: '账户与同步数据存储于',
      bodyAfterSupabase:
        '（数据库与身份验证），位于欧盟。登录由',
      orWord: '或',
      bodyAfterProviders:
        '处理，取决于你选择的选项。iPhone 上的 Pomodoro Pro 购买与权益，以及自 iOS 1.25 起的 Apple Ads 归因，由',
      bodyAfterRevenueCat:
        '管理（见下方购买与 Apple Ads 归因）。iPhone 与 iPad 的共享计时器更新由我们的 Supabase 服务器通过 Apple Push Notification service 发送。iPhone 上使用的广告衡量处理者在广告衡量中说明。数据在传输中加密，访问受限，使每个账户只能读取自己的数据。',
    },
    purchases: {
      title: '购买与订阅（iPhone）',
      bodyBeforeRevenueCat:
        '自 iOS 1.17 起，iPhone 上的 Pomodoro Pro 通过 App Store 以月度与年度自动续订订阅销售。符合条件的 Apple 账户可能仅在年度获得简短介绍性免费试用；月度没有试用。Lifetime 与 Limited Annual 不再面向新购买提供，但现有 Lifetime 与 Limited Annual 权益继续解锁 Pro。Apple 的 StoreKit 处理 App Store 付款与试用资格，我们从不接收你的支付卡详情。为验证订阅状态、管理权益、恢复以往购买，并在支持设备间为已登录账户同步符合条件的购买权利，应用会将你的账户 ID 分享给',
      bodyAfterRevenueCat:
        '，其将购买与权益历史（产品、购买与续订日期、试用或订阅状态以及终身解锁）关联到该 ID。此购买记录用于授予与恢复 Pro 访问。另外，当 iPhone 上广告衡量处于活动状态时，可能按广告衡量所述发送与购买相关的转化事件。自 iOS 1.25 起，RevenueCat 还会接收 Apple Ads 归因令牌，并将由此得到的广告系列归因与同一购买记录一同保存，详见 Apple Ads 归因。登录前不会向 RevenueCat 发送任何内容。',
    },
    focusProtection: {
      title: 'Focus Protection（iPhone）',
      body: 'Focus Protection 使用 Apple 的 Screen Time 框架（包括 Family Controls、Managed Settings 与 Device Activity），在专注时段运行时屏蔽你选择的应用、类别与网站。Apple 仅向应用提供你选择的不透明令牌：我们无法看到你选择了哪些应用或网站、你如何使用它们，或任何其他 Screen Time 使用信息。你的选择保留在该 iPhone 上，永不上传或同步到我们的服务器，也不会发送给分析或广告衡量提供方。我们不收集或出售 Screen Time 数据。你可以随时在应用中关闭 Focus Protection，或在设置 → 屏幕使用时间 → 具有屏幕使用时间访问权限的 App 中移除应用访问。',
    },
    retention: {
      title: '保留、备份与删除',
      items: [
        '只要账户存在，就会保留已同步数据。',
        '共享计时器推送令牌会在你于该设备退出登录、Apple 报告其不再有效，或 60 天未刷新后移除。共享计时器记录在账户存在期间保留，且仅包含最新的时段。',
        '删除账户会永久从我们的实时数据库删除你的账户与所有已同步数据，撤销应用已存储的 Sign in with Apple 授权，请求 RevenueCat 删除与账户关联的购买记录（包括与之一同存储的任何 Apple Ads 归因），并从你执行删除的设备上移除该账户数据。在 iOS 1.17 上，即使没有有效订阅，也可从设置 → 账户或付费墙账户菜单进入删除账户。其他设备上的本地副本无法再同步，并会保留到你在那些设备上删除应用，或在登录屏幕提供时移除。',
        '我们的数据库提供方保留 7 天的每日备份。已删数据可能在这些备份过期前仍留存；备份仅用于灾难恢复。我们也可能为同一目的保留最多 90 天的加密每周备份。',
        '删除账户不会取消 App Store 订阅；请在 Apple 账户设置中管理或取消。Apple 保留其自有的 App Store 交易记录。',
        '退出登录不会删除你的已同步数据，只会移除该设备的共享计时器推送令牌。尚未同步的更改会保留在设备上，直到同一账户再次登录。',
        '产品分析记录由 TelemetryDeck 按其保留实践处理，不用于恢复你的专注历史。广告衡量合作伙伴按其自身政策保留事件数据。',
        'Apple Ads 归因（iPhone，自 iOS 1.25 起）由 RevenueCat 与关联到你账户的购买记录一同保存，只要该记录存在就会保留。退出登录不会将其移除。当你删除账户时，我们会请求 RevenueCat 永久删除该记录，包括其中的归因；RevenueCat 以异步方式处理删除请求。归因令牌本身会在 Apple 生成后 24 小时过期。',
      ],
    },
    export: {
      title: '导出',
      body: '设置 → 账户 → 导出我的数据会保存包含时段、每日目标、已同步设置与账户资料的 JSON 文件。尚未移入账户的数据也可从登录屏幕导出。临时的共享计时器记录与推送令牌不包含在内。',
    },
    analytics: {
      title: '产品分析',
      introBeforeLink: '我们使用注重隐私的分析服务',
      introAfterLink:
        '，以了解应用在 Mac 与 iPhone 上的使用方式（例如：已开始或完成的专注或休息时段、打开历史、设置更改、通知权限结果、引导步骤进度、付费墙与订阅漏斗事件，以及选定的审核或迁移诊断）。信号不包含自由文本、姓名、电子邮件、时段备注或专注历史内容。',
      identifier:
        'TelemetryDeck 使用经过哈希的设备范围标识符识别安装，并可能附加非个人设备元数据（例如型号、操作系统版本与区域设置）。这些产品分析数据用于改进应用，不会由我们关联到你的身份，并与下方所述广告衡量分开。',
      learnMore: '了解更多：',
      faqLabel: 'TelemetryDeck Privacy FAQ',
    },
    advertising: {
      title: '广告衡量（iPhone，自 iOS 1.17 起）',
      intro:
        '我们在 Google、Instagram 与 TikTok 等平台上为 Pomodoro 投放广告。应用不显示广告。自 iOS 1.17 起，iPhone 应用包含 Google Analytics for Firebase、Meta SDK 与 TikTok Events SDK，以便衡量我们自己的广告是否带来安装、引导完成、付费墙浏览、试用与订阅。这些套件仅关联到 iPhone 应用，不关联到 Mac。在 iOS 1.25 中加入的、通过 RevenueCat 进行的 Apple Ads 归因以不同方式运作，并在下方单独章节中说明。',
      items: [
        {
          label: '对所有人（不跟踪）：',
          body: '在跟踪未获授权时，下方排除地区以外的符合条件安装仍可能在广告同意被拒绝的情况下使用 Google Analytics for Firebase。在该模式下，事件用于设置 Apple 的 SKAdNetwork 转化值，以便 Apple 向广告网络（包括 Meta 与 TikTok）报告匿名、延迟的安装归因。TikTok Events SDK 在应用启动时以跟踪禁用的有限模式启动；其安装与启动事件保留在设备上，仅在你稍后允许跟踪时才会发送给 TikTok。Meta 在该模式下不会收到衡量数据。此有限的 Google Analytics 路径是通过 Apple 归因机制进行的应用衡量，而非使用 Identifier for Advertisers（IDFA）的跨应用跟踪。',
        },
        {
          label: '仅当你允许跟踪时：',
          body: '在完成首次专注或 Stopwatch 时段后，应用会请求 App Tracking Transparency。在 iOS 17 至 iOS 25 上，会直接显示 ATT 提示。在 iOS 26 或更高版本上，会先显示 Apple 的 Declared Age Range 表单，并且仅当你分享你已满 18 岁时，才会随后显示 ATT 提示。若你允许跟踪，下方应用内时刻也可能发送给 Meta、TikTok 与 Google。允许跟踪时使用的数据包括 Device ID（IDFA）、Product Interaction、Coarse Location 与 Purchase History，以及应用范围设备标识符（例如 identifier for vendor）和基本设备信息（例如型号、操作系统版本、语言、时区与 IP 地址），以便这些合作伙伴将其匹配到与我们广告的互动。此版本未新增数据类型。你可稍后在 iOS 设置 → 隐私与安全性 → 跟踪中更改选择。无论你如何选择，应用的所有功能都同样可用。我们的 Firebase 配置中广告个性化始终关闭。自 iOS 1.25 起，允许跟踪还可能使 Apple Ads 归因成为详细归因，详见 Apple Ads 归因。',
        },
        {
          label: '应用内事件：',
          body: '可能衡量的时刻包括应用打开或激活、引导进度与完成、付费墙展示、首次完成的专注时段，以及免费试用、订阅或 Lifetime 购买转化（在适用时包括产品标识符、价格、货币与 App Store 交易标识符）。启用该提供方时，也可能在 Firebase 中记录订阅漏斗诊断。',
        },
        {
          label: '绝不会发送的内容：',
          body: '永不发送给广告衡量合作伙伴的内容：你的电子邮件地址、姓名、Pomodoro 账户 ID、专注历史内容、标签名称、时段备注或 Focus Protection 选择。管理 Pomodoro Pro 购买的 RevenueCat 会收到你的账户 ID 以及 Apple Ads 归因令牌，详见 Apple Ads 归因。',
        },
        {
          label: '不进行衡量的情况：',
          body: 'Meta 与 TikTok 不会从分享未满 18 岁的人、拒绝年龄或 ATT 提示的人、来自 TestFlight 或 App Review 的安装，以及欧洲经济区、英国与瑞士的 App Store 账户接收数据。对于这些用户，Google Analytics for Firebase 在所有广告同意均被拒绝的情况下运行。所有用户的安装归因仍可通过 Apple 的隐私保护型 SKAdNetwork 进行：Apple 向广告网络（包括 TikTok 与 Meta）发送聚合、匿名化的安装回传。Google Analytics for Firebase 设置 SKAdNetwork 转化值。通过 RevenueCat 进行的标准 Apple Ads 归因不受这些排除情况限制；见下方 Apple Ads 归因。',
        },
      ],
      learnMore: '了解更多：',
      googleLinkLabel: 'Google 如何使用来自使用其服务的应用的信息',
      metaLinkLabel: 'Meta Privacy Policy',
      tiktokLinkLabel: 'TikTok Privacy Policy',
    },
    appleAdsAttribution: {
      title: 'Apple Ads 归因（iPhone，自 iOS 1.25 起）',
      intro:
        '我们还在 App Store 上通过 Apple Ads 为 Pomodoro 投放广告。自 iOS 1.25 起，iPhone 应用使用已负责管理 Pomodoro Pro 购买的 RevenueCat，了解某次安装是否来自我们的某个 Apple Ads 广告系列，以便我们查看哪些广告系列带来试用与订阅。此功能通过 RevenueCat SDK（版本 5.98.0）使用 Apple 的 AdServices 框架。Mac 应用不使用 Apple Ads 归因。',
      items: [
        {
          label: '发送的内容与时机：',
          body: '在你于 iPhone 上登录后，Apple 的 AdServices 框架会在你的设备上生成一个有效期为 24 小时的归因令牌。应用会将此令牌连同你的 Pomodoro 账户 ID（即 RevenueCat 已用于你的购买的同一标识符）发送给 RevenueCat。与 RevenueCat SDK 发出的每个请求一样，此请求也包含应用的 identifier for vendor（IDFV）和基本设备信息（例如型号与操作系统版本）。登录前不会发送任何内容。若你在更新到 iOS 1.25 时已经登录，则会在你首次打开更新后的应用时发送该令牌。在应用的每次安装中，每个账户最多只发送一次该令牌。',
        },
        {
          label: 'RevenueCat 从 Apple 接收的内容：',
          body: 'RevenueCat 使用该令牌向 Apple 请求归因记录。若安装来自我们的某个 Apple Ads 广告系列，RevenueCat 会将 Apple 返回的值（例如广告系列、广告组、关键词、广告，以及广告系列的国家或地区）与关联到你账户的客户记录一同存储，以便将试用、订阅与续订归因于该广告系列。若安装并非来自 Apple Ads，或 Apple 无法匹配，则不会记录任何广告系列。',
        },
        {
          label: '标准归因（无需跟踪权限）：',
          body: '标准归因不需要 App Tracking Transparency（ATT）权限。无论你的跟踪选择如何都会使用，包括你拒绝跟踪或从未被询问的情况，并且不受广告衡量中所述的年龄、地区或 TestFlight 排除情况限制。对于新的登录，令牌会在登录后立即发送，早于你完成首个时段后出现的跟踪询问，因此归因通常为标准归因。',
        },
        {
          label: '详细归因（仅当你允许跟踪时）：',
          body: '在 Apple 提供时，详细归因还可能包括你点按或查看广告的日期与时间。仅当生成令牌时已允许该应用进行跟踪，才可能使用详细归因：例如，你在令牌发送之前已在广告衡量中所述的现有 ATT 提示中允许跟踪（包括在应用的早期版本中允许），或者你在因之前的尝试未完成而尚未为你的账户发送令牌期间稍后允许跟踪。允许跟踪不会显示任何额外提示。应用不会询问分享未满 18 岁的人是否允许跟踪，因此只有在他们分享年龄之前已允许该应用进行跟踪时，详细归因才可适用于他们。',
        },
        {
          label: '不会使用的内容：',
          body: 'Apple Ads 归因不使用 Identifier for Advertisers（IDFA），也不会新增任何权限。它不会发送你的电子邮件地址、姓名、专注历史、标签名称、时段备注或 Focus Protection 选择。',
        },
        {
          label: '保留与删除：',
          body: 'RevenueCat 会将归因与关联到你账户的购买记录一同保存，只要该记录存在就会保留。当你删除账户时，我们会请求 RevenueCat 永久删除该记录，包括其中的归因。Apple 依据 Apple 的隐私政策处理其自有的 Apple Ads 数据。',
        },
      ],
      learnMore: '了解更多：',
      revenueCatLinkLabel: 'RevenueCat 隐私政策',
      appleLinkLabel: 'Apple 广告与隐私',
    },
    appStoreUpdates: {
      title: 'App Store 更新',
      body: '若你在设置中使用“检查更新”，应用可能联系 Apple，查看 App Store 是否有更新版本。',
    },
    launchAtLogin: {
      title: '登录时打开（Mac）',
      body: '若你在 Mac 设置中启用登录时打开，应用会使用 macOS 系统 API 注册为登录项。此偏好由你控制，可随时禁用。',
    },
    notifications: {
      title: '通知与 Live Activities（iPhone 与 iPad）',
      body: '在 iPhone 与 iPad 上，可选的本地通知与 Live Activities 可帮助你在时段结束时获知，或在锁定屏幕与 Dynamic Island 上保持进行中的时段可见。自 iOS 1.17 起，应用也可能在符合条件的免费试用结束前安排本地提醒；时段结束提醒与试用提醒都是本地通知，不是来自我们服务器的推送消息。当你选择启用相关功能时会请求权限。自 iOS 1.21 起，当你在多台 iPhone 或 iPad 上登录时，我们的服务器会通过 Apple Push Notification service 发送静默后台推送与 Live Activity 更新，使在一台设备上开始、暂停或停止的时段同步反映到其他设备上。这些推送仅包含计时器信息（阶段、开始与结束时间、暂停时长，以及今日的时段数与专注时间），不包含你的电子邮件、标签名称或时段备注。推送由 Apple 投递，不保证送达。你可以在 iOS 设置中关闭本应用的 Live Activities。',
    },
    whatWeDoNotDo: {
      title: '我们不会做的事',
      items: [
        '应用内不展示广告',
        '不出售个人信息',
        '不与广告平台共享你的电子邮件、账户 ID、专注历史、标签名称、时段备注或 Focus Protection 选择',
        '不为分析访问你的通讯录、照片、精确位置、相机或麦克风',
        '不收集或上传超出 Apple 为设备上 Focus Protection 提供的不透明令牌之外的 Screen Time 使用详情',
      ],
    },
    children: {
      title: '儿童',
      body: `${PULSE_APP_NAME} 不会在账户同步所需范围之外故意收集儿童的个人信息，如上所述。产品分析信号是匿名的，不包含个人内容。自 iOS 1.17 起，通过 Apple 的 Declared Age Range 表单分享未满 18 岁的人不会被 Meta、TikTok 或 Google 用于广告衡量，且在 iOS 26 或更高版本上，App Tracking Transparency 提示仅向分享已满 18 岁的人显示。自 iOS 1.25 起，无需跟踪权限的标准 Apple Ads 归因适用于每位已登录的 iPhone 用户，包括未满 18 岁的人。由于应用不会询问分享未满 18 岁的人是否允许跟踪，因此只有在他们分享年龄之前已允许该应用进行跟踪时，详细归因才适用于他们。`,
    },
    privacyRights: {
      title: '你的隐私权利（包括 GDPR 与 KVKK）',
      intro:
        '根据你的居住地，你可能享有欧盟/英国《通用数据保护条例》（GDPR）、土耳其《个人数据保护法》（KVKK）及类似法律下的权利。在适用法律允许的范围内，这些权利可能包括：',
      items: [
        '请求访问我们持有的与你账户相关的个人数据',
        '请求更正不准确的个人数据',
        '从应用导出你的数据（设置 → 账户 → 导出我的数据）',
        '删除你的账户与已同步数据（设置 → 账户 → 删除账户，或 iPhone 付费墙账户菜单），或请求我们协助删除',
        '在法律提供该权利的情况下反对或限制某些处理',
        '向当地数据保护机构提出投诉',
      ],
      closing:
        '账户与同步数据与我们的处理者 Supabase 一同存储在欧盟。要行使这些权利，请在可用时使用应用内控件，或通过下方电子邮件联系我们。我们会按适用法律要求回应经验证的请求。我们不出售个人数据。',
    },
    changes: {
      title: '变更',
      body: '若本政策变更，更新版本将在此 URL 发布，并附上新的“最后更新”日期。',
    },
    contact: {
      title: '联系',
      body: '关于本政策或隐私权利的问题：',
    },
  },
}
