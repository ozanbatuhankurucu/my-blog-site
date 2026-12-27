import { PULSE_APP_NAME } from '../../constants'
import type { PulseMessages } from './types'

export const plMessages: PulseMessages = {
  languageLabel: 'Język strony',
  video: {
    ariaLabel: `Prezentacja aplikacji ${PULSE_APP_NAME}`,
    playLabel: 'Odtwórz prezentację',
    unsupported: 'Twoja przeglądarka nie obsługuje osadzonych filmów.',
  },
  landing: {
    metaTitle: `${PULSE_APP_NAME} — minutnik skupienia na iPhone’a i Maca`,
    metaDescription: `${PULSE_APP_NAME} to spokojny minutnik Pomodoro na iPhone’a i Maca z historią skupienia, celami dziennymi, logowaniem przez Apple i Google oraz synchronizacją między Twoimi urządzeniami, która działa przede wszystkim offline.`,
    heroImageAlt: `Minutnik skupienia ${PULSE_APP_NAME} i przegląd tygodniowej historii`,
    backToProjects: 'Powrót do projektów',
    availableOnAppStore: 'Dostępne w App Store',
    availabilityLine: 'iOS 17+ · macOS 14.6+',
    eyebrow: 'Minutnik skupienia na iPhone’a i Maca',
    tagline: 'Łagodny minutnik Pomodoro, który pomaga Ci się skupić — na iPhonie i na pasku menu Maca.',
    description: `Rozpocznij sesję Skupienia, zrób przerwę i miej swoją historię zawsze przy sobie. Zaloguj się przez Apple lub Google, aby cele dzienne, historia skupienia i synchronizowane preferencje pozostawały przy Twoim koncie na iPhonie i Macu — przy czym minutnik nadal działa offline.`,
    downloadCta: 'Pobierz z App Store',
    watchDemo: 'Zobacz, jak działa',
    supportCta: 'Pomoc',
    stats: {
      platformLabel: 'Platformy',
      platformValue: 'iPhone i Mac',
      languagesLabel: 'Języki',
      languagesValue: '13 języków',
      dataLabel: 'Synchronizacja',
      dataValue: 'Najpierw offline',
      builtWithLabel: 'Zbudowano w',
      builtWithValue: 'SwiftUI + AppKit',
    },
    demo: {
      eyebrow: 'Spokojniejszy sposób na skupienie',
      title: 'Minutnik jest pod ręką, gdy go potrzebujesz — i znika, gdy nie jest potrzebny.',
      description: `Na Macu otwórz ${PULSE_APP_NAME} z paska menu, wybierz sesję i zamknij okienko. Na iPhonie rozpocznij Skupienie z ekranu głównego aplikacji i kontynuuj dzięki Aktywnościom na żywo na obsługiwanych urządzeniach. Minutnik działa dalej, a Ty robisz swoje.`,
      caption:
        'Minutniki skupienia i przerw, cele dzienne, historia skupienia, śledzenie serii, lokalizacja w 13 językach i opcjonalne alerty o zakończeniu sesji.',
    },
    rhythm: {
      eyebrow: 'Rytm, nad którym panujesz',
      title: 'Skupienie, pauza, regeneracja, powtórka.',
      description: `${PULSE_APP_NAME} podpowiada, co dalej, ale nigdy nie rozpoczyna sesji za Ciebie. Każdy czas trwania możesz dopasować do swojego dnia.`,
    },
    featureShowcases: [
      {
        title: 'Skupienie',
        badge: '1–120 min',
        description:
          'Odliczanie biegnie spokojnie, gdy pracujesz. Wstrzymaj, zresetuj lub pomiń — to Ty masz kontrolę na iPhonie i Macu.',
        imageFile: 'focus-running.png',
        alt: `Trwająca sesja skupienia w aplikacji ${PULSE_APP_NAME} z przyciskami wstrzymania i odliczaniem`,
      },
      {
        title: 'Pasek menu',
        badge: 'Mac',
        description:
          'Na Macu pokaż lub ukryj pozostały czas na pasku menu. Element statusu o stałej szerokości pozostaje na miejscu i nie przesuwa okienka, także przy czasie do 120:00.',
        imageFile: 'menubar.png',
        alt: `Odliczanie aplikacji ${PULSE_APP_NAME} wyświetlane na pasku menu macOS`,
      },
      {
        title: 'Personalizacja',
        badge: 'Twoje zasady',
        description:
          'Elastyczne czasy trwania, cele dzienne, dźwięki i animacje zakończenia, 13 języków interfejsu oraz preferencje wyglądu.',
        imageFile: 'settings.png',
        alt: `Ustawienia aplikacji ${PULSE_APP_NAME} dotyczące czasów trwania, alertów o zakończeniu, języka i celów`,
      },
    ],
    history: {
      eyebrow: 'Postępy bez presji',
      title: 'Zobacz, jak Twoja praca się sumuje.',
      description:
        'Otwórz historię skupienia, aby przejrzeć sumy i serie. Po zalogowaniu historia może synchronizować się między iPhone’em a Makiem, więc Twoje postępy podążają za Tobą.',
      items: ['Łączny czas skupienia', 'Liczba ukończonych sesji', 'Bieżąca seria', 'Najlepsza seria', 'Cele dzienne'],
      imageAlt: `Tygodniowa historia skupienia w aplikacji ${PULSE_APP_NAME} z liczbą sesji, godzinami skupienia i serią`,
    },
    feedback: {
      eyebrow: 'Delikatna informacja zwrotna, po Twojemu',
      title: 'Niech ukończenie sesji daje satysfakcję.',
      description: `Wybieraj spośród sześciu spokojnych dźwięków zakończenia i sześciu zwierzęcych animacji świętowania albo wyłącz jedno lub drugie. ${PULSE_APP_NAME} wyświetla odpowiedni komunikat, gdy kończy się sesja Skupienia, Krótkiej przerwy lub Długiej przerwy.`,
      items: [
        'Tytuł i podtytuł zakończenia dopasowane do rodzaju sesji',
        'Interfejs w 13 językach z domyślnym językiem systemu',
        'Preferencje języka i wyglądu na każdym urządzeniu',
        'Opcjonalne powiadomienia i Aktywności na żywo na iPhonie',
      ],
      settingsImageAlt: `Ustawienia aplikacji ${PULSE_APP_NAME} dotyczące czasów trwania, języka, dźwięków zakończenia i celów`,
      celebrationImageAlt: `Animacja świętowania z królikiem w aplikacji ${PULSE_APP_NAME} po zakończeniu sesji`,
      soundNames: [
        'Leśne ptaki',
        'Kryształowe dzwoneczki',
        'Łagodna marimba',
        'Krople deszczu',
        'Delikatny dzwonek',
        'Gong zen',
      ],
      animalNames: ['Małpa', 'Koala', 'Kot', 'Lis', 'Panda', 'Królik'],
    },
    native: {
      eyebrow: 'Natywna z założenia',
      title: 'Stworzona, by czuć się jak u siebie na urządzeniach Apple.',
      description: `SwiftUI, AppKit i konwencje systemowe sprawiają, że ${PULSE_APP_NAME} działa szybko i wygląda znajomo — z etykietami VoiceOver i obsługą funkcji Ogranicz ruch w całej aplikacji.`,
      features: [
        {
          title: 'Pasek menu Maca i ekran główny iPhone’a',
          description: 'Dyskretny towarzysz na pasku menu Maca i skupiony ekran główny na iPhonie.',
        },
        {
          title: 'Zawsze precyzyjnie',
          description:
            'Sesje pozostają poprawne po uśpieniu, wybudzeniu i ponownym uruchomieniu, a historia jest zapisywana zgodnie z faktycznym czasem zakończenia.',
        },
        {
          title: 'Synchronizacja najpierw offline',
          description:
            'Skupiaj się bez połączenia. Gdy znów będziesz online, zmiany wprowadzone po zalogowaniu zsynchronizują się z Twoim kontem.',
        },
        {
          title: 'Mówi Twoim językiem',
          description:
            'Pełny interfejs w języku angielskim, tureckim, niemieckim, japońskim, koreańskim, chińskim uproszczonym, chińskim tradycyjnym, hiszpańskim, portugalskim (Portugalia), włoskim, polskim, tajskim i wietnamskim, z domyślnym językiem systemu i możliwością ręcznej zmiany w Ustawieniach.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Prywatność z założenia',
      title: 'Twoje skupienie należy do Ciebie.',
      description: `${PULSE_APP_NAME} korzysta z konta, aby historia mogła synchronizować się między Twoimi urządzeniami. Przechowujemy tylko to, czego wymaga synchronizacja, nigdy nie sprzedajemy Twoich danych, a analitykę produktu trzymamy oddzielnie od Twojej historii skupienia.`,
      items: [
        'Logowanie przez Apple lub Google',
        'Skupienie najpierw offline na każdym urządzeniu',
        'Synchronizacja historii i synchronizowanych preferencji w chmurze',
        'Brak reklam w aplikacji',
        'Usuń konto w dowolnej chwili w Ustawieniach lub w menu ekranu subskrypcji na iPhonie',
      ],
    },
    closing: {
      title: 'Zrób miejsce na skupioną pracę.',
      description: `Pobierz ${PULSE_APP_NAME} z App Store na iPhone’a i Maca albo przeczytaj politykę prywatności i stronę pomocy, jeśli potrzebujesz wsparcia.`,
      getSupport: 'Uzyskaj pomoc',
      privacy: 'Prywatność',
    },
  },
  support: {
    metaTitle: `${PULSE_APP_NAME} — pomoc`,
    metaDescription: `Pomoc i FAQ dla aplikacji ${PULSE_APP_NAME} na iPhone’a i Maca, w tym subskrypcja Pomodoro Pro w wersji iOS 1.17, bezpłatny okres próbny, odtwarzanie zakupów, Ochrona skupienia, logowanie, synchronizacja i usuwanie konta.`,
    title: `${PULSE_APP_NAME} — pomoc`,
    intro: `${PULSE_APP_NAME} to spokojny minutnik Pomodoro na iPhone’a i Maca. Zaloguj się przez Apple lub Google, aby synchronizować historię skupienia między urządzeniami. Od wersji iOS 1.17 do korzystania z głównej aplikacji na iPhonie wymagana jest aktywna subskrypcja Pomodoro Pro, przysługujący Ci bezpłatny okres próbny lub wcześniej kupione uprawnienie z planu Na zawsze. Aplikacja na Maca zachowuje dotychczasowy model dostępu i nie wymaga subskrypcji.`,
    gettingStarted: {
      title: 'Pierwsze kroki',
      items: [
        {
          question: 'Jak rozpocząć, wstrzymać, wznowić lub zakończyć sesję Skupienia?',
          answer:
            'Na Macu kliknij ikonę aplikacji na pasku menu, wybierz Skupienie, Krótką przerwę lub Długą przerwę, a następnie naciśnij Start. Na iPhonie otwórz aplikację, wybierz sesję i naciśnij Start. Wstrzymuj i wznawiaj sesję za pomocą przycisków trwającej sesji. Gdy odliczanie dobiegnie końca, sesja zakończy się automatycznie; możesz też ją zatrzymać lub pominąć za pomocą przycisków. Możesz opuścić aplikację, gdy minutnik działa. W wersji iOS 1.17 lub nowszej, zanim główny minutnik stanie się dostępny, potrzebujesz aktywnego uprawnienia Pro.',
        },
        {
          question: 'Jak działają minutniki Skupienia i przerw?',
          answer:
            'Skupienie służy do głębokiej pracy. Krótka przerwa i Długa przerwa to sesje odpoczynku. Po zakończeniu sesji aplikacja może zasugerować, co dalej, ale nigdy nie rozpoczyna kolejnej sesji automatycznie. Otwórz Ustawienia, aby dostosować długość Skupienia, Krótkiej przerwy i Długiej przerwy, albo wybierz gotowy rytm i dopracuj liczbę minut.',
        },
        {
          question: 'Jak działają tagi i tagi niestandardowe?',
          answer:
            'Możesz oznaczać sesje wbudowanymi tagami lub tworzyć własne tagi z wybranymi nazwami i kolorami. Wybrany tag jest zapisywany razem z sesją i może synchronizować się z Twoim kontem. Na iPhonie tagi są dostępne z aktywnym uprawnieniem Pomodoro Pro.',
        },
        {
          question: 'Jak działają cele dzienne i serie?',
          answer:
            'W Ustawieniach określ, ile sesji Skupienia chcesz ukończyć każdego dnia. Postęp jest widoczny na ekranie głównym aplikacji i w historii skupienia. Po zalogowaniu serie zliczają kolejne dni z ukończonymi sesjami Skupienia.',
        },
        {
          question: 'Jak wyświetlić statystyki produktywności i historię sesji?',
          answer:
            'Otwórz historię skupienia (ekran Podsumowanie), aby przejrzeć sumy, serie, postęp tygodniowy, wcześniejsze sesje, Statystyki tagów i filtry. Na iPhonie te widoki wymagają aktywnego uprawnienia Pomodoro Pro.',
        },
        {
          question: 'Jak zmienić język i wygląd?',
          answer:
            'W Ustawieniach wybierz Język (Systemowy lub jeden z obsługiwanych języków) oraz Wygląd (Systemowy, Jasny lub Ciemny). Te preferencje pozostają na danym urządzeniu i nie są synchronizowane. Obsługiwane języki to: angielski, turecki, niemiecki, japoński, koreański, chiński uproszczony, chiński tradycyjny, hiszpański, portugalski (Portugalia), włoski, polski, tajski i wietnamski.',
        },
      ],
    },
    accounts: {
      title: 'Konta',
      items: [
        {
          question: 'Dlaczego logowanie jest wymagane?',
          answer:
            'Dzięki kontu historia skupienia, cele dzienne i synchronizowane preferencje są z Tobą na iPhonie i Macu. Po nowej instalacji aplikacja prosi o zalogowanie się przed użyciem minutnika. Na urządzeniach aktualizowanych ze starszych wersji lokalna historia może pozostać dostępna do czasu zalogowania. Zakupy Pomodoro Pro na iPhonie pozostają przypisane do Twojego zalogowanego konta.',
        },
        {
          question: 'Jak zalogować się przez Apple lub Google?',
          answer:
            'Na ekranie logowania wybierz Kontynuuj z Apple lub Kontynuuj z Google i dokończ proces u wybranego dostawcy. Apple może zaproponować funkcję Hide My Email (Ukryj mój adres email).',
        },
        {
          question: 'Jak się wylogować?',
          answer:
            'Otwórz Ustawienia → Konto → Wyloguj się. Jeśli część zmian nie została jeszcze zsynchronizowana, aplikacja może poprosić o wcześniejszą synchronizację lub umożliwić wylogowanie mimo to. Na ekranie subskrypcji w wersji iOS 1.17 otwórz menu konta w prawym górnym rogu i wybierz Wyloguj się. Wylogowanie nie usuwa Twojego konta.',
        },
        {
          question: 'Jak zalogować się ponownie?',
          answer:
            'Użyj tej samej metody Apple lub Google na ekranie logowania. Twoja historia z chmury zostanie przywrócona na urządzeniu dla tego konta.',
        },
        {
          question: 'Co się stanie, jeśli użyję innego konta?',
          answer:
            'Każde konto ma własną historię. Zalogowanie się na inne konto nie scala niepowiązanych historii. Zastanów się dobrze, zanim potwierdzisz przypisanie historii na urządzeniu, które ma już lokalne sesje.',
        },
        {
          question: 'Czy mogę połączyć Apple i Google z tym samym kontem?',
          answer:
            'Tak. W Ustawieniach → Konto możesz połączyć drugą metodę logowania, jeśli nie jest ona już używana przez inne konto.',
        },
      ],
    },
    cloudSync: {
      title: 'Synchronizacja w chmurze',
      items: [
        {
          question: 'Co jest synchronizowane między urządzeniami?',
          answer:
            'Historia sesji skupienia i przerw (w tym wybrany tag i ewentualne notatki do sesji), utworzone przez Ciebie tagi, zapisy celów dziennych, dane konta związane z seriami oraz synchronizowane preferencje, takie jak długość sesji, cel dzienny, dźwięk, animacje, dźwięk zakończenia i zwierzę z animacji świętowania.',
        },
        {
          question: 'Co się dzieje bez internetu?',
          answer:
            'Po zalogowaniu możesz nadal korzystać z minutnika offline. Nowe sesje i zmiany pozostają na urządzeniu, dopóki połączenie nie będzie dostępne. Na iPhonie już zweryfikowane uprawnienie Pro może działać offline do końca okresu uprawnienia zapisanego w pamięci podręcznej.',
        },
        {
          question: 'Co się stanie, gdy znów będę online?',
          answer:
            'Aplikacja synchronizuje oczekujące zmiany z Twoim kontem. Synchronizacja działa w modelu „najpierw offline”, a dane z czasem stają się spójne. Nie jest to natychmiastowa współpraca w czasie rzeczywistym.',
        },
        {
          question: 'Jak używać tego samego konta na iPhonie i Macu?',
          answer:
            'Zainstaluj aplikację na obu urządzeniach i zaloguj się tym samym kontem Apple lub Google. Po zakończeniu przywracania historia skupienia może pojawić się na obu. Zakup Pomodoro Pro na iPhonie odblokowuje Pro dla tego zalogowanego konta na każdym urządzeniu, które obsługuje funkcje Pro.',
        },
        {
          question: 'Co zrobić, jeśli brakuje historii?',
          answer:
            'Upewnij się, że logujesz się na to samo konto, poczekaj na zakończenie przywracania/synchronizacji i ponownie sprawdź historię skupienia. Jeśli logujesz się na inne konto, wyświetli ono własną historię.',
        },
      ],
    },
    migration: {
      title: 'Aktualizacja ze starszej wersji',
      items: [
        {
          question: 'Co się stanie z moją dotychczasową lokalną historią?',
          answer:
            'Istniejąca lokalna historia nie jest usuwana bez Twojej wiedzy. Po zalogowaniu aplikacja zapyta, zanim doda tę historię do Twojego konta. Po aktualizacji do wersji iOS 1.17 historia sesji, tagi i preferencje zostają zachowane, mimo że na iPhonie wymagana staje się aktywna subskrypcja.',
        },
        {
          question: 'Jak przypisać swoją historię?',
          answer:
            'Zaloguj się na konto, do którego ma należeć historia, sprawdź ekran Dodaj swoją historię, a następnie wybierz Dodaj do tego konta. Jeśli wyświetlone konto jest niewłaściwe, użyj innego konta. Sesji nie można później przenieść na inne konto.',
        },
        {
          question: 'Co, jeśli ustawienia urządzenia i konta się różnią?',
          answer:
            'Aplikacja może zapytać, czy zachować ustawienia tego urządzenia, czy użyć ustawień konta. Język, wygląd, preferencje powiadomień i wybory w Ochronie skupienia pozostają lokalnie na urządzeniu.',
        },
      ],
    },
    notifications: {
      title: 'Powiadomienia i Aktywności na żywo',
      items: [
        {
          question: 'Jak włączyć powiadomienia na iPhonie?',
          answer:
            'Otwórz Ustawienia → Powiadomienia i wybierz Włącz albo otwórz systemowe Ustawienia, jeśli wcześniej odmówiono uprawnienia. Alerty o zakończeniu sesji wymagają uprawnienia do powiadomień. Podczas objaśnienia okresu próbnego w wersji iOS 1.17 aplikacja może też poprosić o uprawnienie do powiadomień, aby przypomnieć Ci o zbliżającym się końcu bezpłatnego okresu próbnego.',
        },
        {
          question: 'Jak działają Aktywności na żywo?',
          answer:
            'Na obsługiwanych iPhone’ach opcjonalna Aktywność na żywo może wyświetlać trwającą sesję na ekranie blokady i w Dynamic Island. Aktywności na żywo możesz włączyć lub wyłączyć w Ustawieniach. Aktywności na żywo nie korzystają z powiadomień push z naszych serwerów.',
        },
        {
          question: 'Co, jeśli powiadomienia są wyłączone?',
          answer:
            'Bez uprawnienia do powiadomień alerty o zakończeniu sesji i przypomnienie o bezpłatnym okresie próbnym nie mogą się pojawić. Użyj opcji Ustawienia → Powiadomienia → Otwórz Ustawienia, aby włączyć je w Ustawieniach iOS.',
        },
      ],
    },
    pomodoroPro: {
      title: 'Pomodoro Pro i subskrypcje',
      items: [
        {
          question: 'Czy na iPhonie potrzebuję subskrypcji?',
          answer:
            'Od wersji iOS 1.17 — tak. Aby korzystać z głównej aplikacji na iPhonie, potrzebujesz aktywnej subskrypcji w planie Miesięczny lub Roczny, przysługującego Ci aktywnego bezpłatnego okresu próbnego albo wcześniej kupionego uprawnienia z planu Na zawsze. Dotychczasowi użytkownicy bezpłatnej wersji muszą wykupić subskrypcję, aby dalej korzystać z aplikacji na iPhonie. Twoja dotychczasowa historia sesji, tagi i preferencje zostają zachowane. W wersji iOS 1.17 Pomodoro Pro nie jest opcjonalnym rozszerzeniem.',
        },
        {
          question: 'Czy aplikacja na Maca wymaga subskrypcji?',
          answer:
            'Nie. Aplikacja na Maca zachowuje dotychczasowy model dostępu i nie wymaga Pomodoro Pro. Logowanie i synchronizacja działają tak samo. Ochrona skupienia i inne funkcje dostępne tylko na iPhonie pozostają dostępne wyłącznie na iPhonie z aktywnym uprawnieniem Pro.',
        },
        {
          question: 'Jakie plany subskrypcji są dostępne?',
          answer:
            'Na iPhonie Pomodoro Pro jest oferowane za pośrednictwem App Store jako automatycznie odnawiane subskrypcje w planach Miesięczny i Roczny. Plan Miesięczny nie obejmuje wprowadzającego bezpłatnego okresu próbnego. Plan Roczny może obejmować 3-dniowy wprowadzający bezpłatny okres próbny dla uprawnionych Kont Apple. Aktualne ceny są wyświetlane w aplikacji i zależą od kraju lub regionu Twojego sklepu App Store. Plany Na zawsze i Roczny limitowany nie są już dostępne do nowego zakupu.',
        },
        {
          question: 'Komu przysługuje bezpłatny okres próbny w planie Roczny?',
          answer:
            'O prawie do okresu próbnego decyduje system subskrypcji Apple na podstawie Twojego Konta Apple. Ekran subskrypcji pokazuje bezpłatny okres próbny tylko wtedy, gdy StoreKit potwierdzi, że Ci przysługuje, a długość okresu próbnego jest widoczna na ekranie subskrypcji i w arkuszu zakupu App Store, zanim potwierdzisz zakup. Nie każde nowe konto Pomodoro otrzymuje bezpłatny okres próbny. Jeśli okres próbny Ci nie przysługuje, wyświetlana jest standardowa cena planu Roczny.',
        },
        {
          question: 'Co z obecnymi subskrybentami i nabywcami planu Na zawsze?',
          answer:
            'Obecni subskrybenci zachowują ważny dostęp w ramach subskrypcji. Zgodnie z zatwierdzonymi zmianami cen obecni subskrybenci zachowują dotychczasową cenę odnowienia. Użytkownicy, którzy wcześniej kupili plan Na zawsze, zachowują stały dostęp i mogą go odtworzyć. Obecni subskrybenci planu Roczny limitowany zachowują ważne prawa wynikające z subskrypcji. Planów Na zawsze i Roczny limitowany nie mogą już kupić nowi klienci.',
        },
        {
          question: 'Gdzie rozpocząć subskrypcję lub sprawdzić swój plan?',
          answer:
            'Na iPhonie zaloguj się i przejdź wprowadzenie, jeśli pojawi się taka prośba. Uprawnione konta zobaczą objaśnienie bezpłatnego okresu próbnego, a następnie ekran subskrypcji, na którym plan Roczny jest wybrany domyślnie. Po zakupie otwórz Ustawienia → Pomodoro Pro, aby sprawdzić swój plan. Pro pozostaje przypisane do Twojego zalogowanego konta.',
        },
        {
          question: 'Jak odtworzyć zakupy?',
          answer:
            'Na ekranie subskrypcji w wersji iOS 1.17 stuknij Odtwórz zakupy u dołu ekranu (pod Problem z zakupem?), a następnie potwierdź. Gdy uzyskasz dostęp, możesz też odtworzyć zakupy w Ustawieniach → Pomodoro Pro. Użyj tego samego Konta Apple, którym dokonano zakupu, pozostań online i nie wylogowuj się z konta Pomodoro. Ponowna instalacja aplikacji nie resetuje prawa do oferty wprowadzającej.',
        },
      ],
    },
    purchases: {
      title: 'Zarządzanie subskrypcjami i zakupami',
      items: [
        {
          question: 'Jak rozpocząć bezpłatny okres próbny w planie Roczny, jeśli mi przysługuje?',
          answer:
            'Zaloguj się na iPhonie, dokończ wprowadzenie, zapoznaj się z objaśnieniem bezpłatnego okresu próbnego, jeśli się pojawi, wybierz plan Roczny na ekranie subskrypcji, gdy oferuje on bezpłatny okres próbny, a następnie potwierdź zakup w arkuszu App Store. Apple rozpocznie okres próbny tylko wtedy, gdy Twoje Konto Apple spełnia warunki. Anuluj co najmniej 24 godziny przed końcem okresu próbnego, jeśli nie chcesz, aby przeszedł w płatną subskrypcję w planie Roczny.',
        },
        {
          question: 'Jak zarządzać subskrypcją lub ją anulować?',
          answer:
            'Subskrypcje są rozliczane przez Apple. Na iPhonie otwórz menu konta na ekranie subskrypcji (w prawym górnym rogu) → Zarządzaj subskrypcją albo przejdź do Ustawienia → Pomodoro Pro → Zarządzaj subskrypcją, albo otwórz Ustawienia iOS → [Twoje imię] → Subskrypcje i wybierz Pomodoro. Anuluj co najmniej 24 godziny przed odnowieniem lub przed końcem bezpłatnego okresu próbnego. Anulowanie nie zawsze od razu kończy dostęp; zachowujesz go do końca pozostałego okresu próbnego lub opłaconego okresu zgodnie z warunkami subskrypcji Apple. Oficjalny przewodnik Apple: https://support.apple.com/en-us/118428',
        },
        {
          question: 'Jak poprosić o zwrot pieniędzy?',
          answer:
            'Wnioski o zwrot pieniędzy za zakupy w App Store obsługuje Apple, a nie Pomodoro. Odwiedź stronę https://reportaproblem.apple.com/ i zaloguj się Kontem Apple użytym do zakupu, znajdź transakcję i wyślij wniosek o zwrot. O przyznaniu zwrotu decyduje Apple i nie jest on gwarantowany.',
        },
        {
          question: 'Dlaczego widzę ekran subskrypcji, choć płatność została już dokonana?',
          answer:
            'Upewnij się, że logujesz się na konto Pomodoro, do którego ma należeć Pro, oraz że na urządzeniu używane jest Konto Apple, którym kupiono subskrypcję lub odblokowanie Na zawsze. Stuknij Odtwórz zakupy na ekranie subskrypcji, poczekaj na połączenie, a następnie spróbuj ponownie. Jeśli płatność oczekuje na zatwierdzenie (na przykład w ramach funkcji Pytaj o zgodę na zakup), Pro zostanie odblokowane po zatwierdzeniu. W przypadku problemów z płatnością za aktywną subskrypcję zaktualizuj metodę płatności w ustawieniach App Store.',
        },
        {
          question: 'Co zrobić, jeśli Odtwórz zakupy nie znajduje mojego zakupu Na zawsze?',
          answer:
            'Plan Na zawsze był jednorazowym zakupem w App Store i nie jest już sprzedawany, ale dotychczasowi nabywcy zachowują dostęp. Zaloguj się w Pomodoro, użyj tego samego Konta Apple, którym kupiono plan Na zawsze, stuknij Odtwórz zakupy na ekranie subskrypcji, będąc online, i poczekaj na potwierdzenie. Jeśli w App Store zalogowane jest niewłaściwe Konto Apple, zmień konto w Ustawieniach iOS i ponownie odtwórz zakupy.',
        },
        {
          question: 'Czy usunięcie aplikacji lub konta Pomodoro anuluje moją subskrypcję?',
          answer:
            'Nie. Ani usunięcie aplikacji, ani usunięcie konta Pomodoro nie anuluje subskrypcji w App Store. Subskrypcję anuluj osobno w ustawieniach subskrypcji Apple. Analogicznie anulowanie subskrypcji nie usuwa Twojego konta Pomodoro ani historii skupienia.',
        },
      ],
    },
    focusProtection: {
      title: 'Ochrona skupienia',
      items: [
        {
          question: 'Czym jest Ochrona skupienia?',
          answer:
            'Ochrona skupienia to funkcja na iPhonie dostępna z aktywnym uprawnieniem Pomodoro Pro. Korzysta z interfejsów API Czasu przed ekranem firmy Apple, aby blokować wybrane przez Ciebie aplikacje, kategorie lub witryny podczas sesji Skupienia. Przerwy nigdy nie są blokowane. Po zakończeniu sesji zablokowane aplikacje odblokowują się automatycznie. Twoje wybory blokad pozostają na tym iPhonie i nie są wysyłane ani synchronizowane.',
        },
        {
          question: 'Jak ją skonfigurować?',
          answer:
            'Gdy Pro jest aktywne, otwórz Ustawienia → Ochrona skupienia. Zezwól na dostęp do Czasu przed ekranem, gdy pojawi się prośba, wybierz, co blokować, a następnie włącz Ochronę skupienia. Rozpocznij sesję Skupienia, aby zastosować osłony.',
        },
        {
          question: 'Jak ją wyłączyć lub odblokować aplikacje?',
          answer:
            'Otwórz Ochronę skupienia w Ustawieniach i wyłącz tę funkcję albo użyj opcji odblokowania na ekranie osłony po sesji. Aby całkowicie odebrać aplikacji dostęp do Czasu przed ekranem, przejdź do Ustawienia iOS → Czas przed ekranem → Aplikacje z dostępem do Czasu przed ekranem.',
        },
        {
          question: 'Co zrobić, jeśli Ochrona skupienia nie działa?',
          answer:
            'Upewnij się, że Pro jest aktywne, dostęp do Czasu przed ekranem jest dozwolony, a aplikacje lub kategorie do zablokowania zostały wybrane. Ochrona skupienia działa tylko podczas sesji Skupienia, nie podczas przerw. Jeśli dostęp został odebrany w systemowych Ustawieniach, otwórz aplikację i ponownie zezwól na dostęp. Po zmianie uprawnień może pomóc ponowne uruchomienie iPhone’a.',
        },
      ],
    },
    accountPrivacy: {
      title: 'Konto i prywatność',
      items: [
        {
          question: 'Jak usunąć konto, jeśli nie mam subskrypcji?',
          answer:
            'Na ekranie subskrypcji w wersji iOS 1.17 otwórz menu konta w prawym górnym rogu, wybierz Usuń konto i potwierdź. Aby dotrzeć do tego menu, nie potrzebujesz aktywnej subskrypcji. Gdy uzyskasz dostęp do aplikacji, możesz też użyć opcji Ustawienia → Konto → Usuń konto. Usunięcie wymaga połączenia z siecią i nie można go cofnąć.',
        },
        {
          question: 'Na co wpływa usunięcie konta?',
          answer:
            'Po użyciu opcji Usuń konto zsynchronizowane dane tego konta w chmurze są usuwane, autoryzacja Sign in with Apple jest odwoływana, jeśli została zapisana, nasz dostawca obsługi zakupów otrzymuje prośbę o usunięcie rekordu zakupów powiązanego z Twoim kontem (w tym zapisanej z nim atrybucji Apple Ads), a dane konta są usuwane z urządzenia, na którym usuwasz konto. Kopie lokalne na innych urządzeniach nie mogą być już synchronizowane; w razie potrzeby usuń tam aplikację lub wyczyść te dane. Kopie zapasowe dostawcy mogą przez ograniczony czas przechowywać usunięte dane na potrzeby odzyskiwania. Apple przechowuje własne zapisy transakcji App Store. Usunięcie konta Pomodoro nie anuluje subskrypcji w App Store.',
        },
        {
          question: 'Jak wyeksportować swoje dane?',
          answer:
            'Opcja Ustawienia → Konto → Eksportuj moje dane zapisuje plik JSON z sesjami, docelowymi wartościami celu dziennego, synchronizowanymi ustawieniami i profilem konta. Nieprzypisane dane lokalne można też wyeksportować z ekranu logowania. Potwierdzenie usunięcia konta może również zaproponować eksport przed usunięciem.',
        },
        {
          question: 'Gdzie znajdę Politykę prywatności?',
          answer:
            'Otwórz Politykę prywatności ze strony produktu, za pomocą linku Polityka prywatności na ekranie subskrypcji lub skorzystaj z linku do prywatności na stronach produktu w tej witrynie.',
        },
      ],
    },
    requirements: {
      title: 'Wymagania',
      body: 'iPhone: iOS 17 lub nowszy. Mac: macOS 14.6 lub nowszy. Od wersji iOS 1.17 do korzystania z głównej aplikacji na iPhonie wymagane jest Pomodoro Pro (plan Miesięczny, Roczny, przysługujący okres próbny lub wcześniej kupiony plan Na zawsze). Ochrona skupienia jest dostępna na iPhonie z Pro. Aplikacja na Maca nie wymaga subskrypcji.',
    },
    contact: {
      title: 'Kontakt',
      body: 'W sprawie pomocy, opinii lub zgłoszeń błędów:',
    },
    privacyPolicyLink: 'Polityka prywatności',
  },
  privacy: {
    metaTitle: `${PULSE_APP_NAME} — Polityka prywatności`,
    metaDescription: `Polityka prywatności aplikacji ${PULSE_APP_NAME} obejmująca logowanie przez Apple i Google, synchronizację w chmurze, subskrypcję Pomodoro Pro w wersji iOS 1.17 obsługiwaną przez RevenueCat, Ochronę skupienia, analitykę TelemetryDeck, pomiar skuteczności reklam na iPhonie, atrybucję Apple Ads za pośrednictwem RevenueCat, usuwanie konta oraz prawa dotyczące prywatności.`,
    title: 'Polityka prywatności',
    subtitle: `${PULSE_APP_NAME} — minutnik Pomodoro na Maca, iPhone’a i iPada`,
    lastUpdated: 'Ostatnia aktualizacja: 27 grudnia 2026 r.',
    summary: {
      title: 'Podsumowanie',
      body: `Gdy logujesz się przez Apple lub Google, Twoje konto synchronizuje historię skupienia, cele dzienne i ustawienia minutnika między Twoim Makiem a iPhone’em. Przechowujemy tylko to, czego aplikacja do tego potrzebuje: Twój adres e-mail, identyfikator konta i tworzone przez Ciebie dane dotyczące skupienia. Nigdy nie sprzedajemy danych Twojego konta ani danych dotyczących skupienia. Od wersji iOS 1.17 korzystanie z głównej aplikacji na iPhonie wymaga Pomodoro Pro; płatności w App Store przetwarza Apple, a RevenueCat przechowuje status zakupów i uprawnień powiązany z Twoim kontem, dzięki czemu Pro działa wszędzie, gdzie się zalogujesz. Aplikacje wybrane w Ochronie skupienia nigdy nie opuszczają Twojego iPhone’a. W dowolnej chwili możesz wyeksportować swoje dane lub usunąć konto w Ustawieniach albo z menu konta na ekranie subskrypcji na iPhonie. Niezależnie od tego aplikacja może wysyłać analitykę produktu chroniącą prywatność za pośrednictwem TelemetryDeck. Od wersji iOS 1.17 aplikacja na iPhonie może również mierzyć, czy nasze własne reklamy prowadzą do instalacji i subskrypcji, jak opisano w sekcji Pomiar skuteczności reklam poniżej. Aplikacja na Maca nie zawiera tych narzędzi do pomiaru skuteczności reklam. Od wersji iOS 1.25, po zalogowaniu się na iPhonie, aplikacja wysyła również do RevenueCat wygenerowany przez Apple token atrybucji Apple Ads wraz z identyfikatorem Twojego konta, abyśmy mogli sprawdzić, czy instalacja pochodzi z jednej z naszych kampanii Apple Ads, jak opisano w sekcji Atrybucja Apple Ads poniżej. Od wersji iOS 1.21 trwający minutnik może być też udostępniany na żywo między Twoim zalogowanym iPhone’em a iPadem za pomocą wiadomości push dostarczanych przez Apple, jak opisano w punkcie Wspólny minutnik poniżej.`,
    },
    localData: {
      title: 'Dane przechowywane na Twoim urządzeniu',
      body: 'Ustawienia minutnika, preferencje sesji i historia skupienia są zapisywane lokalnie na Twoim Macu lub iPhonie przy użyciu standardowej pamięci systemowej, dzięki czemu minutnik działa offline. Każde konto zalogowane na urządzeniu ma własny, oddzielny magazyn lokalny. Twoja sesja logowania jest przechowywana w systemowym pęku kluczy. Język, wygląd, opcja Otwieraj przy logowaniu, preferencje powiadomień, preferencje Aktywności na żywo, odpowiedzi z ankiety wprowadzającej i wybory w Ochronie skupienia pozostają na każdym urządzeniu i nie są synchronizowane jako surowe odpowiedzi. Sama treść historii skupienia nie jest wysyłana do naszego dostawcy analityki.',
      migrationSafety:
        'Gdy po raz pierwszy logujesz się na urządzeniu, na którym jest już historia skupienia, aplikacja pyta, zanim przeniesie tę historię na Twoje konto. Do czasu potwierdzenia przeniesienia na naszych serwerach i przez kolejne 90 dni aplikacja przechowuje na urządzeniu poprzednią kopię lokalną i lokalny plik kopii zapasowej jako zabezpieczenie, a następnie automatycznie je usuwa.',
    },
    accountAndSync: {
      title: 'Twoje konto i synchronizowane dane',
      intro: 'Jeśli się zalogujesz, przetwarzamy:',
      items: [
        'Dane kontaktowe: adres e-mail udostępniony przez Sign in with Apple (może to być prywatny adres przekierowujący z funkcji Hide My Email, czyli Ukryj mój adres email) lub przez Google. Nie prosimy o podanie Twojego imienia ani nazwiska.',
        'Identyfikatory: identyfikator konta tworzony podczas logowania oraz losowy identyfikator każdej instalacji, używane wyłącznie do synchronizacji, do ustalenia, które urządzenie wprowadziło zmianę, oraz (na iPhonie i iPadzie) do dostarczania aktualizacji wspólnego minutnika na właściwe urządzenie.',
        'Dane dotyczące skupienia: ukończone i usunięte sesje skupienia i przerw (godziny, czasy trwania, lokalny dzień i strefa czasowa, wybrany tag oraz ewentualne notatki do sesji), utworzone przez Ciebie tagi (nazwa i kolor), docelowe wartości celu dziennego, Twoja najlepsza seria oraz synchronizowane ustawienia (długość sesji, cel dzienny, dźwięk, animacje, dźwięk zakończenia, zwierzę z animacji świętowania).',
        'Wspólny minutnik (iPhone i iPad, od wersji iOS 1.21): stan sesji trwającej obecnie na Twoim koncie (jej faza, czas rozpoczęcia, planowany lub upłynięty czas, identyfikator wybranego tagu oraz to, które urządzenie ostatnio ją zmieniło), przechowywany jako jeden rekord nadpisywany przez każdą nową sesję. Aby minutnik i jego Aktywność na żywo były aktualne na Twoim innym iPhonie lub iPadzie, przechowujemy też dla każdego urządzenia tokeny push wydane przez Apple na potrzeby aktualizacji w tle i Aktywności na żywo, identyfikator pakietu aplikacji i środowisko kompilacji, język aplikacji oraz techniczne wyniki dostarczenia (czas, status i identyfikator wiadomości Apple). Aplikacja na Maca nie uczestniczy we wspólnym minutniku.',
      ],
      closing:
        'Dane te są wykorzystywane wyłącznie do zapewnienia synchronizacji, historii i funkcji konta. Są powiązane z Twoim kontem, nie są wykorzystywane do śledzenia w celach reklamowych i nie są udostępniane stronom trzecim poza wymienionymi poniżej podmiotami przetwarzającymi w tych celach.',
    },
    onboarding: {
      title: 'Wprowadzenie i personalizacja (iPhone)',
      body: 'Od wersji iOS 1.17 aplikacja na iPhonie zawiera przeprojektowane wprowadzenie, które pomaga zbudować plan skupienia. Wybrane tam odpowiedzi (takie jak czynności wymagające skupienia, wyzwania, preferencje dotyczące rozpraszaczy, dzienne cele skupienia, preferowane długości sesji i powiązane ustawienia planu) są przechowywane na tym urządzeniu w celu personalizacji planu. Ustawienia wynikające z Twojego planu (na przykład wybrane tagi, cel dzienny i preferowane długości sesji) mogą synchronizować się z Twoim kontem tak jak inne synchronizowane preferencje. Nie przesyłamy pełnej ankiety wprowadzającej jako osobnego rekordu do platform analitycznych ani reklamowych. Analityka produktu i pomiar skuteczności reklam mogą rejestrować, że dany krok wprowadzenia został wyświetlony lub ukończony (na przykład nazwę kroku, taką jak activity lub daily_goal), ale nie treść Twoich odpowiedzi.',
    },
    processors: {
      title: 'Podmioty przetwarzające i miejsce przechowywania',
      bodyBeforeSupabase: 'Dane konta i synchronizacji są przechowywane w usłudze',
      bodyAfterSupabase: '(baza danych i uwierzytelnianie) w Unii Europejskiej. Logowanie obsługuje',
      orWord: 'lub',
      bodyAfterProviders:
        ', w zależności od wybranej przez Ciebie opcji. Zakupami i uprawnieniami Pomodoro Pro na iPhonie, a od wersji iOS 1.25 także atrybucją Apple Ads, zarządzamy za pomocą',
      bodyAfterRevenueCat:
        '(zob. sekcje Zakupy i Atrybucja Apple Ads poniżej). Aktualizacje wspólnego minutnika dla iPhone’a i iPada są wysyłane z naszych serwerów Supabase za pośrednictwem Apple Push Notification service. Podmioty przetwarzające wykorzystywane do pomiaru skuteczności reklam na iPhonie opisano w sekcji Pomiar skuteczności reklam. Dane są szyfrowane podczas przesyłania, a dostęp jest ograniczony tak, aby każde konto mogło odczytywać wyłącznie własne dane.',
    },
    purchases: {
      title: 'Zakupy i subskrypcje (iPhone)',
      bodyBeforeRevenueCat:
        'Od wersji iOS 1.17 Pomodoro Pro na iPhonie jest sprzedawane za pośrednictwem App Store jako automatycznie odnawiane subskrypcje w planach Miesięczny i Roczny. Uprawnione Konta Apple mogą otrzymać krótki wprowadzający bezpłatny okres próbny wyłącznie w planie Roczny; plan Miesięczny nie obejmuje okresu próbnego. Plany Na zawsze i Roczny limitowany nie są już oferowane do nowego zakupu, ale istniejące uprawnienia z planów Na zawsze i Roczny limitowany nadal odblokowują Pro. StoreKit firmy Apple przetwarza płatności w App Store i ustala prawo do okresu próbnego, a my nigdy nie otrzymujemy danych Twojej karty płatniczej. Aby weryfikować status subskrypcji, zarządzać uprawnieniami, odtwarzać wcześniejsze zakupy i synchronizować przysługujące prawa z zakupów między obsługiwanymi urządzeniami dla Twojego zalogowanego konta, aplikacja udostępnia identyfikator Twojego konta usłudze',
      bodyAfterRevenueCat:
        ', która przechowuje historię zakupów i uprawnień (produkty, daty zakupu i odnowienia, status okresu próbnego lub subskrypcji oraz odblokowanie Na zawsze) powiązaną z tym identyfikatorem. Ten rekord zakupów służy do przyznawania i odtwarzania dostępu Pro. Niezależnie od tego, gdy pomiar skuteczności reklam jest aktywny na iPhonie, zdarzenia konwersji związane z zakupami mogą być wysyłane w sposób opisany w sekcji Pomiar skuteczności reklam. Od wersji iOS 1.25 RevenueCat otrzymuje również token atrybucji Apple Ads i przechowuje wynikającą z niego atrybucję kampanii w tym samym rekordzie zakupów, jak opisano w sekcji Atrybucja Apple Ads. Przed zalogowaniem się nic nie jest wysyłane do RevenueCat.',
    },
    focusProtection: {
      title: 'Ochrona skupienia (iPhone)',
      body: 'Ochrona skupienia korzysta z frameworków Czasu przed ekranem firmy Apple (w tym Family Controls, Managed Settings i Device Activity), aby blokować wybrane przez Ciebie aplikacje, kategorie i witryny podczas sesji skupienia. Apple przekazuje aplikacji wyłącznie nieprzejrzyste tokeny reprezentujące Twoje wybory: nie widzimy, które aplikacje lub witryny wybierasz, jak z nich korzystasz, ani żadnych innych informacji o użyciu z Czasu przed ekranem. Twoje wybory pozostają na tym iPhonie, nigdy nie są przesyłane ani synchronizowane z naszymi serwerami i nie są wysyłane do dostawców analityki ani pomiaru skuteczności reklam. Nie zbieramy ani nie sprzedajemy danych z Czasu przed ekranem. Ochronę skupienia możesz w każdej chwili wyłączyć w aplikacji lub odebrać aplikacji dostęp w Ustawieniach → Czas przed ekranem → Aplikacje z dostępem do Czasu przed ekranem.',
    },
    retention: {
      title: 'Przechowywanie, kopie zapasowe i usuwanie',
      items: [
        'Twoje synchronizowane dane są przechowywane tak długo, jak istnieje Twoje konto.',
        'Tokeny push wspólnego minutnika są usuwane, gdy wylogujesz się na danym urządzeniu, gdy Apple zgłosi, że nie są już ważne, lub po 60 dniach bez odświeżenia. Rekord wspólnego minutnika jest przechowywany, dopóki istnieje Twoje konto, i zawiera wyłącznie najnowszą sesję.',
        'Usuń konto trwale usuwa Twoje konto i wszystkie zsynchronizowane dane z naszej aktywnej bazy danych, odwołuje autoryzację Sign in with Apple udzieloną aplikacji, jeśli została zapisana, prosi RevenueCat o usunięcie rekordu zakupów powiązanego z Twoim kontem (w tym zapisanej z nim atrybucji Apple Ads) oraz usuwa dane tego konta z urządzenia, na którym je usuwasz. W wersji iOS 1.17 opcja Usuń konto jest dostępna w Ustawieniach → Konto lub w menu konta na ekranie subskrypcji, nawet bez aktywnej subskrypcji. Kopie lokalne na Twoich innych urządzeniach nie mogą być już synchronizowane i pozostają tam, dopóki nie usuniesz aplikacji na tych urządzeniach lub nie usuniesz ich z ekranu logowania, gdy pojawi się taka możliwość.',
        'Nasz dostawca bazy danych przechowuje codzienne kopie zapasowe przez 7 dni. Usunięte dane mogą pozostawać w tych kopiach do czasu ich wygaśnięcia; kopie zapasowe służą wyłącznie do odtwarzania po awarii. W tym samym celu możemy również przechowywać zaszyfrowaną cotygodniową kopię zapasową przez maksymalnie 90 dni.',
        'Usunięcie konta nie anuluje subskrypcji w App Store; zarządzaj nią lub ją anuluj w ustawieniach Konta Apple. Apple przechowuje własny zapis Twoich transakcji w App Store.',
        'Wylogowanie nie usuwa Twoich zsynchronizowanych danych; usuwa jedynie tokeny push wspólnego minutnika na tym urządzeniu. Zmiany, które nie zostały jeszcze zsynchronizowane, pozostają na urządzeniu do ponownego zalogowania się na to samo konto.',
        'Rekordy analityki produktu są obsługiwane przez TelemetryDeck zgodnie z jego zasadami przechowywania danych i nie są wykorzystywane do przywracania Twojej historii skupienia. Partnerzy zajmujący się pomiarem skuteczności reklam przechowują dane o zdarzeniach zgodnie z własnymi zasadami.',
        'Atrybucja Apple Ads (iPhone, od wersji iOS 1.25) jest przechowywana przez RevenueCat wraz z rekordem zakupów powiązanym z Twoim kontem tak długo, jak ten rekord istnieje. Wylogowanie jej nie usuwa. Gdy usuniesz konto, poprosimy RevenueCat o trwałe usunięcie tego rekordu, w tym atrybucji; RevenueCat przetwarza prośby o usunięcie asynchronicznie. Sam token atrybucji wygasa 24 godziny po wygenerowaniu go przez Apple.',
      ],
    },
    export: {
      title: 'Eksport',
      body: 'Opcja Ustawienia → Konto → Eksportuj moje dane zapisuje plik JSON z Twoimi sesjami, docelowymi wartościami celu dziennego, synchronizowanymi ustawieniami i profilem konta. Dane, które nie zostały jeszcze przeniesione na konto, można również wyeksportować z ekranu logowania. Tymczasowy rekord wspólnego minutnika i tokeny push nie są uwzględniane.',
    },
    analytics: {
      title: 'Analityka produktu',
      introBeforeLink: 'Korzystamy z',
      introAfterLink:
        ', usługi analitycznej nastawionej na ochronę prywatności, aby zrozumieć, jak aplikacja jest używana na Macu i iPhonie (na przykład: rozpoczęte lub ukończone sesje skupienia lub przerw, otwarcia historii, zmiany ustawień, wyniki próśb o uprawnienie do powiadomień, postęp w krokach wprowadzenia, zdarzenia na ścieżce zakupu związane z ekranem subskrypcji i subskrypcjami oraz wybrane dane diagnostyczne dotyczące ocen lub migracji). Sygnały nie zawierają dowolnego tekstu, imion i nazwisk, adresów e-mail, notatek do sesji ani zawartości Twojej historii skupienia.',
      identifier:
        'TelemetryDeck identyfikuje instalacje za pomocą zahaszowanego identyfikatora ograniczonego do urządzenia i może dołączać nieosobowe metadane urządzenia (takie jak model, wersja systemu i ustawienia regionalne). Te dane analityki produktu służą do ulepszania aplikacji, nie są przez nas łączone z Twoją tożsamością i są oddzielone od opisanego poniżej pomiaru skuteczności reklam.',
      learnMore: 'Więcej informacji:',
      faqLabel: 'FAQ TelemetryDeck dotyczące prywatności',
    },
    advertising: {
      title: 'Pomiar skuteczności reklam (iPhone, od wersji iOS 1.17)',
      intro:
        'Reklamujemy Pomodoro na platformach takich jak Google, Instagram i TikTok. Aplikacja nie wyświetla reklam. Od wersji iOS 1.17 aplikacja na iPhonie zawiera Google Analytics for Firebase, Meta SDK i TikTok Events SDK, abyśmy mogli mierzyć, czy nasze własne reklamy prowadzą do instalacji, ukończenia wprowadzenia, wyświetleń ekranu subskrypcji, okresów próbnych i subskrypcji. Te narzędzia są dołączone wyłącznie do aplikacji na iPhone’a, a nie na Maca. Atrybucja Apple Ads za pośrednictwem RevenueCat, dodana w wersji iOS 1.25, działa inaczej i została opisana w osobnej sekcji poniżej.',
      items: [
        {
          label: 'Dla wszystkich (bez śledzenia):',
          body: 'Gdy śledzenie nie jest autoryzowane, kwalifikujące się instalacje poza wykluczonymi regionami wymienionymi poniżej mogą nadal korzystać z Google Analytics for Firebase z odmową zgód reklamowych. W tym trybie zdarzenia służą do ustawiania wartości konwersji SKAdNetwork firmy Apple, aby Apple mogło przekazywać sieciom reklamowym (w tym Meta i TikTok) anonimowe, opóźnione dane o atrybucji instalacji. TikTok Events SDK uruchamia się przy starcie aplikacji w ograniczonym trybie z wyłączonym śledzeniem; jego zdarzenia instalacji i uruchomienia pozostają na urządzeniu i są wysyłane do TikTok tylko wtedy, gdy później zezwolisz na śledzenie. W tym trybie Meta nie otrzymuje danych pomiarowych. Ta ograniczona ścieżka Google Analytics to pomiar aplikacji za pośrednictwem mechanizmu atrybucji Apple, a nie śledzenie między aplikacjami z użyciem identyfikatora dla reklamodawców (IDFA).',
        },
        {
          label: 'Tylko jeśli zezwolisz na śledzenie:',
          body: 'Po Twojej pierwszej ukończonej sesji Skupienia lub Stopera aplikacja prosi o zgodę w ramach App Tracking Transparency. W systemach od iOS 17 do iOS 25 monit ATT jest wyświetlany bezpośrednio. W iOS 26 lub nowszym najpierw wyświetlany jest arkusz deklarowanego przedziału wiekowego Apple, a monit ATT pojawia się tylko wtedy, gdy udostępnisz informację, że masz co najmniej 18 lat. Jeśli zezwolisz na śledzenie, opisane poniżej momenty w aplikacji mogą być również wysyłane do Meta, TikTok i Google. Dane wykorzystywane do śledzenia, gdy na nie zezwolisz, obejmują Identyfikator urządzenia (IDFA), Interakcję z produktem, Przybliżoną lokalizację i Historię zakupów, a także identyfikatory urządzenia ograniczone do aplikacji (takie jak identyfikator dostawcy) oraz podstawowe informacje o urządzeniu (takie jak model, wersja systemu, język, strefa czasowa i adres IP), aby ci partnerzy mogli dopasować je do interakcji z naszymi reklamami. W tej wersji nie dodano nowych typów danych. Możesz później zmienić swój wybór w Ustawieniach iOS → Prywatność i ochrona → Śledzenie. Każda funkcja aplikacji działa tak samo niezależnie od Twojego wyboru. Personalizacja reklam jest zawsze wyłączona w naszej konfiguracji Firebase. Od wersji iOS 1.25 zezwolenie na śledzenie może również sprawić, że atrybucja Apple Ads będzie szczegółowa, jak opisano w sekcji Atrybucja Apple Ads.',
        },
        {
          label: 'Momenty w aplikacji:',
          body: 'Mierzone mogą być takie momenty jak otwarcie lub aktywacja aplikacji, postęp i ukończenie wprowadzenia, wyświetlenie ekranu subskrypcji, pierwsza ukończona sesja skupienia oraz konwersje w postaci bezpłatnego okresu próbnego, subskrypcji lub zakupu planu Na zawsze (w tym identyfikator produktu, cena, waluta i identyfikator transakcji App Store, jeśli dotyczy). Dane diagnostyczne ścieżki zakupu subskrypcji mogą być również rejestrowane w Firebase, gdy ten dostawca jest włączony.',
        },
        {
          label: 'Czego nigdy nie wysyłamy:',
          body: 'Partnerom zajmującym się pomiarem skuteczności reklam nigdy nie są wysyłane: Twój adres e-mail, imię i nazwisko, identyfikator konta Pomodoro, zawartość historii skupienia, nazwy tagów, notatki do sesji ani wybory w Ochronie skupienia. RevenueCat, który zarządza zakupami Pomodoro Pro, otrzymuje identyfikator Twojego konta wraz z tokenem atrybucji Apple Ads, jak opisano w sekcji Atrybucja Apple Ads.',
        },
        {
          label: 'Gdzie pomiar jest wyłączony:',
          body: 'Meta i TikTok nie otrzymują żadnych danych od osób, które podały wiek poniżej 18 lat lub odrzuciły monit o wiek albo monit ATT, z instalacji z TestFlight lub App Review ani z kont App Store z Europejskiego Obszaru Gospodarczego, Wielkiej Brytanii i Szwajcarii. W przypadku tych użytkowników Google Analytics for Firebase działa z odmową wszystkich zgód reklamowych. Atrybucja instalacji dla wszystkich użytkowników może nadal odbywać się za pośrednictwem SKAdNetwork firmy Apple, który chroni prywatność: Apple wysyła do sieci reklamowych (w tym TikTok i Meta) zagregowane, zanonimizowane powiadomienia zwrotne o instalacjach. Google Analytics for Firebase ustawia wartości konwersji SKAdNetwork. Standardowa atrybucja Apple Ads za pośrednictwem RevenueCat nie podlega tym wyłączeniom; zob. sekcję Atrybucja Apple Ads poniżej.',
        },
      ],
      learnMore: 'Więcej informacji:',
      googleLinkLabel: 'Jak Google wykorzystuje informacje z aplikacji korzystających z jego usług',
      metaLinkLabel: 'Polityka prywatności Meta',
      tiktokLinkLabel: 'Polityka prywatności TikTok',
    },
    appleAdsAttribution: {
      title: 'Atrybucja Apple Ads (iPhone, od wersji iOS 1.25)',
      intro:
        'Reklamujemy też Pomodoro w App Store za pomocą Apple Ads. Od wersji iOS 1.25 aplikacja na iPhonie korzysta z RevenueCat, który już zarządza zakupami Pomodoro Pro, aby sprawdzić, czy instalacja pochodzi z jednej z naszych kampanii Apple Ads — dzięki temu widzimy, które kampanie prowadzą do okresów próbnych i subskrypcji. Wykorzystuje to framework AdServices firmy Apple za pośrednictwem RevenueCat SDK (wersja 5.98.0). Aplikacja na Maca nie korzysta z atrybucji Apple Ads.',
      items: [
        {
          label: 'Co jest wysyłane i kiedy:',
          body: 'Po zalogowaniu się na iPhonie framework AdServices firmy Apple generuje na Twoim urządzeniu token atrybucji ważny przez 24 godziny. Aplikacja wysyła ten token do RevenueCat wraz z identyfikatorem Twojego konta Pomodoro — tym samym identyfikatorem, którego RevenueCat już używa do Twoich zakupów. Jak każde żądanie z RevenueCat SDK, to żądanie zawiera również identyfikator dostawcy (IDFV) aplikacji oraz podstawowe informacje o urządzeniu (takie jak model i wersja systemu). Przed zalogowaniem się nic nie jest wysyłane. Jeśli w chwili aktualizacji do wersji iOS 1.25 Twoje konto jest już zalogowane, token jest wysyłany przy pierwszym otwarciu zaktualizowanej aplikacji. Token jest wysyłany najwyżej raz dla każdego konta w każdej instalacji aplikacji.',
        },
        {
          label: 'Co RevenueCat otrzymuje od Apple:',
          body: 'RevenueCat używa tokenu, aby pobrać od Apple rekord atrybucji. Jeśli instalacja pochodzi z jednej z naszych kampanii Apple Ads, RevenueCat zapisuje wartości zwrócone przez Apple, takie jak kampania, grupa reklam, słowo kluczowe, reklama oraz kraj lub region kampanii, w rekordzie klienta powiązanym z Twoim kontem, aby okresy próbne, subskrypcje i odnowienia można było przypisać do tej kampanii. Jeśli instalacja nie pochodzi z Apple Ads lub Apple nie może jej dopasować, żadna kampania nie jest zapisywana.',
        },
        {
          label: 'Atrybucja standardowa (bez potrzeby zgody na śledzenie):',
          body: 'Atrybucja standardowa nie wymaga zgody w ramach App Tracking Transparency (ATT). Jest stosowana niezależnie od Twojego wyboru dotyczącego śledzenia, także wtedy, gdy odmówisz śledzenia lub pytanie o śledzenie nigdy się nie pojawi, i nie podlega wyłączeniom dotyczącym wieku, regionu ani TestFlight opisanym w sekcji Pomiar skuteczności reklam. Przy nowym logowaniu token jest wysyłany zaraz po zalogowaniu, przed pytaniem o śledzenie, które pojawia się po pierwszej ukończonej sesji, więc atrybucja jest zazwyczaj standardowa.',
        },
        {
          label: 'Atrybucja szczegółowa (tylko jeśli zezwolisz na śledzenie):',
          body: 'Atrybucja szczegółowa może dodatkowo obejmować datę i godzinę stuknięcia lub wyświetlenia reklamy, jeśli Apple je udostępni. Jest możliwa tylko wtedy, gdy w chwili generowania tokenu aplikacja ma już zgodę na śledzenie: na przykład jeśli przed wysłaniem tokenu zezwolisz na śledzenie w istniejącym monicie ATT opisanym w sekcji Pomiar skuteczności reklam (również we wcześniejszej wersji aplikacji) albo jeśli zezwolisz na nie później, gdy dla Twojego konta nie wysłano jeszcze tokenu, ponieważ wcześniejsza próba nie została ukończona. Zezwolenie na śledzenie nie powoduje wyświetlenia żadnego dodatkowego monitu. Aplikacja nie pyta o zgodę na śledzenie osób, które podały wiek poniżej 18 lat, więc atrybucja szczegółowa może ich dotyczyć tylko wtedy, gdy aplikacja miała już zgodę na śledzenie, zanim podały swój wiek.',
        },
        {
          label: 'Czego nie wykorzystujemy:',
          body: 'Atrybucja Apple Ads nie korzysta z identyfikatora dla reklamodawców (IDFA) i nie dodaje żadnego nowego uprawnienia. Nie wysyła Twojego adresu e-mail, imienia i nazwiska, historii skupienia, nazw tagów, notatek do sesji ani wyborów w Ochronie skupienia.',
        },
        {
          label: 'Przechowywanie i usuwanie:',
          body: 'RevenueCat przechowuje atrybucję wraz z rekordem zakupów powiązanym z Twoim kontem tak długo, jak ten rekord istnieje. Gdy usuniesz konto, poprosimy RevenueCat o trwałe usunięcie tego rekordu, w tym atrybucji. Apple przetwarza własne dane Apple Ads zgodnie z polityką prywatności Apple.',
        },
      ],
      learnMore: 'Więcej informacji:',
      revenueCatLinkLabel: 'Polityka prywatności RevenueCat',
      appleLinkLabel: 'Reklamy Apple i prywatność',
    },
    appStoreUpdates: {
      title: 'Aktualizacje z App Store',
      body: 'Jeśli użyjesz opcji „Sprawdź uaktualnienia” w Ustawieniach, aplikacja może połączyć się z Apple, aby sprawdzić, czy w App Store jest dostępna nowsza wersja.',
    },
    launchAtLogin: {
      title: 'Otwieraj przy logowaniu (Mac)',
      body: 'Jeśli włączysz opcję Otwieraj przy logowaniu w Ustawieniach na Macu, aplikacja użyje systemowych interfejsów API macOS, aby zarejestrować się jako rzecz otwierana podczas logowania. O tej preferencji decydujesz Ty i możesz ją wyłączyć w dowolnym momencie.',
    },
    notifications: {
      title: 'Powiadomienia i Aktywności na żywo (iPhone i iPad)',
      body: 'Na iPhonie i iPadzie opcjonalne powiadomienia lokalne i Aktywności na żywo pomagają zobaczyć, kiedy sesja się kończy, lub utrzymać trwającą sesję na widoku na ekranie blokady i w Dynamic Island. Od wersji iOS 1.17 aplikacja może również zaplanować lokalne przypomnienie przed końcem przysługującego Ci bezpłatnego okresu próbnego; alerty o zakończeniu sesji i przypomnienia o okresie próbnym są powiadomieniami lokalnymi, a nie wiadomościami push z naszych serwerów. Prośba o uprawnienie pojawia się, gdy zdecydujesz się włączyć powiązane funkcje. Od wersji iOS 1.21, gdy Twoje konto jest zalogowane na więcej niż jednym iPhonie lub iPadzie, nasze serwery wysyłają ciche powiadomienia push w tle i aktualizacje Aktywności na żywo za pośrednictwem Apple Push Notification service, aby sesja rozpoczęta, wstrzymana lub zatrzymana na jednym urządzeniu była odzwierciedlana na pozostałych. Te powiadomienia push zawierają wyłącznie informacje o minutniku (fazę, czas rozpoczęcia i zakończenia, czas wstrzymania oraz dzisiejszą liczbę sesji i czas skupienia), a nie Twój adres e-mail, nazwy tagów czy notatki do sesji. Dostarczanie jest obsługiwane przez Apple i nie jest gwarantowane. Aktywności na żywo dla aplikacji możesz wyłączyć w Ustawieniach iOS.',
    },
    whatWeDoNotDo: {
      title: 'Czego nie robimy',
      items: [
        'Nie wyświetlamy reklam w aplikacji',
        'Nie sprzedajemy danych osobowych',
        'Nie udostępniamy platformom reklamowym Twojego adresu e-mail, identyfikatora konta, historii skupienia, nazw tagów, notatek do sesji ani wyborów w Ochronie skupienia',
        'Nie uzyskujemy dostępu do Twoich kontaktów, zdjęć, dokładnej lokalizacji, aparatu ani mikrofonu na potrzeby analityki',
        'Nie zbieramy ani nie przesyłamy szczegółów dotyczących użycia z Czasu przed ekranem poza nieprzejrzystymi tokenami, które Apple udostępnia na Twoim urządzeniu na potrzeby Ochrony skupienia',
      ],
    },
    children: {
      title: 'Dzieci',
      body: `${PULSE_APP_NAME} nie zbiera świadomie danych osobowych dzieci w zakresie wykraczającym poza to, czego konto potrzebuje do synchronizacji, jak opisano powyżej. Sygnały analityki produktu są anonimowe i nie zawierają treści osobistych. Od wersji iOS 1.17 osoby, które za pośrednictwem arkusza deklarowanego przedziału wiekowego Apple podały wiek poniżej 18 lat, nigdy nie są objęte pomiarem skuteczności reklam przez Meta, TikTok ani Google, a w iOS 26 lub nowszym monit App Tracking Transparency jest wyświetlany wyłącznie osobom, które podały, że mają co najmniej 18 lat. Od wersji iOS 1.25 standardowa atrybucja Apple Ads, która nie wymaga zgody na śledzenie, dotyczy każdego zalogowanego użytkownika iPhone’a, w tym osób, które nie ukończyły 18 lat. Ponieważ aplikacja nie pyta o zgodę na śledzenie osób, które podały wiek poniżej 18 lat, atrybucja szczegółowa jest wobec nich stosowana tylko wtedy, gdy aplikacja miała już zgodę na śledzenie, zanim podały swój wiek.`,
    },
    privacyRights: {
      title: 'Twoje prawa dotyczące prywatności, w tym wynikające z RODO (GDPR) i KVKK',
      intro:
        'W zależności od miejsca zamieszkania możesz mieć prawa wynikające z unijnego lub brytyjskiego ogólnego rozporządzenia o ochronie danych (RODO, ang. GDPR), tureckiej ustawy o ochronie danych osobowych (KVKK) i podobnych przepisów. Z zastrzeżeniem obowiązującego prawa mogą one obejmować prawo do:',
      items: [
        'żądania dostępu do danych osobowych, które przechowujemy w związku z Twoim kontem',
        'żądania sprostowania nieprawidłowych danych osobowych',
        'eksportu swoich danych z aplikacji (Ustawienia → Konto → Eksportuj moje dane)',
        'usunięcia swojego konta i zsynchronizowanych danych (Ustawienia → Konto → Usuń konto lub menu konta na ekranie subskrypcji na iPhonie) albo zwrócenia się do nas o pomoc w usunięciu',
        'sprzeciwu wobec określonego przetwarzania lub jego ograniczenia, jeśli przepisy przewidują takie prawo',
        'wniesienia skargi do lokalnego organu ochrony danych',
      ],
      closing:
        'Dane konta i synchronizacji są przechowywane w Unii Europejskiej u naszego podmiotu przetwarzającego Supabase. Aby skorzystać z tych praw, użyj ustawień w aplikacji, jeśli są dostępne, lub skontaktuj się z nami pod adresem e-mail podanym poniżej. Odpowiadamy na zweryfikowane wnioski zgodnie z wymogami obowiązującego prawa. Nie sprzedajemy danych osobowych.',
    },
    changes: {
      title: 'Zmiany',
      body: 'Jeśli niniejsza polityka ulegnie zmianie, zaktualizowana wersja zostanie opublikowana pod tym adresem URL z nową datą „Ostatnia aktualizacja”.',
    },
    contact: {
      title: 'Kontakt',
      body: 'Pytania dotyczące tej polityki lub praw dotyczących prywatności:',
    },
  },
}
