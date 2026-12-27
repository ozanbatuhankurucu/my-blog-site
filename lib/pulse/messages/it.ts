import { PULSE_APP_NAME } from '../../constants'
import type { PulseMessages } from './types'

export const itMessages: PulseMessages = {
  languageLabel: 'Lingua della pagina',
  video: {
    ariaLabel: `Presentazione di ${PULSE_APP_NAME}`,
    playLabel: 'Guarda la presentazione',
    unsupported: 'Il tuo browser non supporta i video incorporati.',
  },
  landing: {
    metaTitle: `${PULSE_APP_NAME} — Timer di concentrazione per iPhone e Mac`,
    metaDescription: `${PULSE_APP_NAME} è un timer Pomodoro tranquillo per iPhone e Mac con cronologia di concentrazione, obiettivi giornalieri, accesso con Apple e Google e sincronizzazione tra i tuoi dispositivi pensata per funzionare anche offline.`,
    heroImageAlt: `Timer di concentrazione di ${PULSE_APP_NAME} e panoramica della cronologia settimanale`,
    backToProjects: 'Torna ai progetti',
    availableOnAppStore: 'Disponibile su App Store',
    availabilityLine: 'iOS 17+ · macOS 14.6+',
    eyebrow: 'Timer di concentrazione per iPhone e Mac',
    tagline: 'Un timer Pomodoro delicato che ti aiuta a concentrarti, su iPhone e nella barra dei menu del Mac.',
    description: `Avvia una sessione di Concentrazione, fai una pausa e porta sempre con te la tua cronologia. Accedi con Apple o Google: obiettivi giornalieri, cronologia di concentrazione e preferenze sincronizzate restano legati al tuo account su iPhone e Mac, mentre il timer continua a funzionare anche offline.`,
    downloadCta: 'Scarica su App Store',
    watchDemo: 'Guardalo in azione',
    supportCta: 'Supporto',
    stats: {
      platformLabel: 'Piattaforme',
      platformValue: 'iPhone e Mac',
      languagesLabel: 'Lingue',
      languagesValue: '13 lingue',
      dataLabel: 'Sincronizzazione',
      dataValue: 'Anche offline',
      builtWithLabel: 'Realizzata con',
      builtWithValue: 'SwiftUI + AppKit',
    },
    demo: {
      eyebrow: 'Un modo più tranquillo di concentrarti',
      title: 'Il timer c’è quando ti serve e sparisce quando non ti serve.',
      description: `Su Mac, apri ${PULSE_APP_NAME} dalla barra dei menu, scegli una sessione e chiudi il popover. Su iPhone, avvia una sessione di Concentrazione dalla schermata Home e continua con le Attività live sui dispositivi supportati. Il timer continua a funzionare mentre vai avanti.`,
      caption:
        'Timer di concentrazione e di pausa, obiettivi giornalieri, cronologia di concentrazione, monitoraggio della serie, localizzazione in 13 lingue e avvisi di completamento facoltativi.',
    },
    rhythm: {
      eyebrow: 'Un ritmo che controlli tu',
      title: 'Concentrati, fermati, recupera, ripeti.',
      description: `${PULSE_APP_NAME} ti suggerisce cosa fare dopo, ma non avvia mai una sessione al posto tuo. Ogni durata si può regolare in base alla tua giornata.`,
    },
    featureShowcases: [
      {
        title: 'Concentrazione',
        badge: '1–120 min',
        description:
          'Il conto alla rovescia scorre in silenzio mentre lavori. Metti in pausa, azzera o salta: il controllo resta a te, su iPhone e Mac.',
        imageFile: 'focus-running.png',
        alt: `Sessione di concentrazione di ${PULSE_APP_NAME} in corso con controlli di pausa e conto alla rovescia`,
      },
      {
        title: 'Barra dei menu',
        badge: 'Mac',
        description:
          'Su Mac, mostra o nascondi il tempo rimanente nella barra dei menu. L’elemento di stato a larghezza fissa resta al suo posto senza spostare il popover, fino a 120:00.',
        imageFile: 'menubar.png',
        alt: `Conto alla rovescia di ${PULSE_APP_NAME} nella barra dei menu di macOS`,
      },
      {
        title: 'Personalizzazione',
        badge: 'Le tue regole',
        description:
          'Durate flessibili, obiettivi giornalieri, suoni e animazioni di completamento, interfaccia in 13 lingue e preferenze di aspetto.',
        imageFile: 'settings.png',
        alt: `Impostazioni di ${PULSE_APP_NAME} per durate, avvisi di completamento, lingua e obiettivi`,
      },
    ],
    history: {
      eyebrow: 'Progressi senza pressione',
      title: 'Guarda il tuo lavoro che si accumula.',
      description:
        'Apri la cronologia di concentrazione per rivedere totali e serie. Quando hai effettuato l’accesso, la cronologia può sincronizzarsi tra iPhone e Mac, così i tuoi progressi ti seguono.',
      items: [
        'Tempo totale di concentrazione',
        'Numero di sessioni completate',
        'Serie attuale',
        'Serie migliore',
        'Obiettivi giornalieri',
      ],
      imageAlt: `Cronologia settimanale di concentrazione di ${PULSE_APP_NAME} con numero di sessioni, ore di concentrazione e serie`,
    },
    feedback: {
      eyebrow: 'Feedback delicato, a modo tuo',
      title: 'Rendi gratificante ogni sessione portata a termine.',
      description: `Scegli tra sei suoni di completamento rilassanti e sei celebrazioni con animali, oppure disattiva l’uno o l’altro. ${PULSE_APP_NAME} mostra il messaggio giusto quando termina una sessione di Concentrazione, Pausa breve o Pausa lunga.`,
      items: [
        'Titolo e sottotitolo di completamento in base alla sessione',
        'Interfaccia in 13 lingue, con la lingua di sistema come predefinita',
        'Preferenze di lingua e aspetto su ogni dispositivo',
        'Notifiche e Attività live facoltative su iPhone',
      ],
      settingsImageAlt: `Impostazioni di ${PULSE_APP_NAME} per durate, lingua, suoni di completamento e obiettivi`,
      celebrationImageAlt: `Animazione di celebrazione con il coniglio di ${PULSE_APP_NAME} al termine di una sessione`,
      soundNames: [
        'Uccelli nel bosco',
        'Rintocco di cristallo',
        'Marimba delicata',
        'Gocce di pioggia',
        'Campana soave',
        'Gong zen',
      ],
      animalNames: ['Scimmia', 'Koala', 'Gatto', 'Volpe', 'Panda', 'Coniglio'],
    },
    native: {
      eyebrow: 'Nativa per scelta',
      title: 'Progettata per sentirsi a casa sui dispositivi Apple.',
      description: `SwiftUI, AppKit e le convenzioni di sistema rendono ${PULSE_APP_NAME} veloce e familiare, con etichette VoiceOver e supporto per Riduci movimento in tutta l’app.`,
      features: [
        {
          title: 'Barra dei menu del Mac e Home di iPhone',
          description: 'Un compagno discreto nella barra dei menu su Mac e un’esperienza Home essenziale su iPhone.',
        },
        {
          title: 'Sempre precisa',
          description:
            'Le sessioni restano corrette dopo la sospensione, la riattivazione e i riavvii dell’app, e la cronologia viene registrata all’effettiva scadenza.',
        },
        {
          title: 'Sincronizzazione anche offline',
          description:
            'Continua a concentrarti senza connessione. Quando torni online, le modifiche apportate mentre hai effettuato l’accesso si sincronizzano con il tuo account.',
        },
        {
          title: 'Parla la tua lingua',
          description:
            'Interfaccia completa in inglese, turco, tedesco, giapponese, coreano, cinese semplificato, cinese tradizionale, spagnolo, portoghese (Portogallo), italiano, polacco, thailandese e vietnamita, con la lingua di sistema come predefinita e la possibilità di cambiarla manualmente in Impostazioni.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Privata per scelta',
      title: 'La tua concentrazione resta tua.',
      description: `${PULSE_APP_NAME} usa un account per sincronizzare la cronologia tra i tuoi dispositivi. Conserviamo solo ciò che serve alla sincronizzazione, non vendiamo mai i tuoi dati e teniamo le analisi del prodotto separate dalla tua cronologia di concentrazione.`,
      items: [
        'Accesso con Apple o Google',
        'Concentrazione anche offline su ogni dispositivo',
        'Sincronizzazione cloud per la cronologia e le preferenze sincronizzate',
        'Nessuna pubblicità nell’app',
        'Elimina il tuo account quando vuoi da Impostazioni o dal menu del paywall su iPhone',
      ],
    },
    closing: {
      title: 'Fai spazio al lavoro concentrato.',
      description: `Scarica ${PULSE_APP_NAME} da App Store per iPhone e Mac, oppure leggi l’informativa sulla privacy e la pagina di supporto se ti serve aiuto.`,
      getSupport: 'Ottieni supporto',
      privacy: 'Privacy',
    },
  },
  support: {
    metaTitle: `Supporto di ${PULSE_APP_NAME}`,
    metaDescription: `Supporto e FAQ per ${PULSE_APP_NAME} su iPhone e Mac, tra cui l’abbonamento Pomodoro Pro di iOS 1.17, la prova gratuita, il ripristino degli acquisti, Protezione concentrazione, l’accesso, la sincronizzazione e l’eliminazione dell’account.`,
    title: `Supporto di ${PULSE_APP_NAME}`,
    intro: `${PULSE_APP_NAME} è un timer Pomodoro tranquillo per iPhone e Mac. Accedi con Apple o Google per sincronizzare la cronologia di concentrazione tra i tuoi dispositivi. A partire da iOS 1.17, per usare l’app principale su iPhone serve un abbonamento Pomodoro Pro attivo, una prova gratuita idonea o un accesso A vita acquistato in precedenza. L’app per Mac mantiene il suo attuale modello di accesso e non richiede un abbonamento.`,
    gettingStarted: {
      title: 'Primi passi',
      items: [
        {
          question: 'Come avvio, metto in pausa, riprendo o completo una sessione di Concentrazione?',
          answer:
            'Su Mac, fai clic sull’icona dell’app nella barra dei menu, scegli Concentrazione, Pausa breve o Pausa lunga, quindi premi Avvia. Su iPhone, apri l’app, scegli una sessione e premi Avvia. Metti in pausa e riprendi dai controlli della sessione in corso. Al termine del conto alla rovescia, la sessione si completa automaticamente; puoi anche interromperla o saltarla dai controlli. Puoi uscire dall’app mentre il timer è in funzione. Su iOS 1.17 o versioni successive, serve un accesso Pro attivo prima che il timer principale sia disponibile.',
        },
        {
          question: 'Come funzionano i timer di Concentrazione e di pausa?',
          answer:
            'La Concentrazione è pensata per il lavoro profondo. Pausa breve e Pausa lunga sono sessioni di riposo. Al termine, l’app può suggerirti cosa fare dopo, ma non avvia mai automaticamente la sessione successiva. Apri Impostazioni per regolare la durata di Concentrazione, Pausa breve e Pausa lunga, oppure scegli un ritmo predefinito e affina i minuti.',
        },
        {
          question: 'Come funzionano i tag e i tag personalizzati?',
          answer:
            'Puoi etichettare le sessioni con i tag integrati o creare tag personalizzati con nomi e colori a tua scelta. Il tag che scegli viene salvato con la sessione e può sincronizzarsi con il tuo account. Su iPhone, i tag sono disponibili con un accesso Pomodoro Pro attivo.',
        },
        {
          question: 'Come funzionano gli obiettivi giornalieri e le serie?',
          answer:
            'In Impostazioni, imposta quante sessioni di Concentrazione vuoi completare ogni giorno. I progressi compaiono nella schermata Home e nella cronologia di concentrazione. Quando hai effettuato l’accesso, le serie tengono traccia dei giorni consecutivi con sessioni di Concentrazione completate.',
        },
        {
          question: 'Come visualizzo le statistiche di produttività e la cronologia delle sessioni?',
          answer:
            'Apri la cronologia di concentrazione (schermata Riepilogo) per rivedere totali, serie, progressi settimanali, sessioni passate, Statistiche tag e filtri. Su iPhone, queste viste richiedono un accesso Pomodoro Pro attivo.',
        },
        {
          question: 'Come cambio lingua e aspetto?',
          answer:
            'In Impostazioni, scegli Lingua (Sistema o una lingua supportata) e Aspetto (Sistema, Chiaro o Scuro). Queste preferenze restano su ogni dispositivo e non vengono sincronizzate. Le lingue supportate sono inglese, turco, tedesco, giapponese, coreano, cinese semplificato, cinese tradizionale, spagnolo, portoghese (Portogallo), italiano, polacco, thailandese e vietnamita.',
        },
      ],
    },
    accounts: {
      title: 'Account',
      items: [
        {
          question: 'Perché è necessario accedere?',
          answer:
            'Un account permette a cronologia di concentrazione, obiettivi giornalieri e preferenze sincronizzate di seguirti su iPhone e Mac. Le nuove installazioni ti chiedono di accedere prima di usare il timer. Sui dispositivi aggiornati da versioni precedenti, la cronologia locale può restare utilizzabile finché non accedi. Gli acquisti Pomodoro Pro su iPhone restano legati all’account con cui hai effettuato l’accesso.',
        },
        {
          question: 'Come accedo con Apple o Google?',
          answer:
            'Nella schermata di accesso, scegli Continua con Apple o Continua con Google e completa la procedura del provider. Apple potrebbe offrirti Hide My Email (Nascondi la mia email).',
        },
        {
          question: 'Come esco dall’account?',
          answer:
            'Apri Impostazioni → Account → Esci. Se alcune modifiche non sono ancora state sincronizzate, l’app potrebbe chiederti di sincronizzare prima oppure di uscire comunque. Nel paywall di iOS 1.17, apri il menu account in alto a destra e scegli Esci. Uscire non elimina il tuo account.',
        },
        {
          question: 'Come accedo di nuovo?',
          answer:
            'Usa lo stesso metodo Apple o Google nella schermata di accesso. La cronologia nel cloud di quell’account viene ripristinata sul dispositivo.',
        },
        {
          question: 'Cosa succede se uso un account diverso?',
          answer:
            'Ogni account ha la propria cronologia. Accedere con un altro account non unisce cronologie non correlate. Scegli con attenzione prima di confermare l’aggiunta della cronologia su un dispositivo che contiene già sessioni locali.',
        },
        {
          question: 'Posso collegare Apple e Google allo stesso account?',
          answer:
            'Sì. In Impostazioni → Account puoi collegare l’altro metodo di accesso, se non è già usato da un account diverso.',
        },
      ],
    },
    cloudSync: {
      title: 'Sincronizzazione cloud',
      items: [
        {
          question: 'Cosa viene sincronizzato tra i dispositivi?',
          answer:
            'La cronologia delle sessioni di concentrazione e di pausa (incluso il tag scelto ed eventuali note della sessione), i tag che crei, i record degli obiettivi giornalieri, i dati dell’account relativi alle serie e le preferenze sincronizzate come durata delle sessioni, obiettivo giornaliero, suono, animazioni, suono di completamento e animale della celebrazione.',
        },
        {
          question: 'Cosa succede senza connessione a internet?',
          answer:
            'Dopo aver effettuato l’accesso, puoi continuare a usare il timer offline. Le nuove sessioni e le modifiche restano sul dispositivo finché non è disponibile una connessione. Su iPhone, un accesso Pro già verificato può continuare a funzionare offline fino alla scadenza del periodo memorizzato nella cache.',
        },
        {
          question: 'Cosa succede quando torno online?',
          answer:
            'L’app sincronizza le modifiche in sospeso con il tuo account. La sincronizzazione dà priorità al funzionamento offline e si allinea nel tempo: non è una collaborazione istantanea in tempo reale.',
        },
        {
          question: 'Come uso lo stesso account su iPhone e Mac?',
          answer:
            'Installa l’app su entrambi i dispositivi e accedi con lo stesso account Apple o Google. Al termine del ripristino, la cronologia di concentrazione può comparire su entrambi. Un acquisto Pomodoro Pro su iPhone sblocca Pro per quell’account su ogni dispositivo che supporta le funzioni Pro.',
        },
        {
          question: 'E se manca la cronologia?',
          answer:
            'Verifica di aver effettuato l’accesso con lo stesso account, attendi che il ripristino o la sincronizzazione finisca e controlla di nuovo la cronologia di concentrazione. Se hai effettuato l’accesso con un account diverso, quell’account mostrerà la propria cronologia.',
        },
      ],
    },
    migration: {
      title: 'Aggiornamento da una versione precedente',
      items: [
        {
          question: 'Cosa succede alla mia cronologia locale esistente?',
          answer:
            'La cronologia locale esistente non viene eliminata senza avvisarti. Dopo l’accesso, l’app ti chiede conferma prima di aggiungere quella cronologia al tuo account. Quando aggiorni a iOS 1.17, la cronologia delle sessioni, i tag e le preferenze vengono conservati, anche se su iPhone diventa necessario un abbonamento attivo.',
        },
        {
          question: 'Come aggiungo la mia cronologia all’account?',
          answer:
            'Accedi con l’account a cui deve appartenere la cronologia, controlla la schermata Aggiungi la tua cronologia, quindi scegli Aggiungi a questo account. Se l’account mostrato è sbagliato, usane un altro. In seguito le sessioni non potranno essere spostate su un altro account.',
        },
        {
          question: 'E se le impostazioni del dispositivo e dell’account sono diverse?',
          answer:
            'L’app potrebbe chiederti se mantenere le impostazioni di questo dispositivo o usare quelle dell’account. Lingua, aspetto, preferenze di notifica e scelte di Protezione concentrazione restano locali sul dispositivo.',
        },
      ],
    },
    notifications: {
      title: 'Notifiche e Attività live',
      items: [
        {
          question: 'Come attivo le notifiche su iPhone?',
          answer:
            'Apri Impostazioni → Notifiche e scegli Attiva, oppure apri le Impostazioni di sistema se in precedenza hai negato il permesso. Gli avvisi di fine sessione richiedono il permesso per le notifiche. Durante la spiegazione della prova di iOS 1.17, l’app potrebbe chiederti anche il permesso per le notifiche, così da poterti avvisare prima che termini una prova gratuita.',
        },
        {
          question: 'Come funzionano le Attività live?',
          answer:
            'Sugli iPhone supportati, un’Attività live facoltativa può mostrare una sessione attiva sulla schermata di blocco e nella Dynamic Island. Puoi attivare o disattivare le Attività live in Impostazioni. Le Attività live non usano notifiche push dai nostri server.',
        },
        {
          question: 'E se le notifiche sono disattivate?',
          answer:
            'Senza il permesso per le notifiche, gli avvisi di fine sessione e il promemoria della prova gratuita non possono comparire. Usa Impostazioni → Notifiche → Apri Impostazioni per attivarle nelle Impostazioni di iOS.',
        },
      ],
    },
    pomodoroPro: {
      title: 'Pomodoro Pro e abbonamenti',
      items: [
        {
          question: 'Serve un abbonamento su iPhone?',
          answer:
            'Sì, a partire da iOS 1.17. Per accedere all’app principale su iPhone serve un abbonamento Mensile o Annuale attivo, una prova gratuita attiva idonea o un accesso A vita acquistato in precedenza. Gli utenti gratuiti esistenti devono abbonarsi per continuare a usare l’app su iPhone. La cronologia delle sessioni, i tag e le preferenze esistenti vengono conservati. Su iOS 1.17, Pomodoro Pro non è un upgrade facoltativo.',
        },
        {
          question: 'L’app per Mac richiede un abbonamento?',
          answer:
            'No. L’app per Mac mantiene il suo attuale modello di accesso e non richiede Pomodoro Pro. Accesso e sincronizzazione funzionano allo stesso modo. Protezione concentrazione e le altre funzioni esclusive di iPhone restano disponibili solo su iPhone con un accesso Pro attivo.',
        },
        {
          question: 'Quali piani di abbonamento sono disponibili?',
          answer:
            'Su iPhone, Pomodoro Pro è offerto con abbonamenti Mensile e Annuale a rinnovo automatico tramite App Store. Il piano Mensile non include una prova gratuita introduttiva. Il piano Annuale può includere una prova gratuita introduttiva di 3 giorni per gli Apple Account idonei. I prezzi attuali sono mostrati nell’app e dipendono dal paese o dall’area geografica del tuo App Store. A vita e Annuale limitato non sono più disponibili per nuovi acquisti.',
        },
        {
          question: 'Chi ottiene la prova gratuita del piano Annuale?',
          answer:
            'L’idoneità alla prova viene stabilita dal sistema di abbonamenti di Apple per il tuo Apple Account. Il paywall mostra una prova gratuita solo quando StoreKit conferma che sei idoneo, e la durata della prova viene indicata nel paywall e nella schermata di acquisto dell’App Store prima della conferma. Non tutti i nuovi account Pomodoro ricevono una prova gratuita. Se non sei idoneo, viene mostrato invece il prezzo standard del piano Annuale.',
        },
        {
          question: 'Cosa succede a chi è già abbonato e a chi ha acquistato A vita?',
          answer:
            'Chi è già abbonato mantiene un accesso valido tramite abbonamento. In base alla transizione dei prezzi approvata, gli abbonati esistenti mantengono il loro attuale prezzo di rinnovo. Chi ha acquistato A vita in precedenza mantiene l’accesso permanente e può ripristinarlo. Gli abbonati esistenti ad Annuale limitato mantengono i loro diritti di abbonamento validi. A vita e Annuale limitato non possono più essere acquistati dai nuovi clienti.',
        },
        {
          question: 'Dove posso iniziare un abbonamento o vedere il mio piano?',
          answer:
            'Su iPhone, completa l’accesso e l’onboarding se richiesto. Gli account idonei vedono una spiegazione della prova gratuita e poi il paywall, dove il piano Annuale è preselezionato. Dopo l’acquisto, apri Impostazioni → Pomodoro Pro per controllare il tuo piano. Pro resta legato all’account con cui hai effettuato l’accesso.',
        },
        {
          question: 'Come ripristino gli acquisti?',
          answer:
            'Nel paywall di iOS 1.17, tocca Ripristina acquisti in basso (sotto Problemi con l’acquisto?), quindi conferma. Dopo aver ottenuto l’accesso, puoi ripristinare anche da Impostazioni → Pomodoro Pro. Usa lo stesso Apple Account con cui hai effettuato l’acquisto, resta online e mantieni l’accesso al tuo account Pomodoro. Reinstallare l’app non azzera l’idoneità alle offerte introduttive.',
        },
      ],
    },
    purchases: {
      title: 'Gestione di abbonamenti e acquisti',
      items: [
        {
          question: 'Come avvio una prova gratuita idonea del piano Annuale?',
          answer:
            'Accedi su iPhone, completa l’onboarding, leggi la spiegazione della prova gratuita se viene mostrata, seleziona Annuale nel paywall quando offre una prova gratuita, quindi conferma nella schermata di acquisto dell’App Store. Apple avvia la prova solo se il tuo Apple Account è idoneo. Annulla almeno 24 ore prima della fine della prova se non vuoi che si rinnovi in un abbonamento Annuale a pagamento.',
        },
        {
          question: 'Come gestisco o annullo un abbonamento?',
          answer:
            'Gli abbonamenti sono fatturati da Apple. Su iPhone, apri il menu account del paywall (in alto a destra) → Gestisci abbonamento, oppure vai in Impostazioni → Pomodoro Pro → Gestisci abbonamento, oppure apri Impostazioni di iOS → [il tuo nome] → Abbonamenti e seleziona Pomodoro. Annulla almeno 24 ore prima del rinnovo o prima della fine di una prova gratuita. L’annullamento non sempre termina subito l’accesso: mantieni l’accesso fino alla fine del periodo di prova o del periodo a pagamento rimanente, secondo i termini di abbonamento di Apple. Guida ufficiale di Apple: https://support.apple.com/en-us/118428',
        },
        {
          question: 'Come richiedo un rimborso?',
          answer:
            'Le richieste di rimborso dell’App Store sono gestite da Apple, non da Pomodoro. Visita https://reportaproblem.apple.com/, accedi con l’Apple Account usato per l’acquisto, trova la transazione e invia una richiesta di rimborso. L’approvazione del rimborso è decisa da Apple e non è garantita.',
        },
        {
          question: 'Perché vedo il paywall anche se ho già pagato?',
          answer:
            'Verifica di aver effettuato l’accesso con l’account Pomodoro a cui deve essere associato Pro e che il dispositivo usi l’Apple Account con cui hai acquistato l’abbonamento o lo sblocco A vita. Tocca Ripristina acquisti nel paywall, attendi una connessione e riprova. Se il pagamento è in sospeso (ad esempio con Chiedi di acquistare), Pro si sblocca dopo l’approvazione. Per problemi di pagamento su un abbonamento attivo, aggiorna il metodo di pagamento nelle impostazioni dell’App Store.',
        },
        {
          question: 'E se Ripristina acquisti non trova il mio acquisto A vita?',
          answer:
            'A vita era un acquisto una tantum sull’App Store e non è più in vendita, ma chi l’ha acquistato in passato mantiene l’accesso. Accedi a Pomodoro, usa lo stesso Apple Account con cui hai acquistato A vita, tocca Ripristina acquisti nel paywall mentre sei online e attendi la conferma. Se sull’App Store è connesso l’Apple Account sbagliato, cambia account nelle Impostazioni di iOS e ripristina di nuovo.',
        },
        {
          question: 'Eliminare l’app o il mio account Pomodoro annulla l’abbonamento?',
          answer:
            'No. Eliminare l’app o il tuo account Pomodoro non annulla un abbonamento App Store. Annulla l’abbonamento separatamente nelle impostazioni degli abbonamenti di Apple. Allo stesso modo, annullare un abbonamento non elimina il tuo account Pomodoro né la tua cronologia di concentrazione.',
        },
      ],
    },
    focusProtection: {
      title: 'Protezione concentrazione',
      items: [
        {
          question: 'Cos’è Protezione concentrazione?',
          answer:
            'Protezione concentrazione è una funzione per iPhone disponibile con un accesso Pomodoro Pro attivo. Usa le API Tempo di utilizzo di Apple per bloccare le app, le categorie o i siti web che scegli mentre è in corso una sessione di Concentrazione. Le pause non vengono mai bloccate. Al termine della sessione, le app bloccate si sbloccano automaticamente. Le tue scelte di blocco restano su quell’iPhone e non vengono caricate né sincronizzate.',
        },
        {
          question: 'Come la configuro?',
          answer:
            'Con Pro attivo, apri Impostazioni → Protezione concentrazione. Consenti l’accesso a Tempo di utilizzo quando richiesto, scegli cosa bloccare, quindi attiva Protezione concentrazione. Avvia una sessione di Concentrazione per applicare i blocchi.',
        },
        {
          question: 'Come la disattivo o sblocco le app?',
          answer:
            'Apri Protezione concentrazione in Impostazioni e disattiva la funzione, oppure usa le opzioni di sblocco nella schermata di protezione dopo una sessione. Per rimuovere completamente l’accesso dell’app a Tempo di utilizzo, vai in Impostazioni di iOS → Tempo di utilizzo → App con accesso a Tempo di utilizzo.',
        },
        {
          question: 'E se Protezione concentrazione non funziona?',
          answer:
            'Verifica che Pro sia attivo, che l’accesso a Tempo di utilizzo sia consentito e di aver selezionato app o categorie da bloccare. Protezione concentrazione si applica solo durante le sessioni di Concentrazione, non durante le pause. Se l’accesso è stato revocato nelle Impostazioni di sistema, apri l’app e consenti di nuovo l’accesso. Riavviare l’iPhone può essere utile dopo una modifica dei permessi.',
        },
      ],
    },
    accountPrivacy: {
      title: 'Account e privacy',
      items: [
        {
          question: 'Come elimino il mio account se non ho un abbonamento?',
          answer:
            'Nel paywall di iOS 1.17, apri il menu account in alto a destra, scegli Elimina account e conferma. Non serve un abbonamento attivo per raggiungere questo menu. Dopo aver ottenuto l’accesso all’app, puoi usare anche Impostazioni → Account → Elimina account. L’eliminazione richiede una connessione di rete e non può essere annullata.',
        },
        {
          question: 'Su cosa incide l’eliminazione dell’account?',
          answer:
            'I dati sincronizzati nel cloud per quell’account vengono rimossi, l’autorizzazione di Sign in with Apple viene revocata se memorizzata, al nostro fornitore per gli acquisti viene chiesto di eliminare il record di acquisto collegato al tuo account (inclusa l’eventuale attribuzione Apple Ads memorizzata con esso) e i dati dell’account vengono rimossi dal dispositivo su cui effettui l’eliminazione. Le copie locali su altri dispositivi non possono più sincronizzarsi; se necessario, rimuovi l’app o cancellale da lì. I backup dei fornitori possono conservare i dati eliminati per un periodo di recupero limitato. Apple conserva i propri record delle transazioni App Store. Eliminare il tuo account Pomodoro non annulla un abbonamento App Store.',
        },
        {
          question: 'Come esporto i miei dati?',
          answer:
            'Impostazioni → Account → Esporta i miei dati salva un file JSON con sessioni, obiettivi giornalieri, impostazioni sincronizzate e profilo dell’account. I dati locali non ancora associati a un account possono essere esportati anche dalla schermata di accesso. La conferma di eliminazione dell’account può anche offrire un’esportazione prima dell’eliminazione.',
        },
        {
          question: 'Dove trovo l’Informativa sulla privacy?',
          answer:
            'Apri l’Informativa sulla privacy dal sito web del prodotto o dal link Privacy nel paywall, oppure usa il link alla privacy nelle pagine prodotto di questo sito.',
        },
      ],
    },
    requirements: {
      title: 'Requisiti',
      body: 'iPhone: iOS 17 o versioni successive. Mac: macOS 14.6 o versioni successive. A partire da iOS 1.17, per usare l’app principale su iPhone serve Pomodoro Pro (Mensile, Annuale, prova idonea o A vita acquistato in precedenza). Protezione concentrazione è disponibile su iPhone con Pro. L’app per Mac non richiede un abbonamento.',
    },
    contact: {
      title: 'Contatti',
      body: 'Per assistenza, feedback o segnalazioni di bug:',
    },
    privacyPolicyLink: 'Informativa sulla privacy',
  },
  privacy: {
    metaTitle: `Informativa sulla privacy di ${PULSE_APP_NAME}`,
    metaDescription: `Informativa sulla privacy di ${PULSE_APP_NAME}: accesso con Apple e Google, sincronizzazione cloud, abbonamento Pomodoro Pro di iOS 1.17 tramite RevenueCat, Protezione concentrazione, analisi con TelemetryDeck, misurazione pubblicitaria su iPhone, attribuzione Apple Ads tramite RevenueCat, eliminazione dell’account e diritti sulla privacy.`,
    title: 'Informativa sulla privacy',
    subtitle: `${PULSE_APP_NAME} — Timer Pomodoro per Mac, iPhone e iPad`,
    lastUpdated: 'Ultimo aggiornamento: 27 dicembre 2026',
    summary: {
      title: 'In sintesi',
      body: `Quando accedi con Apple o Google, il tuo account mantiene sincronizzati tra Mac e iPhone la cronologia di concentrazione, gli obiettivi giornalieri e le impostazioni del timer. Conserviamo solo ciò che serve all’app a questo scopo: il tuo indirizzo email, un identificatore dell’account e i dati di concentrazione che crei. Non vendiamo mai il tuo account né i tuoi dati di concentrazione. A partire da iOS 1.17, per usare l’app principale su iPhone è necessario Pomodoro Pro; Apple elabora i pagamenti dell’App Store e RevenueCat mantiene lo stato degli acquisti e dei diritti di accesso collegato al tuo account, così Pro funziona ovunque tu acceda. Le app scelte per Protezione concentrazione non lasciano mai il tuo iPhone. Puoi esportare i tuoi dati o eliminare il tuo account in qualsiasi momento da Impostazioni o dal menu account nel paywall su iPhone. Separatamente, l’app può inviare analisi del prodotto rispettose della privacy tramite TelemetryDeck. A partire da iOS 1.17, l’app per iPhone può anche misurare se le nostre pubblicità portano a installazioni e abbonamenti, come descritto più avanti in Misurazione pubblicitaria. L’app per Mac non include questi kit di misurazione pubblicitaria. A partire da iOS 1.25, dopo che hai effettuato l’accesso su iPhone, l’app invia anche a RevenueCat un token di attribuzione Apple Ads generato da Apple, insieme al tuo ID account, così possiamo vedere se un’installazione proviene da una delle nostre campagne Apple Ads, come descritto più avanti in Attribuzione Apple Ads. A partire da iOS 1.21, un timer in corso può anche essere condiviso in tempo reale tra l’iPhone e l’iPad su cui hai effettuato l’accesso, tramite messaggi push consegnati da Apple, come descritto più avanti in Timer condiviso.`,
    },
    localData: {
      title: 'Dati archiviati sul tuo dispositivo',
      body: 'Le impostazioni del timer, le preferenze delle sessioni e la cronologia di concentrazione vengono salvate localmente sul tuo Mac o iPhone tramite l’archiviazione standard del sistema, così il timer continua a funzionare offline. Ogni account con cui accedi su un dispositivo ha il proprio archivio locale separato. La tua sessione di accesso è conservata nel Portachiavi di sistema. Lingua, aspetto, Apri al login, preferenze di notifica, preferenze delle Attività live, risposte al questionario di onboarding e selezioni di Protezione concentrazione restano su ogni dispositivo e non vengono sincronizzate come risposte grezze. Il contenuto della cronologia di concentrazione non viene caricato sul nostro fornitore di analisi.',
      migrationSafety:
        'Quando accedi per la prima volta su un dispositivo che contiene già una cronologia di concentrazione, l’app ti chiede conferma prima di spostarla nel tuo account. Fino alla conferma dello spostamento sui nostri server, più 90 giorni, l’app conserva sul dispositivo la copia locale precedente e un file di backup locale come rete di sicurezza, quindi li rimuove automaticamente.',
    },
    accountAndSync: {
      title: 'Il tuo account e i dati sincronizzati',
      intro: 'Se accedi, trattiamo:',
      items: [
        'Dati di contatto: l’indirizzo email condiviso da Sign in with Apple (che può essere un indirizzo di inoltro privato tramite Hide My Email, “Nascondi la mia email”) o da Google. Non chiediamo il tuo nome.',
        'Identificatori: un ID account creato al momento dell’accesso e un ID casuale per ogni installazione, usati solo per la sincronizzazione, per identificare quale dispositivo ha apportato una modifica e (su iPhone e iPad) per consegnare gli aggiornamenti del timer condiviso al dispositivo giusto.',
        'Dati di concentrazione: sessioni di concentrazione e di pausa completate ed eliminate (orari, durate, giorno locale e fuso orario, il tag scelto ed eventuali note della sessione), i tag che crei (nome e colore), gli obiettivi giornalieri, la tua serie migliore e le impostazioni sincronizzate (durata delle sessioni, obiettivo giornaliero, suono, animazioni, suono di completamento, animale della celebrazione).',
        'Timer condiviso (iPhone e iPad, a partire da iOS 1.21): lo stato della sessione attualmente in corso sul tuo account (la fase, l’ora di inizio, il tempo pianificato o trascorso, l’ID del tag selezionato e quale dispositivo l’ha modificata per ultimo), conservato come un unico record che ogni nuova sessione sovrascrive. Per mantenere aggiornati il timer e la relativa Attività live sull’altro tuo iPhone o iPad, conserviamo inoltre, per ogni dispositivo, i token push emessi da Apple per gli aggiornamenti in background e per le Attività live, l’identificatore del bundle e l’ambiente di build dell’app, la lingua dell’app e i risultati tecnici della consegna (ora, stato e ID del messaggio di Apple). L’app per Mac non partecipa al timer condiviso.',
      ],
      closing:
        'Questi dati sono usati solo per fornire la sincronizzazione, la cronologia e le funzioni dell’account. Sono collegati al tuo account, non sono usati per il tracciamento pubblicitario e non sono condivisi con terze parti diverse dai responsabili del trattamento indicati di seguito per tali finalità.',
    },
    onboarding: {
      title: 'Onboarding e personalizzazione (iPhone)',
      body: 'A partire da iOS 1.17, l’app per iPhone include un onboarding riprogettato che ti aiuta a creare un piano di concentrazione. Le risposte che scegli (ad esempio attività di concentrazione, difficoltà, preferenze sulle distrazioni, obiettivi giornalieri, durate preferite delle sessioni e relative impostazioni del piano) vengono conservate su quel dispositivo per personalizzare il piano. Le impostazioni risultanti dal piano (ad esempio tag selezionati, obiettivo giornaliero e preferenze sulla durata delle sessioni) possono sincronizzarsi con il tuo account come le altre preferenze sincronizzate. Non carichiamo il questionario di onboarding completo come record separato su piattaforme di analisi o pubblicitarie. Le analisi del prodotto e la misurazione pubblicitaria possono registrare che un passaggio dell’onboarding è stato mostrato o completato (ad esempio il nome di un passaggio come activity o daily_goal), non il testo delle tue risposte.',
    },
    processors: {
      title: 'Responsabili del trattamento e luogo di archiviazione',
      bodyBeforeSupabase: 'I dati dell’account e di sincronizzazione sono archiviati presso',
      bodyAfterSupabase: '(database e autenticazione) nell’Unione europea. L’accesso è gestito da',
      orWord: 'o',
      bodyAfterProviders:
        ', a seconda dell’opzione che scegli. Gli acquisti e i diritti di accesso di Pomodoro Pro su iPhone e, a partire da iOS 1.25, l’attribuzione Apple Ads sono gestiti con',
      bodyAfterRevenueCat:
        '(vedi più avanti Acquisti e Attribuzione Apple Ads). Gli aggiornamenti del timer condiviso per iPhone e iPad vengono inviati dai nostri server Supabase tramite l’Apple Push Notification service. I responsabili del trattamento per la misurazione pubblicitaria usati su iPhone sono descritti in Misurazione pubblicitaria. I dati sono crittografati in transito e l’accesso è limitato in modo che ogni account possa leggere solo i propri dati.',
    },
    purchases: {
      title: 'Acquisti e abbonamenti (iPhone)',
      bodyBeforeRevenueCat:
        'A partire da iOS 1.17, Pomodoro Pro su iPhone è venduto tramite App Store come abbonamenti Mensile e Annuale a rinnovo automatico. Gli Apple Account idonei possono ricevere una breve prova gratuita introduttiva solo sul piano Annuale; il piano Mensile non prevede prova. A vita e Annuale limitato non sono più offerti per nuovi acquisti, ma i diritti di accesso A vita e Annuale limitato esistenti continuano a sbloccare Pro. StoreKit di Apple elabora i pagamenti dell’App Store e l’idoneità alla prova, e non riceviamo mai i dati della tua carta di pagamento. Per verificare lo stato dell’abbonamento, gestire i diritti di accesso, ripristinare acquisti precedenti e sincronizzare i diritti di acquisto idonei tra i dispositivi supportati per l’account con cui hai effettuato l’accesso, l’app condivide il tuo ID account con',
      bodyAfterRevenueCat:
        ', che conserva la cronologia degli acquisti e dei diritti di accesso (prodotti, date di acquisto e rinnovo, stato della prova o dell’abbonamento e sblocco A vita) collegata a quell’ID. Questo record di acquisto viene usato per concedere e ripristinare l’accesso Pro. Separatamente, quando la misurazione pubblicitaria è attiva su iPhone, possono essere inviati eventi di conversione relativi agli acquisti, come descritto in Misurazione pubblicitaria. A partire da iOS 1.25, RevenueCat riceve anche il token di attribuzione Apple Ads e conserva l’attribuzione della campagna risultante nello stesso record di acquisto, come descritto in Attribuzione Apple Ads. Nulla viene inviato a RevenueCat prima che tu acceda.',
    },
    focusProtection: {
      title: 'Protezione concentrazione (iPhone)',
      body: 'Protezione concentrazione usa i framework Tempo di utilizzo di Apple (inclusi Family Controls, Managed Settings e Device Activity) per bloccare le app, le categorie e i siti web che scegli mentre è in corso una sessione di concentrazione. Apple fornisce all’app solo token opachi per le tue scelte: non possiamo vedere quali app o siti web hai selezionato, come li usi né altre informazioni sull’utilizzo di Tempo di utilizzo. Le tue scelte restano su quell’iPhone, non vengono mai caricate né sincronizzate sui nostri server e non vengono inviate ai fornitori di analisi o di misurazione pubblicitaria. Non raccogliamo né vendiamo dati di Tempo di utilizzo. Puoi disattivare Protezione concentrazione nell’app in qualsiasi momento, oppure rimuovere l’accesso dell’app in Impostazioni → Tempo di utilizzo → App con accesso a Tempo di utilizzo.',
    },
    retention: {
      title: 'Conservazione, backup ed eliminazione',
      items: [
        'I tuoi dati sincronizzati vengono conservati finché esiste il tuo account.',
        'I token push del timer condiviso vengono rimossi quando esci dall’account su quel dispositivo, quando Apple li segnala come non più validi o dopo 60 giorni senza essere aggiornati. Il record del timer condiviso viene conservato finché esiste il tuo account e contiene solo l’ultima sessione.',
        'Elimina account cancella definitivamente il tuo account e tutti i dati sincronizzati dal nostro database attivo, revoca l’autorizzazione di Sign in with Apple dell’app se ne è memorizzata una, chiede a RevenueCat di eliminare il record di acquisto collegato al tuo account (inclusa l’eventuale attribuzione Apple Ads memorizzata con esso) e rimuove i dati di quell’account dal dispositivo su cui effettui l’eliminazione. Su iOS 1.17 puoi raggiungere Elimina account da Impostazioni → Account, oppure dal menu account nel paywall anche senza un abbonamento attivo. Le copie locali sugli altri tuoi dispositivi non possono più sincronizzarsi e restano lì finché non elimini l’app su quei dispositivi, oppure finché non le rimuovi dalla schermata di accesso quando te lo propone.',
        'Il nostro fornitore di database conserva backup giornalieri per 7 giorni. I dati eliminati possono restare in quei backup fino alla loro scadenza; i backup sono usati solo per il ripristino in caso di disastro. Possiamo inoltre conservare un backup settimanale crittografato fino a 90 giorni per lo stesso scopo.',
        'L’eliminazione dell’account non annulla un abbonamento App Store; gestiscilo o annullalo nelle impostazioni del tuo Apple Account. Apple conserva un proprio registro delle tue transazioni App Store.',
        'Uscire dall’account non elimina i tuoi dati sincronizzati; rimuove solo i token push del timer condiviso di quel dispositivo. Le modifiche non ancora sincronizzate restano sul dispositivo finché non accedi di nuovo con lo stesso account.',
        'I dati delle analisi del prodotto sono gestiti da TelemetryDeck secondo le sue pratiche di conservazione e non vengono usati per ripristinare la tua cronologia di concentrazione. I partner di misurazione pubblicitaria conservano i dati degli eventi secondo le proprie politiche.',
        'L’attribuzione Apple Ads (iPhone, a partire da iOS 1.25) viene conservata da RevenueCat insieme al record di acquisto collegato al tuo account per tutto il tempo in cui tale record esiste. Uscire dall’account non la rimuove. Quando elimini il tuo account, chiediamo a RevenueCat di eliminare definitivamente quel record, inclusa l’attribuzione; RevenueCat elabora le richieste di eliminazione in modo asincrono. Il token di attribuzione stesso scade 24 ore dopo che Apple lo ha generato.',
      ],
    },
    export: {
      title: 'Esportazione',
      body: 'Impostazioni → Account → Esporta i miei dati salva un file JSON con le tue sessioni, gli obiettivi giornalieri, le impostazioni sincronizzate e il profilo dell’account. I dati non ancora spostati in un account possono essere esportati anche dalla schermata di accesso. Il record temporaneo del timer condiviso e i token push non sono inclusi.',
    },
    analytics: {
      title: 'Analisi del prodotto',
      introBeforeLink: 'Utilizziamo',
      introAfterLink:
        ', un servizio di analisi attento alla privacy, per capire come viene usata l’app su Mac e iPhone (ad esempio: sessioni di concentrazione o di pausa avviate o completate, apertura della cronologia, modifiche alle impostazioni, esiti delle richieste di permesso per le notifiche, avanzamento nei passaggi dell’onboarding, eventi del paywall e del percorso di abbonamento e alcune diagnostiche relative a recensioni o migrazione). I segnali non includono testo libero, nomi, email, note delle sessioni né i contenuti della tua cronologia di concentrazione.',
      identifier:
        'TelemetryDeck identifica le installazioni con un identificatore con hash limitato al dispositivo e può allegare metadati del dispositivo non personali (come modello, versione del sistema operativo e impostazioni locali). Questi dati di analisi del prodotto sono usati per migliorare l’app, non vengono da noi collegati alla tua identità e sono separati dalla misurazione pubblicitaria descritta di seguito.',
      learnMore: 'Ulteriori informazioni:',
      faqLabel: 'FAQ sulla privacy di TelemetryDeck',
    },
    advertising: {
      title: 'Misurazione pubblicitaria (iPhone, a partire da iOS 1.17)',
      intro:
        'Pubblicizziamo Pomodoro su piattaforme come Google, Instagram e TikTok. L’app non mostra pubblicità. A partire da iOS 1.17, l’app per iPhone include Google Analytics for Firebase, il Meta SDK e il TikTok Events SDK, così possiamo misurare se le nostre pubblicità portano a installazioni, completamento dell’onboarding, visualizzazioni del paywall, prove e abbonamenti. Questi kit sono collegati solo all’app per iPhone, non a quella per Mac. L’attribuzione Apple Ads tramite RevenueCat, aggiunta in iOS 1.25, funziona in modo diverso ed è descritta più avanti in una sezione dedicata.',
      items: [
        {
          label: 'Per tutti (nessun tracciamento):',
          body: 'Quando il tracciamento non è autorizzato, le installazioni idonee al di fuori delle aree escluse indicate di seguito possono comunque usare Google Analytics for Firebase con i consensi pubblicitari negati. In questa modalità, gli eventi vengono usati per impostare i valori di conversione di SKAdNetwork di Apple, così Apple può comunicare alle reti pubblicitarie (incluse Meta e TikTok) un’attribuzione delle installazioni anonima e differita. Il TikTok Events SDK si avvia all’apertura dell’app in una modalità limitata con il tracciamento disattivato; i suoi eventi di installazione e di avvio restano sul dispositivo e vengono inviati a TikTok solo se in seguito consenti il tracciamento. In questa modalità Meta non riceve dati di misurazione. Questo percorso limitato di Google Analytics è una misurazione dell’app tramite il meccanismo di attribuzione di Apple, non un tracciamento tra app con l’identificatore per gli inserzionisti (IDFA).',
        },
        {
          label: 'Solo se consenti il tracciamento:',
          body: 'Dopo la tua prima sessione di Concentrazione o di Cronometro completata, l’app ti chiede l’autorizzazione App Tracking Transparency. Da iOS 17 a iOS 25, la richiesta ATT viene mostrata direttamente. Su iOS 26 o versioni successive, viene mostrata prima la schermata della fascia d’età dichiarata di Apple, e la richiesta ATT segue solo se condividi di avere almeno 18 anni. Se consenti il tracciamento, i momenti nell’app indicati di seguito possono essere inviati anche a Meta, TikTok e Google. I dati usati per il tracciamento quando lo consenti includono ID dispositivo (IDFA), interazione con il prodotto, posizione approssimativa e cronologia degli acquisti, insieme a identificatori del dispositivo limitati all’app (come l’identificatore per il fornitore) e informazioni di base sul dispositivo (come modello, versione del sistema operativo, lingua, fuso orario e indirizzo IP), così quei partner possono associarli alle interazioni con le nostre pubblicità. In questa versione non sono stati aggiunti nuovi tipi di dati. Puoi cambiare la tua scelta in seguito in Impostazioni di iOS → Privacy e sicurezza → Tracciamento. Ogni funzione dell’app funziona allo stesso modo qualunque sia la tua scelta. La personalizzazione degli annunci è sempre disattivata nella nostra configurazione di Firebase. A partire da iOS 1.25, consentire il tracciamento può anche rendere Dettagliata l’attribuzione Apple Ads, come descritto in Attribuzione Apple Ads.',
        },
        {
          label: 'I momenti nell’app:',
          body: 'I momenti che possono essere misurati includono apertura o attivazione dell’app, avanzamento e completamento dell’onboarding, visualizzazione del paywall, prima sessione di concentrazione completata e conversioni di prova gratuita, abbonamento o acquisto A vita (inclusi identificatore del prodotto, prezzo, valuta e identificatore della transazione App Store, se applicabile). Anche le diagnostiche del percorso di abbonamento possono essere registrate in Firebase quando quel fornitore è attivo.',
        },
        {
          label: 'Cosa non viene mai inviato:',
          body: 'Ai partner di misurazione pubblicitaria non vengono mai inviati: il tuo indirizzo email, il tuo nome, il tuo ID account Pomodoro, i contenuti della cronologia di concentrazione, i nomi dei tag, le note delle sessioni o le scelte di Protezione concentrazione. RevenueCat, che gestisce gli acquisti Pomodoro Pro, riceve il tuo ID account insieme al token di attribuzione Apple Ads, come descritto in Attribuzione Apple Ads.',
        },
        {
          label: 'Dove la misurazione è disattivata:',
          body: 'Meta e TikTok non ricevono dati da chi condivide un’età inferiore a 18 anni, da chi rifiuta la richiesta dell’età o la richiesta ATT, dalle installazioni da TestFlight o App Review e dagli account App Store dello Spazio economico europeo, del Regno Unito e della Svizzera. Per questi utenti, Google Analytics for Firebase funziona con tutti i consensi pubblicitari negati. L’attribuzione delle installazioni per tutti gli utenti può comunque avvenire tramite SKAdNetwork di Apple, che tutela la privacy: Apple invia alle reti pubblicitarie (incluse TikTok e Meta) postback di installazione aggregati e anonimizzati. Google Analytics for Firebase imposta i valori di conversione di SKAdNetwork. L’attribuzione Apple Ads Standard tramite RevenueCat non è limitata da queste esclusioni; vedi più avanti Attribuzione Apple Ads.',
        },
      ],
      learnMore: 'Ulteriori informazioni:',
      googleLinkLabel: 'Come Google utilizza le informazioni delle app che usano i suoi servizi',
      metaLinkLabel: 'Informativa sulla privacy di Meta',
      tiktokLinkLabel: 'Informativa sulla privacy di TikTok',
    },
    appleAdsAttribution: {
      title: 'Attribuzione Apple Ads (iPhone, a partire da iOS 1.25)',
      intro:
        'Pubblicizziamo Pomodoro anche con Apple Ads sull’App Store. A partire da iOS 1.25, l’app per iPhone usa RevenueCat, che gestisce già gli acquisti Pomodoro Pro, per sapere se un’installazione proviene da una delle nostre campagne Apple Ads, così possiamo vedere quali campagne portano a prove e abbonamenti. Per farlo usa il framework AdServices di Apple tramite l’SDK di RevenueCat (versione 5.98.0). L’app per Mac non usa l’attribuzione Apple Ads.',
      items: [
        {
          label: 'Cosa viene inviato e quando:',
          body: 'Dopo che hai effettuato l’accesso su iPhone, il framework AdServices di Apple genera sul tuo dispositivo un token di attribuzione valido per 24 ore. L’app invia questo token a RevenueCat insieme al tuo ID account Pomodoro, lo stesso identificatore che RevenueCat usa già per i tuoi acquisti. Come ogni richiesta dell’SDK di RevenueCat, anche questa richiesta include l’identificatore per il fornitore (IDFV) dell’app e informazioni di base sul dispositivo (come modello e versione del sistema operativo). Nulla viene inviato prima che tu acceda. Se hai già effettuato l’accesso quando aggiorni a iOS 1.25, il token viene inviato la prima volta che apri l’app aggiornata. Il token viene inviato al massimo una volta per ogni account su ogni installazione dell’app.',
        },
        {
          label: 'Cosa riceve RevenueCat da Apple:',
          body: 'RevenueCat usa il token per richiedere ad Apple il record di attribuzione. Se l’installazione proviene da una delle nostre campagne Apple Ads, RevenueCat memorizza i valori restituiti da Apple, come campagna, gruppo di annunci, parola chiave, annuncio e paese o area geografica della campagna, nel record cliente collegato al tuo account, così prove, abbonamenti e rinnovi possono essere attribuiti a quella campagna. Se l’installazione non proviene da Apple Ads, o Apple non riesce ad associarla, non viene registrata alcuna campagna.',
        },
        {
          label: 'Attribuzione Standard (non serve il permesso di tracciamento):',
          body: 'L’attribuzione Standard non richiede il permesso App Tracking Transparency (ATT). Viene usata qualunque sia la tua scelta sul tracciamento, anche quando rifiuti il tracciamento o non ti viene mai chiesto, e non è limitata dalle esclusioni per età, area geografica o TestFlight descritte in Misurazione pubblicitaria. Per un nuovo accesso, il token viene inviato subito dopo l’accesso, prima della domanda sul tracciamento che segue la tua prima sessione completata, quindi l’attribuzione è di solito Standard.',
        },
        {
          label: 'Attribuzione Dettagliata (solo se consenti il tracciamento):',
          body: 'L’attribuzione Dettagliata può includere anche la data e l’ora in cui hai toccato o visualizzato l’annuncio, quando Apple le fornisce. È possibile solo se il tracciamento è già consentito per l’app quando viene generato il token: ad esempio, se hai consentito il tracciamento nella richiesta ATT esistente descritta in Misurazione pubblicitaria prima dell’invio del token (anche in una versione precedente dell’app), oppure se lo consenti in seguito mentre per il tuo account non è ancora stato inviato alcun token perché un tentativo precedente non è andato a buon fine. Consentire il tracciamento non mostra alcuna richiesta aggiuntiva. L’app non chiede il tracciamento a chi condivide un’età inferiore a 18 anni, quindi per queste persone l’attribuzione Dettagliata può applicarsi solo se il tracciamento era già consentito per l’app prima che condividessero la loro età.',
        },
        {
          label: 'Cosa non viene usato:',
          body: 'L’attribuzione Apple Ads non usa l’identificatore per gli inserzionisti (IDFA) e non aggiunge alcun nuovo permesso. Non invia il tuo indirizzo email, il tuo nome, la cronologia di concentrazione, i nomi dei tag, le note delle sessioni né le scelte di Protezione concentrazione.',
        },
        {
          label: 'Conservazione ed eliminazione:',
          body: 'RevenueCat conserva l’attribuzione insieme al record di acquisto collegato al tuo account per tutto il tempo in cui tale record esiste. Quando elimini il tuo account, chiediamo a RevenueCat di eliminare definitivamente quel record, inclusa l’attribuzione. Apple gestisce i propri dati Apple Ads secondo la propria informativa sulla privacy.',
        },
      ],
      learnMore: 'Ulteriori informazioni:',
      revenueCatLinkLabel: 'Informativa sulla privacy di RevenueCat',
      appleLinkLabel: 'Pubblicità e privacy di Apple',
    },
    appStoreUpdates: {
      title: 'Aggiornamenti dall’App Store',
      body: 'Se usi “Controlla aggiornamenti” in Impostazioni, l’app può contattare Apple per verificare se sull’App Store è disponibile una versione più recente.',
    },
    launchAtLogin: {
      title: 'Apri al login (Mac)',
      body: 'Se attivi Apri al login in Impostazioni su Mac, l’app usa le API di sistema di macOS per registrarsi come elemento di login. Questa preferenza è sotto il tuo controllo e può essere disattivata in qualsiasi momento.',
    },
    notifications: {
      title: 'Notifiche e Attività live (iPhone e iPad)',
      body: 'Su iPhone e iPad, notifiche locali e Attività live facoltative ti aiutano a vedere quando termina una sessione o a mantenere visibile una sessione attiva sulla schermata di blocco e nella Dynamic Island. A partire da iOS 1.17, l’app può anche programmare un promemoria locale prima della fine di una prova gratuita idonea; gli avvisi di fine sessione e i promemoria della prova sono notifiche locali, non messaggi push dai nostri server. Il permesso viene richiesto quando scegli di attivare le funzioni correlate. A partire da iOS 1.21, quando hai effettuato l’accesso su più di un iPhone o iPad, i nostri server inviano push silenziosi in background e aggiornamenti delle Attività live tramite l’Apple Push Notification service, così una sessione avviata, messa in pausa o interrotta su un dispositivo si riflette sugli altri. Questi push contengono solo informazioni sul timer (fase, ore di inizio e fine, tempo in pausa e numero di sessioni e tempo di concentrazione di oggi), non la tua email, i nomi dei tag o le note delle sessioni. La consegna è gestita da Apple e non è garantita. Puoi disattivare le Attività live per l’app nelle Impostazioni di iOS.',
    },
    whatWeDoNotDo: {
      title: 'Cosa non facciamo',
      items: [
        'Nessuna pubblicità mostrata nell’app',
        'Nessuna vendita di informazioni personali',
        'Nessuna condivisione della tua email, del tuo ID account, della cronologia di concentrazione, dei nomi dei tag, delle note delle sessioni o delle scelte di Protezione concentrazione con piattaforme pubblicitarie',
        'Nessun accesso a contatti, foto, posizione precisa, fotocamera o microfono a fini di analisi',
        'Nessuna raccolta o caricamento di dettagli sull’utilizzo di Tempo di utilizzo oltre ai token opachi che Apple fornisce per Protezione concentrazione sul tuo dispositivo',
      ],
    },
    children: {
      title: 'Bambini',
      body: `${PULSE_APP_NAME} non raccoglie consapevolmente informazioni personali dai bambini oltre a quanto serve a un account per la sincronizzazione, come descritto sopra. I segnali di analisi del prodotto sono anonimi e non includono contenuti personali. A partire da iOS 1.17, chi condivide un’età inferiore a 18 anni tramite la schermata della fascia d’età dichiarata di Apple non viene mai misurato a fini pubblicitari da Meta, TikTok o Google, e su iOS 26 o versioni successive la richiesta App Tracking Transparency viene mostrata solo a chi condivide di avere almeno 18 anni. A partire da iOS 1.25, l’attribuzione Apple Ads Standard, che non richiede il permesso di tracciamento, si applica a ogni utente iPhone che ha effettuato l’accesso, incluse le persone sotto i 18 anni. Poiché l’app non chiede il tracciamento a chi condivide un’età inferiore a 18 anni, per queste persone l’attribuzione Dettagliata si applica solo se il tracciamento era già consentito per l’app prima che condividessero la loro età.`,
    },
    privacyRights: {
      title: 'I tuoi diritti sulla privacy (inclusi GDPR e KVKK)',
      intro:
        'A seconda di dove vivi, potresti avere diritti ai sensi del Regolamento generale sulla protezione dei dati dell’UE e del Regno Unito (GDPR), della legge turca sulla protezione dei dati personali (KVKK) e di leggi simili. Nei limiti della legge applicabile, questi possono includere il diritto di:',
      items: [
        'Richiedere l’accesso ai dati personali che conserviamo sul tuo account',
        'Richiedere la rettifica di dati personali inesatti',
        'Esportare i tuoi dati dall’app (Impostazioni → Account → Esporta i miei dati)',
        'Eliminare il tuo account e i dati sincronizzati (Impostazioni → Account → Elimina account, oppure il menu account del paywall su iPhone), o chiederci di aiutarti con l’eliminazione',
        'Opporti a determinati trattamenti o limitarli, laddove la legge preveda tale diritto',
        'Presentare un reclamo all’autorità locale per la protezione dei dati',
      ],
      closing:
        'I dati dell’account e di sincronizzazione sono archiviati nell’Unione europea presso il nostro responsabile del trattamento Supabase. Per esercitare questi diritti, usa i controlli nell’app dove disponibili oppure contattaci all’indirizzo email indicato di seguito. Rispondiamo alle richieste verificate come previsto dalla legge applicabile. Non vendiamo dati personali.',
    },
    changes: {
      title: 'Modifiche',
      body: 'Se questa informativa cambia, la versione aggiornata verrà pubblicata a questo URL con una nuova data di “Ultimo aggiornamento”.',
    },
    contact: {
      title: 'Contatti',
      body: 'Domande su questa informativa o sui diritti sulla privacy:',
    },
  },
}
