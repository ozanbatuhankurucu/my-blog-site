import { PULSE_APP_NAME } from '../../constants'
import type { PulseMessages } from './types'

export const deMessages: PulseMessages = {
  languageLabel: 'Seitensprache',
  video: {
    ariaLabel: `${PULSE_APP_NAME} Produktvorstellung`,
    playLabel: 'Vorstellung abspielen',
    unsupported: 'Ihr Browser unterstützt keine eingebetteten Videos.',
  },
  landing: {
    metaTitle: `${PULSE_APP_NAME} — Fokus-Timer für iPhone und Mac`,
    metaDescription: `${PULSE_APP_NAME} ist ein ruhiger Pomodoro-Timer für iPhone und Mac mit Focus History, Daily Focus Goals, Anmeldung mit Apple und Google sowie offline-first-Synchronisierung über Ihre Geräte.`,
    heroImageAlt: `${PULSE_APP_NAME} Fokus-Timer und wöchentliche Verlaufsübersicht`,
    backToProjects: 'Zurück zu den Projekten',
    availableOnAppStore: 'Im App Store verfügbar',
    availabilityLine: 'iOS 17+ · macOS 14.6+',
    eyebrow: 'Fokus-Timer für iPhone und Mac',
    tagline: 'Ein sanfter Pomodoro-Timer, der Ihnen beim Fokussieren hilft — auf dem iPhone und in der Mac-Menüleiste.',
    description: `Starten Sie eine Fokus-Sitzung, machen Sie eine Pause und behalten Sie Ihren Verlauf bei sich. Melden Sie sich mit Apple oder Google an, damit Daily Focus Goals, Focus History und synchronisierte Einstellungen mit Ihrem Konto auf iPhone und Mac bleiben — während der Timer auch offline weiterläuft.`,
    downloadCta: 'Im App Store laden',
    watchDemo: 'In Aktion ansehen',
    supportCta: 'Support',
    stats: {
      platformLabel: 'Plattformen',
      platformValue: 'iPhone & Mac',
      languagesLabel: 'Sprachen',
      languagesValue: '13 Sprachen',
      dataLabel: 'Sync',
      dataValue: 'Offline-first',
      builtWithLabel: 'Entwickelt mit',
      builtWithValue: 'SwiftUI + AppKit',
    },
    demo: {
      eyebrow: 'Eine ruhigere Art zu fokussieren',
      title: 'Ihr Timer ist da, wenn Sie ihn brauchen — und weg, wenn nicht.',
      description: `Öffnen Sie ${PULSE_APP_NAME} auf dem Mac über die Menüleiste, wählen Sie eine Sitzung und schließen Sie das Popover. Auf dem iPhone starten Sie Fokus von der Startseite und arbeiten auf unterstützten Geräten mit Live Activities weiter. Der Timer läuft weiter, während Sie arbeiten.`,
      caption:
        'Fokus- und Pausen-Timer, Daily Focus Goals, Focus History, Serien-Tracking, Lokalisierung in 13 Sprachen und optionale Abschlussbenachrichtigungen.',
    },
    rhythm: {
      eyebrow: 'Ein Rhythmus, den Sie steuern',
      title: 'Fokussieren, pausieren, erholen, wiederholen.',
      description: `${PULSE_APP_NAME} schlägt vor, was als Nächstes kommt, startet aber nie eine Sitzung für Sie. Jede Dauer lässt sich an Ihren Tag anpassen.`,
    },
    featureShowcases: [
      {
        title: 'Fokus',
        badge: '1–120 Min.',
        description:
          'Der Countdown läuft leise, während Sie arbeiten. Pausieren, zurücksetzen oder überspringen — Sie behalten die Kontrolle auf iPhone und Mac.',
        imageFile: 'focus-running.png',
        alt: `${PULSE_APP_NAME} laufende Fokus-Sitzung mit Pausesteuerung und Countdown`,
      },
      {
        title: 'Menüleiste',
        badge: 'Mac',
        description:
          'Zeigen oder verbergen Sie die verbleibende Zeit in der Mac-Menüleiste. Das Status-Element mit fester Breite bleibt an Ort und Stelle, ohne das Popover zu verschieben — bis zu 120:00.',
        imageFile: 'menubar.png',
        alt: `${PULSE_APP_NAME} Countdown in der macOS-Menüleiste`,
      },
      {
        title: 'Anpassung',
        badge: 'Ihre Regeln',
        description:
          'Flexible Dauern, Daily Focus Goals, Abschlussklänge und Animationen, 13 UI-Sprachen und Erscheinungsbild-Einstellungen.',
        imageFile: 'settings.png',
        alt: `${PULSE_APP_NAME} Einstellungen für Dauern, Abschlussbenachrichtigungen, Sprache und Ziele`,
      },
    ],
    history: {
      eyebrow: 'Fortschritt ohne Druck',
      title: 'Sehen Sie, wie sich die Arbeit summiert.',
      description:
        'Öffnen Sie Focus History, um Summen und Serien zu prüfen. Wenn Sie angemeldet sind, kann der Verlauf zwischen iPhone und Mac synchronisiert werden, sodass der Fortschritt Ihnen folgt.',
      items: ['Gesamte Fokuszeit', 'Anzahl abgeschlossener Sitzungen', 'Aktuelle Serie', 'Beste Serie', 'Daily Focus Goals'],
      imageAlt: `${PULSE_APP_NAME} wöchentlicher Fokusverlauf mit Sitzungsanzahl, Fokusstunden und Serie`,
    },
    feedback: {
      eyebrow: 'Sanftes Feedback, auf Ihre Weise',
      title: 'Machen Sie das Abschließen belohnend.',
      description: `Wählen Sie aus sechs ruhigen Abschlussklängen und sechs Tier-Feieranimationen oder schalten Sie beides aus. ${PULSE_APP_NAME} zeigt die passende Meldung, wenn eine Fokus-, Kurzpausen- oder Langpausen-Sitzung endet.`,
      items: [
        'Sitzungsbezogene Abschlussüberschrift und Untertitel',
        'UI in 13 Sprachen mit Systemsprache als Standard',
        'Sprach- und Erscheinungsbild-Einstellungen auf jedem Gerät',
        'Optionale Benachrichtigungen und Live Activities auf dem iPhone',
      ],
      settingsImageAlt: `${PULSE_APP_NAME} Einstellungen für Dauern, Sprache, Abschlussklänge und Ziele`,
      celebrationImageAlt: `${PULSE_APP_NAME} Hasen-Feieranimation beim Abschluss einer Sitzung`,
      soundNames: ['Forest Birds', 'Crystal Chime', 'Gentle Marimba', 'Rain Drops', 'Soft Bell', 'Zen Gong'],
      animalNames: ['Affe', 'Koala', 'Katze', 'Fuchs', 'Panda', 'Hase'],
    },
    native: {
      eyebrow: 'Von Grund auf nativ',
      title: 'Gebaut, um sich auf Apple-Geräten wie zu Hause anzufühlen.',
      description: `SwiftUI, AppKit und Systemkonventionen halten ${PULSE_APP_NAME} schnell und vertraut — mit VoiceOver-Beschriftungen und Reduce-Motion-Unterstützung durchgängig.`,
      features: [
        {
          title: 'Mac-Menüleiste & iPhone-Startseite',
          description: 'Ein ruhiger Menüleisten-Begleiter auf dem Mac und ein fokussiertes Startseiten-Erlebnis auf dem iPhone.',
        },
        {
          title: 'Bleibt genau',
          description:
            'Sitzungen bleiben über Ruhezustand, Aufwachen und Neustarts korrekt; der Verlauf wird zum tatsächlichen Endzeitpunkt erfasst.',
        },
        {
          title: 'Offline-first-Synchronisierung',
          description:
            'Bleiben Sie ohne Verbindung fokussiert. Wenn Sie wieder online sind, werden angemeldete Änderungen mit Ihrem Konto synchronisiert.',
        },
        {
          title: 'Spricht Ihre Sprache',
          description:
            'Vollständige UI auf Englisch, Türkisch, Deutsch, Japanisch, Koreanisch, Vereinfachtem Chinesisch, Traditionellem Chinesisch, Spanisch, Portugiesisch (Portugal), Italienisch, Polnisch, Thailändisch und Vietnamesisch, mit Systemsprache als Standard und manueller Auswahl in den Einstellungen.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Privat by Design',
      title: 'Ihr Fokus bleibt Ihrer.',
      description: `${PULSE_APP_NAME} nutzt ein Konto, damit der Verlauf zwischen Ihren Geräten synchronisiert werden kann. Wir speichern nur, was für die Synchronisierung nötig ist, verkaufen Ihre Daten nie und halten Analysen von Ihrem Fokusverlauf getrennt.`,
      items: [
        'Anmeldung mit Apple oder Google',
        'Offline-first-Fokus auf jedem Gerät',
        'Cloud-Sync für Verlauf und synchronisierte Einstellungen',
        'Keine Anzeigen in der App',
        'Konto jederzeit in den Einstellungen oder über das iPhone-Paywall-Menü löschen',
      ],
    },
    closing: {
      title: 'Schaffen Sie Raum für fokussierte Arbeit.',
      description: `Holen Sie sich ${PULSE_APP_NAME} im App Store für iPhone und Mac, oder lesen Sie die Datenschutzrichtlinie und die Support-Seite, wenn Sie Hilfe brauchen.`,
      getSupport: 'Support erhalten',
      privacy: 'Datenschutz',
    },
  },
  support: {
    metaTitle: `${PULSE_APP_NAME} Support`,
    metaDescription: `Support und FAQ für ${PULSE_APP_NAME} auf iPhone und Mac, einschließlich des iOS-1.17-Pomodoro-Pro-Abonnements, kostenloser Testphase, Wiederherstellen von Käufen, Focus Protection, Anmeldung, Sync und Kontolöschung.`,
    title: `${PULSE_APP_NAME} Support`,
    intro: `${PULSE_APP_NAME} ist ein ruhiger Pomodoro-Timer für iPhone und Mac. Melden Sie sich mit Apple oder Google an, um Focus History über Ihre Geräte zu synchronisieren. Ab iOS 1.17 ist ein aktives Pomodoro-Pro-Abonnement, eine berechtigte kostenlose Testphase oder ein zuvor erworbenes Lifetime-Recht erforderlich, um die Haupt-iPhone-App zu nutzen. Die Mac-App behält ihr bestehendes Zugangsmodell und erfordert kein Abonnement.`,
    gettingStarted: {
      title: 'Erste Schritte',
      items: [
        {
          question: 'Wie starte, pausiere, setze ich fort oder beende ich eine Fokus-Sitzung?',
          answer:
            'Auf dem Mac klicken Sie auf das App-Symbol in der Menüleiste, wählen Fokus, Kurzpause oder Langpause und drücken Start. Auf dem iPhone öffnen Sie die App, wählen eine Sitzung und drücken Start. Pausieren und Fortsetzen erfolgt über die Steuerung der laufenden Sitzung. Wenn der Countdown endet, wird die Sitzung automatisch abgeschlossen; Sie können auch über die Steuerung stoppen oder überspringen. Sie können die App verlassen, während der Timer läuft. Ab iOS 1.17 benötigen Sie ein aktives Pro-Recht, bevor der Haupt-Timer verfügbar ist.',
        },
        {
          question: 'Wie funktionieren Fokus- und Pausen-Timer?',
          answer:
            'Fokus ist für tiefes Arbeiten. Kurzpause und Langpause sind Erholungssitzungen. Die App kann nach dem Abschluss vorschlagen, was als Nächstes kommt, startet die nächste Sitzung aber nie automatisch für Sie. Öffnen Sie Einstellungen, um Fokus-, Kurz- und Langpausendauern anzupassen, oder wählen Sie einen voreingestellten Rhythmus und feinjustieren Sie die Minuten.',
        },
        {
          question: 'Wie funktionieren Tags und benutzerdefinierte Tags?',
          answer:
            'Sie können Sitzungen mit integrierten Tags kennzeichnen oder benutzerdefinierte Tags mit eigenen Namen und Farben erstellen. Der gewählte Tag wird mit der Sitzung gespeichert und kann mit Ihrem Konto synchronisiert werden. Auf dem iPhone sind Tags mit einem aktiven Pomodoro-Pro-Recht verfügbar.',
        },
        {
          question: 'Wie funktionieren Daily Focus Goals und Serien?',
          answer:
            'Legen Sie in den Einstellungen fest, wie viele Fokus-Sitzungen Sie pro Tag möchten. Der Fortschritt erscheint auf der Startseite und in Focus History. Serien erfassen aufeinanderfolgende Tage mit abgeschlossenen Fokus-Sitzungen, wenn Sie angemeldet sind.',
        },
        {
          question: 'Wie sehe ich Produktivitätsstatistiken und den Sitzungsverlauf?',
          answer:
            'Öffnen Sie Focus History / Zusammenfassung, um Summen, Serien, Wochenfortschritt, vergangene Sitzungen, Tag Insights und Filter zu prüfen. Auf dem iPhone erfordern diese Ansichten ein aktives Pomodoro-Pro-Recht.',
        },
        {
          question: 'Wie ändere ich Sprache und Erscheinungsbild?',
          answer:
            'Wählen Sie in den Einstellungen Sprache (System oder eine unterstützte Sprache) und Erscheinungsbild (System, Hell oder Dunkel). Diese Einstellungen bleiben auf jedem Gerät und werden nicht synchronisiert. Unterstützte Sprachen sind Englisch, Türkisch, Deutsch, Japanisch, Koreanisch, Vereinfachtes Chinesisch, Traditionelles Chinesisch, Spanisch, Portugiesisch (Portugal), Italienisch, Polnisch, Thailändisch und Vietnamesisch.',
        },
      ],
    },
    accounts: {
      title: 'Konten',
      items: [
        {
          question: 'Warum ist die Anmeldung erforderlich?',
          answer:
            'Ein Konto lässt Focus History, Daily Focus Goals und synchronisierte Einstellungen auf iPhone und Mac bei Ihnen bleiben. Neue Installationen bitten Sie vor Nutzung des Timers um Anmeldung. Geräte, die von älteren Versionen aktualisieren, können den lokalen Verlauf bis zur Anmeldung nutzbar halten. Pomodoro-Pro-Käufe auf dem iPhone bleiben bei Ihrem angemeldeten Konto.',
        },
        {
          question: 'Wie melde ich mich mit Apple oder Google an?',
          answer:
            'Wählen Sie auf dem Anmeldebildschirm Mit Apple fortfahren oder Mit Google fortfahren und schließen Sie den Anbieterfluss ab. Apple kann E-Mail verbergen anbieten.',
        },
        {
          question: 'Wie melde ich mich ab?',
          answer:
            'Öffnen Sie Einstellungen → Konto → Abmelden. Wenn einige Änderungen noch nicht synchronisiert sind, kann die App bitten, zuerst zu synchronisieren oder trotzdem abzumelden. Auf der iOS-1.17-Paywall öffnen Sie das Kontomenü oben rechts und wählen Abmelden. Abmelden löscht Ihr Konto nicht.',
        },
        {
          question: 'Wie melde ich mich wieder an?',
          answer:
            'Nutzen Sie dieselbe Apple- oder Google-Methode auf dem Anmeldebildschirm. Ihr Cloud-Verlauf wird für dieses Konto auf dem Gerät wiederhergestellt.',
        },
        {
          question: 'Was passiert, wenn ich ein anderes Konto verwende?',
          answer:
            'Jedes Konto hat seinen eigenen Verlauf. Die Anmeldung bei einem anderen Konto führt unabhängige Verläufe nicht zusammen. Wählen Sie sorgfältig, bevor Sie eine Verlaufsübernahme auf einem Gerät mit lokalen Sitzungen bestätigen.',
        },
        {
          question: 'Kann ich Apple und Google mit demselben Konto verknüpfen?',
          answer:
            'Ja. Unter Einstellungen → Konto können Sie die andere Anmeldemethode verknüpfen, wenn sie nicht bereits von einem anderen Konto genutzt wird.',
        },
      ],
    },
    cloudSync: {
      title: 'Cloud-Synchronisierung',
      items: [
        {
          question: 'Was wird zwischen Geräten synchronisiert?',
          answer:
            'Fokus- und Pausensitzungsverlauf (einschließlich des gewählten Tags und etwaiger Sitzungsnotizen), von Ihnen erstellte Tags, Daily-Focus-Goal-Einträge, serienbezogene Kontodaten und synchronisierte Einstellungen wie Sitzungsdauern, Tagesziel, Sound, Animationen, Abschlussklang und Feiertier.',
        },
        {
          question: 'Was passiert ohne Internet?',
          answer:
            'Nach der Anmeldung können Sie den Timer offline weiter nutzen. Neue Sitzungen und Änderungen bleiben auf dem Gerät, bis eine Verbindung verfügbar ist. Auf dem iPhone kann ein bereits verifiziertes Pro-Recht offline weiterarbeiten, bis die zwischengespeicherte Berechtigungsperiode endet.',
        },
        {
          question: 'Was passiert, wenn ich wieder online bin?',
          answer:
            'Die App synchronisiert ausstehende Änderungen mit Ihrem Konto. Sync ist offline-first und letztendlich konsistent. Es ist keine sofortige Echtzeit-Zusammenarbeit.',
        },
        {
          question: 'Wie nutze ich dasselbe Konto auf iPhone und Mac?',
          answer:
            'Installieren Sie die App auf beiden Geräten und melden Sie sich mit demselben Apple- oder Google-Konto an. Nach Abschluss der Wiederherstellung kann Focus History auf beiden erscheinen. Ein Pomodoro-Pro-Kauf auf dem iPhone schaltet Pro für dieses angemeldete Konto auf jedem Gerät frei, das Pro-Funktionen unterstützt.',
        },
        {
          question: 'Was, wenn Verlauf fehlt?',
          answer:
            'Bestätigen Sie, dass Sie im selben Konto angemeldet sind, warten Sie auf Abschluss von Wiederherstellung/Sync und prüfen Sie Focus History erneut. Wenn Sie ein anderes Konto verwendet haben, zeigt dieses seinen eigenen Verlauf.',
        },
      ],
    },
    migration: {
      title: 'Aktualisierung von einer älteren Version',
      items: [
        {
          question: 'Was passiert mit meinem vorhandenen lokalen Verlauf?',
          answer:
            'Vorhandener lokaler Verlauf wird nicht stillschweigend gelöscht. Nach der Anmeldung fragt die App, bevor dieser Verlauf Ihrem Konto hinzugefügt wird. Beim Update auf iOS 1.17 bleiben Sitzungsverlauf, Tags und Einstellungen erhalten, auch wenn auf dem iPhone ein aktives Abonnement erforderlich wird.',
        },
        {
          question: 'Wie sollte ich meinen Verlauf beanspruchen?',
          answer:
            'Melden Sie sich bei dem Konto an, das den Verlauf besitzen soll, prüfen Sie den Bildschirm Verlauf hinzufügen und wählen Sie Zu diesem Konto hinzufügen. Nutzen Sie ein anderes Konto, wenn das angezeigte falsch ist. Sitzungen können später nicht auf ein anderes Konto verschoben werden.',
        },
        {
          question: 'Was, wenn Geräte- und Kontoeinstellungen abweichen?',
          answer:
            'Die App kann fragen, ob die Einstellungen dieses Geräts behalten oder die Kontoeinstellungen verwendet werden sollen. Sprache, Erscheinungsbild, Benachrichtigungseinstellungen und Focus-Protection-Auswahl bleiben gerätelokal.',
        },
      ],
    },
    notifications: {
      title: 'Benachrichtigungen und Live Activities',
      items: [
        {
          question: 'Wie aktiviere ich Benachrichtigungen auf dem iPhone?',
          answer:
            'Öffnen Sie Einstellungen → Benachrichtigungen und wählen Sie Aktivieren, oder öffnen Sie die Systemeinstellungen, wenn die Berechtigung zuvor abgelehnt wurde. Sitzungsende-Benachrichtigungen benötigen die Benachrichtigungsberechtigung. Während der iOS-1.17-Testphasenerklärung kann die App auch um Benachrichtigungsberechtigung bitten, um Sie vor Ende einer kostenlosen Testphase zu erinnern.',
        },
        {
          question: 'Wie funktionieren Live Activities?',
          answer:
            'Auf unterstützten iPhones kann eine optionale Live Activity eine aktive Sitzung auf dem Sperrbildschirm und in Dynamic Island zeigen. Sie können Live Activities in den Einstellungen ein- oder ausschalten. Live Activities nutzen keine Push-Benachrichtigungen von unseren Servern.',
        },
        {
          question: 'Was, wenn Benachrichtigungen deaktiviert sind?',
          answer:
            'Ohne Benachrichtigungsberechtigung können Sitzungsende-Benachrichtigungen und die Erinnerung an die kostenlose Testphase nicht erscheinen. Nutzen Sie Einstellungen → Benachrichtigungen → Einstellungen öffnen, um sie in den iOS-Einstellungen einzuschalten.',
        },
      ],
    },
    pomodoroPro: {
      title: 'Pomodoro Pro und Abonnements',
      items: [
        {
          question: 'Brauche ich auf dem iPhone ein Abonnement?',
          answer:
            'Ab iOS 1.17 ja. Ein aktives monatliches oder jährliches Abonnement, eine berechtigte aktive kostenlose Testphase oder ein zuvor erworbenes Lifetime-Recht ist erforderlich, um die Haupt-iPhone-App zu nutzen. Bestehende kostenlose Nutzer müssen abonnieren, um auf dem iPhone fortzufahren. Ihr vorhandener Sitzungsverlauf, Tags und Einstellungen bleiben erhalten. Pomodoro Pro ist unter iOS 1.17 kein optionales Upgrade.',
        },
        {
          question: 'Erfordert die Mac-App ein Abonnement?',
          answer:
            'Nein. Die Mac-App behält ihr bestehendes Zugangsmodell und erfordert kein Pomodoro Pro. Anmeldung und Sync funktionieren weiterhin gleich. Focus Protection und andere nur-iPhone-Funktionen bleiben nur auf dem iPhone mit aktivem Pro-Recht verfügbar.',
        },
        {
          question: 'Welche Abonnementpläne gibt es?',
          answer:
            'Auf dem iPhone wird Pomodoro Pro als monatliche und jährliche automatisch verlängernde Abonnements über den App Store angeboten. Monatlich hat keine einführende kostenlose Testphase. Jährlich kann für berechtigte Apple-Accounts eine 3-tägige einführende kostenlose Testphase enthalten. Aktuelle Preise werden in der App angezeigt und hängen von Ihrem App-Store-Storefront ab. Lifetime und Limited Annual sind für neue Käufe nicht mehr verfügbar.',
        },
        {
          question: 'Wer erhält die jährliche kostenlose Testphase?',
          answer:
            'Die Testberechtigung wird durch Apples Abonnementsystem für Ihren Apple-Account bestimmt. Die Paywall zeigt eine kostenlose Testphase nur, wenn StoreKit Ihre Berechtigung bestätigt, und die Testlänge wird vor der Bestätigung auf der Paywall und im App-Store-Kaufblatt angezeigt. Nicht jedes neue Pomodoro-Konto erhält eine kostenlose Testphase. Wenn Sie nicht berechtigt sind, wird stattdessen die Standard-Jahrespreisgestaltung angezeigt.',
        },
        {
          question: 'Was passiert mit bestehenden Abonnenten und Lifetime-Käufern?',
          answer:
            'Bestehende Abonnenten behalten gültigen Abonnementzugang. Unter dem genehmigten Preisübergang behalten bestehende Abonnenten ihren aktuellen Verlängerungspreis. Nutzer, die zuvor Lifetime gekauft haben, behalten dauerhaften Zugang und können ihn wiederherstellen. Bestehende Limited-Annual-Abonnenten behalten ihre gültigen Abonnementrechte. Lifetime und Limited Annual können von neuen Kunden nicht mehr gekauft werden.',
        },
        {
          question: 'Wo starte ich ein Abonnement oder sehe meinen Plan?',
          answer:
            'Schließen Sie auf dem iPhone Anmeldung und Onboarding ab, falls aufgefordert. Berechtigte Konten sehen eine Erklärung zur kostenlosen Testphase, dann die Paywall mit vorausgewähltem Jährlich. Nach dem Kauf öffnen Sie Einstellungen → Pomodoro Pro, um Ihren Plan zu prüfen. Pro bleibt bei Ihrem angemeldeten Konto.',
        },
        {
          question: 'Wie stelle ich Käufe wieder her?',
          answer:
            'Tippen Sie auf der iOS-1.17-Paywall unten auf Wiederherstellen (unter Kaufprobleme?), und bestätigen Sie. Nach dem Zugang können Sie auch unter Einstellungen → Pomodoro Pro wiederherstellen. Nutzen Sie denselben Apple-Account, der den Kauf getätigt hat, bleiben Sie online und in Ihrem Pomodoro-Konto angemeldet. Das Neuinstallieren der App setzt die Einführungsangebotsberechtigung nicht zurück.',
        },
      ],
    },
    purchases: {
      title: 'Abonnements und Käufe verwalten',
      items: [
        {
          question: 'Wie starte ich eine berechtigte jährliche kostenlose Testphase?',
          answer:
            'Melden Sie sich auf dem iPhone an, beenden Sie das Onboarding, prüfen Sie die Erklärung zur kostenlosen Testphase falls angezeigt, wählen Sie Jährlich auf der Paywall, wenn eine kostenlose Testphase angeboten wird, und bestätigen Sie das App-Store-Kaufblatt. Apple startet die Testphase nur, wenn Ihr Apple-Account berechtigt ist. Kündigen Sie mindestens 24 Stunden vor Ende der Testphase, wenn sie nicht in ein bezahltes Jahresabonnement übergehen soll.',
        },
        {
          question: 'Wie verwalte oder kündige ich ein Abonnement?',
          answer:
            'Abonnements werden von Apple abgerechnet. Öffnen Sie auf dem iPhone das Paywall-Kontomenü (oben rechts) → Abonnement verwalten, oder gehen Sie zu Einstellungen → Pomodoro Pro → Abonnement verwalten, oder öffnen Sie iOS-Einstellungen → [Ihr Name] → Abonnements und wählen Pomodoro. Kündigen Sie mindestens 24 Stunden vor Verlängerung oder vor Ende einer kostenlosen Testphase. Eine Kündigung beendet den Zugang nicht immer sofort; Sie behalten Zugang bis zum Ende der verbleibenden Test- oder bezahlten Periode gemäß Apples Abonnementbedingungen. Offizieller Apple-Leitfaden: https://support.apple.com/en-us/118428',
        },
        {
          question: 'Wie beantrage ich eine Rückerstattung?',
          answer:
            'App-Store-Rückerstattungsanfragen werden von Apple bearbeitet, nicht von Pomodoro. Besuchen Sie https://reportaproblem.apple.com/, melden Sie sich mit dem für den Kauf genutzten Apple-Account an, finden Sie die Transaktion und senden Sie eine Rückerstattungsanfrage. Die Genehmigung entscheidet Apple und ist nicht garantiert.',
        },
        {
          question: 'Warum sehe ich die Paywall, obwohl ich bereits bezahlt habe?',
          answer:
            'Bestätigen Sie, dass Sie im Pomodoro-Konto angemeldet sind, dem Pro gehören soll, und dass Ihr Gerät den Apple-Account nutzt, der das Abonnement oder Lifetime freigeschaltet hat. Tippen Sie auf der Paywall auf Wiederherstellen, warten Sie auf eine Verbindung und versuchen Sie es erneut. Wenn die Zahlung aussteht (z. B. Kaufanfrage), wird Pro nach Genehmigung freigeschaltet. Bei Zahlungsproblemen bei einem aktiven Abonnement aktualisieren Sie Ihre Zahlungsmethode in den App-Store-Einstellungen.',
        },
        {
          question: 'Was, wenn Wiederherstellen meinen Lifetime-Kauf nicht findet?',
          answer:
            'Lifetime war ein einmaliger App-Store-Kauf und wird nicht mehr verkauft, aber frühere Käufer behalten Zugang. Melden Sie sich bei Pomodoro an, nutzen Sie denselben Apple-Account, der Lifetime gekauft hat, tippen Sie online auf der Paywall auf Wiederherstellen und warten Sie auf die Bestätigung. Wenn der falsche Apple-Account im App Store angemeldet ist, wechseln Sie in den iOS-Einstellungen und stellen erneut wieder her.',
        },
        {
          question: 'Löscht das Löschen der App oder meines Pomodoro-Kontos mein Abonnement?',
          answer:
            'Nein. Das Löschen der App oder Ihres Pomodoro-Kontos kündigt kein App-Store-Abonnement. Kündigen Sie das Abonnement separat in Apples Abonnementeinstellungen. Ebenso löscht das Kündigen eines Abonnements weder Ihr Pomodoro-Konto noch Ihren Fokusverlauf.',
        },
      ],
    },
    focusProtection: {
      title: 'Focus Protection',
      items: [
        {
          question: 'Was ist Focus Protection?',
          answer:
            'Focus Protection ist eine iPhone-Funktion mit aktivem Pomodoro-Pro-Recht. Sie nutzt Apples Screen-Time-APIs, um während einer Fokus-Sitzung die von Ihnen gewählten Apps, Kategorien oder Websites zu blockieren. Pausen werden nie blockiert. Wenn die Sitzung endet, werden blockierte Apps automatisch freigegeben. Ihre Blockierauswahl bleibt auf diesem iPhone und wird nicht hochgeladen oder synchronisiert.',
        },
        {
          question: 'Wie richte ich es ein?',
          answer:
            'Öffnen Sie bei aktivem Pro Einstellungen → Focus Protection. Erlauben Sie bei Aufforderung Screen-Time-Zugriff, wählen Sie, was blockiert werden soll, und schalten Sie Focus Protection ein. Starten Sie eine Fokus-Sitzung, um die Schilde anzuwenden.',
        },
        {
          question: 'Wie schalte ich es aus oder entsperre Apps?',
          answer:
            'Öffnen Sie Focus Protection in den Einstellungen und schalten Sie die Funktion aus, oder nutzen Sie die Entsperroptionen auf dem Schildschirm nach einer Sitzung. Um den Screen-Time-Zugriff der App vollständig zu entfernen, gehen Sie zu iOS-Einstellungen → Bildschirmzeit → Apps mit Bildschirmzeit-Zugriff.',
        },
        {
          question: 'Was, wenn Focus Protection nicht funktioniert?',
          answer:
            'Bestätigen Sie, dass Pro aktiv ist, Screen-Time-Zugriff erlaubt ist und Sie Apps oder Kategorien zum Blockieren ausgewählt haben. Focus Protection gilt nur während Fokus-Sitzungen, nicht in Pausen. Wenn der Zugriff in den Systemeinstellungen widerrufen wurde, öffnen Sie die App und erlauben Sie erneut. Ein Neustart des iPhones kann nach einer Berechtigungsänderung helfen.',
        },
      ],
    },
    accountPrivacy: {
      title: 'Konto und Datenschutz',
      items: [
        {
          question: 'Wie lösche ich mein Konto, wenn ich kein Abonnement habe?',
          answer:
            'Öffnen Sie auf der iOS-1.17-Paywall das Kontomenü oben rechts, wählen Sie Konto löschen und bestätigen Sie. Sie brauchen kein aktives Abonnement, um dieses Menü zu erreichen. Nach App-Zugang können Sie auch Einstellungen → Konto → Konto löschen nutzen. Das Löschen erfordert eine Netzwerkverbindung und kann nicht rückgängig gemacht werden.',
        },
        {
          question: 'Was betrifft die Kontolöschung?',
          answer:
            'Synchronisierte Cloud-Daten für dieses Konto werden entfernt, die Sign-in-with-Apple-Autorisierung wird widerrufen wenn gespeichert, der mit Ihrem Konto verknüpfte Kaufdatensatz (einschließlich einer damit gespeicherten Attribution für Apple Ads) wird beim Kaufanbieter zur Löschung angefordert, und die Kontodaten werden vom Gerät entfernt, auf dem Sie löschen. Lokale Kopien auf anderen Geräten können nicht mehr synchronisieren; entfernen Sie die App dort oder löschen Sie sie bei Bedarf. Anbieter-Backups können gelöschte Daten für ein begrenztes Wiederherstellungsfenster behalten. Apple behält eigene App-Store-Transaktionsaufzeichnungen. Das Löschen Ihres Pomodoro-Kontos kündigt kein App-Store-Abonnement.',
        },
        {
          question: 'Wie exportiere ich meine Daten?',
          answer:
            'Einstellungen → Konto → Meine Daten exportieren speichert eine JSON-Datei mit Sitzungen, Tageszielwerten, synchronisierten Einstellungen und Kontoprofil. Noch nicht beanspruchte lokale Daten können auch vom Anmeldebildschirm exportiert werden. Die Bestätigung zur Kontolöschung kann vor dem Löschen ebenfalls einen Export anbieten.',
        },
        {
          question: 'Wo ist die Datenschutzrichtlinie?',
          answer:
            'Öffnen Sie die Datenschutzrichtlinie auf der Produktwebsite, über den Paywall-Link Datenschutz oder über den Datenschutzlink auf den Produktseiten dieser Website.',
        },
      ],
    },
    requirements: {
      title: 'Anforderungen',
      body: 'iPhone: iOS 17 oder neuer. Mac: macOS 14.6 oder neuer. Ab iOS 1.17 ist Pomodoro Pro (Monatlich, Jährlich, berechtigte Testphase oder vorheriges Lifetime) erforderlich, um die Haupt-iPhone-App zu nutzen. Focus Protection ist auf dem iPhone mit Pro verfügbar. Die Mac-App erfordert kein Abonnement.',
    },
    contact: {
      title: 'Kontakt',
      body: 'Für Hilfe, Feedback oder Fehlerberichte:',
    },
    privacyPolicyLink: 'Datenschutzrichtlinie',
  },
  privacy: {
    metaTitle: `${PULSE_APP_NAME} Datenschutzrichtlinie`,
    metaDescription: `Datenschutzrichtlinie für ${PULSE_APP_NAME}, einschließlich Anmeldung mit Apple und Google, Cloud-Sync, dem iOS-1.17-Pomodoro-Pro-Abonnement über RevenueCat, Focus Protection, TelemetryDeck-Analysen, iPhone-Werbemessung, Attribution für Apple Ads über RevenueCat, Kontolöschung und Datenschutzrechten.`,
    title: 'Datenschutzrichtlinie',
    subtitle: `${PULSE_APP_NAME} — Pomodoro-Timer für Mac, iPhone und iPad`,
    lastUpdated: 'Zuletzt aktualisiert: 27. Dezember 2026',
    summary: {
      title: 'Zusammenfassung',
      body: `Wenn Sie sich mit Apple oder Google anmelden, hält Ihr Konto Ihren Fokusverlauf, Tagesziele und Timer-Einstellungen zwischen Mac und iPhone synchron. Wir speichern nur, was die App dafür braucht: Ihre E-Mail-Adresse, eine Konto-ID und die von Ihnen erstellten Fokusdaten. Wir verkaufen Ihre Konto- oder Fokusdaten nie. Ab iOS 1.17 ist Pomodoro Pro auf dem iPhone erforderlich, um die Haupt-App zu nutzen; Apple verarbeitet App-Store-Zahlungen, und RevenueCat hält Kauf- und Berechtigungsstatus mit Ihrem Konto verknüpft, damit Pro überall funktioniert, wo Sie sich anmelden. Die App-Auswahl von Focus Protection verlässt Ihr iPhone nie. Sie können Ihre Daten jederzeit aus den Einstellungen oder dem Kontomenü auf der iPhone-Paywall exportieren oder Ihr Konto löschen. Separat kann die App datenschutzschonende Produktanalysen über TelemetryDeck senden. Ab iOS 1.17 kann die iPhone-App auch messen, ob unsere eigenen Anzeigen zu Installationen und Abonnements führen, wie unter Werbemessung beschrieben. Die Mac-App enthält diese Werbemessungs-Kits nicht. Ab iOS 1.25 sendet die App nach Ihrer Anmeldung auf dem iPhone außerdem ein von Apple erzeugtes Attributionstoken für Apple Ads zusammen mit Ihrer Konto-ID an RevenueCat, damit wir sehen können, ob eine Installation von einer unserer Kampagnen bei Apple Ads stammt, wie unter Attribution für Apple Ads beschrieben. Ab iOS 1.21 kann ein laufender Timer außerdem live zwischen Ihrem angemeldeten iPhone und iPad geteilt werden, mithilfe von Push-Nachrichten, die Apple zustellt, wie unter Geteilter Timer beschrieben.`,
    },
    localData: {
      title: 'Auf Ihrem Gerät gespeicherte Daten',
      body: 'Ihre Timer-Einstellungen, Sitzungspräferenzen und der Fokusverlauf werden lokal auf Ihrem Mac oder iPhone mit Standard-Systemspeicher gespeichert, damit der Timer offline weiterläuft. Jedes auf einem Gerät angemeldete Konto hat einen eigenen lokalen Speicher. Ihre Anmeldesitzung wird in der System-Keychain gehalten. Sprache, Erscheinungsbild, Bei Anmeldung starten, Benachrichtigungseinstellungen, Live-Activity-Einstellungen, Onboarding-Fragebogenantworten und Focus-Protection-Auswahl bleiben auf jedem Gerät und werden nicht als Rohantworten synchronisiert. Der Inhalt des Fokusverlaufs selbst wird nicht an unseren Analyseanbieter hochgeladen.',
      migrationSafety:
        'Wenn Sie sich erstmals auf einem Gerät mit vorhandenem Fokusverlauf anmelden, fragt die App, bevor dieser Verlauf in Ihr Konto verschoben wird. Bis die Verschiebung auf unseren Servern bestätigt ist, plus 90 Tage, behält die App die vorherige lokale Kopie und eine lokale Backup-Datei auf dem Gerät als Sicherheitsnetz und entfernt sie danach automatisch.',
    },
    accountAndSync: {
      title: 'Ihr Konto und synchronisierte Daten',
      intro: 'Wenn Sie sich anmelden, verarbeiten wir:',
      items: [
        'Kontaktinfo: die von Sign in with Apple (ggf. private Relay-Adresse über Hide My Email) oder Google geteilte E-Mail-Adresse. Wir fragen nicht nach Ihrem Namen.',
        'Kennungen: eine bei der Anmeldung erstellte Konto-ID und eine zufällige ID pro Installation, nur zum Synchronisieren, zur Identifikation, welches Gerät eine Änderung vorgenommen hat, und (auf iPhone und iPad) zur Zustellung von Updates des geteilten Timers an das richtige Gerät.',
        'Fokusdaten: abgeschlossene und gelöschte Fokus- und Pausensitzungen (Zeiten, Dauern, lokaler Tag und Zeitzone, gewählter Tag und etwaige Sitzungsnotizen), von Ihnen erstellte Tags (Name und Farbe), Tageszielwerte, Ihre beste Serie und die synchronisierten Einstellungen (Sitzungsdauern, Tagesziel, Sound, Animationen, Abschlussklang, Feiertier).',
        'Geteilter Timer (iPhone und iPad, ab iOS 1.21): der Status der aktuell in Ihrem Konto laufenden Sitzung (Phase, Startzeit, geplante oder verstrichene Zeit, die ID des gewählten Tags und welches Gerät sie zuletzt geändert hat), gespeichert als einzelner Datensatz, den jede neue Sitzung überschreibt. Um den Timer und seine Live Activity auf Ihrem anderen iPhone oder iPad aktuell zu halten, speichern wir außerdem pro Gerät die von Apple ausgegebenen Push-Token für Hintergrund-Updates und Live Activities, die Bundle-ID und Build-Umgebung der App, die App-Sprache sowie technische Zustellergebnisse (Zeit, Status und Apples Nachrichten-ID). Die Mac-App nimmt nicht am geteilten Timer teil.',
      ],
      closing:
        'Diese Daten werden nur zur Bereitstellung von Sync, Verlauf und Kontofunktionen verwendet. Sie sind mit Ihrem Konto verknüpft, werden nicht für Werbe-Tracking genutzt und nicht an Dritte weitergegeben außer den unten genannten Auftragsverarbeitern für diese Zwecke.',
    },
    onboarding: {
      title: 'Onboarding und Personalisierung (iPhone)',
      body: 'Ab iOS 1.17 enthält die iPhone-App ein neu gestaltetes Onboarding, das Ihnen hilft, einen Fokusplan zu erstellen. Antworten, die Sie dort wählen (z. B. Fokusaktivitäten, Herausforderungen, Ablenkungspräferenzen, tägliche Fokusziele, bevorzugte Sitzungsdauern und verwandte Planeinstellungen), werden auf diesem Gerät gespeichert, um den Plan zu personalisieren. Die aus Ihrem Plan resultierenden Einstellungen (z. B. ausgewählte Tags, Tagesziel und Sitzungsdauer-Präferenzen) können wie andere synchronisierte Einstellungen mit Ihrem Konto synchronisiert werden. Wir laden den vollständigen Onboarding-Fragebogen nicht als separaten Datensatz an Analyse- oder Werbeplattformen hoch. Produktanalysen und Werbemessung können erfassen, dass ein Onboarding-Schritt gezeigt oder abgeschlossen wurde (z. B. ein Schrittname wie activity oder daily_goal), nicht den Text Ihrer Antworten.',
    },
    processors: {
      title: 'Auftragsverarbeiter und Speicherort',
      bodyBeforeSupabase: 'Konto- und Sync-Daten werden bei',
      bodyAfterSupabase:
        '(Datenbank und Authentifizierung) in der Europäischen Union gespeichert. Die Anmeldung wird von',
      orWord: 'oder',
      bodyAfterProviders:
        'übernommen, je nach gewählter Option. Pomodoro-Pro-Käufe und -Berechtigungen auf dem iPhone sowie ab iOS 1.25 die Attribution für Apple Ads werden mit',
      bodyAfterRevenueCat:
        'verwaltet (siehe Käufe und Attribution für Apple Ads unten). Updates des geteilten Timers für iPhone und iPad werden von unseren Supabase-Servern über den Apple Push Notification service gesendet. Auf dem iPhone genutzte Werbemessungs-Auftragsverarbeiter werden unter Werbemessung beschrieben. Daten werden bei der Übertragung verschlüsselt, und der Zugriff ist so eingeschränkt, dass jedes Konto nur seine eigenen Daten lesen kann.',
    },
    purchases: {
      title: 'Käufe und Abonnements (iPhone)',
      bodyBeforeRevenueCat:
        'Ab iOS 1.17 wird Pomodoro Pro auf dem iPhone über den App Store als monatliche und jährliche automatisch verlängernde Abonnements verkauft. Berechtigte Apple-Accounts können nur bei Jährlich eine kurze einführende kostenlose Testphase erhalten; Monatlich hat keine Testphase. Lifetime und Limited Annual werden für Neukäufe nicht mehr angeboten, aber bestehende Lifetime- und Limited-Annual-Rechte schalten Pro weiterhin frei. Apples StoreKit verarbeitet App-Store-Zahlungen und Testberechtigung; wir erhalten nie Ihre Zahlungskartendetails. Zur Prüfung des Abonnementstatus, Verwaltung von Berechtigungen, Wiederherstellung früherer Käufe und Synchronisierung berechtigter Kaufrechte über unterstützte Geräte für Ihr angemeldetes Konto teilt die App Ihre Konto-ID mit',
      bodyAfterRevenueCat:
        ', das Kauf- und Berechtigungshistorie (Produkte, Kauf- und Verlängerungsdaten, Test- oder Abonnementstatus und Lifetime-Freischaltung) mit dieser ID verknüpft hält. Dieser Kaufdatensatz dient dem Gewähren und Wiederherstellen von Pro-Zugang. Separat können bei aktiver Werbemessung auf dem iPhone kaufbezogene Conversion-Ereignisse wie unter Werbemessung beschrieben gesendet werden. Ab iOS 1.25 erhält RevenueCat außerdem das Attributionstoken für Apple Ads und bewahrt die daraus resultierende Kampagnenattribution beim selben Kaufdatensatz auf, wie unter Attribution für Apple Ads beschrieben. Vor der Anmeldung wird nichts an RevenueCat gesendet.',
    },
    focusProtection: {
      title: 'Focus Protection (iPhone)',
      body: 'Focus Protection nutzt Apples Screen-Time-Frameworks (einschließlich Family Controls, Managed Settings und Device Activity), um während einer Fokus-Sitzung die von Ihnen gewählten Apps, Kategorien und Websites zu blockieren. Apple gibt der App nur undurchsichtige Token für Ihre Auswahl: Wir können nicht sehen, welche Apps oder Websites Sie gewählt haben, wie Sie sie nutzen oder andere Screen-Time-Nutzungsinformationen. Ihre Auswahl bleibt auf diesem iPhone, wird nie auf unsere Server hochgeladen oder synchronisiert und nicht an Analyse- oder Werbemessungsanbieter gesendet. Wir erheben oder verkaufen keine Screen-Time-Daten. Sie können Focus Protection jederzeit in der App ausschalten oder den Zugriff der App unter Einstellungen → Bildschirmzeit → Apps mit Bildschirmzeit-Zugriff entfernen.',
    },
    retention: {
      title: 'Aufbewahrung, Backups und Löschung',
      items: [
        'Ihre synchronisierten Daten werden so lange aufbewahrt, wie Ihr Konto existiert.',
        'Push-Token des geteilten Timers werden entfernt, wenn Sie sich auf diesem Gerät abmelden, wenn Apple sie als nicht mehr gültig meldet oder nach 60 Tagen ohne Aktualisierung. Der Datensatz des geteilten Timers wird aufbewahrt, solange Ihr Konto existiert, und enthält nur die neueste Sitzung.',
        'Konto löschen löscht Ihr Konto und alle synchronisierten Daten dauerhaft aus unserer Live-Datenbank, widerruft die Sign-in-with-Apple-Autorisierung der App wenn gespeichert, bittet RevenueCat, den mit Ihrem Konto verknüpften Kaufdatensatz (einschließlich einer damit gespeicherten Attribution für Apple Ads) zu löschen, und entfernt die Daten dieses Kontos vom Gerät, auf dem Sie löschen. Unter iOS 1.17 erreichen Sie Konto löschen über Einstellungen → Konto oder über das Kontomenü auf der Paywall auch ohne aktives Abonnement. Lokale Kopien auf Ihren anderen Geräten können nicht mehr synchronisieren und bleiben dort, bis Sie die App auf diesen Geräten löschen oder sie vom Anmeldebildschirm entfernen, wenn er das anbietet.',
        'Unser Datenbankanbieter speichert tägliche Backups für 7 Tage. Gelöschte Daten können in diesen Backups verbleiben, bis sie ablaufen; Backups dienen nur der Notfallwiederherstellung. Wir können auch ein verschlüsseltes wöchentliches Backup bis zu 90 Tage für denselben Zweck behalten.',
        'Das Löschen Ihres Kontos kündigt kein App-Store-Abonnement; verwalten oder kündigen Sie es in Ihren Apple-Account-Einstellungen. Apple behält eigene Aufzeichnungen Ihrer App-Store-Transaktionen.',
        'Abmelden löscht Ihre synchronisierten Daten nicht; es entfernt nur die Push-Token des geteilten Timers auf diesem Gerät. Noch nicht synchronisierte Änderungen bleiben auf dem Gerät, bis dasselbe Konto sich wieder anmeldet.',
        'Produktanalyse-Datensätze werden von TelemetryDeck nach dessen Aufbewahrungspraktiken behandelt und nicht zur Wiederherstellung Ihres Fokusverlaufs verwendet. Werbemessungspartner behalten Ereignisdaten nach ihren eigenen Richtlinien.',
        'Die Attribution für Apple Ads (iPhone, ab iOS 1.25) wird von RevenueCat beim Kaufdatensatz, der mit Ihrem Konto verknüpft ist, aufbewahrt, solange dieser Datensatz existiert. Abmelden entfernt sie nicht. Wenn Sie Ihr Konto löschen, bitten wir RevenueCat, diesen Datensatz einschließlich der Attribution dauerhaft zu löschen; RevenueCat bearbeitet Löschanfragen asynchron. Das Attributionstoken selbst läuft 24 Stunden, nachdem Apple es erzeugt hat, ab.',
      ],
    },
    export: {
      title: 'Export',
      body: 'Einstellungen → Konto → Meine Daten exportieren speichert eine JSON-Datei mit Ihren Sitzungen, Tageszielwerten, synchronisierten Einstellungen und Kontoprofil. Daten, die noch nicht in ein Konto verschoben wurden, können auch vom Anmeldebildschirm exportiert werden. Der temporäre Datensatz des geteilten Timers und die Push-Token sind nicht enthalten.',
    },
    analytics: {
      title: 'Produktanalysen',
      introBeforeLink: 'Wir nutzen',
      introAfterLink:
        ', einen datenschutzorientierten Analysedienst, um zu verstehen, wie die App auf Mac und iPhone genutzt wird (z. B. gestartete oder abgeschlossene Fokus- oder Pausensitzungen, geöffneter Verlauf, Einstellungänderungen, Ergebnisse der Benachrichtigungsberechtigung, Fortschritt von Onboarding-Schritten, Paywall- und Abonnement-Funnel-Ereignisse sowie ausgewählte Review- oder Migrationsdiagnosen). Signale enthalten keinen Freitext, Namen, E-Mails, Sitzungsnotizen oder Inhalte Ihres Fokusverlaufs.',
      identifier:
        'TelemetryDeck identifiziert Installationen mit einer gehashten gerätebezogenen Kennung und kann nichtpersönliche Gerätemetadaten anhängen (z. B. Modell, OS-Version und Locale). Diese Produktanalysedaten dienen der App-Verbesserung, werden von uns nicht mit Ihrer Identität verknüpft und sind von der unten beschriebenen Werbemessung getrennt.',
      learnMore: 'Mehr erfahren:',
      faqLabel: 'TelemetryDeck Privacy FAQ',
    },
    advertising: {
      title: 'Werbemessung (iPhone, ab iOS 1.17)',
      intro:
        'Wir werben für Pomodoro auf Plattformen wie Google, Instagram und TikTok. Die App zeigt keine Anzeigen. Ab iOS 1.17 enthält die iPhone-App Google Analytics for Firebase, das Meta SDK und das TikTok Events SDK, damit wir messen können, ob unsere eigenen Anzeigen zu Installationen, Onboarding-Abschluss, Paywall-Ansichten, Testphasen und Abonnements führen. Diese Kits sind nur mit der iPhone-App verknüpft, nicht mit dem Mac. Die in iOS 1.25 hinzugefügte Attribution für Apple Ads über RevenueCat funktioniert anders und wird in einem eigenen Abschnitt unten beschrieben.',
      items: [
        {
          label: 'Für alle (kein Tracking):',
          body: 'Wenn Tracking nicht autorisiert ist, können berechtigte Installationen außerhalb der unten ausgeschlossenen Regionen weiterhin Google Analytics for Firebase mit abgelehnten Werbeeinwilligungen nutzen. In diesem Modus werden Ereignisse genutzt, um Apples SKAdNetwork-Conversion-Werte zu setzen, damit Apple anonyme, verzögerte Installationsattribution an Werbenetzwerke (einschließlich Meta und TikTok) melden kann. Das TikTok Events SDK startet beim App-Start in einem begrenzten Modus mit deaktiviertem Tracking; seine Installations- und Launch-Ereignisse bleiben auf dem Gerät und werden nur an TikTok gesendet, wenn Sie Tracking später erlauben. Meta erhält in diesem Modus keine Messdaten. Dieser begrenzte Google-Analytics-Pfad ist Anwendungsmessung über Apples Attributionsmechanismus, kein Cross-App-Tracking mit der Identifier for Advertisers (IDFA).',
        },
        {
          label: 'Nur wenn Sie Tracking erlauben:',
          body: 'Nach Ihrer ersten abgeschlossenen Fokus- oder Stopwatch-Sitzung fragt die App nach App Tracking Transparency. Unter iOS 17 bis iOS 25 wird die ATT-Abfrage direkt gezeigt. Unter iOS 26 oder neuer erscheint zuerst Apples Declared-Age-Range-Blatt, und die ATT-Abfrage folgt nur, wenn Sie teilen, dass Sie 18 oder älter sind. Wenn Sie Tracking erlauben, können die unten genannten In-App-Momente auch an Meta, TikTok und Google gesendet werden. Daten, die bei erlaubtem Tracking genutzt werden, umfassen Device ID (IDFA), Product Interaction, Coarse Location und Purchase History sowie app-bezogene Gerätekennungen (z. B. Identifier for Vendor) und grundlegende Geräteinformationen (z. B. Modell, OS-Version, Sprache, Zeitzone und IP-Adresse), damit diese Partner sie mit Interaktionen mit unseren Anzeigen abgleichen können. In dieser Version wurden keine neuen Datentypen hinzugefügt. Sie können Ihre Wahl später unter iOS-Einstellungen → Datenschutz & Sicherheit → Tracking ändern. Jede Funktion der App funktioniert unabhängig von Ihrer Wahl gleich. Werbe-Personalisierung ist in unserer Firebase-Konfiguration immer ausgeschaltet. Ab iOS 1.25 kann das Erlauben von Tracking außerdem dazu führen, dass die Attribution für Apple Ads detailliert ist, wie unter Attribution für Apple Ads beschrieben.',
        },
        {
          label: 'Die In-App-Momente:',
          body: 'Messbare Momente können App-Öffnung oder Aktivierung, Onboarding-Fortschritt und -Abschluss, Paywall-Darstellung, erste abgeschlossene Fokus-Sitzung sowie kostenlose Test-, Abonnement- oder Lifetime-Kauf-Conversions umfassen (einschließlich Produktkennung, Preis, Währung und App-Store-Transaktionskennung sofern zutreffend). Abonnement-Funnel-Diagnosen können auch in Firebase aufgezeichnet werden, wenn dieser Anbieter aktiviert ist.',
        },
        {
          label: 'Was nie gesendet wird:',
          body: 'Was nie an Werbemessungspartner gesendet wird: Ihre E-Mail-Adresse, Name, Pomodoro-Konto-ID, Inhalte des Fokusverlaufs, Tagnamen, Sitzungsnotizen oder Focus-Protection-Auswahl. RevenueCat, das die Pomodoro-Pro-Käufe verwaltet, erhält Ihre Konto-ID zusammen mit dem Attributionstoken für Apple Ads, wie unter Attribution für Apple Ads beschrieben.',
        },
        {
          label: 'Wo die Messung deaktiviert ist:',
          body: 'Meta und TikTok erhalten keine Daten von Personen, die ein Alter unter 18 teilen, die Alters- oder ATT-Abfrage ablehnen, von Installationen aus TestFlight oder App Review sowie von App-Store-Konten aus dem Europäischen Wirtschaftsraum, dem Vereinigten Königreich und der Schweiz. Für diese Nutzer läuft Google Analytics for Firebase mit allen abgelehnten Werbeeinwilligungen. Installationsattribution für alle Nutzer kann weiterhin über Apples datenschutzfreundliches SKAdNetwork erfolgen: Apple sendet aggregierte, anonymisierte Installations-Postbacks an Werbenetzwerke (einschließlich TikTok und Meta). Google Analytics for Firebase setzt die SKAdNetwork-Conversion-Werte. Die Standard-Attribution für Apple Ads über RevenueCat ist durch diese Ausschlüsse nicht eingeschränkt; siehe Attribution für Apple Ads unten.',
        },
      ],
      learnMore: 'Mehr erfahren:',
      googleLinkLabel: 'Wie Google Informationen aus Apps verwendet, die seine Dienste nutzen',
      metaLinkLabel: 'Meta Privacy Policy',
      tiktokLinkLabel: 'TikTok Privacy Policy',
    },
    appleAdsAttribution: {
      title: 'Attribution für Apple Ads (iPhone, ab iOS 1.25)',
      intro:
        'Wir werben für Pomodoro außerdem mit Apple Ads im App Store. Ab iOS 1.25 nutzt die iPhone-App RevenueCat, das bereits die Pomodoro-Pro-Käufe verwaltet, um zu erfahren, ob eine Installation von einer unserer Kampagnen bei Apple Ads stammt, damit wir sehen können, welche Kampagnen zu Testphasen und Abonnements führen. Dafür wird Apples AdServices-Framework über das RevenueCat SDK (Version 5.98.0) genutzt. Die Mac-App nutzt keine Attribution für Apple Ads.',
      items: [
        {
          label: 'Was wann gesendet wird:',
          body: 'Nachdem Sie sich auf dem iPhone angemeldet haben, erzeugt Apples AdServices-Framework auf Ihrem Gerät ein Attributionstoken, das 24 Stunden gültig ist. Die App sendet dieses Token zusammen mit Ihrer Pomodoro-Konto-ID, derselben Kennung, die RevenueCat bereits für Ihre Käufe verwendet, an RevenueCat. Wie jede Anfrage des RevenueCat SDK enthält auch diese Anfrage die Identifier for Vendor (IDFV) der App und grundlegende Geräteinformationen (z. B. Modell und OS-Version). Vor der Anmeldung wird nichts gesendet. Wenn Sie beim Update auf iOS 1.25 bereits angemeldet sind, wird das Token beim ersten Öffnen der aktualisierten App gesendet. Das Token wird pro Konto und App-Installation höchstens einmal gesendet.',
        },
        {
          label: 'Was RevenueCat von Apple erhält:',
          body: 'RevenueCat verwendet das Token, um den Attributionsdatensatz bei Apple anzufordern. Stammt die Installation von einer unserer Kampagnen bei Apple Ads, speichert RevenueCat die von Apple zurückgegebenen Werte, etwa Kampagne, Anzeigengruppe, Keyword, Anzeige sowie Land oder Region der Kampagne, im mit Ihrem Konto verknüpften Kundendatensatz, damit Testphasen, Abonnements und Verlängerungen dieser Kampagne zugeordnet werden können. Stammt die Installation nicht von Apple Ads oder kann Apple sie nicht zuordnen, wird keine Kampagne erfasst.',
        },
        {
          label: 'Standard-Attribution (keine Tracking-Berechtigung nötig):',
          body: 'Die Standard-Attribution erfordert keine Berechtigung über App Tracking Transparency (ATT). Sie wird unabhängig von Ihrer Tracking-Wahl verwendet, auch wenn Sie Tracking ablehnen oder nie gefragt werden, und ist nicht durch die unter Werbemessung beschriebenen Alters-, Regions- oder TestFlight-Ausschlüsse eingeschränkt. Bei einer neuen Anmeldung wird das Token direkt nach der Anmeldung gesendet, vor der Tracking-Frage, die auf Ihre erste abgeschlossene Sitzung folgt, sodass es sich in der Regel um die Standard-Attribution handelt.',
        },
        {
          label: 'Detaillierte Attribution (nur wenn Sie Tracking erlauben):',
          body: 'Die detaillierte Attribution kann zusätzlich Datum und Uhrzeit enthalten, zu denen Sie auf die Anzeige getippt oder sie angesehen haben, sofern Apple diese bereitstellt. Sie ist nur möglich, wenn Tracking für die App zum Zeitpunkt der Erzeugung des Tokens bereits erlaubt ist: zum Beispiel, wenn Sie Tracking in der bestehenden, unter Werbemessung beschriebenen ATT-Abfrage erlaubt haben, bevor das Token gesendet wird (auch in einer früheren Version der App), oder wenn Sie es später erlauben, während für Ihr Konto noch kein Token gesendet wurde, weil ein früherer Versuch nicht abgeschlossen wurde. Das Erlauben von Tracking zeigt keine zusätzliche Abfrage an. Die App fragt Personen, die ein Alter unter 18 teilen, nicht nach Tracking, sodass die detaillierte Attribution für sie nur gelten kann, wenn Tracking für die App bereits erlaubt war, bevor sie ihr Alter geteilt haben.',
        },
        {
          label: 'Was nicht verwendet wird:',
          body: 'Die Attribution für Apple Ads verwendet nicht die Identifier for Advertisers (IDFA) und fügt keine neue Berechtigung hinzu. Sie sendet weder Ihre E-Mail-Adresse noch Ihren Namen, Ihren Fokusverlauf, Tagnamen, Sitzungsnotizen oder Ihre Focus-Protection-Auswahl.',
        },
        {
          label: 'Aufbewahrung und Löschung:',
          body: 'RevenueCat bewahrt die Attribution beim Kaufdatensatz, der mit Ihrem Konto verknüpft ist, auf, solange dieser Datensatz existiert. Wenn Sie Ihr Konto löschen, bitten wir RevenueCat, diesen Datensatz einschließlich der Attribution dauerhaft zu löschen. Apple behandelt seine eigenen Apple-Ads-Daten gemäß Apples Datenschutzrichtlinie.',
        },
      ],
      learnMore: 'Mehr erfahren:',
      revenueCatLinkLabel: 'RevenueCat Privacy Policy',
      appleLinkLabel: 'Werbung und Datenschutz bei Apple',
    },
    appStoreUpdates: {
      title: 'App-Store-Updates',
      body: 'Wenn Sie in den Einstellungen „Nach Updates suchen“ nutzen, kann die App Apple kontaktieren, um zu prüfen, ob eine neuere Version im App Store verfügbar ist.',
    },
    launchAtLogin: {
      title: 'Bei Anmeldung starten (Mac)',
      body: 'Wenn Sie Bei Anmeldung starten in den Mac-Einstellungen aktivieren, nutzt die App macOS-System-APIs, um sich als Anmeldeobjekt zu registrieren. Diese Einstellung steuern Sie und können sie jederzeit deaktivieren.',
    },
    notifications: {
      title: 'Benachrichtigungen und Live Activities (iPhone und iPad)',
      body: 'Auf iPhone und iPad helfen optionale lokale Benachrichtigungen und Live Activities, das Sitzungsende zu sehen oder eine aktive Sitzung auf Sperrbildschirm und Dynamic Island sichtbar zu halten. Ab iOS 1.17 kann die App auch eine lokale Erinnerung vor Ende einer berechtigten kostenlosen Testphase planen; Hinweise zum Sitzungsende und Testphasen-Erinnerungen sind lokale Benachrichtigungen, keine Push-Nachrichten von unseren Servern. Die Berechtigung wird angefordert, wenn Sie verwandte Funktionen aktivieren. Ab iOS 1.21 senden unsere Server, wenn Sie auf mehr als einem iPhone oder iPad angemeldet sind, stille Hintergrund-Pushes und Live-Activity-Updates über den Apple Push Notification service, damit eine auf einem Gerät gestartete, pausierte oder gestoppte Sitzung auf den anderen übernommen wird. Diese Pushes enthalten nur Timer-Informationen (Phase, Start- und Endzeit, pausierte Zeit sowie die heutige Sitzungsanzahl und Fokuszeit), nicht Ihre E-Mail, Tagnamen oder Sitzungsnotizen. Die Zustellung erfolgt durch Apple und ist nicht garantiert. Sie können Live Activities für die App in den iOS-Einstellungen ausschalten.',
    },
    whatWeDoNotDo: {
      title: 'Was wir nicht tun',
      items: [
        'Keine Anzeigen in der App',
        'Kein Verkauf personenbezogener Daten',
        'Kein Teilen Ihrer E-Mail, Konto-ID, Fokusverlauf, Tagnamen, Sitzungsnotizen oder Focus-Protection-Auswahl mit Werbeplattformen',
        'Kein Zugriff auf Ihre Kontakte, Fotos, präzisen Standort, Kamera oder Mikrofon für Analysen',
        'Keine Erhebung oder kein Upload von Screen-Time-Nutzungsdetails über die undurchsichtigen Token hinaus, die Apple für Focus Protection auf Ihrem Gerät bereitstellt',
      ],
    },
    children: {
      title: 'Kinder',
      body: `${PULSE_APP_NAME} erhebt wissentlich keine personenbezogenen Daten von Kindern über das hinaus, was ein Konto zur Synchronisierung braucht, wie oben beschrieben. Produktanalysesignale sind anonym und enthalten keine persönlichen Inhalte. Ab iOS 1.17 werden Personen, die über Apples Declared-Age-Range-Blatt ein Alter unter 18 teilen, nie von Meta, TikTok oder Google für Werbung gemessen, und unter iOS 26 oder neuer wird die App-Tracking-Transparency-Abfrage nur Personen gezeigt, die teilen, dass sie 18 oder älter sind. Ab iOS 1.25 gilt die Standard-Attribution für Apple Ads, die keine Tracking-Berechtigung erfordert, für alle angemeldeten iPhone-Nutzer, einschließlich Personen unter 18. Da die App Personen, die ein Alter unter 18 teilen, nicht nach Tracking fragt, gilt die detaillierte Attribution für sie nur, wenn Tracking für die App bereits erlaubt war, bevor sie ihr Alter geteilt haben.`,
    },
    privacyRights: {
      title: 'Ihre Datenschutzrechte (einschließlich GDPR und KVKK)',
      intro:
        'Je nachdem, wo Sie leben, können Sie Rechte unter der EU/UK-Datenschutz-Grundverordnung (GDPR), dem türkischen Gesetz zum Schutz personenbezogener Daten (KVKK) und ähnlichen Gesetzen haben. Vorbehaltlich geltenden Rechts können diese das Recht umfassen:',
      items: [
        'Auskunft über die personenbezogenen Daten anzufordern, die wir zu Ihrem Konto speichern',
        'Berichtigung unrichtiger personenbezogener Daten anzufordern',
        'Ihre Daten aus der App zu exportieren (Einstellungen → Konto → Meine Daten exportieren)',
        'Ihr Konto und synchronisierte Daten zu löschen (Einstellungen → Konto → Konto löschen oder das iPhone-Paywall-Kontomenü) oder uns um Hilfe bei der Löschung zu bitten',
        'Bestimmter Verarbeitung zu widersprechen oder sie einzuschränken, soweit das Gesetz dieses Recht vorsieht',
        'Eine Beschwerde bei Ihrer örtlichen Datenschutzbehörde einzureichen',
      ],
      closing:
        'Konto- und Sync-Daten werden in der Europäischen Union bei unserem Auftragsverarbeiter Supabase gespeichert. Um diese Rechte auszuüben, nutzen Sie die In-App-Steuerungen wo verfügbar oder kontaktieren Sie uns unter der E-Mail unten. Wir reagieren auf verifizierte Anfragen wie gesetzlich erforderlich. Wir verkaufen keine personenbezogenen Daten.',
    },
    changes: {
      title: 'Änderungen',
      body: 'Wenn sich diese Richtlinie ändert, wird die aktualisierte Version unter dieser URL mit einem neuen Datum „Zuletzt aktualisiert“ veröffentlicht.',
    },
    contact: {
      title: 'Kontakt',
      body: 'Fragen zu dieser Richtlinie oder zu Datenschutzrechten:',
    },
  },
}
