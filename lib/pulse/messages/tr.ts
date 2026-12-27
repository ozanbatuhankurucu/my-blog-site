import { PULSE_APP_NAME } from '../../constants'
import type { PulseMessages } from './types'

export const trMessages: PulseMessages = {
  languageLabel: 'Sayfa dili',
  video: {
    ariaLabel: `${PULSE_APP_NAME} ürün tanıtımı`,
    playLabel: 'Tanıtımı oynat',
    unsupported: 'Tarayıcınız gömülü videoyu desteklemiyor.',
  },
  landing: {
    metaTitle: `${PULSE_APP_NAME} — iPhone ve Mac için odak zamanlayıcısı`,
    metaDescription: `${PULSE_APP_NAME}, iPhone ve Mac için sakin bir Pomodoro zamanlayıcısıdır; Focus History, Daily Focus Goals, Apple ve Google ile giriş ve cihazlar arasında çevrimdışı öncelikli senkronizasyon sunar.`,
    heroImageAlt: `${PULSE_APP_NAME} odak zamanlayıcısı ve haftalık geçmiş görünümü`,
    backToProjects: 'Projelere dön',
    availableOnAppStore: 'App Store’da mevcut',
    availabilityLine: 'iOS 17+ · macOS 14.6+',
    eyebrow: 'iPhone ve Mac için odak zamanlayıcısı',
    tagline: 'Odaklanmanıza yardımcı olan nazik bir Pomodoro zamanlayıcısı — iPhone’da ve Mac menü çubuğunda.',
    description: `Bir Odak seansı başlatın, mola verin ve geçmişinizi yanınızda taşıyın. Apple veya Google ile giriş yapın; Daily Focus Goals, Focus History ve senkronize tercihler iPhone ile Mac’te hesabınızla kalsın — zamanlayıcı çevrimdışıyken de çalışmaya devam eder.`,
    downloadCta: 'App Store’dan indir',
    watchDemo: 'Nasıl çalıştığını izle',
    supportCta: 'Destek',
    stats: {
      platformLabel: 'Platformlar',
      platformValue: 'iPhone ve Mac',
      languagesLabel: 'Diller',
      languagesValue: '13 dil',
      dataLabel: 'Senkronizasyon',
      dataValue: 'Çevrimdışı öncelikli',
      builtWithLabel: 'Geliştirme',
      builtWithValue: 'SwiftUI + AppKit',
    },
    demo: {
      eyebrow: 'Daha sakin bir odaklanma yolu',
      title: 'Zamanlayıcınız ihtiyaç duyduğunuzda orada — ihtiyaç duymadığınızda ise kaybolur.',
      description: `Mac’te ${PULSE_APP_NAME} uygulamasını menü çubuğundan açın, bir seans seçin ve açılır pencereyi kapatın. iPhone’da Ana sayfadan Odak’ı başlatın; desteklenen cihazlarda Live Activities ile devam edin. Siz çalışırken zamanlayıcı da çalışmaya devam eder.`,
      caption:
        'Odak ve mola zamanlayıcıları, Daily Focus Goals, Focus History, seri takibi, 13 dilde yerelleştirme ve isteğe bağlı tamamlanma uyarıları.',
    },
    rhythm: {
      eyebrow: 'Kontrol sizde olan bir ritim',
      title: 'Odaklan, duraklat, toparlan, tekrarla.',
      description: `${PULSE_APP_NAME} sıradaki adımı önerir ama hiçbir seansı sizin yerinize başlatmaz. Her süre, gününüze uyacak şekilde ayarlanabilir.`,
    },
    featureShowcases: [
      {
        title: 'Odak',
        badge: '1–120 dk',
        description:
          'Geri sayım siz çalışırken sessizce ilerler. Duraklatın, sıfırlayın veya atlayın — kontrol iPhone ve Mac’te sizde kalır.',
        imageFile: 'focus-running.png',
        alt: `${PULSE_APP_NAME} odak seansı çalışıyor; duraklatma kontrolleri ve geri sayım`,
      },
      {
        title: 'Menü çubuğu',
        badge: 'Mac',
        description:
          'Mac’te kalan süreyi menü çubuğunda gösterin veya gizleyin. Sabit genişlikli durum öğesi, açılır pencereyi kaydırmadan yerinde kalır; en fazla 120:00.',
        imageFile: 'menubar.png',
        alt: `${PULSE_APP_NAME} geri sayımı macOS menü çubuğunda`,
      },
      {
        title: 'Özelleştirme',
        badge: 'Sizin kurallarınız',
        description:
          'Esnek süreler, Daily Focus Goals, tamamlanma sesleri ve animasyonları, 13 arayüz dili ve görünüm tercihleri.',
        imageFile: 'settings.png',
        alt: `${PULSE_APP_NAME} süreler, tamamlanma uyarıları, dil ve hedefler için ayarlar`,
      },
    ],
    history: {
      eyebrow: 'Baskısız ilerleme',
      title: 'Çalışmanın biriktiğini görün.',
      description:
        'Toplamları ve serileri incelemek için Focus History’yi açın. Giriş yaptığınızda geçmiş iPhone ve Mac’iniz arasında senkronize olabilir; ilerleme sizi takip eder.',
      items: ['Toplam odak süresi', 'Tamamlanan seans sayısı', 'Güncel seri', 'En iyi seri', 'Daily Focus Goals'],
      imageAlt: `${PULSE_APP_NAME} haftalık odak geçmişi; seans sayıları, odaklanan saatler ve seri`,
    },
    feedback: {
      eyebrow: 'Nazik geri bildirim, sizin tarzınızda',
      title: 'Bitirmeyi ödüllendirici hissettirin.',
      description: `Altı sakin tamamlanma sesi ve altı hayvan kutlaması arasından seçin ya da ikisini de kapatın. ${PULSE_APP_NAME}, Odak, Kısa Mola veya Uzun Mola seansı bittiğinde doğru mesajı gösterir.`,
      items: [
        'Seansa özel tamamlanma başlığı ve alt başlığı',
        'Sistem dili varsayılanıyla 13 dilde arayüz',
        'Her cihazda dil ve görünüm tercihleri',
        'iPhone’da isteğe bağlı bildirimler ve Live Activities',
      ],
      settingsImageAlt: `${PULSE_APP_NAME} süreler, dil, tamamlanma sesleri ve hedefler için ayarlar`,
      celebrationImageAlt: `${PULSE_APP_NAME} seans tamamlandığında tavşan kutlama animasyonu`,
      soundNames: ['Forest Birds', 'Crystal Chime', 'Gentle Marimba', 'Rain Drops', 'Soft Bell', 'Zen Gong'],
      animalNames: ['Maymun', 'Koala', 'Kedi', 'Tilki', 'Panda', 'Tavşan'],
    },
    native: {
      eyebrow: 'Doğası gereği yerel',
      title: 'Apple cihazlarında evinizde hissettirmek için tasarlandı.',
      description: `SwiftUI, AppKit ve sistem gelenekleri ${PULSE_APP_NAME} uygulamasını hızlı ve tanıdık tutar — baştan sona VoiceOver etiketleri ve Reduce Motion desteğiyle.`,
      features: [
        {
          title: 'Mac menü çubuğu ve iPhone Ana sayfa',
          description: 'Mac’te sessiz bir menü çubuğu arkadaşı, iPhone’da odaklı bir Ana sayfa deneyimi.',
        },
        {
          title: 'Doğru kalır',
          description:
            'Seanslar uyku, uyanma ve yeniden başlatmalar boyunca doğru kalır; geçmiş gerçek bitiş anında kaydedilir.',
        },
        {
          title: 'Çevrimdışı öncelikli senkronizasyon',
          description:
            'Bağlantı olmadan da odaklanmaya devam edin. Çevrimiçi olduğunuzda, giriş yapılmış değişiklikler hesabınıza senkronize edilir.',
        },
        {
          title: 'Sizin dilinizi konuşur',
          description:
            'İngilizce, Türkçe, Almanca, Japonca, Korece, Basitleştirilmiş Çince, Geleneksel Çince, İspanyolca, Portekizce (Portekiz), İtalyanca, Lehçe, Tayca ve Vietnamca tam arayüz; sistem dili varsayılanı ve Ayarlar’da manuel seçim.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Gizlilik odaklı tasarım',
      title: 'Odaklanmanız size aittir.',
      description: `${PULSE_APP_NAME}, geçmişin cihazlarınız arasında senkronize edilebilmesi için hesap kullanır. Yalnızca senkronizasyonun ihtiyacı olanı saklar, verilerinizi satmaz ve analitiği odak geçmişinizden ayrı tutar.`,
      items: [
        'Apple veya Google ile giriş',
        'Her cihazda çevrimdışı öncelikli odaklanma',
        'Geçmiş ve senkronize tercihler için bulut senkronizasyonu',
        'Uygulama içinde reklam yok',
        'Hesabınızı istediğiniz zaman Ayarlar’dan veya iPhone ödeme duvarı menüsünden silin',
      ],
    },
    closing: {
      title: 'Odaklı çalışma için yer açın.',
      description: `${PULSE_APP_NAME} uygulamasını iPhone ve Mac için App Store’dan edinin; yardıma ihtiyacınız varsa gizlilik politikasını ve destek sayfasını okuyun.`,
      getSupport: 'Destek al',
      privacy: 'Gizlilik',
    },
  },
  support: {
    metaTitle: `${PULSE_APP_NAME} Destek`,
    metaDescription: `${PULSE_APP_NAME} için iPhone ve Mac destek ve SSS: iOS 1.17 Pomodoro Pro aboneliği, ücretsiz deneme, satın alımları geri yükleme, Focus Protection, giriş, senkronizasyon ve hesap silme.`,
    title: `${PULSE_APP_NAME} Destek`,
    intro: `${PULSE_APP_NAME}, iPhone ve Mac için sakin bir Pomodoro zamanlayıcısıdır. Focus History’yi cihazlarınız arasında senkronize etmek için Apple veya Google ile giriş yapın. iOS 1.17’den itibaren ana iPhone uygulamasını kullanmak için aktif bir Pomodoro Pro aboneliği, uygun bir ücretsiz deneme veya daha önce satın alınmış Lifetime hakkı gerekir. Mac uygulaması mevcut erişim modelini korur ve abonelik gerektirmez.`,
    gettingStarted: {
      title: 'Başlarken',
      items: [
        {
          question: 'Bir Odak seansını nasıl başlatır, duraklatır, sürdürür veya tamamlarım?',
          answer:
            'Mac’te menü çubuğundaki uygulama simgesine tıklayın, Odak, Kısa Mola veya Uzun Mola’yı seçin, ardından Başlat’a basın. iPhone’da uygulamayı açın, bir seans seçin ve Başlat’a basın. Çalışan seans kontrollerinden duraklatın ve sürdürün. Geri sayım bittiğinde seans otomatik tamamlanır; kontrollerden durdurabilir veya atlayabilirsiniz. Zamanlayıcı çalışırken uygulamadan çıkabilirsiniz. iOS 1.17 veya sonrasında ana zamanlayıcı kullanılabilir olmadan önce aktif bir Pro hakkınız olmalıdır.',
        },
        {
          question: 'Odak ve Mola zamanlayıcıları nasıl çalışır?',
          answer:
            'Odak derin çalışma içindir. Kısa Mola ve Uzun Mola dinlenme seanslarıdır. Uygulama bitirdikten sonra sıradakini önerebilir, ancak bir sonraki seansı sizin yerinize asla otomatik başlatmaz. Odak, Kısa Mola ve Uzun Mola sürelerini ayarlamak için Ayarlar’ı açın veya bir hazır ritmi seçip dakikaları ince ayarlayın.',
        },
        {
          question: 'Etiketler ve özel etiketler nasıl çalışır?',
          answer:
            'Seansları yerleşik etiketlerle etiketleyebilir veya kendi adlarınız ve renklerinizle özel etiketler oluşturabilirsiniz. Seçtiğiniz etiket seansla birlikte kaydedilir ve hesabınızla senkronize olabilir. iPhone’da etiketler aktif bir Pomodoro Pro hakkı ile kullanılabilir.',
        },
        {
          question: 'Daily Focus Goals ve seriler nasıl çalışır?',
          answer:
            'Ayarlar’da her gün kaç Odak seansı istediğinizi belirleyin. İlerleme Ana sayfada ve Focus History’de görünür. Giriş yaptığınızda seriler, tamamlanan Odak seanslarının olduğu ardışık günleri takip eder.',
        },
        {
          question: 'Üretkenlik istatistiklerini ve seans geçmişini nasıl görüntülerim?',
          answer:
            'Toplamları, serileri, haftalık ilerlemeyi, geçmiş seansları, Tag Insights’ı ve filtreleri incelemek için Focus History / Özet’i açın. iPhone’da bu görünümler aktif bir Pomodoro Pro hakkı gerektirir.',
        },
        {
          question: 'Dil ve görünümü nasıl değiştiririm?',
          answer:
            'Ayarlar’da Dil (Sistem veya desteklenen bir dil) ve Görünüm (Sistem, Açık veya Koyu) seçin. Bu tercihler her cihazda kalır ve senkronize edilmez. Desteklenen diller İngilizce, Türkçe, Almanca, Japonca, Korece, Basitleştirilmiş Çince, Geleneksel Çince, İspanyolca, Portekizce (Portekiz), İtalyanca, Lehçe, Tayca ve Vietnamca’dır.',
        },
      ],
    },
    accounts: {
      title: 'Hesaplar',
      items: [
        {
          question: 'Neden giriş zorunlu?',
          answer:
            'Bir hesap, Focus History, Daily Focus Goals ve senkronize tercihlerin iPhone ve Mac’te sizinle kalmasını sağlar. Yeni kurulumlar zamanlayıcıyı kullanmadan önce giriş yapmanızı ister. Eski sürümlerden yükselten cihazlar, siz giriş yapana kadar yerel geçmişi kullanılabilir tutabilir. iPhone’daki Pomodoro Pro satın alımları giriş yaptığınız hesapla kalır.',
        },
        {
          question: 'Apple veya Google ile nasıl giriş yaparım?',
          answer:
            'Giriş ekranında Apple ile Devam Et veya Google ile Devam Et’i seçin ve sağlayıcı akışını tamamlayın. Apple, E-postamı Gizle seçeneği sunabilir.',
        },
        {
          question: 'Nasıl çıkış yaparım?',
          answer:
            'Ayarlar → Hesap → Çıkış yap’ı açın. Bazı değişiklikler henüz senkronize edilmediyse uygulama önce senkronize etmenizi veya yine de çıkış yapmanızı isteyebilir. iOS 1.17 ödeme duvarında sağ üstteki hesap menüsünü açıp Çıkış Yap’ı seçin. Çıkış yapmak hesabınızı silmez.',
        },
        {
          question: 'Nasıl yeniden giriş yaparım?',
          answer:
            'Giriş ekranında aynı Apple veya Google yöntemini kullanın. Bulut geçmişiniz o hesaba o cihazda geri yüklenir.',
        },
        {
          question: 'Farklı bir hesap kullanırsam ne olur?',
          answer:
            'Her hesabın kendi geçmişi vardır. Başka bir hesaba giriş yapmak, ilişkisiz geçmişleri birleştirmez. Zaten yerel seansları olan bir cihazda geçmiş talebini onaylamadan önce dikkatli seçin.',
        },
        {
          question: 'Apple ve Google’ı aynı hesaba bağlayabilir miyim?',
          answer:
            'Evet. Ayarlar → Hesap’ta, diğer giriş yöntemi başka bir hesap tarafından kullanılmıyorsa bağlayabilirsiniz.',
        },
      ],
    },
    cloudSync: {
      title: 'Bulut senkronizasyonu',
      items: [
        {
          question: 'Cihazlar arasında neler senkronize edilir?',
          answer:
            'Odak ve mola seansı geçmişi (seçtiğiniz etiket ve varsa seans notları dahil), oluşturduğunuz etiketler, Daily Focus Goal kayıtları, seriyle ilgili hesap verileri ve seans süreleri, günlük hedef, ses, animasyonlar, tamamlanma sesi ve kutlama hayvanı gibi senkronize tercihler.',
        },
        {
          question: 'İnternet olmadan ne olur?',
          answer:
            'Giriş yaptıktan sonra zamanlayıcıyı çevrimdışı kullanmaya devam edebilirsiniz. Yeni seanslar ve değişiklikler bağlantı olana kadar cihazda kalır. iPhone’da önceden doğrulanmış bir Pro hakkı, önbelleğe alınmış hak süresi bitene kadar çevrimdışı çalışmaya devam edebilir.',
        },
        {
          question: 'Yeniden çevrimiçi olduğumda ne olur?',
          answer:
            'Uygulama bekleyen değişiklikleri hesabınızla senkronize eder. Senkronizasyon çevrimdışı önceliklidir ve nihai tutarlılığa dayanır. Anlık gerçek zamanlı işbirliği değildir.',
        },
        {
          question: 'Aynı hesabı iPhone ve Mac’te nasıl kullanırım?',
          answer:
            'Uygulamayı her iki cihaza kurun ve aynı Apple veya Google hesabıyla giriş yapın. Geri yükleme bittikten sonra Focus History her ikisinde de görünebilir. iPhone’da yapılan bir Pomodoro Pro satın alımı, Pro özelliklerini destekleyen her cihazda o giriş yapılmış hesap için Pro’yu açar.',
        },
        {
          question: 'Geçmiş eksikse ne yapmalıyım?',
          answer:
            'Aynı hesaba giriş yaptığınızı doğrulayın, geri yükleme/senkronizasyonun bitmesini bekleyin ve Focus History’ye yeniden bakın. Farklı bir hesaba giriş yaptıysanız o hesap kendi geçmişini gösterir.',
        },
      ],
    },
    migration: {
      title: 'Eski bir sürümden yükseltme',
      items: [
        {
          question: 'Mevcut yerel geçmişime ne olur?',
          answer:
            'Mevcut yerel geçmiş sessizce silinmez. Girişten sonra uygulama o geçmişi hesabınıza eklemeden önce sorar. iOS 1.17’ye güncellediğinizde seans geçmişiniz, etiketleriniz ve tercihleriniz korunur; iPhone’da aktif abonelik gerekir hale gelse bile.',
        },
        {
          question: 'Geçmişimi nasıl talep etmeliyim?',
          answer:
            'Geçmişin sahibi olması gereken hesaba giriş yapın, Geçmişinizi ekleyin ekranını inceleyin, ardından Bu hesaba ekle’yi seçin. Gösterilen hesap yanlışsa farklı bir hesap kullanın. Seanslar daha sonra başka bir hesaba taşınamaz.',
        },
        {
          question: 'Cihaz ve hesap ayarları farklıysa ne olur?',
          answer:
            'Uygulama bu cihazın ayarlarını mı yoksa hesap ayarlarını mı kullanacağınızı sorabilir. Dil, görünüm, bildirim tercihleri ve Focus Protection seçimleri cihazda yerel kalır.',
        },
      ],
    },
    notifications: {
      title: 'Bildirimler ve Live Activities',
      items: [
        {
          question: 'iPhone’da bildirimleri nasıl etkinleştiririm?',
          answer:
            'Ayarlar → Bildirimler’i açıp Etkinleştir’i seçin veya izin daha önce reddedildiyse sistem Ayarları’nı açın. Seans sonu uyarıları için bildirim izni gerekir. iOS 1.17 deneme açıklaması sırasında uygulama, ücretsiz deneme bitmeden önce hatırlatabilmek için bildirim izni de isteyebilir.',
        },
        {
          question: 'Live Activities nasıl çalışır?',
          answer:
            'Desteklenen iPhone’larda isteğe bağlı bir Live Activity, aktif seansı Kilit Ekranı’nda ve Dynamic Island’da gösterebilir. Live Activities’i Ayarlar’da açıp kapatabilirsiniz. Live Activities sunucularımızdan anlık bildirim kullanmaz.',
        },
        {
          question: 'Bildirimler kapalıysa ne olur?',
          answer:
            'Bildirim izni olmadan seans sonu uyarıları ve ücretsiz deneme hatırlatıcısı görünemez. iOS Ayarları’nda açmak için Ayarlar → Bildirimler → Ayarları Aç’ı kullanın.',
        },
      ],
    },
    pomodoroPro: {
      title: 'Pomodoro Pro ve abonelikler',
      items: [
        {
          question: 'iPhone’da abonelik gerekli mi?',
          answer:
            'iOS 1.17’den itibaren evet. Ana iPhone uygulamasına erişmek için aktif Aylık veya Yıllık abonelik, uygun aktif ücretsiz deneme veya daha önce satın alınmış Lifetime hakkı gerekir. Mevcut ücretsiz kullanıcıların iPhone’da devam etmek için abone olması gerekir. Mevcut seans geçmişiniz, etiketleriniz ve tercihleriniz korunur. Pomodoro Pro, iOS 1.17’de isteğe bağlı bir yükseltme değildir.',
        },
        {
          question: 'Mac uygulaması abonelik gerektirir mi?',
          answer:
            'Hayır. Mac uygulaması mevcut erişim modelini korur ve Pomodoro Pro gerektirmez. Giriş ve senkronizasyon aynı şekilde çalışır. Focus Protection ve diğer yalnızca iPhone’a özel özellikler, aktif Pro hakkı ile yalnızca iPhone’da kullanılabilir.',
        },
        {
          question: 'Hangi abonelik planları mevcut?',
          answer:
            'iPhone’da Pomodoro Pro, App Store üzerinden Aylık ve Yıllık otomatik yenilenen abonelikler olarak sunulur. Aylık’ta tanıtıcı ücretsiz deneme yoktur. Yıllık, uygun Apple Hesapları için 3 günlük tanıtıcı ücretsiz deneme içerebilir. Güncel fiyatlar uygulamada gösterilir ve App Store vitrininize bağlıdır. Lifetime ve Limited Annual artık yeni satın alımlar için sunulmamaktadır.',
        },
        {
          question: 'Yıllık ücretsiz denemeyi kim alır?',
          answer:
            'Deneme uygunluğu, Apple Hesabınız için Apple’ın abonelik sistemi tarafından belirlenir. Ödeme duvarı yalnızca StoreKit uygun olduğunuzu onayladığında ücretsiz deneme gösterir; deneme süresi, onaylamadan önce ödeme duvarında ve App Store satın alma sayfasında görünür. Her yeni Pomodoro hesabı ücretsiz deneme almaz. Uygun değilseniz bunun yerine standart Yıllık fiyatlandırma gösterilir.',
        },
        {
          question: 'Mevcut abonelere ve Lifetime alıcılarına ne olur?',
          answer:
            'Mevcut aboneler geçerli abonelik erişimini korur. Onaylanmış fiyat geçişine göre mevcut aboneler mevcut yenileme fiyatlarını korur. Daha önce Lifetime satın alan kullanıcılar kalıcı erişimi korur ve geri yükleyebilir. Mevcut Limited Annual aboneleri geçerli abonelik haklarını korur. Lifetime ve Limited Annual artık yeni müşteriler tarafından satın alınamaz.',
        },
        {
          question: 'Aboneliği nereden başlatır veya planımı nereden görürüm?',
          answer:
            'iPhone’da istenirse girişi ve tanıtımı tamamlayın. Uygun hesaplar önce ücretsiz deneme açıklamasını, ardından Yıllık’ın önceden seçili olduğu ödeme duvarını görür. Satın alma sonrası planınızı incelemek için Ayarlar → Pomodoro Pro’yu açın. Pro, giriş yaptığınız hesapla kalır.',
        },
        {
          question: 'Satın alımları nasıl geri yüklerim?',
          answer:
            'iOS 1.17 ödeme duvarında alt taraftaki Geri Yükle’ye (Satın alma sorunları? altında) dokunun, ardından onaylayın. Erişiminiz olduktan sonra Ayarlar → Pomodoro Pro’dan da geri yükleyebilirsiniz. Satın almayı yapan aynı Apple Hesabı’nı kullanın, çevrimiçi kalın ve Pomodoro hesabınızda oturum açık tutun. Uygulamayı yeniden yüklemek tanıtıcı teklif uygunluğunu sıfırlamaz.',
        },
      ],
    },
    purchases: {
      title: 'Abonelikleri ve satın alımları yönetme',
      items: [
        {
          question: 'Uygun bir Yıllık ücretsiz denemeyi nasıl başlatırım?',
          answer:
            'iPhone’da giriş yapın, tanıtımı bitirin, gösteriliyorsa ücretsiz deneme açıklamasını inceleyin, ücretsiz deneme sunuyorsa ödeme duvarında Yıllık’ı seçin, ardından App Store satın alma sayfasını onaylayın. Apple yalnızca Apple Hesabınız uygunsa denemeyi başlatır. Ücretli Yıllık aboneliğe yenilenmesini istemiyorsanız deneme bitmeden en az 24 saat önce iptal edin.',
        },
        {
          question: 'Aboneliği nasıl yönetir veya iptal ederim?',
          answer:
            'Abonelikler Apple tarafından faturalandırılır. iPhone’da ödeme duvarı hesap menüsünü (sağ üst) → Aboneliği Yönet’i açın, veya Ayarlar → Pomodoro Pro → Aboneliği Yönet’e gidin, ya da iOS Ayarları → [adınız] → Abonelikler’i açıp Pomodoro’yu seçin. Yenilemeden veya ücretsiz deneme bitmeden en az 24 saat önce iptal edin. İptal erişimi her zaman hemen sonlandırmaz; Apple’ın abonelik koşullarına göre kalan deneme veya ücretli dönem bitene kadar erişiminiz devam eder. Resmi Apple rehberi: https://support.apple.com/en-us/118428',
        },
        {
          question: 'Nasıl iade talebinde bulunurum?',
          answer:
            'App Store iade talepleri Pomodoro tarafından değil Apple tarafından işlenir. https://reportaproblem.apple.com/ adresini ziyaret edin, satın alma için kullanılan Apple Hesabı ile giriş yapın, işlemi bulun ve iade talebi gönderin. İade onayı Apple’a aittir ve garanti edilmez.',
        },
        {
          question: 'Zaten ödeme yaptığım halde neden ödeme duvarını görüyorum?',
          answer:
            'Pro’nun sahibi olması gereken Pomodoro hesabına giriş yaptığınızı ve cihazınızın aboneliği veya Lifetime kilidini satın alan Apple Hesabı’nı kullandığını doğrulayın. Ödeme duvarında Geri Yükle’ye dokunun, bağlantıyı bekleyin, sonra yeniden deneyin. Ödeme bekliyorsa (örneğin Satın Alma İste), onaydan sonra Pro açılır. Aktif bir abonelikte ödeme sorunları için App Store ayarlarında ödeme yönteminizi güncelleyin.',
        },
        {
          question: 'Geri Yükle Lifetime satın alımımı bulamazsa ne olur?',
          answer:
            'Lifetime tek seferlik bir App Store satın alımıydı ve artık satılmıyor, ancak geçmiş alıcılar erişimi korur. Pomodoro’ya giriş yapın, Lifetime’ı satın alan aynı Apple Hesabı’nı kullanın, çevrimiçiyken ödeme duvarında Geri Yükle’ye dokunun ve onayı bekleyin. App Store’da yanlış Apple Hesabı açıksa iOS Ayarları’ndan hesap değiştirip yeniden geri yükleyin.',
        },
        {
          question: 'Uygulamayı veya Pomodoro hesabımı silmek aboneliğimi iptal eder mi?',
          answer:
            'Hayır. Uygulamayı silmek veya Pomodoro hesabınızı silmek App Store aboneliğini iptal etmez. Aboneliği Apple’ın abonelik ayarlarından ayrı olarak iptal edin. Aynı şekilde, aboneliği iptal etmek Pomodoro hesabınızı veya odak geçmişinizi silmez.',
        },
      ],
    },
    focusProtection: {
      title: 'Focus Protection',
      items: [
        {
          question: 'Focus Protection nedir?',
          answer:
            'Focus Protection, aktif bir Pomodoro Pro hakkı ile kullanılabilen bir iPhone özelliğidir. Bir Odak seansı sürerken seçtiğiniz uygulamaları, kategorileri veya web sitelerini engellemek için Apple’ın Screen Time API’lerini kullanır. Molalar asla engellenmez. Seans bittiğinde engellenen uygulamalar otomatik açılır. Engelleme seçimleriniz o iPhone’da kalır; yüklenmez veya senkronize edilmez.',
        },
        {
          question: 'Nasıl kurarım?',
          answer:
            'Pro aktifken Ayarlar → Focus Protection’ı açın. İstendiğinde Screen Time erişimine izin verin, neyin engelleneceğini seçin, ardından Focus Protection’ı açın. Kalkanları uygulamak için bir Odak seansı başlatın.',
        },
        {
          question: 'Nasıl kapatır veya uygulamaların kilidini açarım?',
          answer:
            'Ayarlar’da Focus Protection’ı açıp özelliği kapatın veya bir seans sonrası kalkan ekranındaki kilit açma seçeneklerini kullanın. Uygulamanın Screen Time erişimini tamamen kaldırmak için iOS Ayarları → Screen Time → Screen Time Erişimi Olan Uygulamalar’a gidin.',
        },
        {
          question: 'Focus Protection çalışmıyorsa ne yapmalıyım?',
          answer:
            'Pro’nun aktif olduğunu, Screen Time erişiminin verildiğini ve engellenecek uygulama veya kategorileri seçtiğinizi doğrulayın. Focus Protection yalnızca Odak seanslarında uygulanır, molalarda değil. Erişim sistem Ayarları’nda iptal edildiyse uygulamayı açıp yeniden izin verin. İzin değişikliğinden sonra iPhone’u yeniden başlatmak yardımcı olabilir.',
        },
      ],
    },
    accountPrivacy: {
      title: 'Hesap ve gizlilik',
      items: [
        {
          question: 'Aboneliğim yoksa hesabımı nasıl silerim?',
          answer:
            'iOS 1.17 ödeme duvarında sağ üstteki hesap menüsünü açıp Hesabı Sil’i seçin, ardından onaylayın. Bu menüye ulaşmak için aktif abonelik gerekmez. Uygulamaya erişiminiz olduktan sonra Ayarlar → Hesap → Hesabı sil’i de kullanabilirsiniz. Silme ağ bağlantısı gerektirir ve geri alınamaz.',
        },
        {
          question: 'Hesap silme neleri etkiler?',
          answer:
            'O hesaba ait senkronize bulut verileri kaldırılır, saklanmışsa Sign in with Apple yetkisi iptal edilir, hesabınıza bağlı satın alma kaydının (onunla birlikte saklanan Apple Ads atfı dahil) satın alma sağlayıcımızdan silinmesi istenir ve hesabın verileri sildiğiniz cihazdan kaldırılır. Diğer cihazlardaki yerel kopyalar artık senkronize olamaz; gerekirse uygulamayı kaldırın veya orada temizleyin. Sağlayıcı yedekleri silinen verileri sınırlı bir kurtarma penceresi boyunca tutabilir. Apple kendi App Store işlem kayıtlarını saklar. Pomodoro hesabınızı silmek App Store aboneliğini iptal etmez.',
        },
        {
          question: 'Verilerimi nasıl dışa aktarırım?',
          answer:
            'Ayarlar → Hesap → Verilerimi dışa aktar, seanslar, günlük hedef hedefleri, senkronize ayarlar ve hesap profili içeren bir JSON dosyası kaydeder. Talep edilmemiş yerel veriler giriş ekranından da dışa aktarılabilir. Hesap silme onayı, silmeden önce dışa aktarma da sunabilir.',
        },
        {
          question: 'Gizlilik Politikası nerede?',
          answer:
            'Gizlilik Politikası’nı ürün web sitesinden, ödeme duvarındaki Gizlilik bağlantısından veya bu sitedeki ürün sayfalarındaki gizlilik bağlantısından açın.',
        },
      ],
    },
    requirements: {
      title: 'Gereksinimler',
      body: 'iPhone: iOS 17 veya sonrası. Mac: macOS 14.6 veya sonrası. iOS 1.17’den itibaren ana iPhone uygulamasını kullanmak için Pomodoro Pro (Aylık, Yıllık, uygun deneme veya önceki Lifetime) gerekir. Focus Protection, Pro ile iPhone’da kullanılabilir. Mac uygulaması abonelik gerektirmez.',
    },
    contact: {
      title: 'İletişim',
      body: 'Yardım, geri bildirim veya hata bildirimleri için:',
    },
    privacyPolicyLink: 'Gizlilik Politikası',
  },
  privacy: {
    metaTitle: `${PULSE_APP_NAME} Gizlilik Politikası`,
    metaDescription: `${PULSE_APP_NAME} gizlilik politikası: Apple ve Google ile giriş, bulut senkronizasyonu, RevenueCat üzerinden iOS 1.17 Pomodoro Pro aboneliği, Focus Protection, TelemetryDeck analitiği, iPhone reklam ölçümü, RevenueCat üzerinden Apple Ads atfı, hesap silme ve gizlilik hakları.`,
    title: 'Gizlilik Politikası',
    subtitle: `${PULSE_APP_NAME} — Mac, iPhone ve iPad için Pomodoro zamanlayıcısı`,
    lastUpdated: 'Son güncelleme: 27 Aralık 2026',
    summary: {
      title: 'Özet',
      body: `Apple veya Google ile giriş yaptığınızda hesabınız odak geçmişinizi, günlük hedeflerinizi ve zamanlayıcı ayarlarınızı Mac ile iPhone arasında senkronize tutar. Yalnızca bunun için ihtiyacı olanı saklarız: e-posta adresiniz, bir hesap tanımlayıcısı ve oluşturduğunuz odak verileri. Hesap veya odak verilerinizi asla satmayız. iOS 1.17’den itibaren ana uygulamayı kullanmak için iPhone’da Pomodoro Pro gerekir; Apple App Store ödemelerini işler ve RevenueCat, Pro’nun nerede giriş yaparsanız çalışması için satın alma ve hak durumunu hesabınıza bağlı tutar. Focus Protection’ın uygulama seçimleri iPhone’unuzdan asla ayrılmaz. Verilerinizi istediğiniz zaman Ayarlar’dan veya iPhone ödeme duvarındaki hesap menüsünden dışa aktarabilir ya da hesabınızı silebilirsiniz. Ayrı olarak uygulama, TelemetryDeck üzerinden gizliliği koruyan ürün analitiği gönderebilir. iOS 1.17’den itibaren iPhone uygulaması, aşağıda Reklam ölçümü bölümünde açıklandığı gibi kendi reklamlarımızın yükleme ve aboneliklere yol açıp açmadığını da ölçebilir. Mac uygulaması bu reklam ölçüm kitlerini içermez. iOS 1.25’ten itibaren iPhone’da giriş yaptıktan sonra uygulama, aşağıda Apple Ads atfı bölümünde açıklandığı gibi bir yüklemenin Apple Ads kampanyalarımızdan birinden gelip gelmediğini görebilmemiz için Apple tarafından oluşturulan bir Apple Ads atıf belirtecini hesap kimliğinizle birlikte RevenueCat’e de gönderir. iOS 1.21’den itibaren çalışan bir zamanlayıcı, aşağıda Paylaşılan zamanlayıcı bölümünde açıklandığı gibi Apple tarafından iletilen anlık iletiler kullanılarak giriş yapılmış iPhone ve iPad’iniz arasında canlı olarak da paylaşılabilir.`,
    },
    localData: {
      title: 'Cihazınızda saklanan veriler',
      body: 'Zamanlayıcı ayarlarınız, seans tercihleriniz ve odak geçmişiniz, zamanlayıcının çevrimdışı çalışmaya devam etmesi için standart sistem depolaması kullanılarak Mac veya iPhone’unuzda yerel olarak kaydedilir. Bir cihazda giriş yapılan her hesabın kendi ayrı yerel deposu vardır. Giriş oturumunuz sistem Keychain’inde tutulur. Dil, görünüm, Oturum Açıldığında Başlat, bildirim tercihleri, Live Activity tercihleri, tanıtım anketi yanıtları ve Focus Protection seçimleri her cihazda kalır ve ham yanıt olarak senkronize edilmez. Odak geçmişi içeriğinin kendisi analitik sağlayıcımıza yüklenmez.',
      migrationSafety:
        'Zaten odak geçmişi olan bir cihazda ilk kez giriş yaptığınızda uygulama o geçmişi hesabınıza taşımadan önce sorar. Taşıma sunucularımızda onaylanana kadar, artı 90 gün, uygulama önceki yerel kopyayı ve cihazda yerel bir yedek dosyayı güvenlik ağı olarak tutar, ardından bunları otomatik kaldırır.',
    },
    accountAndSync: {
      title: 'Hesabınız ve senkronize veriler',
      intro: 'Giriş yaparsanız şunları işleriz:',
      items: [
        'İletişim bilgisi: Sign in with Apple (Hide My Email ile özel yönlendirme adresi olabilir) veya Google tarafından paylaşılan e-posta adresi. Adınızı istemeyiz.',
        'Tanımlayıcılar: girişte oluşturulan bir hesap kimliği ve her kurulum için rastgele bir kimlik; yalnızca senkronizasyon, hangi cihazın değişiklik yaptığını belirlemek ve (iPhone ve iPad’de) paylaşılan zamanlayıcı güncellemelerini doğru cihaza iletmek için kullanılır.',
        'Odak verileri: tamamlanan ve silinen odak ve mola seansları (zamanlar, süreler, yerel gün ve saat dilimi, seçtiğiniz etiket ve varsa seans notları), oluşturduğunuz etiketler (ad ve renk), günlük hedef hedefleri, en iyi seriniz ve senkronize ayarlar (seans süreleri, günlük hedef, ses, animasyonlar, tamamlanma sesi, kutlama hayvanı).',
        'Paylaşılan zamanlayıcı (iPhone ve iPad, iOS 1.21’den itibaren): hesabınızda o anda çalışan seansın durumu (aşaması, başlangıç zamanı, planlanan veya geçen süre, seçilen etiketin kimliği ve onu en son hangi cihazın değiştirdiği); her yeni seansın üzerine yazdığı tek bir kayıt olarak tutulur. Zamanlayıcıyı ve Live Activity’sini diğer iPhone veya iPad’inizde güncel tutmak için her cihaz için Apple’ın arka plan güncellemeleri ve Live Activities için verdiği anlık ileti belirteçlerini, uygulamanın paket tanımlayıcısını ve derleme ortamını, uygulama dilini ve teknik teslim sonuçlarını (zaman, durum ve Apple’ın ileti kimliği) da saklarız. Mac uygulaması paylaşılan zamanlayıcıya katılmaz.',
      ],
      closing:
        'Bu veriler yalnızca senkronizasyon, geçmiş ve hesap özelliklerini sağlamak için kullanılır. Hesabınıza bağlıdır, reklam takibi için kullanılmaz ve bu amaçlar için aşağıdaki işleyiciler dışında üçüncü taraflarla paylaşılmaz.',
    },
    onboarding: {
      title: 'Tanıtım ve kişiselleştirme (iPhone)',
      body: 'iOS 1.17’den itibaren iPhone uygulaması, bir odak planı oluşturmanıza yardımcı olan yeniden tasarlanmış bir tanıtım içerir. Orada seçtiğiniz yanıtlar (odak etkinlikleri, zorluklar, dikkat dağıtıcı tercihler, günlük odak hedefleri, tercih edilen seans süreleri ve ilgili plan ayarları gibi) planı kişiselleştirmek için o cihazda saklanır. Planınızdan çıkan ayarlar (örneğin seçilen etiketler, günlük hedef ve seans süresi tercihleri) diğer senkronize tercihler gibi hesabınızla senkronize olabilir. Tam tanıtım anketini ayrı bir kayıt olarak analitik veya reklam platformlarına yüklemeyiz. Ürün analitiği ve reklam ölçümü, bir tanıtım adımının gösterildiğini veya tamamlandığını kaydedebilir (örneğin activity veya daily_goal gibi bir adım adı), yanıtlarınızın metnini değil.',
    },
    processors: {
      title: 'İşleyiciler ve depolama konumu',
      bodyBeforeSupabase: 'Hesap ve senkronizasyon verileri',
      bodyAfterSupabase:
        'ile (veritabanı ve kimlik doğrulama) Avrupa Birliği’nde saklanır. Giriş,',
      orWord: 'veya',
      bodyAfterProviders:
        'tarafından, seçtiğiniz seçeneğe göre yönetilir. iPhone’daki Pomodoro Pro satın alımları ve hakları, iOS 1.25’ten itibaren de Apple Ads atfı',
      bodyAfterRevenueCat:
        'ile yönetilir (aşağıda Satın alımlar ve Apple Ads atfı bölümlerine bakın). iPhone ve iPad için paylaşılan zamanlayıcı güncellemeleri Supabase sunucularımızdan Apple Push Notification service aracılığıyla gönderilir. iPhone’da kullanılan reklam ölçüm işleyicileri Reklam ölçümü altında açıklanır. Veriler aktarım sırasında şifrelenir ve erişim, her hesabın yalnızca kendi verilerini okuyabileceği şekilde kısıtlanır.',
    },
    purchases: {
      title: 'Satın alımlar ve abonelikler (iPhone)',
      bodyBeforeRevenueCat:
        'iOS 1.17’den itibaren iPhone’da Pomodoro Pro, App Store üzerinden Aylık ve Yıllık otomatik yenilenen abonelikler olarak satılır. Uygun Apple Hesapları yalnızca Yıllık’ta kısa bir tanıtıcı ücretsiz deneme alabilir; Aylık’ta deneme yoktur. Lifetime ve Limited Annual artık yeni satın alma için sunulmaz, ancak mevcut Lifetime ve Limited Annual hakları Pro’yu açmaya devam eder. Apple’ın StoreKit’i App Store ödemelerini ve deneme uygunluğunu işler; ödeme kartı bilgilerinizi asla almayız. Abonelik durumunu doğrulamak, hakları yönetmek, önceki satın alımları geri yüklemek ve giriş yaptığınız hesap için desteklenen cihazlar arasında uygun satın alma haklarını senkronize etmek üzere uygulama hesap kimliğinizi',
      bodyAfterRevenueCat:
        'ile paylaşır; bu sağlayıcı satın alma ve hak geçmişini (ürünler, satın alma ve yenileme tarihleri, deneme veya abonelik durumu ve lifetime kilidi) o kimliğe bağlı tutar. Bu satın alma kaydı Pro erişimini vermek ve geri yüklemek için kullanılır. Ayrı olarak, iPhone’da reklam ölçümü aktifken satın alma ile ilgili dönüşüm olayları Reklam ölçümü altında açıklandığı gibi gönderilebilir. iOS 1.25’ten itibaren RevenueCat, Apple Ads atıf belirtecini de alır ve ortaya çıkan kampanya atfını Apple Ads atfı altında açıklandığı gibi aynı satın alma kaydıyla birlikte tutar. Giriş yapmadan önce RevenueCat’e hiçbir şey gönderilmez.',
    },
    focusProtection: {
      title: 'Focus Protection (iPhone)',
      body: 'Focus Protection, bir odak seansı sürerken seçtiğiniz uygulamaları, kategorileri ve web sitelerini engellemek için Apple’ın Screen Time çerçevelerini (Family Controls, Managed Settings ve Device Activity dahil) kullanır. Apple uygulamaya seçimleriniz için yalnızca opak belirteçler verir: hangi uygulamaları veya web sitelerini seçtiğinizi, bunları nasıl kullandığınızı veya başka Screen Time kullanım bilgisini göremeyiz. Seçimleriniz o iPhone’da kalır, sunucularımıza asla yüklenmez veya senkronize edilmez ve analitik veya reklam ölçüm sağlayıcılarına gönderilmez. Screen Time verisi toplamayız veya satmayız. Focus Protection’ı uygulamada istediğiniz zaman kapatabilir veya erişimi Ayarlar → Screen Time → Screen Time Erişimi Olan Uygulamalar’dan kaldırabilirsiniz.',
    },
    retention: {
      title: 'Saklama, yedekler ve silme',
      items: [
        'Senkronize verileriniz hesabınız var olduğu sürece tutulur.',
        'Paylaşılan zamanlayıcı anlık ileti belirteçleri, o cihazda çıkış yaptığınızda, Apple bunların artık geçerli olmadığını bildirdiğinde veya 60 gün boyunca yenilenmediğinde kaldırılır. Paylaşılan zamanlayıcı kaydı hesabınız var olduğu sürece tutulur ve yalnızca en son seansı içerir.',
        'Hesabı sil, hesabınızı ve tüm senkronize verileri canlı veritabanımızdan kalıcı olarak siler, saklanmışsa uygulamanın Sign in with Apple yetkisini iptal eder, hesabınıza bağlı satın alma kaydını (onunla birlikte saklanan Apple Ads atfı dahil) silmesi için RevenueCat’ten ister ve o hesabın verilerini sildiğiniz cihazdan kaldırır. iOS 1.17’de Hesabı Sil’e Ayarlar → Hesap’tan veya aktif abonelik olmasa bile ödeme duvarındaki hesap menüsünden ulaşabilirsiniz. Diğer cihazlarınızdaki yerel kopyalar artık senkronize olamaz ve o cihazlarda uygulamayı silene veya giriş ekranı sunduğunda kaldırana kadar orada kalır.',
        'Veritabanı sağlayıcımız 7 gün boyunca günlük yedek tutar. Silinen veriler bu yedeklerde süreleri dolana kadar kalabilir; yedekler yalnızca felaket kurtarma için kullanılır. Aynı amaçla en fazla 90 gün şifreli haftalık yedek de tutabiliriz.',
        'Hesabınızı silmek App Store aboneliğini iptal etmez; Apple Hesabı ayarlarınızdan yönetin veya iptal edin. Apple kendi App Store işlem kaydını tutar.',
        'Çıkış yapmak senkronize verilerinizi silmez; yalnızca o cihazın paylaşılan zamanlayıcı anlık ileti belirteçlerini kaldırır. Henüz senkronize edilmemiş değişiklikler, aynı hesap yeniden giriş yapana kadar cihazda kalır.',
        'Ürün analitiği kayıtları TelemetryDeck tarafından kendi saklama uygulamalarına göre işlenir ve odak geçmişinizi geri yüklemek için kullanılmaz. Reklam ölçüm ortakları olay verilerini kendi politikalarına göre saklar.',
        'Apple Ads atfı (iPhone, iOS 1.25’ten itibaren), hesabınıza bağlı satın alma kaydıyla birlikte o kayıt var olduğu sürece RevenueCat tarafından tutulur. Çıkış yapmak onu kaldırmaz. Hesabınızı sildiğinizde RevenueCat’ten atıf dahil o kaydı kalıcı olarak silmesini isteriz; RevenueCat silme taleplerini eşzamansız olarak işler. Atıf belirtecinin kendisinin süresi, Apple onu oluşturduktan 24 saat sonra dolar.',
      ],
    },
    export: {
      title: 'Dışa aktarma',
      body: 'Ayarlar → Hesap → Verilerimi dışa aktar, seanslarınız, günlük hedef hedefleriniz, senkronize ayarlarınız ve hesap profilinizle bir JSON dosyası kaydeder. Henüz bir hesaba taşınmamış veriler giriş ekranından da dışa aktarılabilir. Geçici paylaşılan zamanlayıcı kaydı ve anlık ileti belirteçleri dahil edilmez.',
    },
    analytics: {
      title: 'Ürün analitiği',
      introBeforeLink: 'Mac ve iPhone’da uygulamanın nasıl kullanıldığını anlamak için gizlilik odaklı bir analitik hizmeti olan',
      introAfterLink:
        'kullanırız (örneğin: başlatılan veya tamamlanan odak veya mola seansları, geçmişin açılması, ayar değişiklikleri, bildirim izni sonuçları, tanıtım adımı ilerlemesi, ödeme duvarı ve abonelik hunisi olayları ve seçili inceleme veya geçiş tanıları). Sinyaller serbest metin, ad, e-posta, seans notları veya odak geçmişi içeriği içermez.',
      identifier:
        'TelemetryDeck kurulumları karma cihaz kapsamlı bir tanımlayıcı ile tanımlar ve kişisel olmayan cihaz meta verileri (model, işletim sistemi sürümü ve yerel ayar gibi) ekleyebilir. Bu ürün analitiği verileri uygulamayı geliştirmek için kullanılır, bizim tarafımızdan kimliğinize bağlanmaz ve aşağıda açıklanan reklam ölçümünden ayrıdır.',
      learnMore: 'Daha fazla bilgi:',
      faqLabel: 'TelemetryDeck Privacy FAQ',
    },
    advertising: {
      title: 'Reklam ölçümü (iPhone, iOS 1.17’den itibaren)',
      intro:
        'Pomodoro’yu Google, Instagram ve TikTok gibi platformlarda reklam ederiz. Uygulama reklam göstermez. iOS 1.17’den itibaren iPhone uygulaması, kendi reklamlarımızın yükleme, tanıtım tamamlama, ödeme duvarı görüntüleme, deneme ve aboneliklere yol açıp açmadığını ölçmek için Google Analytics for Firebase, Meta SDK ve TikTok Events SDK içerir. Bu kitler yalnızca iPhone uygulamasına bağlıdır, Mac’e değil. iOS 1.25’te eklenen RevenueCat üzerinden Apple Ads atfı farklı çalışır ve aşağıda kendi bölümünde açıklanır.',
      items: [
        {
          label: 'Herkes için (izleme yok):',
          body: 'Takip yetkilendirilmediğinde, aşağıdaki hariç tutulan bölgeler dışındaki uygun yüklemeler yine de reklam onayları reddedilmiş halde Google Analytics for Firebase kullanabilir. Bu modda olaylar, Apple’ın reklam ağlarına (Meta ve TikTok dahil) anonim, gecikmeli yükleme atfı bildirebilmesi için Apple’ın SKAdNetwork dönüşüm değerlerini ayarlamak üzere kullanılır. TikTok Events SDK, takip kapalı sınırlı modda uygulama açılışında başlar; kurulum ve açılış olayları cihazda kalır ve yalnızca daha sonra takibe izin verirseniz TikTok’a gönderilir. Meta bu modda ölçüm verisi almaz. Bu sınırlı Google Analytics yolu, Identifier for Advertisers (IDFA) ile uygulama arası takip değil, Apple’ın atıf mekanizması üzerinden uygulama ölçümüdür.',
        },
        {
          label: 'Yalnızca izlemeye izin verirseniz:',
          body: 'İlk tamamlanan Odak veya Stopwatch seansınızdan sonra uygulama App Tracking Transparency ister. iOS 17 ile iOS 25 arasında ATT istemi doğrudan gösterilir. iOS 26 veya sonrasında önce Apple’ın Declared Age Range sayfası gösterilir ve ATT istemi yalnızca 18 yaşında veya daha büyük olduğunuzu paylaşırsanız gelir. Takibe izin verirseniz, aşağıdaki uygulama içi anlar Meta, TikTok ve Google’a da gönderilebilir. İzin verdiğinizde takip için kullanılan veriler Device ID (IDFA), Product Interaction, Coarse Location ve Purchase History ile birlikte uygulama kapsamlı cihaz tanımlayıcılarını (örneğin identifier for vendor) ve temel cihaz bilgilerini (model, işletim sistemi sürümü, dil, saat dilimi ve IP adresi gibi) içerir; böylece bu ortaklar bunları reklamlarımızla etkileşimlere eşleştirebilir. Bu sürümde yeni veri türleri eklenmedi. Seçiminizi daha sonra iOS Ayarları → Gizlilik ve Güvenlik → Takip’ten değiştirebilirsiniz. Ne seçerseniz seçin uygulamanın tüm özellikleri aynı şekilde çalışır. Firebase yapılandırmamızda reklam kişiselleştirme her zaman kapalıdır. iOS 1.25’ten itibaren takibe izin vermek, Apple Ads atfı altında açıklandığı gibi Apple Ads atfını Ayrıntılı hale de getirebilir.',
        },
        {
          label: 'Uygulama içi anlar:',
          body: 'Ölçülebilecek anlar arasında uygulama açılışı veya etkinleştirme, tanıtım ilerlemesi ve tamamlama, ödeme duvarı sunumu, ilk tamamlanan odak seansı ve ücretsiz deneme, abonelik veya Lifetime satın alma dönüşümleri (uygun olduğunda ürün tanımlayıcısı, fiyat, para birimi ve App Store işlem tanımlayıcısı dahil) yer alır. Bu sağlayıcı etkinleştirildiğinde abonelik hunisi tanıları Firebase’de de kaydedilebilir.',
        },
        {
          label: 'Asla gönderilmeyenler:',
          body: 'Reklam ölçüm ortaklarına asla gönderilmeyenler: e-posta adresiniz, adınız, Pomodoro hesap kimliğiniz, odak geçmişi içeriği, etiket adları, seans notları veya Focus Protection seçimleri. Pomodoro Pro satın alımlarını yöneten RevenueCat, Apple Ads atfı altında açıklandığı gibi hesap kimliğinizi Apple Ads atıf belirteciyle birlikte alır.',
        },
        {
          label: 'Ölçümün kapalı olduğu durumlar:',
          body: 'Meta ve TikTok, 18 yaşın altında bir yaş paylaşan kişilerden, yaş veya ATT istemini reddedenlerden, TestFlight veya App Review yüklemelerinden ve Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre’deki App Store hesaplarından veri almaz. Bu kullanıcılar için Google Analytics for Firebase tüm reklam onayları reddedilmiş halde çalışır. Tüm kullanıcılar için yükleme atfı yine de Apple’ın gizliliği koruyan SKAdNetwork’ü üzerinden olabilir: Apple, reklam ağlarına (TikTok ve Meta dahil) toplu, anonimleştirilmiş yükleme postback’leri gönderir. Google Analytics for Firebase SKAdNetwork dönüşüm değerlerini ayarlar. RevenueCat üzerinden Standart Apple Ads atfı bu hariç tutmalarla sınırlı değildir; aşağıda Apple Ads atfı bölümüne bakın.',
        },
      ],
      learnMore: 'Daha fazla bilgi:',
      googleLinkLabel: 'Google’ın hizmetlerini kullanan uygulamalardan gelen bilgileri nasıl kullandığı',
      metaLinkLabel: 'Meta Privacy Policy',
      tiktokLinkLabel: 'TikTok Privacy Policy',
    },
    appleAdsAttribution: {
      title: 'Apple Ads atfı (iPhone, iOS 1.25’ten itibaren)',
      intro:
        'Pomodoro’yu App Store’da Apple Ads ile de reklam ederiz. iOS 1.25’ten itibaren iPhone uygulaması, bir yüklemenin Apple Ads kampanyalarımızdan birinden gelip gelmediğini öğrenmek için Pomodoro Pro satın alımlarını zaten yöneten RevenueCat’i kullanır; böylece hangi kampanyaların deneme ve aboneliklere yol açtığını görebiliriz. Bu, RevenueCat SDK’sı (sürüm 5.98.0) aracılığıyla Apple’ın AdServices çerçevesini kullanır. Mac uygulaması Apple Ads atfını kullanmaz.',
      items: [
        {
          label: 'Ne gönderilir ve ne zaman:',
          body: 'iPhone’da giriş yaptıktan sonra Apple’ın AdServices çerçevesi cihazınızda 24 saat geçerli bir atıf belirteci oluşturur. Uygulama bu belirteci, RevenueCat’in satın alımlarınız için zaten kullandığı tanımlayıcıyla aynı olan Pomodoro hesap kimliğinizle birlikte RevenueCat’e gönderir. RevenueCat SDK’sından gelen her istek gibi bu istek de uygulamanın identifier for vendor (IDFV) tanımlayıcısını ve temel cihaz bilgilerini (model ve işletim sistemi sürümü gibi) içerir. Giriş yapmadan önce hiçbir şey gönderilmez. iOS 1.25’e güncellediğinizde zaten giriş yapmışsanız belirteç, güncellenen uygulamayı ilk açtığınızda gönderilir. Belirteç, uygulamanın her kurulumunda her hesap için en fazla bir kez gönderilir.',
        },
        {
          label: 'RevenueCat’in Apple’dan aldıkları:',
          body: 'RevenueCat, belirteci Apple’dan atıf kaydını istemek için kullanır. Yükleme Apple Ads kampanyalarımızdan birinden geldiyse RevenueCat, Apple’ın döndürdüğü değerleri (kampanya, reklam grubu, anahtar kelime, reklam ve kampanyanın ülkesi veya bölgesi gibi) hesabınıza bağlı müşteri kaydıyla birlikte saklar; böylece denemeler, abonelikler ve yenilemeler o kampanyaya atfedilebilir. Yükleme Apple Ads’ten gelmediyse veya Apple onu eşleştiremezse hiçbir kampanya kaydedilmez.',
        },
        {
          label: 'Standart atıf (izleme izni gerekmez):',
          body: 'Standart atıf, App Tracking Transparency (ATT) izni gerektirmez. Takibi reddettiğiniz veya size hiç sorulmadığı durumlar dahil takip seçiminiz ne olursa olsun kullanılır ve Reklam ölçümü altında açıklanan yaş, bölge veya TestFlight hariç tutmalarıyla sınırlı değildir. Yeni bir girişte belirteç, girişten hemen sonra, ilk tamamlanan seansınızdan sonra gelen takip sorusundan önce gönderilir; bu nedenle atıf genellikle Standart olur.',
        },
        {
          label: 'Ayrıntılı atıf (yalnızca izlemeye izin verirseniz):',
          body: 'Ayrıntılı atıf, Apple sağladığında reklama dokunduğunuz veya reklamı görüntülediğiniz tarih ve saati de içerebilir. Bu yalnızca belirteç oluşturulduğunda uygulama için takibe zaten izin verilmişse mümkündür: örneğin belirteç gönderilmeden önce Reklam ölçümü altında açıklanan mevcut ATT isteminde takibe izin verdiyseniz (uygulamanın önceki bir sürümünde verdiğiniz izin dahil) veya önceki bir girişim tamamlanmadığı için hesabınız için henüz bir belirteç gönderilmemişken takibe daha sonra izin verirseniz. Takibe izin vermek ek bir istem göstermez. Uygulama, 18 yaşın altında bir yaş paylaşan kişilere takip sormaz; bu nedenle Ayrıntılı atıf onlar için yalnızca yaşlarını paylaşmadan önce uygulama için takibe zaten izin verilmişse geçerli olabilir.',
        },
        {
          label: 'Kullanılmayanlar:',
          body: 'Apple Ads atfı Identifier for Advertisers (IDFA) kullanmaz ve yeni bir izin eklemez. E-posta adresinizi, adınızı, odak geçmişinizi, etiket adlarını, seans notlarını veya Focus Protection seçimlerini göndermez.',
        },
        {
          label: 'Saklama ve silme:',
          body: 'RevenueCat, atfı hesabınıza bağlı satın alma kaydıyla birlikte o kayıt var olduğu sürece tutar. Hesabınızı sildiğinizde RevenueCat’ten atıf dahil o kaydı kalıcı olarak silmesini isteriz. Apple, kendi Apple Ads verilerini Apple’ın gizlilik politikasına göre işler.',
        },
      ],
      learnMore: 'Daha fazla bilgi:',
      revenueCatLinkLabel: 'RevenueCat Privacy Policy',
      appleLinkLabel: 'Apple Reklamcılığı ve Gizlilik',
    },
    appStoreUpdates: {
      title: 'App Store güncellemeleri',
      body: 'Ayarlar’da “Güncellemeleri Denetle”yi kullanırsanız uygulama, App Store’da daha yeni bir sürüm olup olmadığını görmek için Apple ile iletişim kurabilir.',
    },
    launchAtLogin: {
      title: 'Oturum Açıldığında Başlat (Mac)',
      body: 'Mac’te Ayarlar’da Oturum Açıldığında Başlat’ı etkinleştirirseniz uygulama, oturum açma öğesi olarak kaydolmak için macOS sistem API’lerini kullanır. Bu tercih sizin kontrolünüzdedir ve istediğiniz zaman kapatılabilir.',
    },
    notifications: {
      title: 'Bildirimler ve Live Activities (iPhone ve iPad)',
      body: 'iPhone ve iPad’de isteğe bağlı yerel bildirimler ve Live Activities, bir seans bittiğinde görmenize veya aktif bir seansı Kilit Ekranı’nda ve Dynamic Island’da görünür tutmanıza yardımcı olur. iOS 1.17’den itibaren uygulama, uygun bir ücretsiz deneme bitmeden önce yerel bir hatırlatıcı da zamanlayabilir; seans bitiş uyarıları ve deneme hatırlatıcıları yerel bildirimlerdir, sunucularımızdan anlık iletiler değildir. İzin, ilgili özellikleri etkinleştirmeyi seçtiğinizde istenir. iOS 1.21’den itibaren birden fazla iPhone veya iPad’de giriş yaptığınızda, bir cihazda başlatılan, duraklatılan veya durdurulan bir seansın diğerlerine yansıması için sunucularımız Apple Push Notification service aracılığıyla sessiz arka plan anlık iletileri ve Live Activity güncellemeleri gönderir. Bu anlık iletiler yalnızca zamanlayıcı bilgilerini (aşama, başlangıç ve bitiş zamanları, duraklatılan süre ve bugünün seans sayısı ile odak süresi) içerir; e-postanızı, etiket adlarınızı veya seans notlarınızı içermez. Teslim Apple tarafından yapılır ve garanti edilmez. Uygulamanın Live Activities özelliğini iOS Ayarlar’ından kapatabilirsiniz.',
    },
    whatWeDoNotDo: {
      title: 'Yapmadıklarımız',
      items: [
        'Uygulama içinde reklam gösterme yok',
        'Kişisel bilgi satışı yok',
        'E-posta, hesap kimliği, odak geçmişi, etiket adları, seans notları veya Focus Protection seçimlerinizi reklam platformlarıyla paylaşma yok',
        'Analitik için kişilerinize, fotoğraflarınıza, kesin konumunuza, kameranıza veya mikrofona erişim yok',
        'Cihazınızda Focus Protection için Apple’ın sağladığı opak belirteçlerin ötesinde Screen Time kullanım ayrıntılarını toplama veya yükleme yok',
      ],
    },
    children: {
      title: 'Çocuklar',
      body: `${PULSE_APP_NAME}, yukarıda açıklandığı gibi bir hesabın senkronize olmak için ihtiyaç duyduğunun ötesinde çocuklardan bilerek kişisel bilgi toplamaz. Ürün analitiği sinyalleri anonimdir ve kişisel içerik içermez. iOS 1.17’den itibaren Apple’ın Declared Age Range sayfası üzerinden 18 yaşın altında bir yaş paylaşan kişiler Meta, TikTok veya Google tarafından reklam için asla ölçülmez ve iOS 26 veya sonrasında App Tracking Transparency istemi yalnızca 18 yaşında veya daha büyük olduklarını paylaşan kişilere gösterilir. iOS 1.25’ten itibaren takip izni gerektirmeyen Standart Apple Ads atfı, 18 yaşın altındaki kişiler dahil giriş yapmış her iPhone kullanıcısı için geçerlidir. Uygulama 18 yaşın altında bir yaş paylaşan kişilere takip sormadığından, Ayrıntılı atıf onlar için yalnızca yaşlarını paylaşmadan önce uygulama için takibe zaten izin verilmişse geçerlidir.`,
    },
    privacyRights: {
      title: 'Gizlilik haklarınız (GDPR ve KVKK dahil)',
      intro:
        'Yaşadığınız yere bağlı olarak AB/Birleşik Krallık Genel Veri Koruma Yönetmeliği (GDPR), Türkiye’nin Kişisel Verilerin Korunması Kanunu (KVKK) ve benzer yasalar kapsamında haklarınız olabilir. Geçerli yasaya tabi olarak bunlar şunları içerebilir:',
      items: [
        'Hesabınız hakkında tuttuğumuz kişisel verilere erişim talep etme',
        'Yanlış kişisel verilerin düzeltilmesini talep etme',
        'Uygulamadan verilerinizi dışa aktarma (Ayarlar → Hesap → Verilerimi dışa aktar)',
        'Hesabınızı ve senkronize verileri silme (Ayarlar → Hesap → Hesabı sil veya iPhone ödeme duvarı hesap menüsü) ya da silmede yardım istemek için bize başvurmak',
        'Yasanın sağladığı yerlerde belirli işlemeye itiraz etme veya kısıtlama',
        'Yerel veri koruma otoritenize şikayette bulunma',
      ],
      closing:
        'Hesap ve senkronizasyon verileri işleyicimiz Supabase ile Avrupa Birliği’nde saklanır. Bu hakları kullanmak için mevcutsa uygulama içi kontrolleri kullanın veya aşağıdaki e-postadan bize ulaşın. Doğrulanmış taleplere geçerli yasanın gerektirdiği şekilde yanıt veririz. Kişisel veri satmayız.',
    },
    changes: {
      title: 'Değişiklikler',
      body: 'Bu politika değişirse güncellenmiş sürüm bu URL’de yeni bir “Son güncelleme” tarihiyle yayınlanır.',
    },
    contact: {
      title: 'İletişim',
      body: 'Bu politika veya gizlilik hakları hakkında sorular:',
    },
  },
}
