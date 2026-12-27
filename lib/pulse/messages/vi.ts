import { PULSE_APP_NAME } from '../../constants'
import type { PulseMessages } from './types'

export const viMessages: PulseMessages = {
  languageLabel: 'Ngôn ngữ trang',
  video: {
    ariaLabel: `Video giới thiệu sản phẩm ${PULSE_APP_NAME}`,
    playLabel: 'Phát video giới thiệu',
    unsupported: 'Trình duyệt của bạn không hỗ trợ video nhúng.',
  },
  landing: {
    metaTitle: `${PULSE_APP_NAME} — Hẹn giờ tập trung cho iPhone và Mac`,
    metaDescription: `${PULSE_APP_NAME} là ứng dụng hẹn giờ Pomodoro nhẹ nhàng cho iPhone và Mac với Lịch sử tập trung, Mục tiêu hằng ngày, đăng nhập bằng Apple và Google, cùng tính năng đồng bộ ưu tiên ngoại tuyến giữa các thiết bị của bạn.`,
    heroImageAlt: `Bộ hẹn giờ tập trung và tổng quan lịch sử hằng tuần của ${PULSE_APP_NAME}`,
    backToProjects: 'Quay lại các dự án',
    availableOnAppStore: 'Có trên App Store',
    availabilityLine: 'iOS 17+ · macOS 14.6+',
    eyebrow: 'Hẹn giờ tập trung cho iPhone và Mac',
    tagline: 'Bộ hẹn giờ Pomodoro nhẹ nhàng giúp bạn tập trung — trên iPhone và trên thanh menu của Mac.',
    description:
      'Bắt đầu một phiên Tập trung, nghỉ ngơi và luôn mang theo lịch sử của bạn. Đăng nhập bằng Apple hoặc Google để Mục tiêu hằng ngày, Lịch sử tập trung và các tùy chọn đã đồng bộ luôn gắn với tài khoản của bạn trên iPhone và Mac — trong khi bộ hẹn giờ vẫn hoạt động ngoại tuyến.',
    downloadCta: 'Tải về trên App Store',
    watchDemo: 'Xem cách hoạt động',
    supportCta: 'Hỗ trợ',
    stats: {
      platformLabel: 'Nền tảng',
      platformValue: 'iPhone & Mac',
      languagesLabel: 'Ngôn ngữ',
      languagesValue: '13 ngôn ngữ',
      dataLabel: 'Đồng bộ',
      dataValue: 'Ưu tiên ngoại tuyến',
      builtWithLabel: 'Xây dựng bằng',
      builtWithValue: 'SwiftUI + AppKit',
    },
    demo: {
      eyebrow: 'Cách tập trung yên tĩnh hơn',
      title: 'Bộ hẹn giờ có mặt khi bạn cần — và biến mất khi bạn không cần.',
      description: `Trên Mac, mở ${PULSE_APP_NAME} từ thanh menu, chọn một phiên rồi đóng cửa sổ bật lên. Trên iPhone, bắt đầu Tập trung từ màn hình chính và tiếp tục theo dõi bằng Hoạt động trực tiếp trên các thiết bị được hỗ trợ. Bộ hẹn giờ vẫn tiếp tục chạy trong lúc bạn làm việc.`,
      caption:
        'Bộ hẹn giờ tập trung và nghỉ, Mục tiêu hằng ngày, Lịch sử tập trung, theo dõi chuỗi ngày, bản địa hóa 13 ngôn ngữ và cảnh báo hoàn thành tùy chọn.',
    },
    rhythm: {
      eyebrow: 'Nhịp độ do bạn làm chủ',
      title: 'Tập trung, tạm dừng, hồi phục, lặp lại.',
      description: `${PULSE_APP_NAME} gợi ý bước tiếp theo nhưng không bao giờ tự bắt đầu phiên thay bạn. Mọi khoảng thời gian đều có thể điều chỉnh cho phù hợp với ngày của bạn.`,
    },
    featureShowcases: [
      {
        title: 'Tập trung',
        badge: '1–120 phút',
        description:
          'Bộ đếm ngược chạy lặng lẽ trong lúc bạn làm việc. Tạm dừng, đặt lại hoặc bỏ qua — bạn luôn làm chủ trên iPhone và Mac.',
        imageFile: 'focus-running.png',
        alt: `Phiên tập trung đang chạy của ${PULSE_APP_NAME} với nút tạm dừng và bộ đếm ngược`,
      },
      {
        title: 'Thanh menu',
        badge: 'Mac',
        description:
          'Trên Mac, hiện hoặc ẩn thời gian còn lại trên thanh menu. Mục trạng thái có độ rộng cố định nên luôn đứng yên mà không làm xê dịch cửa sổ bật lên, tối đa 120:00.',
        imageFile: 'menubar.png',
        alt: `Bộ đếm ngược của ${PULSE_APP_NAME} hiển thị trên thanh menu macOS`,
      },
      {
        title: 'Tùy chỉnh',
        badge: 'Theo cách của bạn',
        description:
          'Thời lượng linh hoạt, Mục tiêu hằng ngày, âm thanh và hiệu ứng hoàn thành, 13 ngôn ngữ hiển thị và tùy chọn giao diện.',
        imageFile: 'settings.png',
        alt: `Cài đặt của ${PULSE_APP_NAME} cho thời lượng, cảnh báo hoàn thành, ngôn ngữ và mục tiêu`,
      },
    ],
    history: {
      eyebrow: 'Tiến bộ không áp lực',
      title: 'Nhìn thấy thành quả tích lũy dần.',
      description:
        'Mở Lịch sử tập trung để xem tổng số liệu và chuỗi ngày. Khi bạn đã đăng nhập, lịch sử có thể đồng bộ giữa iPhone và Mac để tiến độ luôn đi cùng bạn.',
      items: ['Tổng thời gian tập trung', 'Số phiên đã hoàn thành', 'Chuỗi ngày hiện tại', 'Chuỗi ngày dài nhất', 'Mục tiêu hằng ngày'],
      imageAlt: `Lịch sử tập trung hằng tuần của ${PULSE_APP_NAME} với số phiên, số giờ tập trung và chuỗi ngày`,
    },
    feedback: {
      eyebrow: 'Phản hồi nhẹ nhàng, theo cách của bạn',
      title: 'Biến mỗi lần hoàn thành thành một phần thưởng.',
      description: `Chọn một trong sáu âm thanh hoàn thành êm dịu và sáu hoạt cảnh chúc mừng hình con vật, hoặc tắt từng mục. ${PULSE_APP_NAME} hiển thị đúng thông điệp khi một phiên Tập trung, Nghỉ ngắn hoặc Nghỉ dài kết thúc.`,
      items: [
        'Tiêu đề và phụ đề hoàn thành theo từng loại phiên',
        'Giao diện bằng 13 ngôn ngữ, mặc định theo ngôn ngữ hệ thống',
        'Tùy chọn ngôn ngữ và giao diện trên từng thiết bị',
        'Thông báo và Hoạt động trực tiếp tùy chọn trên iPhone',
      ],
      settingsImageAlt: `Cài đặt của ${PULSE_APP_NAME} cho thời lượng, ngôn ngữ, âm thanh hoàn thành và mục tiêu`,
      celebrationImageAlt: `Hoạt cảnh chúc mừng hình chú thỏ của ${PULSE_APP_NAME} khi một phiên hoàn thành`,
      soundNames: ['Chim rừng', 'Chuông pha lê', 'Marimba êm dịu', 'Giọt mưa', 'Chuông nhẹ', 'Cồng thiền'],
      animalNames: ['Khỉ', 'Gấu koala', 'Mèo', 'Cáo', 'Gấu trúc', 'Thỏ'],
    },
    native: {
      eyebrow: 'Thuần gốc ngay từ thiết kế',
      title: 'Được xây dựng để thật tự nhiên trên thiết bị Apple.',
      description: `SwiftUI, AppKit và các quy ước của hệ thống giúp ${PULSE_APP_NAME} nhanh và quen thuộc — với nhãn VoiceOver và hỗ trợ Giảm chuyển động ở mọi nơi.`,
      features: [
        {
          title: 'Thanh menu Mac & màn hình chính iPhone',
          description: 'Người bạn đồng hành yên tĩnh trên thanh menu của Mac và trải nghiệm màn hình chính tập trung trên iPhone.',
        },
        {
          title: 'Luôn chính xác',
          description:
            'Phiên luôn đúng khi máy ngủ, thức dậy hay khởi chạy lại, và lịch sử được ghi nhận đúng thời điểm kết thúc thực tế.',
        },
        {
          title: 'Đồng bộ ưu tiên ngoại tuyến',
          description:
            'Tiếp tục tập trung khi không có kết nối. Khi bạn trực tuyến trở lại, các thay đổi đã thực hiện khi đăng nhập sẽ được đồng bộ vào tài khoản của bạn.',
        },
        {
          title: 'Nói ngôn ngữ của bạn',
          description:
            'Giao diện đầy đủ bằng tiếng Anh, tiếng Thổ Nhĩ Kỳ, tiếng Đức, tiếng Nhật, tiếng Hàn, tiếng Trung giản thể, tiếng Trung phồn thể, tiếng Tây Ban Nha, tiếng Bồ Đào Nha (Bồ Đào Nha), tiếng Ý, tiếng Ba Lan, tiếng Thái và tiếng Việt, mặc định theo ngôn ngữ hệ thống và có thể thay đổi thủ công trong Cài đặt.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Riêng tư ngay từ thiết kế',
      title: 'Sự tập trung của bạn là của riêng bạn.',
      description: `${PULSE_APP_NAME} sử dụng tài khoản để lịch sử có thể đồng bộ giữa các thiết bị của bạn. Chúng tôi chỉ lưu những gì cần cho việc đồng bộ, không bao giờ bán dữ liệu của bạn và tách biệt dữ liệu phân tích sản phẩm khỏi lịch sử tập trung của bạn.`,
      items: [
        'Đăng nhập bằng Apple hoặc Google',
        'Tập trung ưu tiên ngoại tuyến trên từng thiết bị',
        'Đồng bộ đám mây cho lịch sử và các tùy chọn đã đồng bộ',
        'Không có quảng cáo trong ứng dụng',
        'Xóa tài khoản bất cứ lúc nào từ Cài đặt hoặc menu trên màn hình trả phí của iPhone',
      ],
    },
    closing: {
      title: 'Dành chỗ cho công việc cần tập trung.',
      description: `Tải ${PULSE_APP_NAME} trên App Store cho iPhone và Mac, hoặc đọc chính sách quyền riêng tư và trang hỗ trợ nếu bạn cần trợ giúp.`,
      getSupport: 'Nhận hỗ trợ',
      privacy: 'Quyền riêng tư',
    },
  },
  support: {
    metaTitle: `Hỗ trợ ${PULSE_APP_NAME}`,
    metaDescription: `Hỗ trợ và câu hỏi thường gặp về ${PULSE_APP_NAME} trên iPhone và Mac, bao gồm gói đăng ký Pomodoro Pro từ iOS 1.17, dùng thử miễn phí, khôi phục giao dịch, Bảo vệ tập trung, đăng nhập, đồng bộ và xóa tài khoản.`,
    title: `Hỗ trợ ${PULSE_APP_NAME}`,
    intro: `${PULSE_APP_NAME} là ứng dụng hẹn giờ Pomodoro nhẹ nhàng cho iPhone và Mac. Đăng nhập bằng Apple hoặc Google để đồng bộ Lịch sử tập trung giữa các thiết bị của bạn. Kể từ iOS 1.17, bạn cần có gói đăng ký Pomodoro Pro đang hoạt động, bản dùng thử miễn phí đủ điều kiện hoặc quyền sử dụng Trọn đời đã mua trước đây để sử dụng ứng dụng chính trên iPhone. Ứng dụng Mac vẫn giữ mô hình truy cập hiện có và không yêu cầu gói đăng ký.`,
    gettingStarted: {
      title: 'Bắt đầu',
      items: [
        {
          question: 'Làm cách nào để bắt đầu, tạm dừng, tiếp tục hoặc hoàn thành một phiên Tập trung?',
          answer:
            'Trên Mac, nhấp vào biểu tượng ứng dụng trên thanh menu, chọn Tập trung, Nghỉ ngắn hoặc Nghỉ dài, rồi nhấn Bắt đầu. Trên iPhone, mở ứng dụng, chọn một phiên và nhấn Bắt đầu. Tạm dừng và tiếp tục bằng các nút điều khiển của phiên đang chạy. Khi bộ đếm ngược kết thúc, phiên sẽ tự động hoàn thành; bạn cũng có thể dừng hoặc bỏ qua bằng các nút điều khiển. Bạn có thể rời khỏi ứng dụng trong khi bộ hẹn giờ đang chạy. Trên iOS 1.17 trở lên, bạn cần có quyền sử dụng Pro đang hoạt động thì mới dùng được bộ hẹn giờ chính.',
        },
        {
          question: 'Bộ hẹn giờ Tập trung và Nghỉ hoạt động như thế nào?',
          answer:
            'Tập trung dành cho công việc chuyên sâu. Nghỉ ngắn và Nghỉ dài là các phiên nghỉ ngơi. Ứng dụng có thể gợi ý bước tiếp theo sau khi bạn hoàn thành, nhưng không bao giờ tự động bắt đầu phiên tiếp theo thay bạn. Mở Cài đặt để điều chỉnh độ dài của Tập trung, Nghỉ ngắn và Nghỉ dài, hoặc chọn một nhịp độ có sẵn rồi tinh chỉnh số phút.',
        },
        {
          question: 'Thẻ và thẻ tùy chỉnh hoạt động như thế nào?',
          answer:
            'Bạn có thể gắn nhãn cho phiên bằng các thẻ có sẵn hoặc tạo thẻ tùy chỉnh với tên và màu của riêng bạn. Thẻ bạn chọn được lưu cùng phiên và có thể đồng bộ với tài khoản của bạn. Trên iPhone, thẻ khả dụng khi có quyền sử dụng Pomodoro Pro đang hoạt động.',
        },
        {
          question: 'Mục tiêu hằng ngày và chuỗi ngày hoạt động như thế nào?',
          answer:
            'Trong Cài đặt, đặt số phiên Tập trung bạn muốn hoàn thành mỗi ngày. Tiến độ hiển thị trên màn hình chính và trong Lịch sử tập trung. Chuỗi ngày theo dõi số ngày liên tiếp có phiên Tập trung đã hoàn thành khi bạn đã đăng nhập.',
        },
        {
          question: 'Làm cách nào để xem thống kê năng suất và lịch sử phiên?',
          answer:
            'Mở Lịch sử tập trung / Tổng quan để xem tổng số liệu, chuỗi ngày, tiến độ hằng tuần, các phiên trước đây, Thống kê theo thẻ và bộ lọc. Trên iPhone, các màn hình này yêu cầu quyền sử dụng Pomodoro Pro đang hoạt động.',
        },
        {
          question: 'Làm cách nào để thay đổi ngôn ngữ và giao diện?',
          answer:
            'Trong Cài đặt, chọn Ngôn ngữ (Hệ thống hoặc một ngôn ngữ được hỗ trợ) và Giao diện (Hệ thống, Sáng hoặc Tối). Các tùy chọn này được lưu trên từng thiết bị và không được đồng bộ. Các ngôn ngữ được hỗ trợ gồm tiếng Anh, tiếng Thổ Nhĩ Kỳ, tiếng Đức, tiếng Nhật, tiếng Hàn, tiếng Trung giản thể, tiếng Trung phồn thể, tiếng Tây Ban Nha, tiếng Bồ Đào Nha (Bồ Đào Nha), tiếng Ý, tiếng Ba Lan, tiếng Thái và tiếng Việt.',
        },
      ],
    },
    accounts: {
      title: 'Tài khoản',
      items: [
        {
          question: 'Tại sao cần đăng nhập?',
          answer:
            'Tài khoản giúp Lịch sử tập trung, Mục tiêu hằng ngày và các tùy chọn đã đồng bộ luôn đi cùng bạn trên iPhone và Mac. Với bản cài đặt mới, ứng dụng sẽ yêu cầu bạn đăng nhập trước khi sử dụng bộ hẹn giờ. Các thiết bị nâng cấp từ phiên bản cũ có thể vẫn dùng được lịch sử cục bộ cho đến khi bạn đăng nhập. Các giao dịch mua Pomodoro Pro trên iPhone luôn gắn với tài khoản bạn đã đăng nhập.',
        },
        {
          question: 'Làm cách nào để đăng nhập bằng Apple hoặc Google?',
          answer:
            'Trên màn hình đăng nhập, chọn Tiếp tục với Apple hoặc Tiếp tục với Google và hoàn tất các bước của nhà cung cấp. Apple có thể cung cấp tùy chọn Hide My Email (Ẩn địa chỉ email của tôi).',
        },
        {
          question: 'Làm cách nào để đăng xuất?',
          answer:
            'Mở Cài đặt → Tài khoản → Đăng xuất. Nếu một số thay đổi chưa được đồng bộ, ứng dụng có thể hỏi bạn muốn đồng bộ trước hay vẫn đăng xuất. Trên màn hình trả phí của iOS 1.17, mở menu tài khoản ở góc trên bên phải và chọn Đăng xuất. Việc đăng xuất không xóa tài khoản của bạn.',
        },
        {
          question: 'Làm cách nào để đăng nhập lại?',
          answer:
            'Sử dụng cùng phương thức Apple hoặc Google trên màn hình đăng nhập. Lịch sử trên đám mây của bạn sẽ được khôi phục cho tài khoản đó trên thiết bị.',
        },
        {
          question: 'Điều gì xảy ra nếu tôi dùng một tài khoản khác?',
          answer:
            'Mỗi tài khoản có lịch sử riêng. Đăng nhập vào tài khoản khác sẽ không hợp nhất các lịch sử không liên quan. Hãy cân nhắc kỹ trước khi xác nhận thêm lịch sử vào tài khoản trên một thiết bị đã có sẵn các phiên cục bộ.',
        },
        {
          question: 'Tôi có thể liên kết Apple và Google với cùng một tài khoản không?',
          answer:
            'Có. Trong Cài đặt → Tài khoản, bạn có thể liên kết phương thức đăng nhập còn lại nếu phương thức đó chưa được một tài khoản khác sử dụng.',
        },
      ],
    },
    cloudSync: {
      title: 'Đồng bộ đám mây',
      items: [
        {
          question: 'Những gì được đồng bộ giữa các thiết bị?',
          answer:
            'Lịch sử phiên tập trung và nghỉ (bao gồm thẻ bạn đã chọn và mọi ghi chú phiên), các thẻ bạn tạo, bản ghi Mục tiêu hằng ngày, dữ liệu tài khoản liên quan đến chuỗi ngày và các tùy chọn đã đồng bộ như độ dài phiên, mục tiêu hằng ngày, âm thanh, hiệu ứng động, âm thanh hoàn thành và con vật chúc mừng.',
        },
        {
          question: 'Điều gì xảy ra khi không có internet?',
          answer:
            'Sau khi đăng nhập, bạn có thể tiếp tục dùng bộ hẹn giờ ngoại tuyến. Các phiên mới và thay đổi được giữ trên thiết bị cho đến khi có kết nối. Trên iPhone, quyền sử dụng Pro đã được xác minh trước đó có thể tiếp tục hoạt động ngoại tuyến cho đến khi hết thời hạn quyền sử dụng đã lưu trong bộ nhớ đệm.',
        },
        {
          question: 'Điều gì xảy ra khi tôi trực tuyến trở lại?',
          answer:
            'Ứng dụng đồng bộ các thay đổi đang chờ với tài khoản của bạn. Việc đồng bộ ưu tiên ngoại tuyến và dần đạt tính nhất quán. Đây không phải là tính năng cộng tác thời gian thực tức thì.',
        },
        {
          question: 'Làm cách nào để dùng cùng một tài khoản trên iPhone và Mac?',
          answer:
            'Cài ứng dụng trên cả hai thiết bị và đăng nhập bằng cùng một tài khoản Apple hoặc Google. Sau khi khôi phục xong, Lịch sử tập trung có thể xuất hiện trên cả hai thiết bị. Giao dịch mua Pomodoro Pro trên iPhone sẽ mở khóa Pro cho tài khoản đã đăng nhập đó trên mọi thiết bị hỗ trợ tính năng Pro.',
        },
        {
          question: 'Nếu lịch sử bị thiếu thì sao?',
          answer:
            'Hãy xác nhận rằng bạn đã đăng nhập vào cùng một tài khoản, chờ quá trình khôi phục/đồng bộ hoàn tất và kiểm tra lại Lịch sử tập trung. Nếu bạn đã đăng nhập vào một tài khoản khác, tài khoản đó sẽ hiển thị lịch sử riêng của nó.',
        },
      ],
    },
    migration: {
      title: 'Nâng cấp từ phiên bản cũ',
      items: [
        {
          question: 'Điều gì xảy ra với lịch sử cục bộ hiện có của tôi?',
          answer:
            'Lịch sử cục bộ hiện có sẽ không bị xóa một cách âm thầm. Sau khi đăng nhập, ứng dụng sẽ hỏi trước khi thêm lịch sử đó vào tài khoản của bạn. Khi bạn cập nhật lên iOS 1.17, lịch sử phiên, thẻ và tùy chọn của bạn vẫn được giữ nguyên, dù iPhone bắt đầu yêu cầu gói đăng ký đang hoạt động.',
        },
        {
          question: 'Tôi nên thêm lịch sử vào tài khoản như thế nào?',
          answer:
            'Đăng nhập vào tài khoản sẽ sở hữu lịch sử đó, xem lại màn hình Thêm lịch sử của bạn, rồi chọn Thêm vào tài khoản này. Hãy dùng tài khoản khác nếu tài khoản đang hiển thị không đúng. Sau này không thể chuyển các phiên sang tài khoản khác.',
        },
        {
          question: 'Nếu cài đặt trên thiết bị và trên tài khoản khác nhau thì sao?',
          answer:
            'Ứng dụng có thể hỏi bạn muốn giữ cài đặt của thiết bị này hay dùng cài đặt của tài khoản. Ngôn ngữ, giao diện, tùy chọn thông báo và các lựa chọn Bảo vệ tập trung luôn được lưu cục bộ trên thiết bị.',
        },
      ],
    },
    notifications: {
      title: 'Thông báo và Hoạt động trực tiếp',
      items: [
        {
          question: 'Làm cách nào để bật thông báo trên iPhone?',
          answer:
            'Mở Cài đặt → Thông báo và chọn Bật, hoặc mở Cài đặt hệ thống nếu trước đó bạn đã từ chối cấp quyền. Cảnh báo kết thúc phiên cần quyền thông báo. Trong phần giải thích về bản dùng thử trên iOS 1.17, ứng dụng cũng có thể xin quyền thông báo để nhắc bạn trước khi bản dùng thử miễn phí kết thúc.',
        },
        {
          question: 'Hoạt động trực tiếp vận hành như thế nào?',
          answer:
            'Trên các iPhone được hỗ trợ, một Hoạt động trực tiếp tùy chọn có thể hiển thị phiên đang chạy trên Màn hình khóa và Dynamic Island. Bạn có thể bật hoặc tắt Hoạt động trực tiếp trong Cài đặt. Hoạt động trực tiếp không sử dụng thông báo đẩy từ máy chủ của chúng tôi.',
        },
        {
          question: 'Nếu thông báo bị tắt thì sao?',
          answer:
            'Nếu không có quyền thông báo, cảnh báo kết thúc phiên và lời nhắc về bản dùng thử miễn phí sẽ không thể xuất hiện. Dùng Cài đặt → Thông báo → Mở Cài đặt để bật chúng trong Cài đặt iOS.',
        },
      ],
    },
    pomodoroPro: {
      title: 'Pomodoro Pro và gói đăng ký',
      items: [
        {
          question: 'Tôi có cần gói đăng ký trên iPhone không?',
          answer:
            'Kể từ iOS 1.17, có. Bạn cần có gói đăng ký Hằng tháng hoặc Hằng năm đang hoạt động, bản dùng thử miễn phí đủ điều kiện đang hoạt động, hoặc quyền sử dụng Trọn đời đã mua trước đây để truy cập ứng dụng chính trên iPhone. Người dùng miễn phí hiện tại cần đăng ký để tiếp tục sử dụng trên iPhone. Lịch sử phiên, thẻ và tùy chọn hiện có của bạn vẫn được giữ nguyên. Trên iOS 1.17, Pomodoro Pro không phải là bản nâng cấp tùy chọn.',
        },
        {
          question: 'Ứng dụng Mac có yêu cầu gói đăng ký không?',
          answer:
            'Không. Ứng dụng Mac vẫn giữ mô hình truy cập hiện có và không yêu cầu Pomodoro Pro. Đăng nhập và đồng bộ vẫn hoạt động như trước. Bảo vệ tập trung và các tính năng chỉ có trên iPhone khác vẫn chỉ khả dụng trên iPhone khi có quyền sử dụng Pro đang hoạt động.',
        },
        {
          question: 'Có những gói đăng ký nào?',
          answer:
            'Trên iPhone, Pomodoro Pro được cung cấp dưới dạng gói đăng ký tự động gia hạn Hằng tháng và Hằng năm thông qua App Store. Gói Hằng tháng không có ưu đãi dùng thử miễn phí ban đầu. Gói Hằng năm có thể bao gồm ưu đãi dùng thử miễn phí 3 ngày ban đầu cho các Tài khoản Apple đủ điều kiện. Giá hiện tại được hiển thị trong ứng dụng và phụ thuộc vào khu vực App Store của bạn. Gói Trọn đời và Hằng năm giới hạn không còn được bán cho giao dịch mua mới.',
        },
        {
          question: 'Ai được dùng thử miễn phí gói Hằng năm?',
          answer:
            'Điều kiện dùng thử do hệ thống gói đăng ký của Apple xác định cho Tài khoản Apple của bạn. Màn hình trả phí chỉ hiển thị bản dùng thử miễn phí khi StoreKit xác nhận bạn đủ điều kiện, và thời hạn dùng thử được hiển thị trên màn hình trả phí cũng như trong bảng mua hàng của App Store trước khi bạn xác nhận. Không phải tài khoản Pomodoro mới nào cũng được dùng thử miễn phí. Nếu bạn không đủ điều kiện, giá tiêu chuẩn của gói Hằng năm sẽ được hiển thị thay thế.',
        },
        {
          question: 'Điều gì xảy ra với người đăng ký hiện tại và người đã mua gói Trọn đời?',
          answer:
            'Người đăng ký hiện tại vẫn giữ quyền truy cập theo gói đăng ký còn hiệu lực. Theo lộ trình chuyển đổi giá đã được phê duyệt, người đăng ký hiện tại vẫn giữ mức giá gia hạn hiện tại của mình. Người dùng đã mua gói Trọn đời trước đây vẫn giữ quyền truy cập vĩnh viễn và có thể khôi phục quyền này. Người đăng ký gói Hằng năm giới hạn hiện tại vẫn giữ các quyền theo gói đăng ký còn hiệu lực. Khách hàng mới không thể mua gói Trọn đời và Hằng năm giới hạn nữa.',
        },
        {
          question: 'Tôi bắt đầu gói đăng ký hoặc xem gói của mình ở đâu?',
          answer:
            'Trên iPhone, hoàn tất đăng nhập và phần hướng dẫn ban đầu nếu được nhắc. Tài khoản đủ điều kiện sẽ thấy phần giải thích về bản dùng thử miễn phí, sau đó là màn hình trả phí với gói Hằng năm được chọn sẵn. Sau khi mua, mở Cài đặt → Pomodoro Pro để xem lại gói của bạn. Pro luôn gắn với tài khoản bạn đã đăng nhập.',
        },
        {
          question: 'Làm cách nào để khôi phục giao dịch?',
          answer:
            'Trên màn hình trả phí của iOS 1.17, nhấn Khôi phục giao dịch ở gần cuối màn hình (bên dưới Gặp sự cố khi mua?), rồi xác nhận. Sau khi đã có quyền truy cập, bạn cũng có thể khôi phục từ Cài đặt → Pomodoro Pro. Hãy dùng cùng Tài khoản Apple đã thực hiện giao dịch mua, giữ kết nối mạng và luôn đăng nhập vào tài khoản Pomodoro của bạn. Việc cài đặt lại ứng dụng không đặt lại điều kiện nhận ưu đãi ban đầu.',
        },
      ],
    },
    purchases: {
      title: 'Quản lý gói đăng ký và giao dịch mua',
      items: [
        {
          question: 'Làm cách nào để bắt đầu dùng thử miễn phí gói Hằng năm khi đủ điều kiện?',
          answer:
            'Đăng nhập trên iPhone, hoàn tất phần hướng dẫn ban đầu, xem phần giải thích về bản dùng thử miễn phí nếu có, chọn gói Hằng năm trên màn hình trả phí khi gói này có ưu đãi dùng thử miễn phí, rồi xác nhận trên bảng mua hàng của App Store. Apple chỉ bắt đầu bản dùng thử nếu Tài khoản Apple của bạn đủ điều kiện. Hãy hủy ít nhất 24 giờ trước khi bản dùng thử kết thúc nếu bạn không muốn nó tự động gia hạn thành gói đăng ký Hằng năm trả phí.',
        },
        {
          question: 'Làm cách nào để quản lý hoặc hủy gói đăng ký?',
          answer:
            'Gói đăng ký do Apple tính phí. Trên iPhone, mở menu tài khoản trên màn hình trả phí (góc trên bên phải) → Quản lý gói đăng ký, hoặc vào Cài đặt → Pomodoro Pro → Quản lý gói đăng ký, hoặc mở Cài đặt iOS → [tên bạn] → Gói đăng ký rồi chọn Pomodoro. Hãy hủy ít nhất 24 giờ trước ngày gia hạn hoặc trước khi bản dùng thử miễn phí kết thúc. Việc hủy không phải lúc nào cũng chấm dứt quyền truy cập ngay lập tức; bạn vẫn giữ quyền truy cập cho đến khi hết thời gian dùng thử hoặc thời gian đã trả phí còn lại theo điều khoản gói đăng ký của Apple. Hướng dẫn chính thức của Apple: https://support.apple.com/en-us/118428',
        },
        {
          question: 'Làm cách nào để yêu cầu hoàn tiền?',
          answer:
            'Yêu cầu hoàn tiền trên App Store do Apple xử lý, không phải Pomodoro. Truy cập https://reportaproblem.apple.com/, đăng nhập bằng Tài khoản Apple đã dùng để mua, tìm giao dịch và gửi yêu cầu hoàn tiền. Việc chấp thuận hoàn tiền do Apple quyết định và không được đảm bảo.',
        },
        {
          question: 'Tại sao tôi vẫn thấy màn hình trả phí dù đã thanh toán?',
          answer:
            'Hãy xác nhận rằng bạn đã đăng nhập vào tài khoản Pomodoro sẽ sở hữu Pro, và thiết bị của bạn đang dùng Tài khoản Apple đã mua gói đăng ký hoặc gói Trọn đời. Nhấn Khôi phục giao dịch trên màn hình trả phí, chờ có kết nối rồi thử lại. Nếu thanh toán đang chờ xử lý (ví dụ Yêu cầu mua), Pro sẽ được mở khóa sau khi được chấp thuận. Nếu gặp vấn đề thanh toán với gói đăng ký đang hoạt động, hãy cập nhật phương thức thanh toán trong cài đặt App Store.',
        },
        {
          question: 'Nếu Khôi phục giao dịch không tìm thấy giao dịch mua Trọn đời của tôi thì sao?',
          answer:
            'Trọn đời là giao dịch mua một lần trên App Store và không còn được bán, nhưng người đã mua trước đây vẫn giữ quyền truy cập. Đăng nhập vào Pomodoro, dùng cùng Tài khoản Apple đã mua gói Trọn đời, nhấn Khôi phục giao dịch trên màn hình trả phí khi đang trực tuyến và chờ xác nhận. Nếu App Store đang đăng nhập sai Tài khoản Apple, hãy chuyển tài khoản trong Cài đặt iOS rồi khôi phục lại.',
        },
        {
          question: 'Xóa ứng dụng hoặc tài khoản Pomodoro có hủy gói đăng ký của tôi không?',
          answer:
            'Không. Việc xóa ứng dụng hoặc xóa tài khoản Pomodoro không hủy gói đăng ký App Store. Hãy hủy gói đăng ký riêng trong phần cài đặt gói đăng ký của Apple. Tương tự, việc hủy gói đăng ký không xóa tài khoản Pomodoro hay lịch sử tập trung của bạn.',
        },
      ],
    },
    focusProtection: {
      title: 'Bảo vệ tập trung',
      items: [
        {
          question: 'Bảo vệ tập trung là gì?',
          answer:
            'Bảo vệ tập trung là tính năng trên iPhone, khả dụng khi có quyền sử dụng Pomodoro Pro đang hoạt động. Tính năng này dùng các API Thời gian sử dụng của Apple để chặn những ứng dụng, danh mục hoặc trang web bạn chọn trong khi phiên Tập trung đang chạy. Thời gian nghỉ không bao giờ bị chặn. Khi phiên kết thúc, các ứng dụng bị chặn sẽ tự động được mở khóa. Các lựa chọn chặn của bạn chỉ lưu trên iPhone đó và không được tải lên hay đồng bộ.',
        },
        {
          question: 'Làm cách nào để thiết lập?',
          answer:
            'Khi Pro đang hoạt động, mở Cài đặt → Bảo vệ tập trung. Cho phép truy cập Thời gian sử dụng khi được hỏi, chọn nội dung cần chặn, rồi bật Bảo vệ tập trung. Bắt đầu một phiên Tập trung để áp dụng lớp chặn.',
        },
        {
          question: 'Làm cách nào để tắt tính năng hoặc mở khóa ứng dụng?',
          answer:
            'Mở Bảo vệ tập trung trong Cài đặt và tắt tính năng, hoặc dùng các tùy chọn mở khóa trên màn hình chặn sau một phiên. Để gỡ hoàn toàn quyền truy cập Thời gian sử dụng của ứng dụng, vào Cài đặt iOS → Thời gian sử dụng → Ứng dụng có quyền truy cập Thời gian sử dụng.',
        },
        {
          question: 'Nếu Bảo vệ tập trung không hoạt động thì sao?',
          answer:
            'Hãy xác nhận rằng Pro đang hoạt động, quyền truy cập Thời gian sử dụng đã được cho phép và bạn đã chọn ứng dụng hoặc danh mục cần chặn. Bảo vệ tập trung chỉ áp dụng trong các phiên Tập trung, không áp dụng trong thời gian nghỉ. Nếu quyền truy cập đã bị thu hồi trong Cài đặt hệ thống, hãy mở ứng dụng và cho phép truy cập lại. Khởi động lại iPhone có thể giúp ích sau khi thay đổi quyền.',
        },
      ],
    },
    accountPrivacy: {
      title: 'Tài khoản và quyền riêng tư',
      items: [
        {
          question: 'Làm cách nào để xóa tài khoản nếu tôi không có gói đăng ký?',
          answer:
            'Trên màn hình trả phí của iOS 1.17, mở menu tài khoản ở góc trên bên phải và chọn Xóa tài khoản, rồi xác nhận. Bạn không cần gói đăng ký đang hoạt động để truy cập menu này. Sau khi đã có quyền truy cập ứng dụng, bạn cũng có thể dùng Cài đặt → Tài khoản → Xóa tài khoản. Việc xóa cần có kết nối mạng và không thể hoàn tác.',
        },
        {
          question: 'Việc xóa tài khoản ảnh hưởng đến những gì?',
          answer:
            'Dữ liệu đám mây đã đồng bộ của tài khoản đó sẽ bị xóa, quyền Sign in with Apple đã cấp sẽ bị thu hồi nếu có lưu, nhà cung cấp dịch vụ mua hàng của chúng tôi sẽ được yêu cầu xóa bản ghi giao dịch mua liên kết với tài khoản của bạn (bao gồm mọi dữ liệu ghi nhận nguồn Apple Ads được lưu cùng), và dữ liệu của tài khoản sẽ bị xóa khỏi thiết bị nơi bạn thực hiện xóa. Các bản sao cục bộ trên thiết bị khác sẽ không thể đồng bộ nữa; hãy gỡ ứng dụng hoặc xóa chúng trên các thiết bị đó nếu cần. Bản sao lưu của nhà cung cấp có thể lưu giữ dữ liệu đã xóa trong một khoảng thời gian khôi phục có giới hạn. Apple lưu giữ hồ sơ giao dịch App Store của riêng mình. Việc xóa tài khoản Pomodoro không hủy gói đăng ký App Store.',
        },
        {
          question: 'Làm cách nào để xuất dữ liệu của tôi?',
          answer:
            'Cài đặt → Tài khoản → Xuất dữ liệu của tôi sẽ lưu một tệp JSON gồm các phiên, chỉ tiêu mục tiêu hằng ngày, cài đặt đã đồng bộ và hồ sơ tài khoản. Dữ liệu cục bộ chưa được thêm vào tài khoản cũng có thể được xuất từ màn hình đăng nhập. Hộp thoại xác nhận xóa tài khoản cũng có thể đề nghị xuất dữ liệu trước khi xóa.',
        },
        {
          question: 'Chính sách quyền riêng tư ở đâu?',
          answer:
            'Mở Chính sách quyền riêng tư từ trang web sản phẩm, từ liên kết Quyền riêng tư trên màn hình trả phí, hoặc dùng liên kết quyền riêng tư trên các trang sản phẩm của trang web này.',
        },
      ],
    },
    requirements: {
      title: 'Yêu cầu',
      body: 'iPhone: iOS 17 trở lên. Mac: macOS 14.6 trở lên. Kể từ iOS 1.17, cần có Pomodoro Pro (Hằng tháng, Hằng năm, bản dùng thử đủ điều kiện hoặc gói Trọn đời đã mua trước đây) để sử dụng ứng dụng chính trên iPhone. Bảo vệ tập trung khả dụng trên iPhone khi có Pro. Ứng dụng Mac không yêu cầu gói đăng ký.',
    },
    contact: {
      title: 'Liên hệ',
      body: 'Để được trợ giúp, gửi phản hồi hoặc báo lỗi:',
    },
    privacyPolicyLink: 'Chính sách quyền riêng tư',
  },
  privacy: {
    metaTitle: `Chính sách quyền riêng tư của ${PULSE_APP_NAME}`,
    metaDescription: `Chính sách quyền riêng tư của ${PULSE_APP_NAME}, bao gồm đăng nhập bằng Apple và Google, đồng bộ đám mây, gói đăng ký Pomodoro Pro từ iOS 1.17 qua RevenueCat, Bảo vệ tập trung, phân tích bằng TelemetryDeck, đo lường quảng cáo trên iPhone, ghi nhận nguồn Apple Ads qua RevenueCat, xóa tài khoản và quyền riêng tư của bạn.`,
    title: 'Chính sách quyền riêng tư',
    subtitle: `${PULSE_APP_NAME} — Hẹn giờ Pomodoro cho Mac, iPhone và iPad`,
    lastUpdated: 'Cập nhật lần cuối: ngày 27 tháng 12 năm 2026',
    summary: {
      title: 'Tóm tắt',
      body: 'Khi bạn đăng nhập bằng Apple hoặc Google, tài khoản của bạn giữ cho lịch sử tập trung, mục tiêu hằng ngày và cài đặt bộ hẹn giờ luôn đồng bộ giữa Mac và iPhone. Chúng tôi chỉ lưu những gì ứng dụng cần cho việc đó: địa chỉ email, mã định danh tài khoản và dữ liệu tập trung bạn tạo ra. Chúng tôi không bao giờ bán dữ liệu tài khoản hay dữ liệu tập trung của bạn. Kể từ iOS 1.17, cần có Pomodoro Pro trên iPhone để sử dụng ứng dụng chính; Apple xử lý các khoản thanh toán trên App Store, còn RevenueCat lưu trạng thái giao dịch mua và quyền sử dụng gắn với tài khoản của bạn để Pro hoạt động ở bất cứ nơi nào bạn đăng nhập. Các lựa chọn ứng dụng của Bảo vệ tập trung không bao giờ rời khỏi iPhone của bạn. Bạn có thể xuất dữ liệu hoặc xóa tài khoản bất cứ lúc nào từ Cài đặt, hoặc từ menu tài khoản trên màn hình trả phí của iPhone. Ngoài ra, ứng dụng có thể gửi dữ liệu phân tích sản phẩm bảo vệ quyền riêng tư qua TelemetryDeck. Kể từ iOS 1.17, ứng dụng iPhone cũng có thể đo lường xem quảng cáo của chính chúng tôi có dẫn đến lượt cài đặt và gói đăng ký hay không, như mô tả trong phần Đo lường quảng cáo bên dưới. Ứng dụng Mac không bao gồm các bộ công cụ đo lường quảng cáo đó. Kể từ iOS 1.25, sau khi bạn đăng nhập trên iPhone, ứng dụng cũng gửi một mã thông báo ghi nhận nguồn Apple Ads do Apple tạo, cùng với ID tài khoản của bạn, đến RevenueCat để chúng tôi biết liệu một lượt cài đặt có đến từ một trong các chiến dịch Apple Ads của chúng tôi hay không, như mô tả trong phần Ghi nhận nguồn Apple Ads bên dưới. Kể từ iOS 1.21, bộ hẹn giờ đang chạy cũng có thể được chia sẻ trực tiếp giữa iPhone và iPad đã đăng nhập của bạn, bằng tin nhắn đẩy do Apple chuyển phát, như mô tả trong mục Bộ hẹn giờ dùng chung bên dưới.',
    },
    localData: {
      title: 'Dữ liệu được lưu trên thiết bị của bạn',
      body: 'Cài đặt bộ hẹn giờ, tùy chọn phiên và lịch sử tập trung của bạn được lưu cục bộ trên Mac hoặc iPhone bằng bộ nhớ hệ thống tiêu chuẩn, để bộ hẹn giờ vẫn hoạt động ngoại tuyến. Mỗi tài khoản đăng nhập trên một thiết bị có kho lưu trữ cục bộ riêng biệt. Phiên đăng nhập của bạn được giữ trong Chuỗi khóa của hệ thống. Ngôn ngữ, giao diện, Mở khi đăng nhập, tùy chọn thông báo, tùy chọn Hoạt động trực tiếp, câu trả lời bảng câu hỏi hướng dẫn ban đầu và các lựa chọn Bảo vệ tập trung được lưu trên từng thiết bị và không được đồng bộ dưới dạng câu trả lời thô. Bản thân nội dung lịch sử tập trung không được tải lên nhà cung cấp dịch vụ phân tích của chúng tôi.',
      migrationSafety:
        'Khi bạn đăng nhập lần đầu trên một thiết bị đã có lịch sử tập trung, ứng dụng sẽ hỏi trước khi chuyển lịch sử đó vào tài khoản của bạn. Cho đến khi việc chuyển được xác nhận trên máy chủ của chúng tôi, cộng thêm 90 ngày, ứng dụng giữ bản sao cục bộ trước đó và một tệp sao lưu cục bộ trên thiết bị để dự phòng, sau đó tự động xóa chúng.',
    },
    accountAndSync: {
      title: 'Tài khoản và dữ liệu đã đồng bộ của bạn',
      intro: 'Nếu bạn đăng nhập, chúng tôi xử lý:',
      items: [
        'Thông tin liên hệ: địa chỉ email được chia sẻ qua Sign in with Apple (có thể là địa chỉ chuyển tiếp riêng tư qua Hide My Email) hoặc Google. Chúng tôi không yêu cầu tên của bạn.',
        'Mã định danh: một ID tài khoản được tạo khi đăng nhập và một ID ngẫu nhiên cho mỗi lượt cài đặt, chỉ dùng để đồng bộ, xác định thiết bị nào đã thực hiện thay đổi và (trên iPhone và iPad) gửi cập nhật bộ hẹn giờ dùng chung đến đúng thiết bị.',
        'Dữ liệu tập trung: các phiên tập trung và nghỉ đã hoàn thành và đã xóa (thời điểm, thời lượng, ngày theo giờ địa phương và múi giờ, thẻ bạn đã chọn và mọi ghi chú phiên), các thẻ bạn tạo (tên và màu), chỉ tiêu mục tiêu hằng ngày, chuỗi ngày dài nhất của bạn và các cài đặt đã đồng bộ (độ dài phiên, mục tiêu hằng ngày, âm thanh, hiệu ứng động, âm thanh hoàn thành, con vật chúc mừng).',
        'Bộ hẹn giờ dùng chung (iPhone và iPad, kể từ iOS 1.21): trạng thái của phiên đang chạy trên tài khoản của bạn (giai đoạn, thời điểm bắt đầu, thời gian dự kiến hoặc đã trôi qua, ID của thẻ đã chọn và thiết bị nào thay đổi gần nhất), được lưu dưới dạng một bản ghi duy nhất và bị ghi đè bởi mỗi phiên mới. Để giữ cho bộ hẹn giờ và Hoạt động trực tiếp của nó luôn cập nhật trên iPhone hoặc iPad khác của bạn, với mỗi thiết bị, chúng tôi cũng lưu các mã thông báo đẩy do Apple cấp cho cập nhật nền và Hoạt động trực tiếp, mã định danh gói (bundle identifier) và môi trường bản dựng của ứng dụng, ngôn ngữ ứng dụng và kết quả chuyển phát kỹ thuật (thời điểm, trạng thái và ID tin nhắn của Apple). Ứng dụng Mac không tham gia bộ hẹn giờ dùng chung.',
      ],
      closing:
        'Dữ liệu này chỉ được dùng để cung cấp các tính năng đồng bộ, lịch sử và tài khoản. Dữ liệu được liên kết với tài khoản của bạn, không được dùng để theo dõi quảng cáo và không được chia sẻ với bên thứ ba nào ngoài các bên xử lý dưới đây cho những mục đích đó.',
    },
    onboarding: {
      title: 'Hướng dẫn ban đầu và cá nhân hóa (iPhone)',
      body: 'Kể từ iOS 1.17, ứng dụng iPhone có phần hướng dẫn ban đầu được thiết kế lại giúp bạn xây dựng kế hoạch tập trung. Các câu trả lời bạn chọn ở đó (chẳng hạn như hoạt động tập trung, thử thách, tùy chọn về yếu tố gây xao nhãng, mục tiêu tập trung hằng ngày, độ dài phiên ưa thích và các cài đặt kế hoạch liên quan) được lưu trên thiết bị đó để cá nhân hóa kế hoạch. Các cài đặt có được từ kế hoạch của bạn (ví dụ thẻ đã chọn, mục tiêu hằng ngày và tùy chọn thời lượng phiên) có thể đồng bộ với tài khoản của bạn như các tùy chọn đã đồng bộ khác. Chúng tôi không tải toàn bộ bảng câu hỏi hướng dẫn ban đầu lên các nền tảng phân tích hoặc quảng cáo dưới dạng một bản ghi riêng. Dữ liệu phân tích sản phẩm và đo lường quảng cáo có thể ghi nhận rằng một bước hướng dẫn ban đầu đã được hiển thị hoặc hoàn thành (ví dụ tên bước như activity hoặc daily_goal), chứ không ghi nội dung câu trả lời của bạn.',
    },
    processors: {
      title: 'Bên xử lý dữ liệu và địa điểm lưu trữ',
      bodyBeforeSupabase: 'Dữ liệu tài khoản và đồng bộ được lưu trữ tại',
      bodyAfterSupabase:
        '(cơ sở dữ liệu và xác thực) ở Liên minh châu Âu. Việc đăng nhập do',
      orWord: 'hoặc',
      bodyAfterProviders:
        ' xử lý, tùy theo tùy chọn bạn chọn. Giao dịch mua và quyền sử dụng Pomodoro Pro trên iPhone, cùng với ghi nhận nguồn Apple Ads kể từ iOS 1.25, được quản lý bằng',
      bodyAfterRevenueCat:
        '(xem các phần Giao dịch mua và Ghi nhận nguồn Apple Ads bên dưới). Các cập nhật bộ hẹn giờ dùng chung cho iPhone và iPad được gửi từ máy chủ Supabase của chúng tôi thông qua dịch vụ Apple Push Notification. Các bên xử lý đo lường quảng cáo được dùng trên iPhone được mô tả trong phần Đo lường quảng cáo. Dữ liệu được mã hóa khi truyền và quyền truy cập bị giới hạn để mỗi tài khoản chỉ có thể đọc dữ liệu của chính mình.',
    },
    purchases: {
      title: 'Giao dịch mua và gói đăng ký (iPhone)',
      bodyBeforeRevenueCat:
        'Kể từ iOS 1.17, Pomodoro Pro trên iPhone được bán qua App Store dưới dạng gói đăng ký tự động gia hạn Hằng tháng và Hằng năm. Các Tài khoản Apple đủ điều kiện có thể nhận một ưu đãi dùng thử miễn phí ban đầu ngắn, chỉ áp dụng cho gói Hằng năm; gói Hằng tháng không có dùng thử. Gói Trọn đời và Hằng năm giới hạn không còn được cung cấp cho giao dịch mua mới, nhưng các quyền sử dụng Trọn đời và Hằng năm giới hạn hiện có vẫn tiếp tục mở khóa Pro. StoreKit của Apple xử lý các khoản thanh toán trên App Store và điều kiện dùng thử, và chúng tôi không bao giờ nhận thông tin thẻ thanh toán của bạn. Để xác minh trạng thái gói đăng ký, quản lý quyền sử dụng, khôi phục giao dịch mua trước đây và đồng bộ các quyền mua hàng đủ điều kiện giữa các thiết bị được hỗ trợ cho tài khoản bạn đã đăng nhập, ứng dụng chia sẻ ID tài khoản của bạn với',
      bodyAfterRevenueCat:
        ', dịch vụ lưu giữ lịch sử giao dịch mua và quyền sử dụng (sản phẩm, ngày mua và ngày gia hạn, trạng thái dùng thử hoặc gói đăng ký, và việc mở khóa trọn đời) gắn với ID đó. Bản ghi giao dịch mua này được dùng để cấp và khôi phục quyền truy cập Pro. Ngoài ra, khi tính năng đo lường quảng cáo đang hoạt động trên iPhone, các sự kiện chuyển đổi liên quan đến giao dịch mua có thể được gửi như mô tả trong phần Đo lường quảng cáo. Kể từ iOS 1.25, RevenueCat cũng nhận mã thông báo ghi nhận nguồn Apple Ads và lưu kết quả ghi nhận nguồn chiến dịch cùng với bản ghi giao dịch mua đó, như mô tả trong phần Ghi nhận nguồn Apple Ads. Không có dữ liệu nào được gửi đến RevenueCat trước khi bạn đăng nhập.',
    },
    focusProtection: {
      title: 'Bảo vệ tập trung (iPhone)',
      body: 'Bảo vệ tập trung sử dụng các framework Thời gian sử dụng của Apple (bao gồm Family Controls, Managed Settings và Device Activity) để chặn những ứng dụng, danh mục và trang web bạn chọn trong khi phiên tập trung đang chạy. Apple chỉ cung cấp cho ứng dụng các mã thông báo không tiết lộ nội dung đại diện cho lựa chọn của bạn: chúng tôi không thể biết bạn đã chọn ứng dụng hay trang web nào, bạn sử dụng chúng ra sao, hay bất kỳ thông tin sử dụng nào khác từ Thời gian sử dụng. Các lựa chọn của bạn ở lại trên iPhone đó, không bao giờ được tải lên hoặc đồng bộ với máy chủ của chúng tôi, và không được gửi đến các nhà cung cấp dịch vụ phân tích hoặc đo lường quảng cáo. Chúng tôi không thu thập hay bán dữ liệu Thời gian sử dụng. Bạn có thể tắt Bảo vệ tập trung trong ứng dụng bất cứ lúc nào, hoặc gỡ quyền truy cập của ứng dụng trong Cài đặt → Thời gian sử dụng → Ứng dụng có quyền truy cập Thời gian sử dụng.',
    },
    retention: {
      title: 'Lưu giữ, sao lưu và xóa',
      items: [
        'Dữ liệu đã đồng bộ của bạn được lưu giữ chừng nào tài khoản của bạn còn tồn tại.',
        'Mã thông báo đẩy của bộ hẹn giờ dùng chung sẽ bị xóa khi bạn đăng xuất trên thiết bị đó, khi Apple báo rằng chúng không còn hợp lệ, hoặc sau 60 ngày không được làm mới. Bản ghi bộ hẹn giờ dùng chung được lưu giữ chừng nào tài khoản của bạn còn tồn tại và chỉ chứa phiên gần nhất.',
        'Xóa tài khoản sẽ xóa vĩnh viễn tài khoản và toàn bộ dữ liệu đã đồng bộ của bạn khỏi cơ sở dữ liệu đang hoạt động của chúng tôi, thu hồi quyền Sign in with Apple đã cấp cho ứng dụng nếu có lưu, yêu cầu RevenueCat xóa bản ghi giao dịch mua liên kết với tài khoản của bạn (bao gồm mọi dữ liệu ghi nhận nguồn Apple Ads được lưu cùng), và xóa dữ liệu của tài khoản đó khỏi thiết bị nơi bạn thực hiện xóa. Trên iOS 1.17, bạn có thể truy cập Xóa tài khoản từ Cài đặt → Tài khoản, hoặc từ menu tài khoản trên màn hình trả phí kể cả khi không có gói đăng ký đang hoạt động. Các bản sao cục bộ trên các thiết bị khác của bạn sẽ không thể đồng bộ nữa và vẫn ở đó cho đến khi bạn xóa ứng dụng trên các thiết bị đó, hoặc xóa chúng từ màn hình đăng nhập khi màn hình này đề nghị.',
        'Nhà cung cấp cơ sở dữ liệu của chúng tôi giữ bản sao lưu hằng ngày trong 7 ngày. Dữ liệu đã xóa có thể vẫn còn trong các bản sao lưu đó cho đến khi chúng hết hạn; bản sao lưu chỉ được dùng để khôi phục sau sự cố. Chúng tôi cũng có thể giữ một bản sao lưu hằng tuần được mã hóa trong tối đa 90 ngày cho cùng mục đích.',
        'Việc xóa tài khoản không hủy gói đăng ký App Store; hãy quản lý hoặc hủy gói đăng ký trong phần cài đặt Tài khoản Apple của bạn. Apple lưu giữ hồ sơ riêng về các giao dịch App Store của bạn.',
        'Việc đăng xuất không xóa dữ liệu đã đồng bộ của bạn; thao tác này chỉ xóa các mã thông báo đẩy của bộ hẹn giờ dùng chung trên thiết bị đó. Các thay đổi chưa được đồng bộ vẫn ở trên thiết bị cho đến khi cùng tài khoản đó đăng nhập lại.',
        'Bản ghi phân tích sản phẩm do TelemetryDeck xử lý theo chính sách lưu giữ của họ và không được dùng để khôi phục lịch sử tập trung của bạn. Các đối tác đo lường quảng cáo lưu giữ dữ liệu sự kiện theo chính sách riêng của họ.',
        'Dữ liệu ghi nhận nguồn Apple Ads (iPhone, kể từ iOS 1.25) được RevenueCat lưu giữ cùng với bản ghi giao dịch mua liên kết với tài khoản của bạn chừng nào bản ghi đó còn tồn tại. Việc đăng xuất không xóa dữ liệu này. Khi bạn xóa tài khoản, chúng tôi yêu cầu RevenueCat xóa vĩnh viễn bản ghi đó, bao gồm cả dữ liệu ghi nhận nguồn; RevenueCat xử lý yêu cầu xóa một cách không đồng bộ. Bản thân mã thông báo ghi nhận nguồn sẽ hết hạn sau 24 giờ kể từ khi Apple tạo ra.',
      ],
    },
    export: {
      title: 'Xuất dữ liệu',
      body: 'Cài đặt → Tài khoản → Xuất dữ liệu của tôi sẽ lưu một tệp JSON gồm các phiên, chỉ tiêu mục tiêu hằng ngày, cài đặt đã đồng bộ và hồ sơ tài khoản của bạn. Dữ liệu chưa được chuyển vào tài khoản cũng có thể được xuất từ màn hình đăng nhập. Bản ghi bộ hẹn giờ dùng chung tạm thời và các mã thông báo đẩy không được bao gồm.',
    },
    analytics: {
      title: 'Phân tích sản phẩm',
      introBeforeLink: 'Chúng tôi sử dụng',
      introAfterLink:
        ', một dịch vụ phân tích chú trọng quyền riêng tư, để hiểu cách ứng dụng được sử dụng trên Mac và iPhone (ví dụ: phiên tập trung hoặc nghỉ được bắt đầu hay hoàn thành, lịch sử được mở, thay đổi cài đặt, kết quả cấp quyền thông báo, tiến độ các bước hướng dẫn ban đầu, sự kiện của màn hình trả phí và phễu đăng ký, cùng một số dữ liệu chẩn đoán chọn lọc về lời mời đánh giá hoặc việc chuyển dữ liệu). Các tín hiệu không bao gồm văn bản tự do, tên, email, ghi chú phiên hay nội dung lịch sử tập trung của bạn.',
      identifier:
        'TelemetryDeck nhận diện các lượt cài đặt bằng một mã định danh theo phạm vi thiết bị đã được băm và có thể đính kèm siêu dữ liệu thiết bị không mang tính cá nhân (chẳng hạn như kiểu máy, phiên bản hệ điều hành và ngôn ngữ/khu vực). Dữ liệu phân tích sản phẩm này được dùng để cải thiện ứng dụng, không được chúng tôi liên kết với danh tính của bạn, và tách biệt với hoạt động đo lường quảng cáo được mô tả bên dưới.',
      learnMore: 'Tìm hiểu thêm:',
      faqLabel: 'Câu hỏi thường gặp về quyền riêng tư của TelemetryDeck',
    },
    advertising: {
      title: 'Đo lường quảng cáo (iPhone, kể từ iOS 1.17)',
      intro:
        'Chúng tôi quảng cáo Pomodoro trên các nền tảng như Google, Instagram và TikTok. Ứng dụng không hiển thị quảng cáo. Kể từ iOS 1.17, ứng dụng iPhone tích hợp Google Analytics for Firebase, Meta SDK và TikTok Events SDK để chúng tôi có thể đo lường xem quảng cáo của chính chúng tôi có dẫn đến lượt cài đặt, việc hoàn tất hướng dẫn ban đầu, lượt xem màn hình trả phí, lượt dùng thử và gói đăng ký hay không. Các bộ công cụ này chỉ được liên kết với ứng dụng iPhone, không liên kết với Mac. Tính năng ghi nhận nguồn Apple Ads qua RevenueCat, được bổ sung trong iOS 1.25, hoạt động theo cách khác và được mô tả trong phần riêng bên dưới.',
      items: [
        {
          label: 'Đối với mọi người (không theo dõi):',
          body: 'Khi việc theo dõi không được cho phép, các lượt cài đặt đủ điều kiện ngoài các khu vực bị loại trừ dưới đây vẫn có thể sử dụng Google Analytics for Firebase với các sự đồng ý liên quan đến quảng cáo bị từ chối. Ở chế độ đó, các sự kiện được dùng để thiết lập giá trị chuyển đổi SKAdNetwork của Apple để Apple có thể báo cáo dữ liệu ghi nhận nguồn cài đặt ẩn danh, có độ trễ cho các mạng quảng cáo (bao gồm Meta và TikTok). TikTok Events SDK khởi động khi mở ứng dụng ở chế độ giới hạn với tính năng theo dõi bị tắt; các sự kiện cài đặt và khởi chạy của SDK này được giữ trên thiết bị và chỉ được gửi đến TikTok nếu sau đó bạn cho phép theo dõi. Meta không nhận dữ liệu đo lường ở chế độ này. Luồng Google Analytics giới hạn này là hoạt động đo lường ứng dụng thông qua cơ chế ghi nhận nguồn của Apple, không phải theo dõi trên nhiều ứng dụng bằng Mã định danh cho nhà quảng cáo (IDFA).',
        },
        {
          label: 'Chỉ khi bạn cho phép theo dõi:',
          body: 'Sau phiên Tập trung hoặc Bấm giờ đầu tiên bạn hoàn thành, ứng dụng sẽ hỏi quyền App Tracking Transparency. Trên iOS 17 đến iOS 25, lời nhắc ATT được hiển thị trực tiếp. Trên iOS 26 trở lên, bảng độ tuổi đã khai báo của Apple được hiển thị trước, và lời nhắc ATT chỉ xuất hiện sau đó nếu bạn chia sẻ rằng bạn từ 18 tuổi trở lên. Nếu bạn cho phép theo dõi, những thời điểm trong ứng dụng được liệt kê dưới đây cũng có thể được gửi đến Meta, TikTok và Google. Dữ liệu được dùng để theo dõi khi bạn cho phép bao gồm ID thiết bị (IDFA), Tương tác với sản phẩm, Vị trí tương đối và Lịch sử mua hàng, cùng với các mã định danh thiết bị trong phạm vi ứng dụng (chẳng hạn như mã định danh cho nhà cung cấp) và thông tin cơ bản về thiết bị (chẳng hạn như kiểu máy, phiên bản hệ điều hành, ngôn ngữ, múi giờ và địa chỉ IP) để các đối tác đó có thể đối chiếu chúng với các tương tác với quảng cáo của chúng tôi. Không có loại dữ liệu mới nào được bổ sung trong phiên bản này. Bạn có thể thay đổi lựa chọn sau trong Cài đặt iOS → Quyền riêng tư & Bảo mật → Theo dõi. Mọi tính năng của ứng dụng đều hoạt động như nhau bất kể bạn chọn gì. Tính năng cá nhân hóa quảng cáo luôn bị tắt trong cấu hình Firebase của chúng tôi. Kể từ iOS 1.25, việc cho phép theo dõi cũng có thể khiến dữ liệu ghi nhận nguồn Apple Ads ở mức Chi tiết, như mô tả trong phần Ghi nhận nguồn Apple Ads.',
        },
        {
          label: 'Những thời điểm trong ứng dụng:',
          body: 'Các thời điểm có thể được đo lường bao gồm mở hoặc kích hoạt ứng dụng, tiến độ và việc hoàn tất hướng dẫn ban đầu, hiển thị màn hình trả phí, phiên tập trung đầu tiên được hoàn thành, và các chuyển đổi dùng thử miễn phí, đăng ký gói hoặc mua gói Trọn đời (bao gồm mã định danh sản phẩm, giá, đơn vị tiền tệ và mã định danh giao dịch App Store khi có). Dữ liệu chẩn đoán phễu đăng ký cũng có thể được ghi lại trong Firebase khi nhà cung cấp đó được bật.',
        },
        {
          label: 'Những gì không bao giờ được gửi:',
          body: 'Những gì không bao giờ được gửi đến các đối tác đo lường quảng cáo: địa chỉ email, tên, ID tài khoản Pomodoro, nội dung lịch sử tập trung, tên thẻ, ghi chú phiên hoặc các lựa chọn Bảo vệ tập trung của bạn. RevenueCat, dịch vụ quản lý giao dịch mua Pomodoro Pro, nhận ID tài khoản của bạn cùng với mã thông báo ghi nhận nguồn Apple Ads, như mô tả trong phần Ghi nhận nguồn Apple Ads.',
        },
        {
          label: 'Trường hợp không đo lường:',
          body: 'Meta và TikTok không nhận dữ liệu nào từ những người chia sẻ độ tuổi dưới 18, những người từ chối lời nhắc về độ tuổi hoặc ATT, các lượt cài đặt từ TestFlight hoặc App Review, và các tài khoản App Store thuộc Khu vực Kinh tế châu Âu, Vương quốc Anh và Thụy Sĩ. Đối với những người dùng này, Google Analytics for Firebase chạy với tất cả các sự đồng ý liên quan đến quảng cáo bị từ chối. Việc ghi nhận nguồn cài đặt cho mọi người dùng vẫn có thể diễn ra qua SKAdNetwork của Apple, một cơ chế bảo vệ quyền riêng tư: Apple gửi dữ liệu phản hồi cài đặt (postback) tổng hợp, đã ẩn danh hóa đến các mạng quảng cáo (bao gồm TikTok và Meta). Google Analytics for Firebase thiết lập các giá trị chuyển đổi SKAdNetwork. Ghi nhận nguồn Apple Ads Tiêu chuẩn qua RevenueCat không bị giới hạn bởi các trường hợp loại trừ này; xem phần Ghi nhận nguồn Apple Ads bên dưới.',
        },
      ],
      learnMore: 'Tìm hiểu thêm:',
      googleLinkLabel: 'Cách Google sử dụng thông tin từ các ứng dụng dùng dịch vụ của Google',
      metaLinkLabel: 'Chính sách quyền riêng tư của Meta',
      tiktokLinkLabel: 'Chính sách quyền riêng tư của TikTok',
    },
    appleAdsAttribution: {
      title: 'Ghi nhận nguồn Apple Ads (iPhone, kể từ iOS 1.25)',
      intro:
        'Chúng tôi cũng quảng cáo Pomodoro bằng Apple Ads trên App Store. Kể từ iOS 1.25, ứng dụng iPhone sử dụng RevenueCat, dịch vụ vốn đã quản lý giao dịch mua Pomodoro Pro, để biết liệu một lượt cài đặt có đến từ một trong các chiến dịch Apple Ads của chúng tôi hay không, nhờ đó chúng tôi có thể thấy những chiến dịch nào dẫn đến lượt dùng thử và gói đăng ký. Tính năng này sử dụng framework AdServices của Apple thông qua RevenueCat SDK (phiên bản 5.98.0). Ứng dụng Mac không sử dụng ghi nhận nguồn Apple Ads.',
      items: [
        {
          label: 'Những gì được gửi và khi nào:',
          body: 'Sau khi bạn đăng nhập trên iPhone, framework AdServices của Apple tạo một mã thông báo ghi nhận nguồn trên thiết bị của bạn, có hiệu lực trong 24 giờ. Ứng dụng gửi mã thông báo này đến RevenueCat cùng với ID tài khoản Pomodoro của bạn, cũng chính là mã định danh mà RevenueCat đã dùng cho các giao dịch mua của bạn. Giống như mọi yêu cầu từ RevenueCat SDK, yêu cầu này cũng bao gồm mã định danh cho nhà cung cấp (IDFV) của ứng dụng và thông tin cơ bản về thiết bị (chẳng hạn như kiểu máy và phiên bản hệ điều hành). Không có dữ liệu nào được gửi trước khi bạn đăng nhập. Nếu bạn đã đăng nhập sẵn khi cập nhật lên iOS 1.25, mã thông báo sẽ được gửi vào lần đầu tiên bạn mở ứng dụng đã cập nhật. Mã thông báo được gửi tối đa một lần cho mỗi tài khoản trên mỗi lượt cài đặt ứng dụng.',
        },
        {
          label: 'Những gì RevenueCat nhận từ Apple:',
          body: 'RevenueCat dùng mã thông báo để yêu cầu bản ghi ghi nhận nguồn từ Apple. Nếu lượt cài đặt đến từ một trong các chiến dịch Apple Ads của chúng tôi, RevenueCat lưu các giá trị Apple trả về, chẳng hạn như chiến dịch, nhóm quảng cáo, từ khóa, quảng cáo và quốc gia hoặc khu vực của chiến dịch, cùng với hồ sơ khách hàng liên kết với tài khoản của bạn, để các lượt dùng thử, gói đăng ký và lần gia hạn có thể được ghi nhận cho chiến dịch đó. Nếu lượt cài đặt không đến từ Apple Ads, hoặc Apple không thể đối chiếu, sẽ không có chiến dịch nào được ghi lại.',
        },
        {
          label: 'Ghi nhận nguồn Tiêu chuẩn (không cần quyền theo dõi):',
          body: 'Ghi nhận nguồn Tiêu chuẩn không yêu cầu quyền App Tracking Transparency (ATT). Hình thức này được sử dụng bất kể lựa chọn theo dõi của bạn, kể cả khi bạn từ chối theo dõi hoặc chưa bao giờ được hỏi, và không bị giới hạn bởi các trường hợp loại trừ theo độ tuổi, khu vực hoặc TestFlight được mô tả trong phần Đo lường quảng cáo. Với một lần đăng nhập mới, mã thông báo được gửi ngay sau khi đăng nhập, trước câu hỏi về theo dõi được đưa ra sau phiên đầu tiên bạn hoàn thành, nên dữ liệu ghi nhận nguồn thường ở mức Tiêu chuẩn.',
        },
        {
          label: 'Ghi nhận nguồn Chi tiết (chỉ khi bạn cho phép theo dõi):',
          body: 'Ghi nhận nguồn Chi tiết cũng có thể bao gồm ngày và giờ bạn nhấn vào hoặc xem quảng cáo, khi Apple cung cấp thông tin này. Điều này chỉ có thể xảy ra nếu ứng dụng đã được cho phép theo dõi vào thời điểm mã thông báo được tạo: ví dụ, nếu bạn đã cho phép theo dõi trong lời nhắc ATT hiện có được mô tả trong phần Đo lường quảng cáo trước khi mã thông báo được gửi (kể cả trong một phiên bản trước của ứng dụng), hoặc nếu bạn cho phép sau đó trong khi chưa có mã thông báo nào được gửi cho tài khoản của bạn vì một lần thử trước đó chưa hoàn tất. Việc cho phép theo dõi không hiển thị thêm lời nhắc nào. Ứng dụng không hỏi những người chia sẻ độ tuổi dưới 18 về việc theo dõi, vì vậy ghi nhận nguồn Chi tiết chỉ có thể áp dụng cho họ nếu ứng dụng đã được cho phép theo dõi trước khi họ chia sẻ độ tuổi.',
        },
        {
          label: 'Những gì không được sử dụng:',
          body: 'Ghi nhận nguồn Apple Ads không sử dụng Mã định danh cho nhà quảng cáo (IDFA) và không bổ sung bất kỳ quyền mới nào. Tính năng này không gửi địa chỉ email, tên, lịch sử tập trung, tên thẻ, ghi chú phiên hoặc các lựa chọn Bảo vệ tập trung của bạn.',
        },
        {
          label: 'Lưu giữ và xóa:',
          body: 'RevenueCat lưu giữ dữ liệu ghi nhận nguồn cùng với bản ghi giao dịch mua liên kết với tài khoản của bạn chừng nào bản ghi đó còn tồn tại. Khi bạn xóa tài khoản, chúng tôi yêu cầu RevenueCat xóa vĩnh viễn bản ghi đó, bao gồm cả dữ liệu ghi nhận nguồn. Apple xử lý dữ liệu Apple Ads của riêng mình theo chính sách quyền riêng tư của Apple.',
        },
      ],
      learnMore: 'Tìm hiểu thêm:',
      revenueCatLinkLabel: 'Chính sách quyền riêng tư của RevenueCat',
      appleLinkLabel: 'Quảng cáo & Quyền riêng tư của Apple',
    },
    appStoreUpdates: {
      title: 'Cập nhật từ App Store',
      body: 'Nếu bạn dùng “Kiểm tra bản cập nhật” trong Cài đặt, ứng dụng có thể liên hệ với Apple để kiểm tra xem có phiên bản mới hơn trên App Store hay không.',
    },
    launchAtLogin: {
      title: 'Mở khi đăng nhập (Mac)',
      body: 'Nếu bạn bật Mở khi đăng nhập trong Cài đặt trên Mac, ứng dụng sử dụng các API hệ thống của macOS để đăng ký làm mục khởi động khi đăng nhập. Tùy chọn này do bạn kiểm soát và có thể tắt bất cứ lúc nào.',
    },
    notifications: {
      title: 'Thông báo và Hoạt động trực tiếp (iPhone và iPad)',
      body: 'Trên iPhone và iPad, thông báo cục bộ và Hoạt động trực tiếp tùy chọn giúp bạn biết khi nào một phiên kết thúc hoặc giữ cho phiên đang chạy luôn hiển thị trên Màn hình khóa và Dynamic Island. Kể từ iOS 1.17, ứng dụng cũng có thể lên lịch một lời nhắc cục bộ trước khi bản dùng thử miễn phí đủ điều kiện kết thúc; cảnh báo kết thúc phiên và lời nhắc dùng thử là thông báo cục bộ, không phải tin nhắn đẩy từ máy chủ của chúng tôi. Quyền được yêu cầu khi bạn chọn bật các tính năng liên quan. Kể từ iOS 1.21, khi bạn đăng nhập trên nhiều iPhone hoặc iPad, máy chủ của chúng tôi gửi các thông báo đẩy nền im lặng và cập nhật Hoạt động trực tiếp thông qua dịch vụ Apple Push Notification để phiên được bắt đầu, tạm dừng hoặc dừng trên một thiết bị được phản ánh trên các thiết bị còn lại. Các thông báo đẩy này chỉ chứa thông tin bộ hẹn giờ (giai đoạn, thời điểm bắt đầu và kết thúc, thời gian tạm dừng, cùng số phiên và thời gian tập trung của hôm nay), không chứa email, tên thẻ hay ghi chú phiên của bạn. Việc chuyển phát do Apple xử lý và không được đảm bảo. Bạn có thể tắt Hoạt động trực tiếp của ứng dụng trong Cài đặt iOS.',
    },
    whatWeDoNotDo: {
      title: 'Những điều chúng tôi không làm',
      items: [
        'Không hiển thị quảng cáo trong ứng dụng',
        'Không bán thông tin cá nhân',
        'Không chia sẻ email, ID tài khoản, lịch sử tập trung, tên thẻ, ghi chú phiên hoặc các lựa chọn Bảo vệ tập trung của bạn với các nền tảng quảng cáo',
        'Không truy cập danh bạ, ảnh, vị trí chính xác, camera hoặc micrô của bạn cho mục đích phân tích',
        'Không thu thập hay tải lên thông tin chi tiết về mức sử dụng trong Thời gian sử dụng ngoài các mã thông báo không tiết lộ nội dung mà Apple cung cấp cho Bảo vệ tập trung trên thiết bị của bạn',
      ],
    },
    children: {
      title: 'Trẻ em',
      body: `${PULSE_APP_NAME} không cố ý thu thập thông tin cá nhân từ trẻ em ngoài những gì tài khoản cần để đồng bộ, như mô tả ở trên. Các tín hiệu phân tích sản phẩm là ẩn danh và không bao gồm nội dung cá nhân. Kể từ iOS 1.17, những người chia sẻ độ tuổi dưới 18 qua bảng độ tuổi đã khai báo của Apple sẽ không bao giờ bị Meta, TikTok hoặc Google đo lường cho mục đích quảng cáo, và trên iOS 26 trở lên, lời nhắc App Tracking Transparency chỉ được hiển thị cho những người chia sẻ rằng họ từ 18 tuổi trở lên. Kể từ iOS 1.25, ghi nhận nguồn Apple Ads Tiêu chuẩn, vốn không yêu cầu quyền theo dõi, áp dụng cho mọi người dùng iPhone đã đăng nhập, bao gồm cả những người dưới 18 tuổi. Vì ứng dụng không hỏi những người chia sẻ độ tuổi dưới 18 về việc theo dõi, ghi nhận nguồn Chi tiết chỉ áp dụng cho họ nếu ứng dụng đã được cho phép theo dõi trước khi họ chia sẻ độ tuổi.`,
    },
    privacyRights: {
      title: 'Quyền riêng tư của bạn (bao gồm GDPR và KVKK)',
      intro:
        'Tùy theo nơi bạn sinh sống, bạn có thể có các quyền theo Quy định chung về bảo vệ dữ liệu của EU/Vương quốc Anh (GDPR), Luật Bảo vệ dữ liệu cá nhân của Thổ Nhĩ Kỳ (KVKK) và các luật tương tự. Tùy thuộc vào luật hiện hành, các quyền này có thể bao gồm quyền:',
      items: [
        'Yêu cầu truy cập dữ liệu cá nhân mà chúng tôi lưu giữ về tài khoản của bạn',
        'Yêu cầu chỉnh sửa dữ liệu cá nhân không chính xác',
        'Xuất dữ liệu của bạn từ ứng dụng (Cài đặt → Tài khoản → Xuất dữ liệu của tôi)',
        'Xóa tài khoản và dữ liệu đã đồng bộ của bạn (Cài đặt → Tài khoản → Xóa tài khoản, hoặc menu tài khoản trên màn hình trả phí của iPhone), hoặc yêu cầu chúng tôi hỗ trợ việc xóa',
        'Phản đối hoặc hạn chế một số hoạt động xử lý khi luật pháp quy định quyền đó',
        'Khiếu nại với cơ quan bảo vệ dữ liệu tại địa phương của bạn',
      ],
      closing:
        'Dữ liệu tài khoản và đồng bộ được lưu trữ tại Liên minh châu Âu với bên xử lý dữ liệu của chúng tôi là Supabase. Để thực hiện các quyền này, hãy dùng các tùy chọn trong ứng dụng nếu có, hoặc liên hệ với chúng tôi qua email bên dưới. Chúng tôi phản hồi các yêu cầu đã được xác minh theo yêu cầu của luật hiện hành. Chúng tôi không bán dữ liệu cá nhân.',
    },
    changes: {
      title: 'Thay đổi',
      body: 'Nếu chính sách này thay đổi, phiên bản cập nhật sẽ được đăng tại URL này cùng với ngày “Cập nhật lần cuối” mới.',
    },
    contact: {
      title: 'Liên hệ',
      body: 'Câu hỏi về chính sách này hoặc quyền riêng tư:',
    },
  },
}
