import { PULSE_APP_NAME } from '../../constants'
import type { PulseMessages } from './types'

export const koMessages: PulseMessages = {
  languageLabel: '페이지 언어',
  video: {
    ariaLabel: `${PULSE_APP_NAME} 제품 소개`,
    playLabel: '소개 재생',
    unsupported: '브라우저가 삽입 동영상을 지원하지 않습니다.',
  },
  landing: {
    metaTitle: `${PULSE_APP_NAME} — iPhone과 Mac용 포커스 타이머`,
    metaDescription: `${PULSE_APP_NAME}는 Focus History, Daily Focus Goals, Apple 및 Google 로그인, 기기 간 오프라인 우선 동기화를 제공하는 iPhone과 Mac용 차분한 포모도로 타이머입니다.`,
    heroImageAlt: `${PULSE_APP_NAME} 포커스 타이머와 주간 기록 개요`,
    backToProjects: '프로젝트로 돌아가기',
    availableOnAppStore: 'App Store에서 이용 가능',
    availabilityLine: 'iOS 17+ · macOS 14.6+',
    eyebrow: 'iPhone과 Mac용 포커스 타이머',
    tagline: '집중을 돕는 부드러운 포모도로 타이머 — iPhone과 Mac 메뉴 바에서.',
    description: `포커스 세션을 시작하고 휴식을 취하며 기록을 곁에 두세요. Apple 또는 Google로 로그인하면 Daily Focus Goals, Focus History, 동기화된 환경설정이 iPhone과 Mac의 계정에 유지됩니다 — 타이머는 오프라인에서도 작동합니다.`,
    downloadCta: 'App Store에서 다운로드',
    watchDemo: '실제 동작 보기',
    supportCta: '지원',
    stats: {
      platformLabel: '플랫폼',
      platformValue: 'iPhone & Mac',
      languagesLabel: '언어',
      languagesValue: '13개 언어',
      dataLabel: '동기화',
      dataValue: '오프라인 우선',
      builtWithLabel: '기술',
      builtWithValue: 'SwiftUI + AppKit',
    },
    demo: {
      eyebrow: '더 고요한 집중 방식',
      title: '필요할 때는 있고, 필요하지 않을 때는 사라지는 타이머.',
      description: `Mac에서는 메뉴 바에서 ${PULSE_APP_NAME}를 열고 세션을 선택한 뒤 팝오버를 닫으세요. iPhone에서는 홈에서 포커스를 시작하고, 지원 기기에서는 Live Activities로 이어갈 수 있습니다. 작업하는 동안 타이머도 계속 작동합니다.`,
      caption:
        '포커스 및 휴식 타이머, Daily Focus Goals, Focus History, 연속 기록, 13개 언어 현지화, 선택적 완료 알림.',
    },
    rhythm: {
      eyebrow: '내가 조절하는 리듬',
      title: '집중하고, 일시 정지하고, 회복하고, 반복하세요.',
      description: `${PULSE_APP_NAME}는 다음에 무엇을 할지 제안하지만, 세션을 대신 시작하지는 않습니다. 각 시간은 하루에 맞게 조정할 수 있습니다.`,
    },
    featureShowcases: [
      {
        title: '포커스',
        badge: '1–120분',
        description:
          '작업하는 동안 카운트다운이 조용히 진행됩니다. 일시 정지, 재설정, 건너뛰기 — 제어권은 iPhone과 Mac에서 여러분에게 있습니다.',
        imageFile: 'focus-running.png',
        alt: `${PULSE_APP_NAME} 실행 중인 포커스 세션(일시 정지 컨트롤과 카운트다운)`,
      },
      {
        title: '메뉴 바',
        badge: 'Mac',
        description:
          'Mac에서는 남은 시간을 메뉴 바에 표시하거나 숨길 수 있습니다. 고정 너비 상태 항목은 팝오버를 밀지 않고 최대 120:00까지 자리를 유지합니다.',
        imageFile: 'menubar.png',
        alt: `macOS 메뉴 바에 표시된 ${PULSE_APP_NAME} 카운트다운`,
      },
      {
        title: '맞춤 설정',
        badge: '나의 규칙',
        description:
          '유연한 시간, Daily Focus Goals, 완료 사운드와 애니메이션, 13개 UI 언어, 모양 환경설정.',
        imageFile: 'settings.png',
        alt: `${PULSE_APP_NAME} 시간, 완료 알림, 언어, 목표 설정`,
      },
    ],
    history: {
      eyebrow: '부담 없는 진행 상황',
      title: '쌓여 가는 작업을 확인하세요.',
      description:
        'Focus History를 열어 합계와 연속 기록을 검토하세요. 로그인하면 기록이 iPhone과 Mac 간에 동기화되어 진행 상황이 함께 따라올 수 있습니다.',
      items: ['총 포커스 시간', '완료한 세션 수', '현재 연속 기록', '최고 연속 기록', 'Daily Focus Goals'],
      imageAlt: `${PULSE_APP_NAME} 주간 포커스 기록(세션 수, 집중 시간, 연속 기록)`,
    },
    feedback: {
      eyebrow: '부드러운 피드백, 내 방식대로',
      title: '완료를 더 보람 있게.',
      description: `여섯 가지 차분한 완료 사운드와 여섯 가지 동물 축하 애니메이션 중에서 고르거나 둘 다 끌 수 있습니다. ${PULSE_APP_NAME}는 포커스, 짧은 휴식, 긴 휴식 세션이 끝날 때 알맞은 메시지를 표시합니다.`,
      items: [
        '세션별 완료 제목과 부제',
        '시스템 언어 기본값의 13개 언어 UI',
        '각 기기의 언어 및 모양 환경설정',
        'iPhone의 선택적 알림과 Live Activities',
      ],
      settingsImageAlt: `${PULSE_APP_NAME} 시간, 언어, 완료 사운드, 목표 설정`,
      celebrationImageAlt: `${PULSE_APP_NAME} 세션 완료 시 토끼 축하 애니메이션`,
      soundNames: ['Forest Birds', 'Crystal Chime', 'Gentle Marimba', 'Rain Drops', 'Soft Bell', 'Zen Gong'],
      animalNames: ['원숭이', '코알라', '고양이', '여우', '판다', '토끼'],
    },
    native: {
      eyebrow: '네이티브로 설계',
      title: 'Apple 기기에서 자연스럽게 느껴지도록 만들었습니다.',
      description: `SwiftUI, AppKit, 시스템 관례로 ${PULSE_APP_NAME}는 빠르고 익숙합니다 — VoiceOver 레이블과 Reduce Motion 지원이 전반에 적용됩니다.`,
      features: [
        {
          title: 'Mac 메뉴 바 & iPhone 홈',
          description: 'Mac에서는 조용한 메뉴 바 동반자, iPhone에서는 집중된 홈 경험을 제공합니다.',
        },
        {
          title: '정확성 유지',
          description:
            '절전, 깨우기, 재실행을 거쳐도 세션이 올바르게 유지되며, 기록은 실제 마감 시점에 저장됩니다.',
        },
        {
          title: '오프라인 우선 동기화',
          description:
            '연결 없이도 집중을 이어가세요. 다시 온라인 상태가 되면 로그인된 변경 사항이 계정에 동기화됩니다.',
        },
        {
          title: '내 언어로 대화',
          description:
            '영어, 터키어, 독일어, 일본어, 한국어, 중국어 간체, 중국어 번체, 스페인어, 포르투갈어(포르투갈), 이탈리아어, 폴란드어, 태국어, 베트남어 전체 UI. 시스템 언어 기본값과 설정에서의 수동 변경을 지원합니다.',
        },
      ],
    },
    privacy: {
      eyebrow: '프라이버시 중심 설계',
      title: '집중은 여러분의 것입니다.',
      description: `${PULSE_APP_NAME}는 기기 간 기록 동기화를 위해 계정을 사용합니다. 동기화에 필요한 것만 저장하고, 데이터를 판매하지 않으며, 분석은 포커스 기록과 분리합니다.`,
      items: [
        'Apple 또는 Google로 로그인',
        '각 기기의 오프라인 우선 포커스',
        '기록 및 동기화 환경설정의 클라우드 동기화',
        '앱 내 광고 없음',
        '설정 또는 iPhone 페이월 메뉴에서 언제든지 계정 삭제',
      ],
    },
    closing: {
      title: '집중할 공간을 만드세요.',
      description: `iPhone과 Mac용 App Store에서 ${PULSE_APP_NAME}를 받거나, 도움이 필요하면 개인정보 처리방침과 지원 페이지를 확인하세요.`,
      getSupport: '지원 받기',
      privacy: '개인정보',
    },
  },
  support: {
    metaTitle: `${PULSE_APP_NAME} 지원`,
    metaDescription: `iPhone 및 Mac용 ${PULSE_APP_NAME} 지원과 FAQ. iOS 1.17 Pomodoro Pro 구독, 무료 체험, 구매 복원, Focus Protection, 로그인, 동기화, 계정 삭제를 포함합니다.`,
    title: `${PULSE_APP_NAME} 지원`,
    intro: `${PULSE_APP_NAME}는 iPhone과 Mac을 위한 차분한 Pomodoro 타이머입니다. Apple 또는 Google로 로그인하여 기기 간 Focus History를 동기화하세요. iOS 1.17부터 메인 iPhone 앱을 사용하려면 활성 Pomodoro Pro 구독, 대상 무료 체험, 또는 이전에 구매한 Lifetime 권한이 필요합니다. Mac 앱은 기존 접근 모델을 유지하며 구독이 필요하지 않습니다.`,
    gettingStarted: {
      title: '시작하기',
      items: [
        {
          question: '포커스 세션을 시작, 일시 정지, 재개, 완료하려면?',
          answer:
            'Mac에서는 메뉴 막대의 앱 아이콘을 클릭하고 포커스, 짧은 휴식, 긴 휴식 중 하나를 선택한 뒤 시작을 누르세요. iPhone에서는 앱을 열고 세션을 선택한 뒤 시작을 누르세요. 실행 중인 세션 컨트롤에서 일시 정지와 재개를 할 수 있습니다. 카운트다운이 끝나면 세션이 자동으로 완료되며, 컨트롤에서 중지하거나 건너뛸 수도 있습니다. 타이머가 실행 중일 때 앱을 떠나도 됩니다. iOS 1.17 이상에서는 메인 타이머를 사용하기 전에 활성 Pro 권한이 필요합니다.',
        },
        {
          question: '포커스와 휴식 타이머는 어떻게 작동하나요?',
          answer:
            '포커스는 깊은 작업을 위한 것입니다. 짧은 휴식과 긴 휴식은 휴식 세션입니다. 앱은 완료 후 다음을 제안할 수 있지만 다음 세션을 자동으로 시작하지는 않습니다. 설정에서 포커스, 짧은 휴식, 긴 휴식 길이를 조정하거나 프리셋 리듬을 선택한 뒤 분을 미세 조정하세요.',
        },
        {
          question: '태그와 맞춤 태그는 어떻게 작동하나요?',
          answer:
            '기본 태그로 세션에 라벨을 붙이거나 나만의 이름과 색으로 맞춤 태그를 만들 수 있습니다. 선택한 태그는 세션과 함께 저장되며 계정과 동기화될 수 있습니다. iPhone에서는 활성 Pomodoro Pro 권한이 있을 때 태그를 사용할 수 있습니다.',
        },
        {
          question: 'Daily Focus Goals와 연속 기록은 어떻게 작동하나요?',
          answer:
            '설정에서 하루에 원하는 포커스 세션 수를 정하세요. 진행 상황은 홈과 Focus History에 표시됩니다. 로그인한 경우 연속 기록은 포커스 세션을 완료한 연속 날짜를 추적합니다.',
        },
        {
          question: '생산성 통계와 세션 기록을 보려면?',
          answer:
            'Focus History / 요약을 열어 합계, 연속 기록, 주간 진행, 지난 세션, Tag Insights, 필터를 확인하세요. iPhone에서는 이러한 화면에 활성 Pomodoro Pro 권한이 필요합니다.',
        },
        {
          question: '언어와 모양을 변경하려면?',
          answer:
            '설정에서 언어(시스템 또는 지원 언어)와 모양(시스템, 라이트, 다크)을 선택하세요. 이러한 환경설정은 각 기기에 남으며 동기화되지 않습니다. 지원 언어는 영어, 터키어, 독일어, 일본어, 한국어, 간체 중국어, 번체 중국어, 스페인어, 포르투갈어(포르투갈), 이탈리아어, 폴란드어, 태국어, 베트남어입니다.',
        },
      ],
    },
    accounts: {
      title: '계정',
      items: [
        {
          question: '로그인이 필요한 이유는?',
          answer:
            '계정이 있으면 Focus History, Daily Focus Goals, 동기화 환경설정이 iPhone과 Mac에서 함께 유지됩니다. 새 설치에서는 타이머를 쓰기 전에 로그인을 요청합니다. 이전 버전에서 업그레이드한 기기는 로그인할 때까지 로컬 기록을 사용할 수 있게 유지할 수 있습니다. iPhone의 Pomodoro Pro 구매는 로그인한 계정에 귀속됩니다.',
        },
        {
          question: 'Apple 또는 Google로 로그인하려면?',
          answer:
            '로그인 화면에서 Apple로 계속 또는 Google로 계속을 선택하고 제공자 흐름을 완료하세요. Apple은 이메일 가리기를 제공할 수 있습니다.',
        },
        {
          question: '로그아웃하려면?',
          answer:
            '설정 → 계정 → 로그아웃을 여세요. 아직 동기화되지 않은 변경이 있으면 앱이 먼저 동기화하거나 그대로 로그아웃하도록 요청할 수 있습니다. iOS 1.17 페이월에서는 오른쪽 위 계정 메뉴를 열고 로그아웃을 선택하세요. 로그아웃해도 계정은 삭제되지 않습니다.',
        },
        {
          question: '다시 로그인하려면?',
          answer:
            '로그인 화면에서 동일한 Apple 또는 Google 방법을 사용하세요. 해당 계정의 클라우드 기록이 기기에 복원됩니다.',
        },
        {
          question: '다른 계정을 사용하면?',
          answer:
            '각 계정에는 고유한 기록이 있습니다. 다른 계정으로 로그인해도 관련 없는 기록이 병합되지 않습니다. 이미 로컬 세션이 있는 기기에서 기록 청구를 확인하기 전에 신중히 선택하세요.',
        },
        {
          question: 'Apple과 Google을 같은 계정에 연결할 수 있나요?',
          answer:
            '예. 설정 → 계정에서 다른 로그인 방법이 다른 계정에 이미 사용되지 않은 경우 연결할 수 있습니다.',
        },
      ],
    },
    cloudSync: {
      title: '클라우드 동기화',
      items: [
        {
          question: '기기 간에 무엇이 동기화되나요?',
          answer:
            '포커스 및 휴식 세션 기록(선택한 태그와 세션 메모 포함), 만든 태그, Daily Focus Goal 기록, 연속 관련 계정 데이터, 그리고 세션 길이, 일일 목표, 사운드, 애니메이션, 완료 사운드, 축하 동물 같은 동기화 환경설정.',
        },
        {
          question: '인터넷이 없으면?',
          answer:
            '로그인한 뒤에는 오프라인에서도 타이머를 계속 사용할 수 있습니다. 새 세션과 변경 사항은 연결이 될 때까지 기기에 남습니다. iPhone에서는 이미 확인된 Pro 권한이 캐시된 권한 기간이 끝날 때까지 오프라인에서도 계속 작동할 수 있습니다.',
        },
        {
          question: '다시 온라인으로 돌아오면?',
          answer:
            '앱이 대기 중인 변경을 계정과 동기화합니다. 동기화는 오프라인 우선이며 최종적으로 일관됩니다. 즉각적인 실시간 협업은 아닙니다.',
        },
        {
          question: '같은 계정을 iPhone과 Mac에서 쓰려면?',
          answer:
            '두 기기에 앱을 설치하고 동일한 Apple 또는 Google 계정으로 로그인하세요. 복원이 끝나면 Focus History가 둘 다에 나타날 수 있습니다. iPhone에서 구매한 Pomodoro Pro는 Pro 기능을 지원하는 모든 기기에서 해당 로그인 계정의 Pro를 해제합니다.',
        },
        {
          question: '기록이 없으면?',
          answer:
            '같은 계정에 로그인했는지 확인하고, 복원/동기화가 끝날 때까지 기다린 뒤 Focus History를 다시 확인하세요. 다른 계정으로 로그인한 경우 그 계정 고유의 기록이 표시됩니다.',
        },
      ],
    },
    migration: {
      title: '이전 버전에서 업그레이드',
      items: [
        {
          question: '기존 로컬 기록은 어떻게 되나요?',
          answer:
            '기존 로컬 기록은 조용히 삭제되지 않습니다. 로그인 후 앱이 그 기록을 계정에 추가하기 전에 묻습니다. iOS 1.17로 업데이트해도 iPhone에서 활성 구독이 필요해지더라도 세션 기록, 태그, 환경설정은 보존됩니다.',
        },
        {
          question: '기록을 어떻게 청구해야 하나요?',
          answer:
            '기록을 소유해야 할 계정으로 로그인한 뒤, 기록 추가 화면을 검토하고 이 계정에 추가를 선택하세요. 표시된 계정이 잘못되면 다른 계정을 사용하세요. 세션은 나중에 다른 계정으로 옮길 수 없습니다.',
        },
        {
          question: '기기와 계정 설정이 다르면?',
          answer:
            '앱이 이 기기의 설정을 유지할지 계정 설정을 사용할지 물을 수 있습니다. 언어, 모양, 알림 환경설정, Focus Protection 선택은 기기 로컬로 유지됩니다.',
        },
      ],
    },
    notifications: {
      title: '알림 및 Live Activities',
      items: [
        {
          question: 'iPhone에서 알림을 켜려면?',
          answer:
            '설정 → 알림을 열고 활성화를 선택하거나, 이전에 권한이 거부된 경우 시스템 설정을 여세요. 세션 종료 알림에는 알림 권한이 필요합니다. iOS 1.17 체험 설명 중에는 무료 체험이 끝나기 전에 알리기 위해 알림 권한을 요청할 수도 있습니다.',
        },
        {
          question: 'Live Activities는 어떻게 작동하나요?',
          answer:
            '지원되는 iPhone에서는 선택적 Live Activity가 잠금 화면과 Dynamic Island에서 활성 세션을 표시할 수 있습니다. 설정에서 Live Activities를 켜거나 끌 수 있습니다. Live Activities는 저희 서버의 푸시 알림을 사용하지 않습니다.',
        },
        {
          question: '알림이 꺼져 있으면?',
          answer:
            '알림 권한이 없으면 세션 종료 알림과 무료 체험 알림이 표시될 수 없습니다. 설정 → 알림 → 설정 열기로 iOS 설정에서 켜세요.',
        },
      ],
    },
    pomodoroPro: {
      title: 'Pomodoro Pro 및 구독',
      items: [
        {
          question: 'iPhone에서 구독이 필요한가요?',
          answer:
            'iOS 1.17부터는 예. 메인 iPhone 앱에 접근하려면 활성 월간 또는 연간 구독, 대상 활성 무료 체험, 또는 이전에 구매한 Lifetime 권한이 필요합니다. 기존 무료 사용자는 iPhone에서 계속하려면 구독해야 합니다. 기존 세션 기록, 태그, 환경설정은 보존됩니다. Pomodoro Pro는 iOS 1.17에서 선택적 업그레이드가 아닙니다.',
        },
        {
          question: 'Mac 앱에 구독이 필요한가요?',
          answer:
            '아니요. Mac 앱은 기존 접근 모델을 유지하며 Pomodoro Pro가 필요하지 않습니다. 로그인과 동기화는 동일하게 작동합니다. Focus Protection 및 기타 iPhone 전용 기능은 활성 Pro 권한이 있는 iPhone에서만 사용할 수 있습니다.',
        },
        {
          question: '어떤 구독 요금제가 있나요?',
          answer:
            'iPhone에서 Pomodoro Pro는 App Store를 통해 월간 및 연간 자동 갱신 구독으로 제공됩니다. 월간에는 도입 무료 체험이 없습니다. 연간은 대상 Apple Account에 3일 도입 무료 체험이 포함될 수 있습니다. 현재 가격은 앱에 표시되며 App Store 스토어프론트에 따라 다릅니다. Lifetime과 Limited Annual은 신규 구매에 더 이상 제공되지 않습니다.',
        },
        {
          question: '연간 무료 체험은 누가 받나요?',
          answer:
            '체험 자격은 Apple Account에 대한 Apple 구독 시스템이 결정합니다. 페이월은 StoreKit이 자격 있음을 확인할 때만 무료 체험을 표시하며, 체험 기간은 확인 전에 페이월과 App Store 구매 시트에 표시됩니다. 모든 새 Pomodoro 계정이 무료 체험을 받는 것은 아닙니다. 자격이 없으면 표준 연간 요금이 표시됩니다.',
        },
        {
          question: '기존 구독자와 Lifetime 구매자는?',
          answer:
            '기존 구독자는 유효한 구독 접근을 유지합니다. 승인된 가격 전환에 따라 기존 구독자는 현재 갱신 가격을 유지합니다. 이전에 Lifetime을 구매한 사용자는 영구 접근을 유지하며 복원할 수 있습니다. 기존 Limited Annual 구독자는 유효한 구독 권리를 유지합니다. Lifetime과 Limited Annual은 신규 고객이 더 이상 구매할 수 없습니다.',
        },
        {
          question: '구독을 시작하거나 요금제를 보려면?',
          answer:
            'iPhone에서 요청되면 로그인과 온보딩을 완료하세요. 대상 계정은 무료 체험 설명을 본 뒤 연간이 미리 선택된 페이월을 봅니다. 구매 후 설정 → Pomodoro Pro에서 요금제를 확인하세요. Pro는 로그인한 계정에 귀속됩니다.',
        },
        {
          question: '구매를 복원하려면?',
          answer:
            'iOS 1.17 페이월 하단의 복원(구매 문제? 아래)을 탭한 뒤 확인하세요. 접근이 생긴 뒤에는 설정 → Pomodoro Pro에서도 복원할 수 있습니다. 구매에 사용한 동일한 Apple Account를 사용하고, 온라인 상태를 유지하며, Pomodoro 계정에 로그인한 상태를 유지하세요. 앱을 다시 설치해도 도입 혜택 자격이 초기되지 않습니다.',
        },
      ],
    },
    purchases: {
      title: '구독 및 구매 관리',
      items: [
        {
          question: '대상 연간 무료 체험을 시작하려면?',
          answer:
            'iPhone에서 로그인하고 온보딩을 마친 뒤, 표시되면 무료 체험 설명을 검토하고, 무료 체험이 제공되면 페이월에서 연간을 선택한 다음 App Store 구매 시트를 확인하세요. Apple은 Apple Account가 자격이 있을 때만 체험을 시작합니다. 유료 연간 구독으로 갱신되지 않게 하려면 체험이 끝나기 최소 24시간 전에 취소하세요.',
        },
        {
          question: '구독을 관리하거나 취소하려면?',
          answer:
            '구독은 Apple이 청구합니다. iPhone에서는 페이월 계정 메뉴(오른쪽 위) → 구독 관리, 또는 설정 → Pomodoro Pro → 구독 관리, 혹은 iOS 설정 → [내 이름] → 구독에서 Pomodoro를 선택하세요. 갱신 또는 무료 체험 종료 최소 24시간 전에 취소하세요. 취소해도 접근이 즉시 끝나지 않을 수 있으며, Apple 구독 약관에 따라 남은 체험 또는 유료 기간이 끝날 때까지 접근을 유지합니다. 공식 Apple 안내: https://support.apple.com/en-us/118428',
        },
        {
          question: '환불을 요청하려면?',
          answer:
            'App Store 환불 요청은 Pomodoro가 아니라 Apple이 처리합니다. https://reportaproblem.apple.com/ 을 방문해 구매에 사용한 Apple Account로 로그인한 뒤 거래를 찾아 환불을 요청하세요. 환불 승인은 Apple이 결정하며 보장되지 않습니다.',
        },
        {
          question: '이미 결제했는데 페이월이 보이는 이유는?',
          answer:
            'Pro를 소유해야 할 Pomodoro 계정에 로그인했는지, 기기가 구독 또는 Lifetime 잠금 해제에 사용한 Apple Account를 쓰는지 확인하세요. 페이월에서 복원을 탭하고 연결을 기다린 뒤 다시 시도하세요. 결제가 보류 중이면(예: 구매 요청) 승인 후 Pro가 해제됩니다. 활성 구독의 결제 문제는 App Store 설정에서 결제 수단을 업데이트하세요.',
        },
        {
          question: '복원이 Lifetime 구매를 찾지 못하면?',
          answer:
            'Lifetime는 일회성 App Store 구매였으며 더 이상 판매되지 않지만, 과거 구매자는 접근을 유지합니다. Pomodoro에 로그인하고 Lifetime을 구매한 동일한 Apple Account를 사용한 뒤, 온라인 상태에서 페이월의 복원을 탭하고 확인을 기다리세요. App Store에 잘못된 Apple Account가 로그인되어 있으면 iOS 설정에서 계정을 바꾼 뒤 다시 복원하세요.',
        },
        {
          question: '앱 또는 Pomodoro 계정 삭제가 구독을 취소하나요?',
          answer:
            '아니요. 앱을 삭제하거나 Pomodoro 계정을 삭제해도 App Store 구독은 취소되지 않습니다. Apple 구독 설정에서 별도로 취소하세요. 마찬가지로 구독을 취소해도 Pomodoro 계정이나 포커스 기록이 삭제되지 않습니다.',
        },
      ],
    },
    focusProtection: {
      title: 'Focus Protection',
      items: [
        {
          question: 'Focus Protection이란?',
          answer:
            'Focus Protection은 활성 Pomodoro Pro 권한으로 사용할 수 있는 iPhone 기능입니다. 포커스 세션 중 선택한 앱, 카테고리, 웹사이트를 차단하기 위해 Apple의 Screen Time API를 사용합니다. 휴식은 절대 차단되지 않습니다. 세션이 끝나면 차단된 앱이 자동으로 잠금 해제됩니다. 차단 선택은 해당 iPhone에 남으며 업로드되거나 동기화되지 않습니다.',
        },
        {
          question: '설정 방법은?',
          answer:
            'Pro가 활성인 상태에서 설정 → Focus Protection을 여세요. 요청 시 Screen Time 접근을 허용하고, 차단할 항목을 선택한 뒤 Focus Protection을 켜세요. 실드를 적용하려면 포커스 세션을 시작하세요.',
        },
        {
          question: '끄거나 앱 잠금을 해제하려면?',
          answer:
            '설정의 Focus Protection을 열어 기능을 끄거나, 세션 후 실드 화면의 잠금 해제 옵션을 사용하세요. 앱의 Screen Time 접근을 완전히 제거하려면 iOS 설정 → Screen Time → Screen Time 접근이 있는 앱으로 이동하세요.',
        },
        {
          question: 'Focus Protection이 작동하지 않으면?',
          answer:
            'Pro가 활성인지, Screen Time 접근이 허용되었는지, 차단할 앱이나 카테고리를 선택했는지 확인하세요. Focus Protection은 포커스 세션에만 적용되며 휴식에는 적용되지 않습니다. 시스템 설정에서 접근이 철회된 경우 앱을 열고 다시 허용하세요. 권한 변경 후 iPhone을 재시작하면 도움이 될 수 있습니다.',
        },
      ],
    },
    accountPrivacy: {
      title: '계정 및 개인정보',
      items: [
        {
          question: '구독이 없을 때 계정을 삭제하려면?',
          answer:
            'iOS 1.17 페이월에서 오른쪽 위 계정 메뉴를 열고 계정 삭제를 선택한 뒤 확인하세요. 이 메뉴에 도달하는 데 활성 구독이 필요하지 않습니다. 앱에 접근할 수 있게 된 뒤에는 설정 → 계정 → 계정 삭제도 사용할 수 있습니다. 삭제에는 네트워크 연결이 필요하며 되돌릴 수 없습니다.',
        },
        {
          question: '계정 삭제가 미치는 영향은?',
          answer:
            '해당 계정의 동기화된 클라우드 데이터가 제거되고, 저장된 경우 Sign in with Apple 승인이 철회되며, 계정에 연결된 구매 기록(함께 저장된 Apple Ads 어트리뷰션 포함) 삭제가 구매 제공자에게 요청되고, 삭제한 기기에서 해당 계정 데이터가 제거됩니다. 다른 기기의 로컬 복사본은 더 이상 동기화할 수 없으며, 필요하면 거기에서 앱을 제거하거나 지우세요. 제공자 백업은 제한된 복구 기간 동안 삭제된 데이터를 보관할 수 있습니다. Apple은 자체 App Store 거래 기록을 유지합니다. Pomodoro 계정 삭제는 App Store 구독을 취소하지 않습니다.',
        },
        {
          question: '데이터를 내보내려면?',
          answer:
            '설정 → 계정 → 내 데이터 내보내기는 세션, 일일 목표, 동기화 설정, 계정 프로필이 포함된 JSON 파일을 저장합니다. 청구되지 않은 로컬 데이터는 로그인 화면에서도 내보낼 수 있습니다. 계정 삭제 확인에서도 삭제 전 내보내기를 제안할 수 있습니다.',
        },
        {
          question: '개인정보 처리방침은 어디에 있나요?',
          answer:
            '제품 웹사이트, 페이월의 개인정보 링크, 또는 이 사이트의 제품 페이지 개인정보 링크에서 개인정보 처리방침을 여세요.',
        },
      ],
    },
    requirements: {
      title: '요구 사항',
      body: 'iPhone: iOS 17 이상. Mac: macOS 14.6 이상. iOS 1.17부터 메인 iPhone 앱을 사용하려면 Pomodoro Pro(월간, 연간, 대상 체험 또는 이전 Lifetime)가 필요합니다. Focus Protection은 Pro가 있는 iPhone에서 사용할 수 있습니다. Mac 앱은 구독이 필요하지 않습니다.',
    },
    contact: {
      title: '문의',
      body: '도움, 피드백 또는 버그 신고:',
    },
    privacyPolicyLink: '개인정보 처리방침',
  },
  privacy: {
    metaTitle: `${PULSE_APP_NAME} 개인정보 처리방침`,
    metaDescription: `${PULSE_APP_NAME} 개인정보 처리방침. Apple 및 Google 로그인, 클라우드 동기화, RevenueCat을 통한 iOS 1.17 Pomodoro Pro 구독, Focus Protection, TelemetryDeck 분석, iPhone 광고 측정, RevenueCat을 통한 Apple Ads 어트리뷰션, 계정 삭제, 개인정보 권리를 다룹니다.`,
    title: '개인정보 처리방침',
    subtitle: `${PULSE_APP_NAME} — Mac, iPhone 및 iPad용 Pomodoro 타이머`,
    lastUpdated: '최종 업데이트: 2026년 12월 27일',
    summary: {
      title: '요약',
      body: `Apple 또는 Google로 로그인하면 계정이 포커스 기록, 일일 목표, 타이머 설정을 Mac과 iPhone 간에 동기화합니다. 이를 위해 필요한 것만 저장합니다. 이메일 주소, 계정 식별자, 생성한 포커스 데이터입니다. 계정이나 포커스 데이터를 판매하지 않습니다. iOS 1.17부터 메인 앱을 사용하려면 iPhone에서 Pomodoro Pro가 필요합니다. Apple이 App Store 결제를 처리하고, RevenueCat이 구매 및 권한 상태를 계정에 연결하여 어디서 로그인하든 Pro가 작동하게 합니다. Focus Protection의 앱 선택은 iPhone을 떠나지 않습니다. 설정 또는 iPhone 페이월 계정 메뉴에서 언제든지 데이터를 내보내거나 계정을 삭제할 수 있습니다. 별도로 앱은 TelemetryDeck을 통해 프라이버시를 보호하는 제품 분석을 보낼 수 있습니다. iOS 1.17부터 iPhone 앱은 아래 광고 측정에 설명된 대로 자체 광고가 설치와 구독으로 이어지는지도 측정할 수 있습니다. Mac 앱에는 이러한 광고 측정 키트가 포함되지 않습니다. iOS 1.25부터는 iPhone에서 로그인한 후 앱이 Apple이 생성한 Apple Ads 어트리뷰션 토큰을 계정 ID와 함께 RevenueCat에 전송하기도 하며, 이를 통해 아래 Apple Ads 어트리뷰션에 설명된 대로 설치가 저희 Apple Ads 캠페인 중 하나에서 비롯되었는지 확인할 수 있습니다. iOS 1.21부터는 실행 중인 타이머를 Apple이 전달하는 푸시 메시지를 사용해 로그인한 iPhone과 iPad 간에 실시간으로 공유할 수도 있으며, 자세한 내용은 아래 공유 타이머에 설명되어 있습니다.`,
    },
    localData: {
      title: '기기에 저장되는 데이터',
      body: '타이머 설정, 세션 환경설정, 포커스 기록은 타이머가 오프라인에서도 작동하도록 표준 시스템 저장소를 사용해 Mac 또는 iPhone에 로컬로 저장됩니다. 기기에 로그인한 각 계정은 별도의 로컬 저장소를 가집니다. 로그인 세션은 시스템 Keychain에 보관됩니다. 언어, 모양, 로그인 시 실행, 알림 환경설정, Live Activity 환경설정, 온보딩 설문 응답, Focus Protection 선택은 각 기기에 남으며 원시 응답으로 동기화되지 않습니다. 포커스 기록 내용 자체는 분석 제공자에게 업로드되지 않습니다.',
      migrationSafety:
        '이미 포커스 기록이 있는 기기에서 처음 로그인하면 앱이 그 기록을 계정으로 옮기기 전에 묻습니다. 서버에서 이동이 확인될 때까지, 추가로 90일 동안 앱은 이전 로컬 복사본과 기기의 로컬 백업 파일을 안전망으로 보관한 뒤 자동으로 제거합니다.',
    },
    accountAndSync: {
      title: '계정 및 동기화 데이터',
      intro: '로그인하면 다음을 처리합니다:',
      items: [
        '연락처 정보: Sign in with Apple(Hide My Email을 통한 비공개 릴레이 주소일 수 있음) 또는 Google이 공유하는 이메일 주소. 이름은 요청하지 않습니다.',
        '식별자: 로그인 시 생성되는 계정 ID와 설치마다의 임의 ID. 동기화, 어떤 기기가 변경했는지 식별, 그리고 (iPhone과 iPad에서) 공유 타이머 업데이트를 올바른 기기에 전달하는 데만 사용됩니다.',
        '포커스 데이터: 완료 및 삭제된 포커스·휴식 세션(시간, 기간, 로컬 날짜와 시간대, 선택한 태그, 세션 메모), 만든 태그(이름과 색), 일일 목표, 최고 연속 기록, 동기화 설정(세션 길이, 일일 목표, 사운드, 애니메이션, 완료 사운드, 축하 동물).',
        '공유 타이머(iPhone 및 iPad, iOS 1.21부터): 계정에서 현재 실행 중인 세션의 상태(단계, 시작 시간, 계획 또는 경과 시간, 선택한 태그의 ID, 마지막으로 변경한 기기)로, 새 세션마다 덮어쓰는 단일 레코드로 보관됩니다. 다른 iPhone 또는 iPad에서 타이머와 Live Activity를 최신 상태로 유지하기 위해 기기별로 백그라운드 업데이트 및 Live Activities용으로 Apple이 발급한 푸시 토큰, 앱의 번들 식별자와 빌드 환경, 앱 언어, 기술적 전달 결과(시간, 상태, Apple 메시지 ID)도 저장합니다. Mac 앱은 공유 타이머에 참여하지 않습니다.',
      ],
      closing:
        '이 데이터는 동기화, 기록, 계정 기능을 제공하는 데만 사용됩니다. 계정에 연결되며 광고 추적에 사용되지 않고, 이러한 목적으로 아래 처리자를 제외한 제3자와 공유되지 않습니다.',
    },
    onboarding: {
      title: '온보딩 및 개인화(iPhone)',
      body: 'iOS 1.17부터 iPhone 앱에는 포커스 계획 수립을 돕는 재설계된 온보딩이 포함됩니다. 거기서 선택한 응답(포커스 활동, 과제, 방해 요소 선호, 일일 포커스 목표, 선호 세션 길이, 관련 계획 설정 등)은 계획을 개인화하기 위해 해당 기기에 저장됩니다. 계획에서 나온 설정(선택한 태그, 일일 목표, 세션 시간 환경설정 등)은 다른 동기화 환경설정처럼 계정과 동기화될 수 있습니다. 전체 온보딩 설문을 별도 기록으로 분석이나 광고 플랫폼에 업로드하지 않습니다. 제품 분석과 광고 측정은 온보딩 단계가 표시되거나 완료되었다는 점(예: activity 또는 daily_goal 같은 단계 이름)을 기록할 수 있으며, 응답 본문은 기록하지 않습니다.',
    },
    processors: {
      title: '처리자 및 저장 위치',
      bodyBeforeSupabase: '계정 및 동기화 데이터는',
      bodyAfterSupabase:
        '(데이터베이스 및 인증)에 유럽 연합에 저장됩니다. 로그인은 선택한 옵션에 따라',
      orWord: '또는',
      bodyAfterProviders:
        '가 처리합니다. iPhone의 Pomodoro Pro 구매와 권한, 그리고 iOS 1.25부터 Apple Ads 어트리뷰션은',
      bodyAfterRevenueCat:
        '로 관리됩니다(아래 구매 및 Apple Ads 어트리뷰션 참조). iPhone 및 iPad용 공유 타이머 업데이트는 저희 Supabase 서버에서 Apple Push Notification service를 통해 전송됩니다. iPhone에서 사용하는 광고 측정 처리자는 광고 측정에서 설명합니다. 데이터는 전송 중 암호화되며, 각 계정이 자신의 데이터만 읽을 수 있도록 접근이 제한됩니다.',
    },
    purchases: {
      title: '구매 및 구독(iPhone)',
      bodyBeforeRevenueCat:
        'iOS 1.17부터 iPhone의 Pomodoro Pro는 App Store를 통해 월간 및 연간 자동 갱신 구독으로 판매됩니다. 대상 Apple Account는 연간에만 짧은 도입 무료 체험을 받을 수 있으며, 월간에는 체험이 없습니다. Lifetime과 Limited Annual은 신규 구매에 더 이상 제공되지 않지만, 기존 Lifetime 및 Limited Annual 권한은 계속 Pro를 해제합니다. Apple의 StoreKit이 App Store 결제와 체험 자격을 처리하며, 결제 카드 세부정보는 절대 받지 않습니다. 구독 상태 확인, 권한 관리, 이전 구매 복원, 로그인 계정에 대해 지원 기기 간 대상 구매권 동기화를 위해 앱은 계정 ID를',
      bodyAfterRevenueCat:
        '와 공유하며, 구매 및 권한 기록(제품, 구매·갱신 날짜, 체험 또는 구독 상태, lifetime 잠금 해제)을 해당 ID에 연결해 유지합니다. 이 구매 기록은 Pro 접근 부여와 복원에 사용됩니다. 별도로 iPhone에서 광고 측정이 활성일 때 구매 관련 전환 이벤트가 광고 측정에 설명된 대로 전송될 수 있습니다. iOS 1.25부터 RevenueCat은 Apple Ads 어트리뷰션 토큰도 받아, 그 결과로 얻은 캠페인 어트리뷰션을 동일한 구매 기록과 함께 보관하며, 자세한 내용은 Apple Ads 어트리뷰션에 설명되어 있습니다. 로그인 전에 RevenueCat으로 아무 것도 전송되지 않습니다.',
    },
    focusProtection: {
      title: 'Focus Protection(iPhone)',
      body: 'Focus Protection은 포커스 세션 중 선택한 앱, 카테고리, 웹사이트를 차단하기 위해 Apple의 Screen Time 프레임워크(Family Controls, Managed Settings, Device Activity 포함)를 사용합니다. Apple은 선택에 대해 불투명한 토큰만 앱에 제공합니다. 어떤 앱이나 웹사이트를 골랐는지, 사용 방식, 기타 Screen Time 사용 정보는 볼 수 없습니다. 선택은 해당 iPhone에 남으며 저희 서버로 업로드되거나 동기화되지 않고, 분석이나 광고 측정 제공자에게도 전송되지 않습니다. Screen Time 데이터를 수집하거나 판매하지 않습니다. 언제든지 앱에서 Focus Protection을 끄거나 설정 → Screen Time → Screen Time 접근이 있는 앱에서 앱 접근을 제거할 수 있습니다.',
    },
    retention: {
      title: '보관, 백업 및 삭제',
      items: [
        '동기화 데이터는 계정이 존재하는 동안 보관됩니다.',
        '공유 타이머 푸시 토큰은 해당 기기에서 로그아웃할 때, Apple이 더 이상 유효하지 않다고 알릴 때, 또는 60일 동안 갱신되지 않으면 삭제됩니다. 공유 타이머 레코드는 계정이 존재하는 동안 보관되며 최신 세션만 담습니다.',
        '계정 삭제는 계정과 모든 동기화 데이터를 라이브 데이터베이스에서 영구 삭제하고, 저장된 경우 앱의 Sign in with Apple 승인을 철회하며, 계정에 연결된 구매 기록(함께 저장된 Apple Ads 어트리뷰션 포함) 삭제를 RevenueCat에 요청하고, 삭제한 기기에서 해당 계정 데이터를 제거합니다. iOS 1.17에서는 설정 → 계정, 또는 활성 구독이 없어도 페이월 계정 메뉴에서 계정 삭제에 도달할 수 있습니다. 다른 기기의 로컬 복사본은 더 이상 동기화할 수 없으며, 해당 기기에서 앱을 삭제하거나 로그인 화면이 제안할 때 제거할 때까지 남습니다.',
        '데이터베이스 제공자는 7일간 일일 백업을 유지합니다. 삭제된 데이터는 만료될 때까지 해당 백업에 남을 수 있으며, 백업은 재해 복구에만 사용됩니다. 같은 목적으로 최대 90일간 암호화된 주간 백업을 유지할 수도 있습니다.',
        '계정 삭제는 App Store 구독을 취소하지 않습니다. Apple Account 설정에서 관리하거나 취소하세요. Apple은 자체 App Store 거래 기록을 유지합니다.',
        '로그아웃은 동기화 데이터를 삭제하지 않으며, 해당 기기의 공유 타이머 푸시 토큰만 삭제합니다. 아직 동기화되지 않은 변경은 같은 계정이 다시 로그인할 때까지 기기에 남습니다.',
        '제품 분석 기록은 TelemetryDeck의 보관 관행에 따라 처리되며 포커스 기록 복원에 사용되지 않습니다. 광고 측정 파트너는 자체 정책에 따라 이벤트 데이터를 보관합니다.',
        'Apple Ads 어트리뷰션(iPhone, iOS 1.25부터)은 계정에 연결된 구매 기록과 함께 해당 기록이 존재하는 동안 RevenueCat이 보관합니다. 로그아웃해도 삭제되지 않습니다. 계정을 삭제하면 어트리뷰션을 포함한 해당 기록을 영구 삭제하도록 RevenueCat에 요청하며, RevenueCat은 삭제 요청을 비동기적으로 처리합니다. 어트리뷰션 토큰 자체는 Apple이 생성한 후 24시간이 지나면 만료됩니다.',
      ],
    },
    export: {
      title: '내보내기',
      body: '설정 → 계정 → 내 데이터 내보내기는 세션, 일일 목표, 동기화 설정, 계정 프로필이 포함된 JSON 파일을 저장합니다. 아직 계정으로 옮겨지지 않은 데이터는 로그인 화면에서도 내보낼 수 있습니다. 임시 공유 타이머 레코드와 푸시 토큰은 포함되지 않습니다.',
    },
    analytics: {
      title: '제품 분석',
      introBeforeLink: 'Mac과 iPhone에서 앱 사용 방식을 이해하기 위해 프라이버시 중심 분석 서비스인',
      introAfterLink:
        '를 사용합니다(예: 시작 또는 완료된 포커스·휴식 세션, 기록 열기, 설정 변경, 알림 권한 결과, 온보딩 단계 진행, 페이월 및 구독 퍼널 이벤트, 선택된 검토 또는 마이그레이션 진단). 신호에는 자유 형식 텍스트, 이름, 이메일, 세션 메모, 포커스 기록 내용이 포함되지 않습니다.',
      identifier:
        'TelemetryDeck은 해시된 기기 범위 식별자로 설치를 식별하며 비개인 기기 메타데이터(모델, OS 버전, 로케일 등)를 첨부할 수 있습니다. 이 제품 분석 데이터는 앱 개선에 사용되며 당사가 신원에 연결하지 않고, 아래 광고 측정과 별개입니다.',
      learnMore: '자세히 알아보기:',
      faqLabel: 'TelemetryDeck Privacy FAQ',
    },
    advertising: {
      title: '광고 측정(iPhone, iOS 1.17부터)',
      intro:
        'Google, Instagram, TikTok 같은 플랫폼에서 Pomodoro를 광고합니다. 앱은 광고를 표시하지 않습니다. iOS 1.17부터 iPhone 앱에는 Google Analytics for Firebase, Meta SDK, TikTok Events SDK가 포함되어 자체 광고가 설치, 온보딩 완료, 페이월 조회, 체험, 구독으로 이어지는지 측정할 수 있습니다. 이러한 키트는 iPhone 앱에만 연결되며 Mac에는 없습니다. iOS 1.25에서 추가된 RevenueCat을 통한 Apple Ads 어트리뷰션은 다르게 작동하며, 아래 별도 섹션에서 설명합니다.',
      items: [
        {
          label: '모든 사용자(추적 없음):',
          body: '추적이 승인되지 않은 경우에도 아래 제외 지역 외의 대상 설치는 광고 동의를 거부한 상태로 Google Analytics for Firebase를 계속 사용할 수 있습니다. 이 모드에서는 Apple이 광고 네트워크(Meta와 TikTok 포함)에 익명·지연된 설치 어트리뷰션을 보고할 수 있도록 이벤트가 Apple의 SKAdNetwork 전환 값을 설정하는 데 사용됩니다. TikTok Events SDK는 추적이 비활성화된 제한 모드로 앱 실행 시 시작되며, 설치/실행 이벤트는 기기에 보관되고 나중에 추적을 허용한 경우에만 TikTok으로 전송됩니다. Meta는 이 모드에서 측정 데이터를 받지 않습니다. 이 제한된 Google Analytics 경로는 Identifier for Advertisers(IDFA)를 통한 교차 앱 추적이 아니라 Apple의 어트리뷰션 메커니즘을 통한 앱 측정입니다.',
        },
        {
          label: '추적을 허용한 경우에만:',
          body: '첫 완료된 포커스 또는 Stopwatch 세션 이후, 앱은 App Tracking Transparency를 요청합니다. iOS 17부터 iOS 25까지는 ATT 프롬프트가 바로 표시됩니다. iOS 26 이상에서는 먼저 Apple의 Declared Age Range 시트가 표시되며, 18세 이상임을 공유한 경우에만 ATT 프롬프트가 이어집니다. 추적을 허용하면 아래 인앱 순간이 Meta, TikTok, Google에도 전송될 수 있습니다. 허용 시 추적에 사용되는 데이터에는 Device ID(IDFA), Product Interaction, Coarse Location, Purchase History와 함께 앱 범위 기기 식별자(identifier for vendor 등) 및 기본 기기 정보(모델, OS 버전, 언어, 시간대, IP 주소 등)가 포함되어 파트너가 자사 광고와의 상호작용에 매칭할 수 있습니다. 이 버전에서 새로운 데이터 유형은 추가되지 않았습니다. 나중에 iOS 설정 → 개인정보 보호 및 보안 → 추적에서 선택을 변경할 수 있습니다. 어떤 선택을 하든 앱의 모든 기능은 동일하게 작동합니다. Firebase 구성에서 광고 개인화는 항상 꺼져 있습니다. iOS 1.25부터 추적을 허용하면 Apple Ads 어트리뷰션이 상세 어트리뷰션이 될 수도 있으며, 자세한 내용은 Apple Ads 어트리뷰션에 설명되어 있습니다.',
        },
        {
          label: '앱 내 이벤트:',
          body: '측정될 수 있는 순간에는 앱 열기 또는 활성화, 온보딩 진행과 완료, 페이월 표시, 첫 완료 포커스 세션, 무료 체험·구독·Lifetime 구매 전환(해당 시 제품 식별자, 가격, 통화, App Store 거래 식별자 포함)이 포함됩니다. 해당 제공자가 활성화된 경우 구독 퍼널 진단이 Firebase에 기록될 수도 있습니다.',
        },
        {
          label: '절대 전송되지 않는 정보:',
          body: '광고 측정 파트너에게 절대 전송되지 않는 것: 이메일 주소, 이름, Pomodoro 계정 ID, 포커스 기록 내용, 태그 이름, 세션 메모, Focus Protection 선택. Pomodoro Pro 구매를 관리하는 RevenueCat은 Apple Ads 어트리뷰션에 설명된 대로 계정 ID를 Apple Ads 어트리뷰션 토큰과 함께 받습니다.',
        },
        {
          label: '측정이 꺼지는 경우:',
          body: 'Meta와 TikTok은 18세 미만 나이를 공유한 사람, 나이 또는 ATT 프롬프트를 거부한 사람, TestFlight 또는 App Review 설치, 유럽경제지역·영국·스위스의 App Store 계정으로부터 데이터를 받지 않습니다. 이러한 사용자의 경우 Google Analytics for Firebase는 모든 광고 동의를 거부한 상태로 실행됩니다. 모든 사용자에 대한 설치 어트리뷰션은 여전히 Apple의 개인정보 보호형 SKAdNetwork를 통해 이루어질 수 있습니다. Apple은 집계·익명화된 설치 포스트백을 광고 네트워크(TikTok과 Meta 포함)에 보냅니다. Google Analytics for Firebase가 SKAdNetwork 전환 값을 설정합니다. RevenueCat을 통한 표준 Apple Ads 어트리뷰션은 이러한 제외 대상의 제한을 받지 않습니다. 아래 Apple Ads 어트리뷰션을 참조하세요.',
        },
      ],
      learnMore: '자세히 알아보기:',
      googleLinkLabel: 'Google이 자사 서비스를 사용하는 앱의 정보를 어떻게 사용하는지',
      metaLinkLabel: 'Meta Privacy Policy',
      tiktokLinkLabel: 'TikTok Privacy Policy',
    },
    appleAdsAttribution: {
      title: 'Apple Ads 어트리뷰션(iPhone, iOS 1.25부터)',
      intro:
        'App Store에서 Apple Ads로도 Pomodoro를 광고합니다. iOS 1.25부터 iPhone 앱은 이미 Pomodoro Pro 구매를 관리하는 RevenueCat을 사용해 설치가 저희 Apple Ads 캠페인 중 하나에서 비롯되었는지 파악하며, 이를 통해 어떤 캠페인이 체험과 구독으로 이어지는지 확인할 수 있습니다. 이를 위해 RevenueCat SDK(버전 5.98.0)를 통해 Apple의 AdServices 프레임워크를 사용합니다. Mac 앱은 Apple Ads 어트리뷰션을 사용하지 않습니다.',
      items: [
        {
          label: '전송되는 정보와 시점:',
          body: 'iPhone에서 로그인한 후 Apple의 AdServices 프레임워크가 기기에서 24시간 동안 유효한 어트리뷰션 토큰을 생성합니다. 앱은 이 토큰을 Pomodoro 계정 ID(RevenueCat이 이미 구매에 사용하는 것과 동일한 식별자)와 함께 RevenueCat에 전송합니다. RevenueCat SDK의 모든 요청과 마찬가지로 이 요청에도 앱의 identifier for vendor(IDFV)와 기본 기기 정보(모델, OS 버전 등)가 포함됩니다. 로그인 전에는 아무것도 전송되지 않습니다. iOS 1.25로 업데이트할 때 이미 로그인되어 있다면, 토큰은 업데이트된 앱을 처음 열 때 전송됩니다. 토큰은 앱의 각 설치에서 계정당 최대 한 번만 전송됩니다.',
        },
        {
          label: 'RevenueCat이 Apple로부터 받는 정보:',
          body: 'RevenueCat은 토큰을 사용해 Apple에 어트리뷰션 기록을 요청합니다. 설치가 저희 Apple Ads 캠페인 중 하나에서 비롯된 경우, RevenueCat은 캠페인, 광고 그룹, 키워드, 광고, 캠페인의 국가 또는 지역 등 Apple이 반환하는 값을 계정에 연결된 고객 기록과 함께 저장하여 체험, 구독, 갱신을 해당 캠페인에 귀속할 수 있게 합니다. 설치가 Apple Ads에서 비롯되지 않았거나 Apple이 이를 매칭할 수 없으면 캠페인이 기록되지 않습니다.',
        },
        {
          label: '표준 어트리뷰션(추적 권한 불필요):',
          body: '표준 어트리뷰션에는 App Tracking Transparency(ATT) 권한이 필요하지 않습니다. 추적을 거부했거나 요청을 받은 적이 없는 경우를 포함해 추적 선택과 관계없이 사용되며, 광고 측정에 설명된 나이, 지역 또는 TestFlight 제외 대상의 제한을 받지 않습니다. 새로 로그인하는 경우 토큰은 로그인 직후, 첫 세션을 완료한 후에 이어지는 추적 여부 질문보다 먼저 전송되므로, 어트리뷰션은 보통 표준 어트리뷰션입니다.',
        },
        {
          label: '상세 어트리뷰션(추적을 허용한 경우에만):',
          body: '상세 어트리뷰션에는 Apple이 제공하는 경우 광고를 탭하거나 본 날짜와 시간도 포함될 수 있습니다. 이는 토큰이 생성될 때 앱에 대한 추적이 이미 허용되어 있는 경우에만 가능합니다. 예를 들어 토큰이 전송되기 전에 광고 측정에 설명된 기존 ATT 프롬프트에서 추적을 허용했거나(이전 버전의 앱에서 허용한 경우 포함), 이전 시도가 완료되지 않아 아직 계정에 대한 토큰이 전송되지 않은 상태에서 나중에 추적을 허용한 경우입니다. 추적을 허용해도 추가 프롬프트는 표시되지 않습니다. 앱은 18세 미만 나이를 공유한 사람에게 추적을 요청하지 않으므로, 이들에게 상세 어트리뷰션은 나이를 공유하기 전에 앱에 대한 추적이 이미 허용되어 있었던 경우에만 적용될 수 있습니다.',
        },
        {
          label: '사용되지 않는 정보:',
          body: 'Apple Ads 어트리뷰션은 Identifier for Advertisers(IDFA)를 사용하지 않으며 새로운 권한을 추가하지 않습니다. 이메일 주소, 이름, 포커스 기록, 태그 이름, 세션 메모, Focus Protection 선택은 전송하지 않습니다.',
        },
        {
          label: '보관 및 삭제:',
          body: 'RevenueCat은 어트리뷰션을 계정에 연결된 구매 기록과 함께 해당 기록이 존재하는 동안 보관합니다. 계정을 삭제하면 어트리뷰션을 포함한 해당 기록을 영구 삭제하도록 RevenueCat에 요청합니다. Apple은 자체 Apple Ads 데이터를 Apple의 개인정보 처리방침에 따라 처리합니다.',
        },
      ],
      learnMore: '자세히 알아보기:',
      revenueCatLinkLabel: 'RevenueCat 개인정보 처리방침',
      appleLinkLabel: 'Apple 광고 및 개인정보 보호',
    },
    appStoreUpdates: {
      title: 'App Store 업데이트',
      body: '설정에서 “업데이트 확인”을 사용하면 앱이 App Store에 새 버전이 있는지 확인하기 위해 Apple에 연락할 수 있습니다.',
    },
    launchAtLogin: {
      title: '로그인 시 실행(Mac)',
      body: 'Mac 설정에서 로그인 시 실행을 켜면 앱이 macOS 시스템 API를 사용해 로그인 항목으로 등록합니다. 이 환경설정은 사용자가 제어하며 언제든지 끌 수 있습니다.',
    },
    notifications: {
      title: '알림 및 Live Activities(iPhone 및 iPad)',
      body: 'iPhone과 iPad에서 선택적 로컬 알림과 Live Activities는 세션 종료를 알리거나 잠금 화면과 Dynamic Island에서 활성 세션을 보이게 유지하는 데 도움이 됩니다. iOS 1.17부터 대상 무료 체험이 끝나기 전에 로컬 알림을 예약할 수도 있습니다. 세션 종료 알림과 체험 알림은 로컬 알림이며 저희 서버의 푸시 메시지가 아닙니다. 관련 기능을 켤 때 권한이 요청됩니다. iOS 1.21부터 여러 iPhone 또는 iPad에 로그인한 경우, 한 기기에서 시작, 일시정지 또는 중지한 세션이 다른 기기에도 반영되도록 저희 서버가 Apple Push Notification service를 통해 무음 백그라운드 푸시와 Live Activity 업데이트를 보냅니다. 이러한 푸시에는 타이머 정보(단계, 시작 및 종료 시간, 일시정지 시간, 오늘의 세션 수와 포커스 시간)만 포함되며 이메일, 태그 이름, 세션 메모는 포함되지 않습니다. 전달은 Apple이 처리하며 보장되지 않습니다. iOS 설정에서 앱의 Live Activities를 끌 수 있습니다.',
    },
    whatWeDoNotDo: {
      title: '하지 않는 일',
      items: [
        '앱 내 광고 표시 없음',
        '개인정보 판매 없음',
        '이메일, 계정 ID, 포커스 기록, 태그 이름, 세션 메모, Focus Protection 선택을 광고 플랫폼과 공유하지 않음',
        '분석을 위해 연락처, 사진, 정확한 위치, 카메라, 마이크에 접근하지 않음',
        '기기에서 Focus Protection용으로 Apple이 제공하는 불투명 토큰을 넘어 Screen Time 사용 세부정보를 수집하거나 업로드하지 않음',
      ],
    },
    children: {
      title: '아동',
      body: `${PULSE_APP_NAME}는 위에 설명한 대로 계정이 동기화에 필요한 범위를 넘어 아동으로부터 고의로 개인정보를 수집하지 않습니다. 제품 분석 신호는 익명이며 개인 내용을 포함하지 않습니다. iOS 1.17부터 Apple의 Declared Age Range 시트를 통해 18세 미만 나이를 공유한 사람은 Meta, TikTok 또는 Google의 광고 측정 대상이 되지 않으며, iOS 26 이상에서는 App Tracking Transparency 프롬프트가 18세 이상임을 공유한 사람에게만 표시됩니다. iOS 1.25부터 추적 권한이 필요하지 않은 표준 Apple Ads 어트리뷰션은 18세 미만을 포함해 로그인한 모든 iPhone 사용자에게 적용됩니다. 앱은 18세 미만 나이를 공유한 사람에게 추적을 요청하지 않으므로, 이들에게 상세 어트리뷰션은 나이를 공유하기 전에 앱에 대한 추적이 이미 허용되어 있었던 경우에만 적용됩니다.`,
    },
    privacyRights: {
      title: '개인정보 권리(GDPR 및 KVKK 포함)',
      intro:
        '거주 지역에 따라 EU/영국 일반 데이터 보호 규정(GDPR), 터키 개인정보 보호법(KVKK) 및 유사 법률에 따른 권리가 있을 수 있습니다. 적용법에 따라 다음 권리를 포함할 수 있습니다:',
      items: [
        '계정에 관해 보유한 개인정보에 대한 접근 요청',
        '부정확한 개인정보 정정 요청',
        '앱에서 데이터 내보내기(설정 → 계정 → 내 데이터 내보내기)',
        '계정 및 동기화 데이터 삭제(설정 → 계정 → 계정 삭제 또는 iPhone 페이월 계정 메뉴), 또는 삭제 지원 요청',
        '법이 허용하는 범위에서 특정 처리에 대한 이의 제기 또는 제한',
        '현지 데이터 보호 당국에 불만 제기',
      ],
      closing:
        '계정 및 동기화 데이터는 처리자 Supabase와 함께 유럽 연합에 저장됩니다. 이러한 권리를 행사하려면 가능한 경우 앱 내 컨트롤을 사용하거나 아래 이메일로 문의하세요. 확인된 요청에는 적용법이 요구하는 대로 응답합니다. 개인정보를 판매하지 않습니다.',
    },
    changes: {
      title: '변경',
      body: '본 방침이 변경되면 업데이트된 버전이 이 URL에 새 “최종 업데이트” 날짜와 함께 게시됩니다.',
    },
    contact: {
      title: '문의',
      body: '본 방침 또는 개인정보 권리에 대한 질문:',
    },
  },
}
