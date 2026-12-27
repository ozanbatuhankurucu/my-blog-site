import { PULSE_APP_NAME } from '../../constants'
import type { PulseMessages } from './types'

export const zhHantMessages: PulseMessages = {
  languageLabel: '頁面語言',
  video: {
    ariaLabel: `${PULSE_APP_NAME} 產品導覽`,
    playLabel: '播放導覽',
    unsupported: '您的瀏覽器不支援嵌入式影片。',
  },
  landing: {
    metaTitle: `${PULSE_APP_NAME} — 適用於 iPhone 與 Mac 的專注計時器`,
    metaDescription: `${PULSE_APP_NAME} 是一款面向 iPhone 與 Mac 的平靜番茄鐘計時器，提供 Focus History、Daily Focus Goals、Apple 與 Google 登入，以及跨裝置的離線優先同步。`,
    heroImageAlt: `${PULSE_APP_NAME} 專注計時器與每週歷史概覽`,
    backToProjects: '返回專案',
    availableOnAppStore: '可在 App Store 取得',
    availabilityLine: 'iOS 17+ · macOS 14.6+',
    eyebrow: '適用於 iPhone 與 Mac 的專注計時器',
    tagline: '一款協助你專注的溫和番茄鐘計時器 — 可用於 iPhone 與 Mac 選單列。',
    description: `開始一次專注工作階段，休息一下，並把歷史記錄隨身攜帶。使用 Apple 或 Google 登入後，Daily Focus Goals、Focus History 以及已同步的偏好設定會隨你的帳號保留在 iPhone 與 Mac 上 — 同時計時器在離線時仍可運作。`,
    downloadCta: '在 App Store 下載',
    watchDemo: '觀看實際示範',
    supportCta: '支援',
    stats: {
      platformLabel: '平台',
      platformValue: 'iPhone 與 Mac',
      languagesLabel: '語言',
      languagesValue: '13 種語言',
      dataLabel: '同步',
      dataValue: '離線優先',
      builtWithLabel: '技術',
      builtWithValue: 'SwiftUI + AppKit',
    },
    demo: {
      eyebrow: '更安靜的專注方式',
      title: '需要時在身旁，不需要時就退場。',
      description: `在 Mac 上從選單列開啟 ${PULSE_APP_NAME}，選擇一次工作階段，然後關閉彈出視窗。在 iPhone 上從主畫面開始專注，並在支援的裝置上透過 Live Activities 繼續。你工作的同時，計時器也在運行。`,
      caption:
        '專注與休息計時器、Daily Focus Goals、Focus History、連續紀錄、13 種語言在地化，以及可選的完成提醒。',
    },
    rhythm: {
      eyebrow: '由你掌控的節奏',
      title: '專注、暫停、恢復、重複。',
      description: `${PULSE_APP_NAME} 會建議接下來做什麼，但絕不會替你開始工作階段。每項時長都可依當天安排調整。`,
    },
    featureShowcases: [
      {
        title: '專注',
        badge: '1–120 分鐘',
        description:
          '倒數計時在你工作時安靜運行。暫停、重設或略過 — 在 iPhone 與 Mac 上，控制權始終在你手中。',
        imageFile: 'focus-running.png',
        alt: `${PULSE_APP_NAME} 正在運行的專注工作階段，含暫停控制與倒數計時`,
      },
      {
        title: '選單列',
        badge: 'Mac',
        description:
          '在 Mac 上可在選單列顯示或隱藏剩餘時間。固定寬度的狀態項目保持位置穩定，不會推移彈出視窗，最長顯示至 120:00。',
        imageFile: 'menubar.png',
        alt: `${PULSE_APP_NAME} 倒數計時顯示在 macOS 選單列`,
      },
      {
        title: '自訂',
        badge: '你的規則',
        description:
          '彈性時長、Daily Focus Goals、完成音效與動畫、13 種介面語言，以及外觀偏好。',
        imageFile: 'settings.png',
        alt: `${PULSE_APP_NAME} 關於時長、完成提醒、語言與目標的設定`,
      },
    ],
    history: {
      eyebrow: '沒有壓力的進度',
      title: '看見工作的累積。',
      description:
        '開啟 Focus History 查看總計與連續紀錄。登入後，歷史可在 iPhone 與 Mac 之間同步，進度會跟隨你。',
      items: ['總專注時間', '已完成工作階段數', '目前連續紀錄', '最佳連續紀錄', 'Daily Focus Goals'],
      imageAlt: `${PULSE_APP_NAME} 每週專注歷史，含工作階段數、專注小時數與連續紀錄`,
    },
    feedback: {
      eyebrow: '溫和回饋，照你的方式',
      title: '讓完成更有成就感。',
      description: `可從六種平靜完成音效與六種動物慶祝動畫中選擇，也可全部關閉。當專注、短休息或長休息工作階段結束時，${PULSE_APP_NAME} 會顯示相應訊息。`,
      items: [
        '針對工作階段的完成標題與副標題',
        '支援 13 種語言的介面，預設跟隨系統語言',
        '每台裝置上的語言與外觀偏好',
        'iPhone 上可選的通知與 Live Activities',
      ],
      settingsImageAlt: `${PULSE_APP_NAME} 關於時長、語言、完成音效與目標的設定`,
      celebrationImageAlt: `${PULSE_APP_NAME} 工作階段完成時的兔子慶祝動畫`,
      soundNames: ['Forest Birds', 'Crystal Chime', 'Gentle Marimba', 'Rain Drops', 'Soft Bell', 'Zen Gong'],
      animalNames: ['猴子', '無尾熊', '貓', '狐狸', '熊貓', '兔子'],
    },
    native: {
      eyebrow: '原生設計',
      title: '為在 Apple 裝置上自然好用而生。',
      description: `SwiftUI、AppKit 與系統慣例讓 ${PULSE_APP_NAME} 快速而熟悉 — 全程提供 VoiceOver 標籤與 Reduce Motion 支援。`,
      features: [
        {
          title: 'Mac 選單列與 iPhone 主畫面',
          description: 'Mac 上安靜的選單列夥伴，以及 iPhone 上專注的主畫面體驗。',
        },
        {
          title: '保持準確',
          description:
            '工作階段在睡眠、喚醒與重新啟動後仍保持正確，歷史在實際截止時刻記錄。',
        },
        {
          title: '離線優先同步',
          description:
            '沒有網路也能繼續專注。重新上線後，已登入的變更會同步到你的帳號。',
        },
        {
          title: '說你的語言',
          description:
            '完整介面支援英語、土耳其語、德語、日語、韓語、簡體中文、繁體中文、西班牙語、葡萄牙語（葡萄牙）、義大利語、波蘭語、泰語與越南語，預設跟隨系統語言，也可在設定中手動覆寫。',
        },
      ],
    },
    privacy: {
      eyebrow: '隱私優先設計',
      title: '你的專注只屬於你。',
      description: `${PULSE_APP_NAME} 使用帳號以便歷史在裝置間同步。我們只儲存同步所需內容，從不出售你的資料，並將分析與專注歷史分開。`,
      items: [
        '使用 Apple 或 Google 登入',
        '每台裝置上的離線優先專注',
        '歷史與已同步偏好的雲端同步',
        'App 內無廣告',
        '可隨時在設定或 iPhone 付費牆選單中刪除帳號',
      ],
    },
    closing: {
      title: '為專注工作留出空間。',
      description: `在 App Store 取得適用於 iPhone 與 Mac 的 ${PULSE_APP_NAME}；如需協助，可閱讀隱私權政策與支援頁面。`,
      getSupport: '取得支援',
      privacy: '隱私',
    },
  },
  support: {
    metaTitle: `${PULSE_APP_NAME} 支援`,
    metaDescription: `${PULSE_APP_NAME} 在 iPhone 與 Mac 上的支援與常見問題，包括 iOS 1.17 的 Pomodoro Pro 訂閱、免費試用、恢復購買、Focus Protection、登入、同步與帳號刪除。`,
    title: `${PULSE_APP_NAME} 支援`,
    intro: `${PULSE_APP_NAME} 是適用於 iPhone 與 Mac 的平和 Pomodoro 計時器。使用 Apple 或 Google 登入，即可在裝置間同步 Focus History。自 iOS 1.17 起，使用主 iPhone 應用需要有效的 Pomodoro Pro 訂閱、符合條件的免費試用，或此前購買的 Lifetime 權益。Mac 應用保持現有存取模式，不需要訂閱。`,
    gettingStarted: {
      title: '開始使用',
      items: [
        {
          question: '如何開始、暫停、繼續或完成專注時段？',
          answer:
            '在 Mac 上，點擊選單欄中的應用圖標，選擇專注、短休息或長休息，然後按開始。在 iPhone 上，開啟應用，選擇時段並按開始。可從正在進行的時段控件中暫停與繼續。倒計時結束時時段會自動完成；也可從控件中停止或跳過。計時器運行時可以離開應用。在 iOS 1.17 或更高版本上，主計時器可用前需要有效的 Pro 權益。',
        },
        {
          question: '專注與休息計時器如何工作？',
          answer:
            '專注用於深度工作。短休息與長休息是休息時段。應用可在結束後建議下一步，但絕不會替你自動開始下一時段。開啟設定以調整專注、短休息與長休息時長，或選擇預設節奏並微調分鐘數。',
        },
        {
          question: '標籤與自定義標籤如何工作？',
          answer:
            '你可以用內置標籤標記時段，或用自己的名稱與顏色建立自定義標籤。所選標籤會隨時段保存，並可與帳號同步。在 iPhone 上，標籤需有效的 Pomodoro Pro 權益才可用。',
        },
        {
          question: 'Daily Focus Goals 與連續記錄如何工作？',
          answer:
            '在設定中設定每天想要完成的專注時段數量。進度會顯示在主頁與 Focus History 中。登入後，連續記錄會追蹤完成專注時段的連續天數。',
        },
        {
          question: '如何查看效率統計與時段歷史？',
          answer:
            '開啟 Focus History / 摘要，查看合計、連續記錄、每週進度、過往時段、Tag Insights 與篩選。在 iPhone 上，這些視圖需要有效的 Pomodoro Pro 權益。',
        },
        {
          question: '如何更改語言與外觀？',
          answer:
            '在設定中選擇語言（系統或受支援語言）與外觀（系統、淺色或深色）。這些偏好保留在每臺裝置上，不會同步。受支援語言為英語、土耳其語、德語、日語、韓語、簡體中文、繁體中文、西班牙語、葡萄牙語（葡萄牙）、義大利語、波蘭語、泰語與越南語。',
        },
      ],
    },
    accounts: {
      title: '帳號',
      items: [
        {
          question: '為什麼需要登入？',
          answer:
            '帳號可讓 Focus History、Daily Focus Goals 與已同步偏好在 iPhone 與 Mac 上跟隨你。新安裝會在使用計時器前要求登入。從舊版本升級的裝置可在登入前繼續使用本地歷史。iPhone 上的 Pomodoro Pro 購買會歸屬已登入帳號。',
        },
        {
          question: '如何使用 Apple 或 Google 登入？',
          answer:
            '在登入螢幕選擇通過 Apple 繼續或通過 Google 繼續，並完成提供方流程。Apple 可能提供隱藏我的電子郵件。',
        },
        {
          question: '如何退出登入？',
          answer:
            '開啟設定 → 帳號 → 退出登入。若仍有未同步更改，應用可能請你先同步或仍要退出。在 iOS 1.17 付費牆上，開啟右上角帳號選單並選擇退出登入。退出登入不會刪除帳號。',
        },
        {
          question: '如何重新登入？',
          answer:
            '在登入螢幕使用相同的 Apple 或 Google 方式。該帳號的雲端歷史會恢復到裝置上。',
        },
        {
          question: '使用其他帳號會怎樣？',
          answer:
            '每個帳號有各自的歷史。登入另一帳號不會合併無關歷史。在已有本地時段的裝置上確認歷史認領前請謹慎選擇。',
        },
        {
          question: '可以把 Apple 與 Google 關聯到同一帳號嗎？',
          answer:
            '可以。在設定 → 帳號中，若另一登入方式尚未被其他帳號使用，即可關聯。',
        },
      ],
    },
    cloudSync: {
      title: '雲同步',
      items: [
        {
          question: '裝置間同步哪些內容？',
          answer:
            '專注與休息時段歷史（包括所選標籤與任何時段備註）、你建立的標籤、Daily Focus Goal 記錄、與連續相關的帳號資料，以及時段時長、每日目標、聲音、動畫、完成音與慶祝動物等已同步偏好。',
        },
        {
          question: '沒有網路時會怎樣？',
          answer:
            '登入後可在離線時繼續使用計時器。新時段與更改會保留在裝置上，直到有連接。在 iPhone 上，已驗證的 Pro 權益可在緩存權益期結束前繼續離線工作。',
        },
        {
          question: '重新聯網後會怎樣？',
          answer:
            '應用會將待同步更改同步到你的帳號。同步為離線優先並最終一致，並非即時即時協作。',
        },
        {
          question: '如何在 iPhone 與 Mac 上使用同一帳號？',
          answer:
            '在兩臺裝置上安裝應用，並用相同的 Apple 或 Google 帳號登入。恢復完成後，Focus History 可出現在兩臺裝置上。在 iPhone 上購買的 Pomodoro Pro 會為該已登入帳號在所有支援 Pro 功能的裝置上解鎖 Pro。',
        },
        {
          question: '如果歷史缺失怎麼辦？',
          answer:
            '確認已登入同一帳號，等待恢復/同步完成，然後再次查看 Focus History。若登入了其他帳號，該帳號會顯示其自有歷史。',
        },
      ],
    },
    migration: {
      title: '從舊版本升級',
      items: [
        {
          question: '現有本地歷史會怎樣？',
          answer:
            '現有本地歷史不會被悄悄刪除。登入後，應用會在將該歷史加入帳號前詢問。更新到 iOS 1.17 時，即使 iPhone 開始要求有效訂閱，時段歷史、標籤與偏好仍會保留。',
        },
        {
          question: '應如何認領歷史？',
          answer:
            '登入應擁有該歷史的帳號，查看添加你的歷史螢幕，然後選擇添加到此帳號。若顯示的帳號不正確，請使用其他帳號。時段之後無法移到另一帳號。',
        },
        {
          question: '若裝置與帳號設定不同怎麼辦？',
          answer:
            '應用可能詢問是保留此裝置的設定還是使用帳號設定。語言、外觀、通知偏好與 Focus Protection 選擇保留在裝置本地。',
        },
      ],
    },
    notifications: {
      title: '通知與 Live Activities',
      items: [
        {
          question: '如何在 iPhone 上啟用通知？',
          answer:
            '開啟設定 → 通知並選擇啟用；若此前拒絕過權限，則開啟系統設定。時段結束提醒需要通知權限。在 iOS 1.17 試用說明期間，應用也可能請求通知權限，以便在免費試用結束前提醒你。',
        },
        {
          question: 'Live Activities 如何工作？',
          answer:
            '在受支援的 iPhone 上，可選的 Live Activity 可在鎖定螢幕與 Dynamic Island 上顯示進行中的時段。可在設定中開關 Live Activities。Live Activities 不使用我們伺服器的推送通知。',
        },
        {
          question: '如果通知已關閉怎麼辦？',
          answer:
            '沒有通知權限時，時段結束提醒與免費試用提醒無法顯示。使用設定 → 通知 → 開啟設定，在 iOS 設定中開啟。',
        },
      ],
    },
    pomodoroPro: {
      title: 'Pomodoro Pro 與訂閱',
      items: [
        {
          question: 'iPhone 上需要訂閱嗎？',
          answer:
            '自 iOS 1.17 起需要。存取主 iPhone 應用需要有效的月度或年度訂閱、符合條件的有效免費試用，或此前購買的 Lifetime 權益。現有免費使用者需訂閱才能在 iPhone 上繼續使用。現有時段歷史、標籤與偏好會保留。Pomodoro Pro 在 iOS 1.17 上不是可選升級。',
        },
        {
          question: 'Mac 應用需要訂閱嗎？',
          answer:
            '不需要。Mac 應用保持現有存取模式，不需要 Pomodoro Pro。登入與同步方式不變。Focus Protection 及其他僅限 iPhone 的功能仍僅在具備有效 Pro 權益的 iPhone 上可用。',
        },
        {
          question: '有哪些訂閱方案？',
          answer:
            '在 iPhone 上，Pomodoro Pro 通過 App Store 以月度與年度自動續訂訂閱提供。月度沒有介紹性免費試用。年度可能為符合條件的 Apple 帳號提供 3 天介紹性免費試用。當前價格在應用中顯示，並取決於你的 App Store 店面。Lifetime 與 Limited Annual 不再面向新購買提供。',
        },
        {
          question: '誰可以獲得年度免費試用？',
          answer:
            '試用資格由 Apple 訂閱系統針對你的 Apple 帳號決定。僅當 StoreKit 確認你符合條件時，付費牆才會顯示免費試用；試用時長會在確認前顯示在付費牆與 App Store 購買表中。並非每個新的 Pomodoro 帳號都會獲得免費試用。若不符合條件，將顯示標準年度價格。',
        },
        {
          question: '現有訂閱者與 Lifetime 購買者會怎樣？',
          answer:
            '現有訂閱者保留有效訂閱存取。在已批准的價格過渡下，現有訂閱者保留當前續訂價格。此前購買 Lifetime 的使用者保留永久存取並可恢復。現有 Limited Annual 訂閱者保留其有效訂閱權利。Lifetime 與 Limited Annual 不再可由新客戶購買。',
        },
        {
          question: '在哪裡開始訂閱或查看方案？',
          answer:
            '在 iPhone 上按提示完成登入與引導。符合條件的帳號會先看到免費試用說明，然後是預選年度的付費牆。購買後開啟設定 → Pomodoro Pro 查看方案。Pro 歸屬已登入帳號。',
        },
        {
          question: '如何恢復購買？',
          answer:
            '在 iOS 1.17 付費牆底部點按恢復（位於購買問題？下方），然後確認。獲得存取後，也可從設定 → Pomodoro Pro 恢復。使用完成購買的同一 Apple 帳號，保持在線，並保持登入 Pomodoro 帳號。重新安裝應用不會重置介紹優惠資格。',
        },
      ],
    },
    purchases: {
      title: '管理訂閱與購買',
      items: [
        {
          question: '如何開始符合條件的年度免費試用？',
          answer:
            '在 iPhone 上登入，完成引導，如有顯示則查看免費試用說明，在付費牆提供免費試用時選擇年度，然後確認 App Store 購買表。僅當你的 Apple 帳號符合條件時，Apple 才會開始試用。若不希望續訂為付費年度訂閱，請至少在試用結束前 24 小時取消。',
        },
        {
          question: '如何管理或取消訂閱？',
          answer:
            '訂閱由 Apple 計費。在 iPhone 上，開啟付費牆帳號選單（右上角）→ 管理訂閱，或前往設定 → Pomodoro Pro → 管理訂閱，或開啟 iOS 設定 → [你的姓名] → 訂閱並選擇 Pomodoro。至少在續訂或免費試用結束前 24 小時取消。取消並不總是立即結束存取；根據 Apple 訂閱條款，你可在剩餘試用或付費期結束前繼續存取。官方 Apple 指南：https://support.apple.com/en-us/118428',
        },
        {
          question: '如何申請退款？',
          answer:
            'App Store 退款請求由 Apple 處理，而非 Pomodoro。存取 https://reportaproblem.apple.com/，使用購買所用的 Apple 帳號登入，找到交易並提交退款請求。退款是否獲批由 Apple 決定，不保證通過。',
        },
        {
          question: '我已付款為何仍看到付費牆？',
          answer:
            '確認你已登入應擁有 Pro 的 Pomodoro 帳號，且裝置使用的是購買訂閱或 Lifetime 解鎖的 Apple 帳號。在付費牆上點按恢復，等待連接後再試。若付款待處理（例如“詢問購買”），批准後會解鎖 Pro。若有效訂閱出現付款問題，請在 App Store 設定中更新付款方式。',
        },
        {
          question: '若恢復找不到我的 Lifetime 購買怎麼辦？',
          answer:
            'Lifetime 曾是一次性 App Store 購買，現已停售，但過往購買者仍保留存取。登入 Pomodoro，使用購買 Lifetime 的同一 Apple 帳號，在在線時於付費牆點按恢復並等待確認。若 App Store 登入了錯誤的 Apple 帳號，請在 iOS 設定中切換帳號後再次恢復。',
        },
        {
          question: '刪除應用或 Pomodoro 帳號會取消訂閱嗎？',
          answer:
            '不會。刪除應用或刪除 Pomodoro 帳號不會取消 App Store 訂閱。請在 Apple 訂閱設定中另行取消。同樣，取消訂閱也不會刪除你的 Pomodoro 帳號或專注歷史。',
        },
      ],
    },
    focusProtection: {
      title: 'Focus Protection',
      items: [
        {
          question: '什麼是 Focus Protection？',
          answer:
            'Focus Protection 是在具備有效 Pomodoro Pro 權益時可在 iPhone 上使用的功能。它使用 Apple 的 Screen Time API，在專注時段運行時屏蔽你選擇的應用、類別或網站。休息時段永不屏蔽。時段結束後，被屏蔽應用會自動解鎖。你的屏蔽選擇保留在該 iPhone 上，不會上傳或同步。',
        },
        {
          question: '如何設定？',
          answer:
            '在 Pro 有效時，開啟設定 → Focus Protection。按提示允許 Screen Time 存取，選擇要屏蔽的內容，然後開啟 Focus Protection。開始專注時段即可應用屏蔽。',
        },
        {
          question: '如何關閉或解鎖應用？',
          answer:
            '在設定中開啟 Focus Protection 並關閉該功能，或在時段結束後的屏蔽螢幕上使用解鎖選項。要完全移除應用的 Screen Time 存取，請前往 iOS 設定 → 螢幕使用時間 → 具有螢幕使用時間存取權限的 App。',
        },
        {
          question: '若 Focus Protection 無效怎麼辦？',
          answer:
            '確認 Pro 有效、已允許 Screen Time 存取，並已選擇要屏蔽的應用或類別。Focus Protection 僅在專注時段生效，不在休息時段生效。若在系統設定中撤銷了存取，請開啟應用並再次允許。權限更改後重啟 iPhone 可能有幫助。',
        },
      ],
    },
    accountPrivacy: {
      title: '帳號與隱私',
      items: [
        {
          question: '沒有訂閱時如何刪除帳號？',
          answer:
            '在 iOS 1.17 付費牆上，開啟右上角帳號選單並選擇刪除帳號，然後確認。無需有效訂閱即可進入此選單。獲得應用存取後，也可使用設定 → 帳號 → 刪除帳號。刪除需要網路連接且無法撤銷。',
        },
        {
          question: '刪除帳號會影響什麼？',
          answer:
            '該帳號的已同步雲資料會被移除；若已儲存，Sign in with Apple 授權會被撤銷；會請求購買提供方刪除與帳號關聯的購買記錄（包括與其一併儲存的任何 Apple Ads 歸因）；並在你執行刪除的裝置上移除該帳號資料。其他裝置上的本地副本無法再同步；如需可在那些裝置上移除應用或清除。提供方備份可能在有限恢復窗口內保留已刪資料。Apple 保留其自有的 App Store 交易記錄。刪除 Pomodoro 帳號不會取消 App Store 訂閱。',
        },
        {
          question: '如何匯出我的資料？',
          answer:
            '設定 → 帳號 → 匯出我的資料會保存包含時段、每日目標、已同步設定與帳號資料的 JSON 檔案。尚未認領的本地資料也可從登入螢幕匯出。刪除帳號確認也可在刪除前提供匯出。',
        },
        {
          question: '隱私權政策在哪裡？',
          answer:
            '可從產品網站、付費牆上的隱私鏈接，或本站產品頁上的隱私鏈接開啟隱私權政策。',
        },
      ],
    },
    requirements: {
      title: '系統要求',
      body: 'iPhone：iOS 17 或更高版本。Mac：macOS 14.6 或更高版本。自 iOS 1.17 起，使用主 iPhone 應用需要 Pomodoro Pro（月度、年度、符合條件的試用或此前的 Lifetime）。Focus Protection 在具備 Pro 的 iPhone 上可用。Mac 應用不需要訂閱。',
    },
    contact: {
      title: '聯絡',
      body: '如需幫助、反饋或錯誤報告：',
    },
    privacyPolicyLink: '隱私權政策',
  },
  privacy: {
    metaTitle: `${PULSE_APP_NAME} 隱私權政策`,
    metaDescription: `${PULSE_APP_NAME} 隱私權政策，涵蓋 Apple 與 Google 登入、雲同步、通過 RevenueCat 提供的 iOS 1.17 Pomodoro Pro 訂閱、Focus Protection、TelemetryDeck 分析、iPhone 廣告衡量、透過 RevenueCat 進行的 Apple Ads 歸因、帳號刪除與隱私權利。`,
    title: '隱私權政策',
    subtitle: `${PULSE_APP_NAME} — 適用於 Mac、iPhone 與 iPad 的 Pomodoro 計時器`,
    lastUpdated: '最後更新：2026 年 12 月 27 日',
    summary: {
      title: '摘要',
      body: `當你使用 Apple 或 Google 登入時，帳號會在 Mac 與 iPhone 之間同步專注歷史、每日目標與計時器設定。我們只儲存應用為此所需的內容：你的電子郵件地址、帳號識別碼，以及你建立的專注資料。我們從不出售你的帳號或專注資料。自 iOS 1.17 起，使用主應用需要在 iPhone 上使用 Pomodoro Pro；Apple 處理 App Store 付款，RevenueCat 將購買與權益狀態關聯到你的帳號，以便你在任何登入處都能使用 Pro。Focus Protection 的應用選擇永不離開你的 iPhone。你可以隨時從設定或 iPhone 付費牆的帳號選單匯出資料或刪除帳號。另外，應用可能通過 TelemetryDeck 發送注重隱私的產品分析。自 iOS 1.17 起，iPhone 應用也可能按下方廣告衡量所述，衡量我們自己的廣告是否帶來安裝與訂閱。Mac 應用不包含這些廣告衡量套件。自 iOS 1.25 起，你在 iPhone 上登入後，應用還會將 Apple 產生的 Apple Ads 歸因權杖連同你的帳號 ID 傳送給 RevenueCat，讓我們瞭解某次安裝是否來自我們的某個 Apple Ads 廣告活動，詳見下方 Apple Ads 歸因。自 iOS 1.21 起，正在執行的計時器還可通過 Apple 投遞的推送消息，在你已登入的 iPhone 與 iPad 之間即時共享，詳見下方共享計時器。`,
    },
    localData: {
      title: '儲存在裝置上的資料',
      body: '你的計時器設定、時段偏好與專注歷史使用標準系統儲存保存在 Mac 或 iPhone 本地，以便計時器可離線工作。每臺裝置上登入的每個帳號都有獨立的本地儲存。登入會話保存在系統鑰匙串中。語言、外觀、登入時開啟、通知偏好、Live Activity 偏好、引導問卷答案與 Focus Protection 選擇保留在每臺裝置上，不會作為原始答案同步。專注歷史內容本身不會上傳到我們的分析提供方。',
      migrationSafety:
        '當你首次在已有專注歷史的裝置上登入時，應用會在將該歷史移入帳號前詢問。在我們的伺服器確認移動之前，外加 90 天，應用會將先前本地副本與裝置上的本地備份檔案作為安全網保留，然後自動移除。',
    },
    accountAndSync: {
      title: '你的帳號與已同步資料',
      intro: '若你登入，我們會處理：',
      items: [
        '聯絡資訊：Sign in with Apple（可能是通過隱藏我的電子郵件提供的私人中繼地址）或 Google 共用的電子郵件地址。我們不請求你的姓名。',
        '識別碼：登入時建立的帳號 ID，以及每次安裝的隨機 ID，僅用於同步、識別哪臺裝置進行了更改，以及（在 iPhone 與 iPad 上）將共享計時器更新送達正確的裝置。',
        '專注資料：已完成與已刪除的專注與休息時段（時間、時長、本地日期與時區、所選標籤與任何時段備註）、你建立的標籤（名稱與顏色）、每日目標、最佳連續記錄，以及已同步設定（時段時長、每日目標、聲音、動畫、完成音、慶祝動物）。',
        '共享計時器（iPhone 與 iPad，自 iOS 1.21 起）：你的帳號上目前執行中時段的狀態（階段、開始時間、計劃或已用時間、所選標籤的 ID，以及最後更改它的裝置），以單筆記錄保存，每個新時段都會將其覆蓋。為使計時器及其 Live Activity 在你的其他 iPhone 或 iPad 上保持最新，我們還會為每臺裝置儲存 Apple 為背景更新與 Live Activities 簽發的推送權杖、應用的 Bundle ID 與建置環境、應用語言，以及技術性投遞結果（時間、狀態與 Apple 的訊息 ID）。Mac 應用不參與共享計時器。',
      ],
      closing:
        '這些資料僅用於提供同步、歷史與帳號功能。它們與你的帳號關聯，不用於廣告追蹤，也不會為這些目的與下方處理者以外的第三方共用。',
    },
    onboarding: {
      title: '引導與個人化（iPhone）',
      body: '自 iOS 1.17 起，iPhone 應用包含重新設計的引導，幫助你制定專注計劃。你在其中選擇的答案（例如專注活動、挑戰、分心偏好、每日專注目標、偏好時段時長及相關計劃設定）會儲存在該裝置上以個人化計劃。由計劃產生的設定（例如所選標籤、每日目標與時段時長偏好）可像其他已同步偏好一樣與帳號同步。我們不會將完整引導問卷作為單獨記錄上傳到分析或廣告平台。產品分析與廣告衡量可能記錄某個引導步驟已顯示或完成（例如步驟名稱如 activity 或 daily_goal），而不是你的答案文本。',
    },
    processors: {
      title: '處理者與儲存位置',
      bodyBeforeSupabase: '帳號與同步資料儲存於',
      bodyAfterSupabase:
        '（資料庫與身份驗證），位於歐盟。登入由',
      orWord: '或',
      bodyAfterProviders:
        '處理，取決於你選擇的選項。iPhone 上的 Pomodoro Pro 購買與權益，以及自 iOS 1.25 起的 Apple Ads 歸因，由',
      bodyAfterRevenueCat:
        '管理（見下方購買與 Apple Ads 歸因）。iPhone 與 iPad 的共享計時器更新由我們的 Supabase 伺服器通過 Apple Push Notification service 發送。iPhone 上使用的廣告衡量處理者在廣告衡量中說明。資料在傳輸中加密，存取受限，使每個帳號只能讀取自己的資料。',
    },
    purchases: {
      title: '購買與訂閱（iPhone）',
      bodyBeforeRevenueCat:
        '自 iOS 1.17 起，iPhone 上的 Pomodoro Pro 通過 App Store 以月度與年度自動續訂訂閱銷售。符合條件的 Apple 帳號可能僅在年度獲得簡短介紹性免費試用；月度沒有試用。Lifetime 與 Limited Annual 不再面向新購買提供，但現有 Lifetime 與 Limited Annual 權益繼續解鎖 Pro。Apple 的 StoreKit 處理 App Store 付款與試用資格，我們從不接收你的支付卡詳情。為驗證訂閱狀態、管理權益、恢復以往購買，並在支援裝置間為已登入帳號同步符合條件的購買權利，應用會將你的帳號 ID 分享給',
      bodyAfterRevenueCat:
        '，其將購買與權益歷史（產品、購買與續訂日期、試用或訂閱狀態以及終身解鎖）關聯到該 ID。此購買記錄用於授予與恢復 Pro 存取。另外，當 iPhone 上廣告衡量處於活動狀態時，可能按廣告衡量所述發送與購買相關的轉換事件。自 iOS 1.25 起，RevenueCat 也會接收 Apple Ads 歸因權杖，並將由此取得的廣告活動歸因與同一購買記錄一併保存，詳見 Apple Ads 歸因。登入前不會向 RevenueCat 發送任何內容。',
    },
    focusProtection: {
      title: 'Focus Protection（iPhone）',
      body: 'Focus Protection 使用 Apple 的 Screen Time 框架（包括 Family Controls、Managed Settings 與 Device Activity），在專注時段運行時屏蔽你選擇的應用、類別與網站。Apple 僅向應用提供你選擇的不透明令牌：我們無法看到你選擇了哪些應用或網站、你如何使用它們，或任何其他 Screen Time 使用資訊。你的選擇保留在該 iPhone 上，永不上傳或同步到我們的伺服器，也不會發送給分析或廣告衡量提供方。我們不收集或出售 Screen Time 資料。你可以隨時在應用中關閉 Focus Protection，或在設定 → 螢幕使用時間 → 具有螢幕使用時間存取權限的 App 中移除應用存取。',
    },
    retention: {
      title: '保留、備份與刪除',
      items: [
        '只要帳號存在，就會保留已同步資料。',
        '共享計時器推送權杖會在你於該裝置退出登入、Apple 回報其不再有效，或 60 天未重新整理後移除。共享計時器記錄在帳號存在期間保留，且僅包含最新的時段。',
        '刪除帳號會永久從我們的即時資料庫刪除你的帳號與所有已同步資料，撤銷應用已儲存的 Sign in with Apple 授權，請求 RevenueCat 刪除與帳號關聯的購買記錄（包括與其一併儲存的任何 Apple Ads 歸因），並從你執行刪除的裝置上移除該帳號資料。在 iOS 1.17 上，即使沒有有效訂閱，也可從設定 → 帳號或付費牆帳號選單進入刪除帳號。其他裝置上的本地副本無法再同步，並會保留到你在那些裝置上刪除應用，或在登入螢幕提供時移除。',
        '我們的資料庫提供方保留 7 天的每日備份。已刪資料可能在這些備份過期前仍留存；備份僅用於災難恢復。我們也可能為同一目的保留最多 90 天的加密每週備份。',
        '刪除帳號不會取消 App Store 訂閱；請在 Apple 帳號設定中管理或取消。Apple 保留其自有的 App Store 交易記錄。',
        '退出登入不會刪除你的已同步資料，只會移除該裝置的共享計時器推送權杖。尚未同步的更改會保留在裝置上，直到同一帳號再次登入。',
        '產品分析記錄由 TelemetryDeck 按其保留實踐處理，不用於恢復你的專注歷史。廣告衡量合作夥伴按其自身政策保留事件資料。',
        'Apple Ads 歸因（iPhone，自 iOS 1.25 起）由 RevenueCat 與關聯到你帳號的購買記錄一併保存，只要該記錄存在就會保留。退出登入不會將其移除。當你刪除帳號時，我們會請求 RevenueCat 永久刪除該記錄，包括其中的歸因；RevenueCat 以非同步方式處理刪除請求。歸因權杖本身會在 Apple 產生後 24 小時到期。',
      ],
    },
    export: {
      title: '匯出',
      body: '設定 → 帳號 → 匯出我的資料會保存包含時段、每日目標、已同步設定與帳號資料的 JSON 檔案。尚未移入帳號的資料也可從登入螢幕匯出。臨時的共享計時器記錄與推送權杖不包含在內。',
    },
    analytics: {
      title: '產品分析',
      introBeforeLink: '我們使用注重隱私的分析服務',
      introAfterLink:
        '，以瞭解應用在 Mac 與 iPhone 上的使用方式（例如：已開始或完成的專注或休息時段、開啟歷史、設定更改、通知權限結果、引導步驟進度、付費牆與訂閱漏斗事件，以及選定的審核或遷移診斷）。信號不包含自由文本、姓名、電子郵件、時段備註或專注歷史內容。',
      identifier:
        'TelemetryDeck 使用經過哈希的裝置範圍識別碼識別安裝，並可能附加非個人裝置中繼資料（例如型號、作業系統版本與區域設定）。這些產品分析資料用於改進應用，不會由我們關聯到你的身份，並與下方所述廣告衡量分開。',
      learnMore: '瞭解更多：',
      faqLabel: 'TelemetryDeck Privacy FAQ',
    },
    advertising: {
      title: '廣告衡量（iPhone，自 iOS 1.17 起）',
      intro:
        '我們在 Google、Instagram 與 TikTok 等平台上為 Pomodoro 投放廣告。應用不顯示廣告。自 iOS 1.17 起，iPhone 應用包含 Google Analytics for Firebase、Meta SDK 與 TikTok Events SDK，以便衡量我們自己的廣告是否帶來安裝、引導完成、付費牆瀏覽、試用與訂閱。這些套件僅關聯到 iPhone 應用，不關聯到 Mac。在 iOS 1.25 中加入、透過 RevenueCat 進行的 Apple Ads 歸因以不同方式運作，並在下方獨立章節中說明。',
      items: [
        {
          label: '對所有人（不追蹤）：',
          body: '在追蹤未獲授權時，下方排除地區以外的符合條件安裝仍可能在廣告同意被拒絕的情況下使用 Google Analytics for Firebase。在該模式下，事件用於設定 Apple 的 SKAdNetwork 轉換值，以便 Apple 向廣告網路（包括 Meta 與 TikTok）報告匿名、延遲的安裝歸因。TikTok Events SDK 在應用啟動時以追蹤停用的有限模式啟動；其安裝與啟動事件保留在裝置上，僅在你稍後允許追蹤時才會傳送給 TikTok。Meta 在該模式下不會收到衡量資料。此有限的 Google Analytics 路徑是通過 Apple 歸因機制進行的應用衡量，而非使用 Identifier for Advertisers（IDFA）的跨應用追蹤。',
        },
        {
          label: '僅在你允許追蹤時：',
          body: '在完成首次專注或 Stopwatch 時段後，應用會請求 App Tracking Transparency。在 iOS 17 至 iOS 25 上，會直接顯示 ATT 提示。在 iOS 26 或更高版本上，會先顯示 Apple 的 Declared Age Range 表單，並且僅當你分享你已滿 18 歲時，才會隨後顯示 ATT 提示。若你允許追蹤，下方應用內時刻也可能傳送給 Meta、TikTok 與 Google。允許追蹤時使用的資料包括 Device ID（IDFA）、Product Interaction、Coarse Location 與 Purchase History，以及應用範圍裝置識別碼（例如 identifier for vendor）和基本裝置資訊（例如型號、作業系統版本、語言、時區與 IP 地址），以便這些合作夥伴將其匹配到與我們廣告的互動。此版本未新增資料類型。你可稍後在 iOS 設定 → 隱私權與安全性 → 追蹤中更改選擇。無論你如何選擇，應用的所有功能都同樣可用。我們的 Firebase 配置中廣告個人化始終關閉。自 iOS 1.25 起，允許追蹤也可能使 Apple Ads 歸因成為詳細歸因，詳見 Apple Ads 歸因。',
        },
        {
          label: 'App 內事件：',
          body: '可能衡量的時刻包括應用開啟或激活、引導進度與完成、付費牆展示、首次完成的專注時段，以及免費試用、訂閱或 Lifetime 購買轉換（在適用時包括產品識別碼、價格、貨幣與 App Store 交易識別碼）。啟用該提供方時，也可能在 Firebase 中記錄訂閱漏斗診斷。',
        },
        {
          label: '絕不會傳送的內容：',
          body: '永不發送給廣告衡量合作夥伴的內容：你的電子郵件地址、姓名、Pomodoro 帳號 ID、專注歷史內容、標籤名稱、時段備註或 Focus Protection 選擇。管理 Pomodoro Pro 購買的 RevenueCat 會收到你的帳號 ID 以及 Apple Ads 歸因權杖，詳見 Apple Ads 歸因。',
        },
        {
          label: '不進行衡量的情況：',
          body: 'Meta 與 TikTok 不會從分享未滿 18 歲的人、拒絕年齡或 ATT 提示的人、來自 TestFlight 或 App Review 的安裝，以及歐洲經濟區、英國與瑞士的 App Store 帳號接收資料。對於這些使用者，Google Analytics for Firebase 在所有廣告同意均被拒絕的情況下執行。所有使用者的安裝歸因仍可透過 Apple 的隱私保護型 SKAdNetwork 進行：Apple 向廣告網路（包括 TikTok 與 Meta）傳送彙總、匿名化的安裝回傳。Google Analytics for Firebase 設定 SKAdNetwork 轉換值。透過 RevenueCat 進行的標準 Apple Ads 歸因不受這些排除情況限制；請見下方 Apple Ads 歸因。',
        },
      ],
      learnMore: '瞭解更多：',
      googleLinkLabel: 'Google 如何使用來自使用其服務的應用的資訊',
      metaLinkLabel: 'Meta Privacy Policy',
      tiktokLinkLabel: 'TikTok Privacy Policy',
    },
    appleAdsAttribution: {
      title: 'Apple Ads 歸因（iPhone，自 iOS 1.25 起）',
      intro:
        '我們也在 App Store 上透過 Apple Ads 為 Pomodoro 投放廣告。自 iOS 1.25 起，iPhone 應用使用已負責管理 Pomodoro Pro 購買的 RevenueCat，瞭解某次安裝是否來自我們的某個 Apple Ads 廣告活動，讓我們查看哪些廣告活動帶來試用與訂閱。此功能透過 RevenueCat SDK（版本 5.98.0）使用 Apple 的 AdServices 框架。Mac 應用不使用 Apple Ads 歸因。',
      items: [
        {
          label: '傳送的內容與時機：',
          body: '在你於 iPhone 上登入後，Apple 的 AdServices 框架會在你的裝置上產生一個有效期為 24 小時的歸因權杖。應用會將此權杖連同你的 Pomodoro 帳號 ID（即 RevenueCat 已用於你的購買的同一識別碼）傳送給 RevenueCat。與 RevenueCat SDK 發出的每個請求一樣，此請求也包含應用的 identifier for vendor（IDFV）和基本裝置資訊（例如型號與作業系統版本）。登入前不會傳送任何內容。若你在更新至 iOS 1.25 時已經登入，則會在你首次開啟更新後的應用時傳送該權杖。在應用的每次安裝中，每個帳號最多只傳送一次該權杖。',
        },
        {
          label: 'RevenueCat 從 Apple 接收的內容：',
          body: 'RevenueCat 使用該權杖向 Apple 請求歸因記錄。若安裝來自我們的某個 Apple Ads 廣告活動，RevenueCat 會將 Apple 傳回的值（例如廣告活動、廣告群組、關鍵字、廣告，以及廣告活動的國家或地區）與關聯到你帳號的客戶記錄一併儲存，以便將試用、訂閱與續訂歸因於該廣告活動。若安裝並非來自 Apple Ads，或 Apple 無法匹配，則不會記錄任何廣告活動。',
        },
        {
          label: '標準歸因（無需追蹤權限）：',
          body: '標準歸因不需要 App Tracking Transparency（ATT）權限。無論你的追蹤選擇為何都會使用，包括你拒絕追蹤或從未被詢問的情況，並且不受廣告衡量中所述的年齡、地區或 TestFlight 排除情況限制。對於新的登入，權杖會在登入後立即傳送，早於你完成首個時段後出現的追蹤詢問，因此歸因通常為標準歸因。',
        },
        {
          label: '詳細歸因（僅在你允許追蹤時）：',
          body: '在 Apple 提供時，詳細歸因還可能包括你點按或查看廣告的日期與時間。僅當產生權杖時已允許該應用進行追蹤，才可能使用詳細歸因：例如，你在權杖傳送之前已在廣告衡量中所述的現有 ATT 提示中允許追蹤（包括在應用的早期版本中允許），或者你在因先前的嘗試未完成而尚未為你的帳號傳送權杖期間稍後允許追蹤。允許追蹤不會顯示任何額外提示。應用不會詢問分享未滿 18 歲的人是否允許追蹤，因此只有在他們分享年齡之前已允許該應用進行追蹤時，詳細歸因才可適用於他們。',
        },
        {
          label: '不會使用的內容：',
          body: 'Apple Ads 歸因不使用 Identifier for Advertisers（IDFA），也不會新增任何權限。它不會傳送你的電子郵件地址、姓名、專注歷史、標籤名稱、時段備註或 Focus Protection 選擇。',
        },
        {
          label: '保留與刪除：',
          body: 'RevenueCat 會將歸因與關聯到你帳號的購買記錄一併保存，只要該記錄存在就會保留。當你刪除帳號時，我們會請求 RevenueCat 永久刪除該記錄，包括其中的歸因。Apple 依據 Apple 的隱私權政策處理其自有的 Apple Ads 資料。',
        },
      ],
      learnMore: '瞭解更多：',
      revenueCatLinkLabel: 'RevenueCat 隱私權政策',
      appleLinkLabel: 'Apple 廣告與隱私權',
    },
    appStoreUpdates: {
      title: 'App Store 更新',
      body: '若你在設定中使用“檢查更新”，應用可能聯絡 Apple，查看 App Store 是否有更新版本。',
    },
    launchAtLogin: {
      title: '登入時開啟（Mac）',
      body: '若你在 Mac 設定中啟用登入時開啟，應用會使用 macOS 系統 API 註冊為登入項。此偏好由你控制，可隨時禁用。',
    },
    notifications: {
      title: '通知與 Live Activities（iPhone 與 iPad）',
      body: '在 iPhone 與 iPad 上，可選的本地通知與 Live Activities 可幫助你在時段結束時獲知，或在鎖定螢幕與 Dynamic Island 上保持進行中的時段可見。自 iOS 1.17 起，應用也可能在符合條件的免費試用結束前安排本地提醒；時段結束提醒與試用提醒都是本地通知，不是來自我們伺服器的推送消息。當你選擇啟用相關功能時會請求權限。自 iOS 1.21 起，當你在多臺 iPhone 或 iPad 上登入時，我們的伺服器會通過 Apple Push Notification service 發送靜默背景推送與 Live Activity 更新，使在一臺裝置上開始、暫停或停止的時段同步反映到其他裝置上。這些推送僅包含計時器資訊（階段、開始與結束時間、暫停時長，以及今日的時段數與專注時間），不包含你的電子郵件、標籤名稱或時段備註。推送由 Apple 投遞，不保證送達。你可以在 iOS 設定中關閉本應用的 Live Activities。',
    },
    whatWeDoNotDo: {
      title: '我們不會做的事',
      items: [
        '應用內不展示廣告',
        '不出售個人資訊',
        '不與廣告平台共用你的電子郵件、帳號 ID、專注歷史、標籤名稱、時段備註或 Focus Protection 選擇',
        '不為分析存取你的通訊錄、照片、精確位置、相機或麥克風',
        '不收集或上傳超出 Apple 為裝置上 Focus Protection 提供的不透明令牌之外的 Screen Time 使用詳情',
      ],
    },
    children: {
      title: '兒童',
      body: `${PULSE_APP_NAME} 不會在帳號同步所需範圍之外故意收集兒童的個人資訊，如上所述。產品分析信號是匿名的，不包含個人內容。自 iOS 1.17 起，通過 Apple 的 Declared Age Range 表單分享未滿 18 歲的人不會被 Meta、TikTok 或 Google 用於廣告衡量，且在 iOS 26 或更高版本上，App Tracking Transparency 提示僅向分享已滿 18 歲的人顯示。自 iOS 1.25 起，無需追蹤權限的標準 Apple Ads 歸因適用於每位已登入的 iPhone 使用者，包括未滿 18 歲的人。由於應用不會詢問分享未滿 18 歲的人是否允許追蹤，因此只有在他們分享年齡之前已允許該應用進行追蹤時，詳細歸因才適用於他們。`,
    },
    privacyRights: {
      title: '你的隱私權利（包括 GDPR 與 KVKK）',
      intro:
        '根據你的居住地，你可能享有歐盟/英國《通用資料保護條例》（GDPR）、土耳其《個人資料保護法》（KVKK）及類似法律下的權利。在適用法律允許的範圍內，這些權利可能包括：',
      items: [
        '請求存取我們持有的與你帳號相關的個人資料',
        '請求更正不準確的個人資料',
        '從應用匯出你的資料（設定 → 帳號 → 匯出我的資料）',
        '刪除你的帳號與已同步資料（設定 → 帳號 → 刪除帳號，或 iPhone 付費牆帳號選單），或請求我們協助刪除',
        '在法律提供該權利的情況下反對或限制某些處理',
        '向當地資料保護機構提出投訴',
      ],
      closing:
        '帳號與同步資料與我們的處理者 Supabase 一同儲存在歐盟。要行使這些權利，請在可用時使用應用內控件，或通過下方電子郵件聯絡我們。我們會按適用法律要求回應經驗證的請求。我們不出售個人資料。',
    },
    changes: {
      title: '變更',
      body: '若本政策變更，更新版本將在此 URL 發佈，並附上新的“最後更新”日期。',
    },
    contact: {
      title: '聯絡',
      body: '關於本政策或隱私權利的問題：',
    },
  },
}
