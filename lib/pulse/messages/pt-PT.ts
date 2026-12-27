import { PULSE_APP_NAME } from '../../constants'
import type { PulseMessages } from './types'

export const ptPTMessages: PulseMessages = {
  languageLabel: 'Idioma da página',
  video: {
    ariaLabel: `Apresentação do produto ${PULSE_APP_NAME}`,
    playLabel: 'Reproduzir apresentação',
    unsupported: 'O seu navegador não suporta vídeo incorporado.',
  },
  landing: {
    metaTitle: `${PULSE_APP_NAME} — Temporizador de foco para iPhone e Mac`,
    metaDescription: `O ${PULSE_APP_NAME} é um temporizador Pomodoro tranquilo para iPhone e Mac, com histórico de foco, Objetivos diários, início de sessão com a Apple e o Google e sincronização com prioridade offline entre os seus dispositivos.`,
    heroImageAlt: `Temporizador de foco do ${PULSE_APP_NAME} e vista geral do histórico semanal`,
    backToProjects: 'Voltar aos projetos',
    availableOnAppStore: 'Disponível na App Store',
    availabilityLine: 'iOS 17+ · macOS 14.6+',
    eyebrow: 'Temporizador de foco para iPhone e Mac',
    tagline: 'Um temporizador Pomodoro suave que o ajuda a concentrar-se — no iPhone e na barra de menus do Mac.',
    description:
      'Inicie uma sessão de Foco, faça uma pausa e mantenha o seu histórico consigo. Inicie sessão com a Apple ou o Google para que os Objetivos diários, o histórico de foco e as preferências sincronizadas acompanhem a sua conta no iPhone e no Mac — enquanto o temporizador continua a funcionar offline.',
    downloadCta: 'Transferir na App Store',
    watchDemo: 'Ver em ação',
    supportCta: 'Suporte',
    stats: {
      platformLabel: 'Plataformas',
      platformValue: 'iPhone e Mac',
      languagesLabel: 'Idiomas',
      languagesValue: '13 idiomas',
      dataLabel: 'Sincronização',
      dataValue: 'Prioridade offline',
      builtWithLabel: 'Criado com',
      builtWithValue: 'SwiftUI + AppKit',
    },
    demo: {
      eyebrow: 'Uma forma mais tranquila de se concentrar',
      title: 'O temporizador está lá quando precisa dele — e desaparece quando não precisa.',
      description: `No Mac, abra o ${PULSE_APP_NAME} a partir da barra de menus, escolha uma sessão e feche o painel. No iPhone, inicie o Foco a partir do ecrã principal e continue com as Atividades em direto nos dispositivos compatíveis. O temporizador continua a contar enquanto trabalha.`,
      caption:
        'Temporizadores de foco e de pausa, Objetivos diários, histórico de foco, acompanhamento de séries, localização em 13 idiomas e alertas de conclusão opcionais.',
    },
    rhythm: {
      eyebrow: 'Um ritmo controlado por si',
      title: 'Concentre-se, pare, recupere, repita.',
      description: `O ${PULSE_APP_NAME} sugere o passo seguinte, mas nunca inicia uma sessão por si. Todas as durações podem ser ajustadas ao seu dia.`,
    },
    featureShowcases: [
      {
        title: 'Foco',
        badge: '1–120 min',
        description:
          'A contagem decrescente decorre discretamente enquanto trabalha. Pause, reponha ou salte — o controlo é seu, no iPhone e no Mac.',
        imageFile: 'focus-running.png',
        alt: `Sessão de foco do ${PULSE_APP_NAME} em curso, com controlos de pausa e contagem decrescente`,
      },
      {
        title: 'Barra de menus',
        badge: 'Mac',
        description:
          'No Mac, mostre ou oculte o tempo restante na barra de menus. O item de estado de largura fixa mantém-se no lugar sem deslocar o painel, até 120:00.',
        imageFile: 'menubar.png',
        alt: `Contagem decrescente do ${PULSE_APP_NAME} apresentada na barra de menus do macOS`,
      },
      {
        title: 'Personalização',
        badge: 'As suas regras',
        description:
          'Durações flexíveis, Objetivos diários, sons e animações de conclusão, interface em 13 idiomas e preferências de aspeto.',
        imageFile: 'settings.png',
        alt: `Definições do ${PULSE_APP_NAME} para durações, alertas de conclusão, idioma e objetivos`,
      },
    ],
    history: {
      eyebrow: 'Progresso sem pressão',
      title: 'Veja o trabalho a acumular-se.',
      description:
        'Abra o histórico de foco para rever totais e séries. Com sessão iniciada, o histórico pode ser sincronizado entre o iPhone e o Mac, para que o seu progresso o acompanhe.',
      items: ['Tempo total de foco', 'Número de sessões concluídas', 'Série atual', 'Melhor série', 'Objetivos diários'],
      imageAlt: `Histórico semanal de foco do ${PULSE_APP_NAME} com número de sessões, horas de foco e série`,
    },
    feedback: {
      eyebrow: 'Feedback discreto, à sua maneira',
      title: 'Torne cada conclusão gratificante.',
      description: `Escolha entre seis sons de conclusão tranquilos e seis celebrações com animais, ou desative qualquer um deles. O ${PULSE_APP_NAME} mostra a mensagem certa quando termina uma sessão de Foco, Pausa curta ou Pausa longa.`,
      items: [
        'Título e subtítulo de conclusão adaptados à sessão',
        'Interface em 13 idiomas, com o idioma do sistema por predefinição',
        'Preferências de idioma e aspeto em cada dispositivo',
        'Notificações e Atividades em direto opcionais no iPhone',
      ],
      settingsImageAlt: `Definições do ${PULSE_APP_NAME} para durações, idioma, sons de conclusão e objetivos`,
      celebrationImageAlt: `Animação de celebração com coelho do ${PULSE_APP_NAME} quando uma sessão termina`,
      soundNames: ['Pássaros da floresta', 'Carrilhão de cristal', 'Marimba suave', 'Gotas de chuva', 'Sino suave', 'Gongo zen'],
      animalNames: ['Macaco', 'Coala', 'Gato', 'Raposa', 'Panda', 'Coelho'],
    },
    native: {
      eyebrow: 'Nativo de raiz',
      title: 'Feito para se sentir em casa nos dispositivos Apple.',
      description: `SwiftUI, AppKit e as convenções do sistema tornam o ${PULSE_APP_NAME} rápido e familiar — com etiquetas do VoiceOver e suporte para Reduzir movimento em toda a app.`,
      features: [
        {
          title: 'Barra de menus do Mac e ecrã principal do iPhone',
          description: 'Um companheiro discreto na barra de menus do Mac e um ecrã principal centrado no foco no iPhone.',
        },
        {
          title: 'Sempre preciso',
          description:
            'As sessões mantêm-se corretas após repouso, reativação e reinícios da app, e o histórico é registado no momento real de fim.',
        },
        {
          title: 'Sincronização com prioridade offline',
          description:
            'Continue a concentrar-se sem ligação. Quando voltar a estar online, as alterações feitas com sessão iniciada são sincronizadas com a sua conta.',
        },
        {
          title: 'Fala o seu idioma',
          description:
            'Interface completa em inglês, turco, alemão, japonês, coreano, chinês simplificado, chinês tradicional, espanhol, português (Portugal), italiano, polaco, tailandês e vietnamita, com o idioma do sistema por predefinição e possibilidade de o alterar manualmente nas Definições.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Privado de raiz',
      title: 'O seu foco é só seu.',
      description: `O ${PULSE_APP_NAME} utiliza uma conta para que o histórico possa ser sincronizado entre os seus dispositivos. Guardamos apenas o que a sincronização exige, nunca vendemos os seus dados e mantemos a análise do produto separada do seu histórico de foco.`,
      items: [
        'Início de sessão com a Apple ou o Google',
        'Foco com prioridade offline em cada dispositivo',
        'Sincronização na nuvem do histórico e das preferências sincronizadas',
        'Sem anúncios na app',
        'Apague a sua conta a qualquer momento nas Definições ou no menu do ecrã de assinatura do iPhone',
      ],
    },
    closing: {
      title: 'Crie espaço para o trabalho concentrado.',
      description: `Obtenha o ${PULSE_APP_NAME} na App Store para iPhone e Mac, ou leia a política de privacidade e a página de suporte se precisar de ajuda.`,
      getSupport: 'Obter suporte',
      privacy: 'Privacidade',
    },
  },
  support: {
    metaTitle: `Suporte do ${PULSE_APP_NAME}`,
    metaDescription: `Suporte e perguntas frequentes do ${PULSE_APP_NAME} para iPhone e Mac, com informações sobre a assinatura Pomodoro Pro do iOS 1.17, a avaliação gratuita, o restauro de compras, a Proteção de foco, o início de sessão, a sincronização e a eliminação da conta.`,
    title: `Suporte do ${PULSE_APP_NAME}`,
    intro: `O ${PULSE_APP_NAME} é um temporizador Pomodoro tranquilo para iPhone e Mac. Inicie sessão com a Apple ou o Google para sincronizar o histórico de foco entre os seus dispositivos. A partir do iOS 1.17, é necessária uma assinatura Pomodoro Pro ativa, uma avaliação gratuita elegível ou um acesso Vitalício comprado anteriormente para utilizar a app principal do iPhone. A app para Mac mantém o modelo de acesso existente e não exige assinatura.`,
    gettingStarted: {
      title: 'Primeiros passos',
      items: [
        {
          question: 'Como inicio, pauso, retomo ou concluo uma sessão de Foco?',
          answer:
            'No Mac, clique no ícone da app na barra de menus, escolha Foco, Pausa curta ou Pausa longa e prima Iniciar. No iPhone, abra a app, escolha uma sessão e toque em Iniciar. Pause e retome a partir dos controlos da sessão em curso. Quando a contagem decrescente termina, a sessão é concluída automaticamente; também pode parar ou saltar a partir dos controlos. Pode sair da app enquanto o temporizador está a decorrer. No iOS 1.17 ou posterior, precisa de um acesso Pro ativo para que o temporizador principal fique disponível.',
        },
        {
          question: 'Como funcionam os temporizadores de Foco e de pausa?',
          answer:
            'O Foco destina-se ao trabalho profundo. A Pausa curta e a Pausa longa são sessões de descanso. A app pode sugerir o passo seguinte quando termina, mas nunca inicia automaticamente a próxima sessão por si. Abra as Definições para ajustar a duração do Foco, da Pausa curta e da Pausa longa, ou escolha um ritmo predefinido e afine os minutos.',
        },
        {
          question: 'Como funcionam as etiquetas e as etiquetas personalizadas?',
          answer:
            'Pode identificar as sessões com etiquetas incorporadas ou criar etiquetas personalizadas com os seus próprios nomes e cores. A etiqueta escolhida é guardada com a sessão e pode ser sincronizada com a sua conta. No iPhone, as etiquetas estão disponíveis com um acesso Pomodoro Pro ativo.',
        },
        {
          question: 'Como funcionam os Objetivos diários e as séries?',
          answer:
            'Nas Definições, defina quantas sessões de Foco pretende fazer por dia. O progresso aparece no ecrã principal e no histórico de foco. As séries contam os dias consecutivos com sessões de Foco concluídas quando tem sessão iniciada.',
        },
        {
          question: 'Como vejo as estatísticas de produtividade e o histórico de sessões?',
          answer:
            'Abra o histórico de foco (ecrã Resumo) para rever totais, séries, progresso semanal, sessões anteriores, Estatísticas de etiquetas e filtros. No iPhone, estas vistas exigem um acesso Pomodoro Pro ativo.',
        },
        {
          question: 'Como altero o idioma e o aspeto?',
          answer:
            'Nas Definições, escolha o Idioma (Sistema ou um idioma suportado) e o Aspeto (Sistema, Claro ou Escuro). Estas preferências ficam em cada dispositivo e não são sincronizadas. Os idiomas suportados são inglês, turco, alemão, japonês, coreano, chinês simplificado, chinês tradicional, espanhol, português (Portugal), italiano, polaco, tailandês e vietnamita.',
        },
      ],
    },
    accounts: {
      title: 'Contas',
      items: [
        {
          question: 'Porque é necessário iniciar sessão?',
          answer:
            'Uma conta permite que o histórico de foco, os Objetivos diários e as preferências sincronizadas o acompanhem no iPhone e no Mac. As novas instalações pedem-lhe que inicie sessão antes de utilizar o temporizador. Os dispositivos atualizados a partir de versões anteriores podem manter o histórico local utilizável até iniciar sessão. As compras do Pomodoro Pro no iPhone ficam associadas à conta com sessão iniciada.',
        },
        {
          question: 'Como inicio sessão com a Apple ou o Google?',
          answer:
            'No ecrã de início de sessão, escolha Continuar com a Apple ou Continuar com o Google e conclua o processo do fornecedor. A Apple pode oferecer a opção Hide My Email (Ocultar o meu e-mail).',
        },
        {
          question: 'Como termino sessão?',
          answer:
            'Abra Definições → Conta → Terminar sessão. Se algumas alterações ainda não tiverem sido sincronizadas, a app pode pedir-lhe que sincronize primeiro ou que termine sessão mesmo assim. No ecrã de assinatura do iOS 1.17, abra o menu da conta no canto superior direito e escolha Terminar sessão. Terminar sessão não apaga a sua conta.',
        },
        {
          question: 'Como volto a iniciar sessão?',
          answer:
            'Utilize o mesmo método (Apple ou Google) no ecrã de início de sessão. O seu histórico na nuvem é restaurado para essa conta no dispositivo.',
        },
        {
          question: 'O que acontece se utilizar uma conta diferente?',
          answer:
            'Cada conta tem o seu próprio histórico. Iniciar sessão noutra conta não junta históricos não relacionados. Pondere bem antes de confirmar a associação do histórico num dispositivo que já tenha sessões locais.',
        },
        {
          question: 'Posso associar a Apple e o Google à mesma conta?',
          answer:
            'Sim. Em Definições → Conta, pode associar o outro método de início de sessão, desde que este ainda não esteja a ser utilizado por outra conta.',
        },
      ],
    },
    cloudSync: {
      title: 'Sincronização na nuvem',
      items: [
        {
          question: 'O que é sincronizado entre dispositivos?',
          answer:
            'O histórico de sessões de foco e de pausa (com a etiqueta escolhida e eventuais notas da sessão), as etiquetas que cria, os registos de Objetivo diário, os dados da conta relacionados com as séries e as preferências sincronizadas, como a duração das sessões, o objetivo diário, o som, as animações, o som de conclusão e o animal de celebração.',
        },
        {
          question: 'O que acontece sem ligação à Internet?',
          answer:
            'Depois de iniciar sessão, pode continuar a utilizar o temporizador offline. As novas sessões e alterações ficam no dispositivo até haver ligação disponível. No iPhone, um acesso Pro já verificado pode continuar a funcionar offline até ao fim do período de acesso guardado em cache.',
        },
        {
          question: 'O que acontece quando volto a estar online?',
          answer:
            'A app sincroniza as alterações pendentes com a sua conta. A sincronização privilegia o funcionamento offline e tem consistência eventual. Não se trata de colaboração instantânea em tempo real.',
        },
        {
          question: 'Como utilizo a mesma conta no iPhone e no Mac?',
          answer:
            'Instale a app em ambos os dispositivos e inicie sessão com a mesma conta Apple ou Google. Depois de o restauro terminar, o histórico de foco pode aparecer nos dois. Uma compra do Pomodoro Pro no iPhone desbloqueia o Pro para essa conta com sessão iniciada em todos os dispositivos que suportam funcionalidades Pro.',
        },
        {
          question: 'E se faltar histórico?',
          answer:
            'Confirme que tem sessão iniciada na mesma conta, aguarde que o restauro/sincronização termine e volte a verificar o histórico de foco. Se tiver iniciado sessão noutra conta, essa conta mostrará o seu próprio histórico.',
        },
      ],
    },
    migration: {
      title: 'Atualizar a partir de uma versão anterior',
      items: [
        {
          question: 'O que acontece ao meu histórico local existente?',
          answer:
            'O histórico local existente não é apagado sem aviso. Depois de iniciar sessão, a app pergunta-lhe antes de adicionar esse histórico à sua conta. Quando atualiza para o iOS 1.17, o seu histórico de sessões, as etiquetas e as preferências são preservados, embora passe a ser necessária uma assinatura ativa no iPhone.',
        },
        {
          question: 'Como devo associar o meu histórico?',
          answer:
            'Inicie sessão na conta que deve ficar com o histórico, reveja o ecrã Adicione o seu histórico e escolha Adicionar a esta conta. Utilize outra conta se a conta apresentada não for a correta. Mais tarde, não é possível mover as sessões para outra conta.',
        },
        {
          question: 'E se as definições do dispositivo e da conta forem diferentes?',
          answer:
            'A app pode perguntar se pretende manter as definições deste dispositivo ou utilizar as definições da conta. O idioma, o aspeto, as preferências de notificações e as escolhas da Proteção de foco ficam locais em cada dispositivo.',
        },
      ],
    },
    notifications: {
      title: 'Notificações e Atividades em direto',
      items: [
        {
          question: 'Como ativo as notificações no iPhone?',
          answer:
            'Abra Definições → Notificações e escolha Ativar, ou abra as Definições do sistema se a permissão tiver sido recusada anteriormente. Os alertas de fim de sessão precisam de permissão de notificações. Durante a explicação da avaliação gratuita do iOS 1.17, a app também pode pedir permissão de notificações para o poder lembrar antes de a avaliação gratuita terminar.',
        },
        {
          question: 'Como funcionam as Atividades em direto?',
          answer:
            'Nos iPhone compatíveis, uma Atividade em direto opcional pode mostrar uma sessão ativa no ecrã bloqueado e na Dynamic Island. Pode ativar ou desativar as Atividades em direto nas Definições. As Atividades em direto não utilizam notificações push dos nossos servidores.',
        },
        {
          question: 'E se as notificações estiverem desativadas?',
          answer:
            'Sem permissão de notificações, os alertas de fim de sessão e o lembrete da avaliação gratuita não podem aparecer. Utilize Definições → Notificações → Abrir Definições para os ativar nas Definições do iOS.',
        },
      ],
    },
    pomodoroPro: {
      title: 'Pomodoro Pro e assinaturas',
      items: [
        {
          question: 'Preciso de uma assinatura no iPhone?',
          answer:
            'A partir do iOS 1.17, sim. É necessária uma assinatura Mensal ou Anual ativa, uma avaliação gratuita elegível ativa ou um acesso Vitalício comprado anteriormente para aceder à app principal do iPhone. Os utilizadores gratuitos existentes têm de adquirir uma assinatura para continuar no iPhone. O seu histórico de sessões, as etiquetas e as preferências existentes são preservados. No iOS 1.17, o Pomodoro Pro não é uma atualização opcional.',
        },
        {
          question: 'A app para Mac exige assinatura?',
          answer:
            'Não. A app para Mac mantém o modelo de acesso existente e não exige o Pomodoro Pro. O início de sessão e a sincronização continuam a funcionar da mesma forma. A Proteção de foco e outras funcionalidades exclusivas do iPhone continuam disponíveis apenas no iPhone com um acesso Pro ativo.',
        },
        {
          question: 'Que planos de assinatura estão disponíveis?',
          answer:
            'No iPhone, o Pomodoro Pro é oferecido em assinaturas Mensal e Anual com renovação automática através da App Store. O plano Mensal não tem avaliação gratuita introdutória. O plano Anual pode incluir uma avaliação gratuita introdutória de 3 dias para Contas Apple elegíveis. Os preços atuais são apresentados na app e dependem da sua loja da App Store. Os planos Vitalício e Anual limitado já não estão disponíveis para novas compras.',
        },
        {
          question: 'Quem tem direito à avaliação gratuita do plano Anual?',
          answer:
            'A elegibilidade para a avaliação é determinada pelo sistema de assinaturas da Apple para a sua Conta Apple. O ecrã de assinatura só mostra uma avaliação gratuita quando o StoreKit confirma que é elegível, e a duração da avaliação é apresentada no ecrã de assinatura e na folha de compra da App Store antes de confirmar. Nem todas as novas contas Pomodoro recebem uma avaliação gratuita. Se não for elegível, é apresentado o preço normal do plano Anual.',
        },
        {
          question: 'O que acontece aos assinantes existentes e a quem comprou o plano Vitalício?',
          answer:
            'Os assinantes existentes mantêm o acesso válido da sua assinatura. Ao abrigo da transição de preços aprovada, os assinantes existentes mantêm o preço de renovação atual. Os utilizadores que compraram anteriormente o plano Vitalício mantêm o acesso permanente e podem restaurá-lo. Os assinantes existentes do plano Anual limitado mantêm os direitos válidos da sua assinatura. Os planos Vitalício e Anual limitado já não podem ser comprados por novos clientes.',
        },
        {
          question: 'Onde inicio uma assinatura ou vejo o meu plano?',
          answer:
            'No iPhone, conclua o início de sessão e a configuração inicial, se lhe for pedido. As contas elegíveis veem uma explicação da avaliação gratuita e, depois, o ecrã de assinatura com o plano Anual pré-selecionado. Após a compra, abra Definições → Pomodoro Pro para rever o seu plano. O Pro fica associado à conta com sessão iniciada.',
        },
        {
          question: 'Como restauro as compras?',
          answer:
            'No ecrã de assinatura do iOS 1.17, toque em Restaurar compras perto da parte inferior (em Problemas com a compra?) e confirme. Depois de ter acesso, também pode restaurar em Definições → Pomodoro Pro. Utilize a mesma Conta Apple com que fez a compra, mantenha a ligação à Internet e mantenha a sessão iniciada na sua conta Pomodoro. Reinstalar a app não repõe a elegibilidade para ofertas introdutórias.',
        },
      ],
    },
    purchases: {
      title: 'Gerir assinaturas e compras',
      items: [
        {
          question: 'Como inicio uma avaliação gratuita elegível do plano Anual?',
          answer:
            'Inicie sessão no iPhone, conclua a configuração inicial, reveja a explicação da avaliação gratuita se for apresentada, selecione Anual no ecrã de assinatura quando este oferecer uma avaliação gratuita e confirme na folha de compra da App Store. A Apple só inicia a avaliação se a sua Conta Apple for elegível. Cancele pelo menos 24 horas antes do fim da avaliação se não quiser que esta seja renovada como assinatura Anual paga.',
        },
        {
          question: 'Como giro ou cancelo uma assinatura?',
          answer:
            'As assinaturas são cobradas pela Apple. No iPhone, abra o menu da conta no ecrã de assinatura (canto superior direito) → Gerir assinatura, ou aceda a Definições → Pomodoro Pro → Gerir assinatura, ou abra Definições do iOS → [o seu nome] → Assinaturas e selecione Pomodoro. Cancele pelo menos 24 horas antes da renovação ou antes do fim de uma avaliação gratuita. O cancelamento nem sempre termina o acesso de imediato; mantém o acesso até ao fim do período de avaliação ou pago restante, de acordo com os termos de assinatura da Apple. Guia oficial da Apple: https://support.apple.com/en-us/118428',
        },
        {
          question: 'Como peço um reembolso?',
          answer:
            'Os pedidos de reembolso da App Store são tratados pela Apple, e não pelo Pomodoro. Visite https://reportaproblem.apple.com/, inicie sessão com a Conta Apple utilizada na compra, encontre a transação e envie um pedido de reembolso. A aprovação do reembolso é decidida pela Apple e não é garantida.',
        },
        {
          question: 'Porque vejo o ecrã de assinatura se já paguei?',
          answer:
            'Confirme que tem sessão iniciada na conta Pomodoro que deve ter o Pro e que o dispositivo está a utilizar a Conta Apple que comprou a assinatura ou o desbloqueio Vitalício. Toque em Restaurar compras no ecrã de assinatura, aguarde pela ligação e tente novamente. Se o pagamento estiver pendente (por exemplo, com Pedir para Comprar), o Pro é desbloqueado após a aprovação. Para problemas de pagamento numa assinatura ativa, atualize o método de pagamento nas definições da App Store.',
        },
        {
          question: 'E se Restaurar compras não encontrar a minha compra do plano Vitalício?',
          answer:
            'O plano Vitalício era uma compra única na App Store e já não está à venda, mas quem o comprou mantém o acesso. Inicie sessão no Pomodoro, utilize a mesma Conta Apple com que comprou o plano Vitalício, toque em Restaurar compras no ecrã de assinatura com ligação à Internet e aguarde a confirmação. Se tiver sessão iniciada na App Store com a Conta Apple errada, mude de conta nas Definições do iOS e restaure novamente.',
        },
        {
          question: 'Apagar a app ou a minha conta Pomodoro cancela a assinatura?',
          answer:
            'Não. Apagar a app ou apagar a sua conta Pomodoro não cancela uma assinatura da App Store. Cancele a assinatura separadamente nas definições de assinaturas da Apple. Da mesma forma, cancelar uma assinatura não apaga a sua conta Pomodoro nem o histórico de foco.',
        },
      ],
    },
    focusProtection: {
      title: 'Proteção de foco',
      items: [
        {
          question: 'O que é a Proteção de foco?',
          answer:
            'A Proteção de foco é uma funcionalidade do iPhone disponível com um acesso Pomodoro Pro ativo. Utiliza as APIs do Tempo de ecrã da Apple para bloquear as apps, categorias ou sites que escolher enquanto decorre uma sessão de Foco. As pausas nunca são bloqueadas. Quando a sessão termina, as apps bloqueadas são desbloqueadas automaticamente. As suas escolhas de bloqueio ficam nesse iPhone e não são enviadas nem sincronizadas.',
        },
        {
          question: 'Como a configuro?',
          answer:
            'Com o Pro ativo, abra Definições → Proteção de foco. Permita o acesso ao Tempo de ecrã quando lhe for pedido, escolha o que pretende bloquear e ative a Proteção de foco. Inicie uma sessão de Foco para aplicar os bloqueios.',
        },
        {
          question: 'Como a desativo ou desbloqueio apps?',
          answer:
            'Abra Proteção de foco nas Definições e desative a funcionalidade, ou utilize as opções de desbloqueio no ecrã de proteção após uma sessão. Para remover totalmente o acesso da app ao Tempo de ecrã, aceda a Definições do iOS → Tempo de ecrã → Apps com acesso ao Tempo de ecrã.',
        },
        {
          question: 'E se a Proteção de foco não funcionar?',
          answer:
            'Confirme que o Pro está ativo, que o acesso ao Tempo de ecrã está permitido e que selecionou apps ou categorias para bloquear. A Proteção de foco só se aplica durante as sessões de Foco, e não nas pausas. Se o acesso tiver sido revogado nas Definições do sistema, abra a app e volte a permitir o acesso. Reiniciar o iPhone pode ajudar após uma alteração de permissões.',
        },
      ],
    },
    accountPrivacy: {
      title: 'Conta e privacidade',
      items: [
        {
          question: 'Como apago a minha conta se não tiver uma assinatura?',
          answer:
            'No ecrã de assinatura do iOS 1.17, abra o menu da conta no canto superior direito, escolha Apagar conta e confirme. Não precisa de uma assinatura ativa para aceder a este menu. Depois de ter acesso à app, também pode utilizar Definições → Conta → Apagar conta. A eliminação exige ligação à rede e não pode ser anulada.',
        },
        {
          question: 'O que é afetado pela eliminação da conta?',
          answer:
            'Os dados sincronizados na nuvem dessa conta são removidos, a autorização do Sign in with Apple é revogada quando está guardada, é pedido ao nosso fornecedor de compras que apague o registo de compras associado à sua conta (bem como qualquer atribuição do Apple Ads guardada com ele) e os dados da conta são removidos do dispositivo onde a apaga. As cópias locais noutros dispositivos deixam de poder ser sincronizadas; remova a app ou apague-as nesses dispositivos, se necessário. As cópias de segurança do fornecedor podem conservar dados apagados durante um período de recuperação limitado. A Apple mantém os seus próprios registos de transações da App Store. Apagar a sua conta Pomodoro não cancela uma assinatura da App Store.',
        },
        {
          question: 'Como exporto os meus dados?',
          answer:
            'Definições → Conta → Exportar os meus dados guarda um ficheiro JSON com as sessões, os objetivos diários definidos, as definições sincronizadas e o perfil da conta. Os dados locais ainda não associados a uma conta também podem ser exportados a partir do ecrã de início de sessão. A confirmação de eliminação da conta também pode oferecer uma exportação antes da eliminação.',
        },
        {
          question: 'Onde está a Política de Privacidade?',
          answer:
            'Abra a Política de Privacidade a partir do site do produto ou da ligação Privacidade no ecrã de assinatura, ou utilize a ligação de privacidade nas páginas de produto deste site.',
        },
      ],
    },
    requirements: {
      title: 'Requisitos',
      body: 'iPhone: iOS 17 ou posterior. Mac: macOS 14.6 ou posterior. A partir do iOS 1.17, o Pomodoro Pro (Mensal, Anual, avaliação elegível ou Vitalício anterior) é necessário para utilizar a app principal do iPhone. A Proteção de foco está disponível no iPhone com o Pro. A app para Mac não exige assinatura.',
    },
    contact: {
      title: 'Contacto',
      body: 'Para ajuda, comentários ou relatórios de erros:',
    },
    privacyPolicyLink: 'Política de Privacidade',
  },
  privacy: {
    metaTitle: `Política de Privacidade do ${PULSE_APP_NAME}`,
    metaDescription: `Política de privacidade do ${PULSE_APP_NAME}, que abrange o início de sessão com a Apple e o Google, a sincronização na nuvem, a assinatura Pomodoro Pro do iOS 1.17 através do RevenueCat, a Proteção de foco, a análise do TelemetryDeck, a medição de publicidade no iPhone, a atribuição do Apple Ads através do RevenueCat, a eliminação da conta e os direitos de privacidade.`,
    title: 'Política de Privacidade',
    subtitle: `${PULSE_APP_NAME} — Temporizador Pomodoro para Mac, iPhone e iPad`,
    lastUpdated: 'Última atualização: 27 de dezembro de 2026',
    summary: {
      title: 'Resumo',
      body: 'Quando inicia sessão com a Apple ou o Google, a sua conta mantém o seu histórico de foco, os objetivos diários e as definições do temporizador sincronizados entre o Mac e o iPhone. Guardamos apenas o que a app necessita para isso: o seu endereço de e-mail, um identificador de conta e os dados de foco que cria. Nunca vendemos os dados da sua conta nem os seus dados de foco. A partir do iOS 1.17, o Pomodoro Pro no iPhone é necessário para utilizar a app principal; a Apple processa os pagamentos da App Store e o RevenueCat mantém o estado das compras e dos direitos de acesso associado à sua conta, para que o Pro funcione onde quer que inicie sessão. As escolhas de apps da Proteção de foco nunca saem do seu iPhone. Pode exportar os seus dados ou apagar a sua conta a qualquer momento nas Definições ou no menu da conta do ecrã de assinatura do iPhone. Separadamente, a app pode enviar dados de análise do produto que preservam a privacidade através do TelemetryDeck. A partir do iOS 1.17, a app para iPhone também pode medir se os nossos próprios anúncios levam a instalações e assinaturas, conforme descrito em Medição de publicidade, mais abaixo. A app para Mac não inclui esses kits de medição de publicidade. A partir do iOS 1.25, depois de iniciar sessão no iPhone, a app também envia ao RevenueCat um token de atribuição do Apple Ads gerado pela Apple, juntamente com o ID da sua conta, para que possamos saber se uma instalação resultou de uma das nossas campanhas do Apple Ads, conforme descrito em Atribuição do Apple Ads, mais abaixo. A partir do iOS 1.21, um temporizador em curso também pode ser partilhado em direto entre o iPhone e o iPad com sessão iniciada, através de mensagens push entregues pela Apple, conforme descrito em Temporizador partilhado, mais abaixo.',
    },
    localData: {
      title: 'Dados guardados no seu dispositivo',
      body: 'As definições do temporizador, as preferências de sessão e o histórico de foco são guardados localmente no Mac ou no iPhone através do armazenamento padrão do sistema, para que o temporizador continue a funcionar offline. Cada conta com sessão iniciada num dispositivo tem o seu próprio armazenamento local separado. Os dados da sua sessão iniciada são guardados no Porta-chaves do sistema. O idioma, o aspeto, Abrir ao iniciar sessão, as preferências de notificações, as preferências de Atividades em direto, as respostas ao questionário da configuração inicial e as seleções da Proteção de foco ficam em cada dispositivo e não são sincronizados como respostas em bruto. O conteúdo do histórico de foco em si não é enviado ao nosso fornecedor de análise.',
      migrationSafety:
        'Quando inicia sessão pela primeira vez num dispositivo que já tem histórico de foco, a app pergunta-lhe antes de mover esse histórico para a sua conta. Até a transferência ser confirmada nos nossos servidores, e durante mais 90 dias, a app mantém a cópia local anterior e um ficheiro de cópia de segurança local no dispositivo como medida de segurança e, depois, remove-os automaticamente.',
    },
    accountAndSync: {
      title: 'A sua conta e os dados sincronizados',
      intro: 'Se iniciar sessão, tratamos:',
      items: [
        'Informações de contacto: o endereço de e-mail partilhado através do Sign in with Apple (que pode ser um endereço de reencaminhamento privado através do Hide My Email [Ocultar o meu e-mail]) ou do Google. Não pedimos o seu nome.',
        'Identificadores: um ID de conta criado no início de sessão e um ID aleatório para cada instalação, utilizados apenas para sincronizar, para identificar o dispositivo que fez uma alteração e (no iPhone e no iPad) para entregar as atualizações do temporizador partilhado ao dispositivo certo.',
        'Dados de foco: sessões de foco e de pausa concluídas e apagadas (horas, durações, dia e fuso horário locais, a etiqueta escolhida e eventuais notas da sessão), as etiquetas que cria (nome e cor), os objetivos diários definidos, a sua melhor série e as definições sincronizadas (duração das sessões, objetivo diário, som, animações, som de conclusão, animal de celebração).',
        'Temporizador partilhado (iPhone e iPad, a partir do iOS 1.21): o estado da sessão em curso na sua conta (a fase, a hora de início, o tempo previsto ou decorrido, o ID da etiqueta selecionada e o dispositivo que a alterou por último), guardado como um único registo que cada nova sessão substitui. Para manter o temporizador e a respetiva Atividade em direto atualizados no seu outro iPhone ou iPad, também guardamos, para cada dispositivo, os tokens push emitidos pela Apple para atualizações em segundo plano e Atividades em direto, o identificador do pacote (bundle identifier) e o ambiente de compilação da app, o idioma da app e os resultados técnicos de entrega (hora, estado e ID da mensagem da Apple). A app para Mac não participa no temporizador partilhado.',
      ],
      closing:
        'Estes dados são utilizados apenas para fornecer as funcionalidades de sincronização, histórico e conta. Estão associados à sua conta, não são utilizados para rastreio publicitário e não são partilhados com terceiros além dos subcontratantes indicados abaixo, para esses fins.',
    },
    onboarding: {
      title: 'Configuração inicial e personalização (iPhone)',
      body: 'A partir do iOS 1.17, a app para iPhone inclui uma configuração inicial redesenhada que o ajuda a criar um plano de foco. As respostas que escolher nessa configuração (como atividades de foco, desafios, preferências relativas a distrações, objetivos diários de foco, durações de sessão preferidas e definições do plano relacionadas) são guardadas nesse dispositivo para personalizar o plano. As definições resultantes do seu plano (por exemplo, as etiquetas selecionadas, o objetivo diário e as preferências de duração das sessões) podem ser sincronizadas com a sua conta, tal como as outras preferências sincronizadas. Não enviamos o questionário completo da configuração inicial como um registo separado para plataformas de análise ou de publicidade. A análise do produto e a medição de publicidade podem registar que um passo da configuração inicial foi apresentado ou concluído (por exemplo, um nome de passo como activity ou daily_goal), e não o texto das suas respostas.',
    },
    processors: {
      title: 'Subcontratantes e local de armazenamento',
      bodyBeforeSupabase: 'Os dados da conta e de sincronização são guardados no',
      bodyAfterSupabase:
        '(base de dados e autenticação), na União Europeia. O início de sessão é gerido pela',
      orWord: 'ou pelo',
      bodyAfterProviders:
        ', consoante a opção que escolher. As compras e os direitos de acesso do Pomodoro Pro no iPhone e, a partir do iOS 1.25, a atribuição do Apple Ads são geridos com o',
      bodyAfterRevenueCat:
        '(consulte Compras e Atribuição do Apple Ads, mais abaixo). As atualizações do temporizador partilhado para iPhone e iPad são enviadas a partir dos nossos servidores Supabase através do Apple Push Notification service. Os subcontratantes de medição de publicidade utilizados no iPhone são descritos em Medição de publicidade. Os dados são encriptados em trânsito e o acesso é restrito, para que cada conta só possa ler os seus próprios dados.',
    },
    purchases: {
      title: 'Compras e assinaturas (iPhone)',
      bodyBeforeRevenueCat:
        'A partir do iOS 1.17, o Pomodoro Pro no iPhone é vendido através da App Store em assinaturas Mensal e Anual com renovação automática. As Contas Apple elegíveis podem receber uma breve avaliação gratuita introdutória apenas no plano Anual; o plano Mensal não tem avaliação. Os planos Vitalício e Anual limitado já não são oferecidos para novas compras, mas os direitos de acesso Vitalício e Anual limitado existentes continuam a desbloquear o Pro. O StoreKit da Apple processa os pagamentos da App Store e a elegibilidade para avaliações, e nunca recebemos os dados do seu cartão de pagamento. Para verificar o estado da assinatura, gerir direitos de acesso, restaurar compras anteriores e sincronizar os direitos de compra elegíveis entre os dispositivos compatíveis para a conta com sessão iniciada, a app partilha o ID da sua conta com o',
      bodyAfterRevenueCat:
        ', que mantém o histórico de compras e de direitos de acesso (produtos, datas de compra e de renovação, estado da avaliação ou da assinatura e desbloqueio vitalício) associado a esse ID. Este registo de compras é utilizado para conceder e restaurar o acesso Pro. Separadamente, quando a medição de publicidade está ativa no iPhone, podem ser enviados eventos de conversão relacionados com compras, conforme descrito em Medição de publicidade. A partir do iOS 1.25, o RevenueCat também recebe o token de atribuição do Apple Ads e mantém a atribuição de campanha resultante no mesmo registo de compras, conforme descrito em Atribuição do Apple Ads. Nada é enviado ao RevenueCat antes de iniciar sessão.',
    },
    focusProtection: {
      title: 'Proteção de foco (iPhone)',
      body: 'A Proteção de foco utiliza as frameworks do Tempo de ecrã da Apple (entre elas Family Controls, Managed Settings e Device Activity) para bloquear as apps, categorias e sites que escolher enquanto decorre uma sessão de foco. A Apple fornece à app apenas tokens opacos para as suas escolhas: não conseguimos ver que apps ou sites escolheu, como os utiliza nem quaisquer outras informações de utilização do Tempo de ecrã. As suas escolhas ficam nesse iPhone, nunca são enviadas nem sincronizadas com os nossos servidores e não são enviadas a fornecedores de análise ou de medição de publicidade. Não recolhemos nem vendemos dados do Tempo de ecrã. Pode desativar a Proteção de foco na app a qualquer momento ou remover o acesso da app em Definições → Tempo de ecrã → Apps com acesso ao Tempo de ecrã.',
    },
    retention: {
      title: 'Conservação, cópias de segurança e eliminação',
      items: [
        'Os seus dados sincronizados são conservados enquanto a sua conta existir.',
        'Os tokens push do temporizador partilhado são removidos quando termina sessão nesse dispositivo, quando a Apple indica que deixaram de ser válidos ou após 60 dias sem serem atualizados. O registo do temporizador partilhado é conservado enquanto a sua conta existir e contém apenas a sessão mais recente.',
        'Apagar conta apaga permanentemente a sua conta e todos os dados sincronizados da nossa base de dados ativa, revoga a autorização do Sign in with Apple da app quando existe uma guardada, pede ao RevenueCat que apague o registo de compras associado à sua conta (bem como qualquer atribuição do Apple Ads guardada com ele) e remove os dados dessa conta do dispositivo onde a apaga. No iOS 1.17, pode aceder a Apagar conta em Definições → Conta ou no menu da conta do ecrã de assinatura, mesmo sem uma assinatura ativa. As cópias locais nos seus outros dispositivos deixam de poder ser sincronizadas e permanecem nesses dispositivos até apagar a app neles ou até as remover a partir do ecrã de início de sessão, quando este o propuser.',
        'O nosso fornecedor de base de dados mantém cópias de segurança diárias durante 7 dias. Os dados apagados podem permanecer nessas cópias de segurança até estas expirarem; as cópias de segurança são utilizadas apenas para recuperação em caso de desastre. Também podemos manter uma cópia de segurança semanal encriptada durante um máximo de 90 dias, para o mesmo fim.',
        'Apagar a sua conta não cancela uma assinatura da App Store; para a gerir ou cancelar, aceda às definições da sua Conta Apple. A Apple mantém o seu próprio registo das suas transações da App Store.',
        'Terminar sessão não apaga os seus dados sincronizados; apenas remove os tokens push do temporizador partilhado desse dispositivo. As alterações ainda não sincronizadas ficam no dispositivo até a mesma conta voltar a iniciar sessão.',
        'Os registos de análise do produto são tratados pelo TelemetryDeck de acordo com as respetivas práticas de conservação e não são utilizados para restaurar o seu histórico de foco. Os parceiros de medição de publicidade conservam os dados de eventos de acordo com as suas próprias políticas.',
        'A atribuição do Apple Ads (iPhone, a partir do iOS 1.25) é conservada pelo RevenueCat com o registo de compras associado à sua conta enquanto esse registo existir. Terminar sessão não a remove. Quando apaga a sua conta, pedimos ao RevenueCat que apague permanentemente esse registo, bem como a atribuição; o RevenueCat processa os pedidos de eliminação de forma assíncrona. O próprio token de atribuição expira 24 horas depois de a Apple o gerar.',
      ],
    },
    export: {
      title: 'Exportação',
      body: 'Definições → Conta → Exportar os meus dados guarda um ficheiro JSON com as suas sessões, os objetivos diários definidos, as definições sincronizadas e o perfil da conta. Os dados que ainda não foram movidos para uma conta também podem ser exportados a partir do ecrã de início de sessão. O registo temporário do temporizador partilhado e os tokens push não são incluídos.',
    },
    analytics: {
      title: 'Análise do produto',
      introBeforeLink: 'Utilizamos o',
      introAfterLink:
        ', um serviço de análise centrado na privacidade, para compreender como a app é utilizada no Mac e no iPhone (por exemplo: sessões de foco ou de pausa iniciadas ou concluídas, abertura do histórico, alterações de definições, resultados de pedidos de permissão de notificações, progresso nos passos da configuração inicial, eventos do ecrã de assinatura e do funil de assinatura e determinados diagnósticos de pedidos de classificação ou de migração). Os sinais não incluem texto livre, nomes, e-mails, notas de sessão nem o conteúdo do seu histórico de foco.',
      identifier:
        'O TelemetryDeck identifica as instalações com um identificador com hash limitado ao dispositivo e pode anexar metadados não pessoais do dispositivo (como o modelo, a versão do sistema operativo e a definição regional). Estes dados de análise do produto são utilizados para melhorar a app, não são associados por nós à sua identidade e são separados da medição de publicidade descrita abaixo.',
      learnMore: 'Saiba mais:',
      faqLabel: 'Perguntas frequentes sobre privacidade do TelemetryDeck',
    },
    advertising: {
      title: 'Medição de publicidade (iPhone, a partir do iOS 1.17)',
      intro:
        'Anunciamos o Pomodoro em plataformas como o Google, o Instagram e o TikTok. A app não mostra anúncios. A partir do iOS 1.17, a app para iPhone inclui o Google Analytics for Firebase, o Meta SDK e o TikTok Events SDK para podermos medir se os nossos próprios anúncios levam a instalações, à conclusão da configuração inicial, a visualizações do ecrã de assinatura, a avaliações gratuitas e a assinaturas. Estes kits estão associados apenas à app para iPhone, e não ao Mac. A atribuição do Apple Ads através do RevenueCat, adicionada no iOS 1.25, funciona de forma diferente e é descrita numa secção própria, mais abaixo.',
      items: [
        {
          label: 'Para todos (sem rastreio):',
          body: 'Quando o rastreio não está autorizado, as instalações elegíveis fora das regiões excluídas indicadas abaixo podem ainda assim utilizar o Google Analytics for Firebase com os consentimentos de publicidade recusados. Nesse modo, os eventos são utilizados para definir os valores de conversão do SKAdNetwork da Apple, para que a Apple possa comunicar às redes de publicidade (entre elas a Meta e o TikTok) uma atribuição de instalações anónima e diferida. O TikTok Events SDK é iniciado no arranque num modo limitado, com o rastreio desativado; os respetivos eventos de instalação e de arranque ficam no dispositivo e só são enviados ao TikTok se, mais tarde, permitir o rastreio. A Meta não recebe dados de medição neste modo. Este percurso limitado do Google Analytics é uma medição da aplicação através do mecanismo de atribuição da Apple, e não rastreio entre apps com o Identificador para Anunciantes (IDFA).',
        },
        {
          label: 'Apenas se permitir o rastreio:',
          body: 'Após a sua primeira sessão de Foco ou de Cronómetro concluída, a app pede autorização através da App Tracking Transparency. Do iOS 17 ao iOS 25, o pedido ATT é apresentado diretamente. No iOS 26 ou posterior, é apresentada primeiro a folha de intervalo etário declarado da Apple, e o pedido ATT só aparece se indicar que tem 18 anos ou mais. Se permitir o rastreio, os momentos na app indicados abaixo também podem ser enviados à Meta, ao TikTok e ao Google. Os dados utilizados para rastreio quando o permite incluem o ID do dispositivo (IDFA), a interação com o produto, a localização aproximada e o histórico de compras, juntamente com identificadores de dispositivo limitados à app (como o identificador para o fornecedor) e informações básicas do dispositivo (como o modelo, a versão do sistema operativo, o idioma, o fuso horário e o endereço IP), para que esses parceiros os possam associar a interações com os nossos anúncios. Não foram adicionados novos tipos de dados nesta versão. Pode alterar a sua escolha mais tarde em Definições do iOS → Privacidade e segurança → Rastreio. Todas as funcionalidades da app funcionam da mesma forma, seja qual for a sua escolha. A personalização de anúncios está sempre desativada na nossa configuração do Firebase. A partir do iOS 1.25, permitir o rastreio também pode tornar a atribuição do Apple Ads Detalhada, conforme descrito em Atribuição do Apple Ads.',
        },
        {
          label: 'Os momentos na app:',
          body: 'Os momentos que podem ser medidos incluem a abertura ou ativação da app, o progresso e a conclusão da configuração inicial, a apresentação do ecrã de assinatura, a primeira sessão de foco concluída e as conversões de avaliação gratuita, assinatura ou compra do plano Vitalício (com o identificador do produto, o preço, a moeda e o identificador da transação da App Store, quando aplicável). Os diagnósticos do funil de assinatura também podem ser registados no Firebase quando esse fornecedor está ativado.',
        },
        {
          label: 'O que nunca é enviado:',
          body: 'O que nunca é enviado aos parceiros de medição de publicidade: o seu endereço de e-mail, nome, ID da conta Pomodoro, conteúdo do histórico de foco, nomes de etiquetas, notas de sessão ou escolhas da Proteção de foco. O RevenueCat, que gere as compras do Pomodoro Pro, recebe o ID da sua conta juntamente com o token de atribuição do Apple Ads, conforme descrito em Atribuição do Apple Ads.',
        },
        {
          label: 'Onde a medição está desativada:',
          body: 'A Meta e o TikTok não recebem dados de pessoas que indiquem ter menos de 18 anos ou que recusem o pedido de idade ou o pedido ATT, de instalações a partir do TestFlight ou do App Review, nem de contas da App Store do Espaço Económico Europeu, do Reino Unido e da Suíça. Para esses utilizadores, o Google Analytics for Firebase funciona com todos os consentimentos de publicidade recusados. A atribuição de instalações para todos os utilizadores pode continuar a ocorrer através do SKAdNetwork da Apple, que preserva a privacidade: a Apple envia às redes de publicidade (entre elas o TikTok e a Meta) postbacks de instalação agregados e anonimizados. O Google Analytics for Firebase define os valores de conversão do SKAdNetwork. A atribuição padrão do Apple Ads através do RevenueCat não está limitada por estas exclusões; consulte Atribuição do Apple Ads, mais abaixo.',
        },
      ],
      learnMore: 'Saiba mais:',
      googleLinkLabel: 'Como o Google utiliza informações de apps que usam os seus serviços',
      metaLinkLabel: 'Política de Privacidade da Meta',
      tiktokLinkLabel: 'Política de Privacidade do TikTok',
    },
    appleAdsAttribution: {
      title: 'Atribuição do Apple Ads (iPhone, a partir do iOS 1.25)',
      intro:
        'Também anunciamos o Pomodoro com o Apple Ads na App Store. A partir do iOS 1.25, a app para iPhone utiliza o RevenueCat, que já gere as compras do Pomodoro Pro, para saber se uma instalação resultou de uma das nossas campanhas do Apple Ads, para podermos ver que campanhas levam a avaliações gratuitas e assinaturas. Para isso, utiliza a framework AdServices da Apple através do SDK do RevenueCat (versão 5.98.0). A app para Mac não utiliza a atribuição do Apple Ads.',
      items: [
        {
          label: 'O que é enviado e quando:',
          body: 'Depois de iniciar sessão no iPhone, a framework AdServices da Apple gera no seu dispositivo um token de atribuição válido durante 24 horas. A app envia este token ao RevenueCat juntamente com o ID da sua conta Pomodoro, o mesmo identificador que o RevenueCat já utiliza para as suas compras. Tal como todos os pedidos do SDK do RevenueCat, este pedido também inclui o identificador para o fornecedor (IDFV) da app e informações básicas do dispositivo (como o modelo e a versão do sistema operativo). Nada é enviado antes de iniciar sessão. Se já tiver sessão iniciada quando atualizar para o iOS 1.25, o token é enviado na primeira vez que abrir a app atualizada. O token é enviado no máximo uma vez por cada conta em cada instalação da app.',
        },
        {
          label: 'O que o RevenueCat recebe da Apple:',
          body: 'O RevenueCat utiliza o token para pedir à Apple o registo de atribuição. Se a instalação resultou de uma das nossas campanhas do Apple Ads, o RevenueCat guarda os valores devolvidos pela Apple, como a campanha, o grupo de anúncios, a palavra-chave, o anúncio e o país ou região da campanha, no registo de cliente associado à sua conta, para que as avaliações gratuitas, as assinaturas e as renovações possam ser atribuídas a essa campanha. Se a instalação não resultou do Apple Ads, ou se a Apple não a conseguir associar, não é registada nenhuma campanha.',
        },
        {
          label: 'Atribuição padrão (não é necessária permissão de rastreio):',
          body: 'A atribuição padrão não requer a permissão da App Tracking Transparency (ATT). É utilizada seja qual for a sua escolha de rastreio, também quando recusa o rastreio ou nunca lhe é pedido, e não está limitada pelas exclusões de idade, região ou TestFlight descritas em Medição de publicidade. Num novo início de sessão, o token é enviado logo após o início de sessão, antes da pergunta sobre rastreio que se segue à sua primeira sessão concluída, pelo que a atribuição é normalmente Padrão.',
        },
        {
          label: 'Atribuição detalhada (apenas se permitir o rastreio):',
          body: 'A atribuição detalhada também pode incluir a data e a hora em que tocou no anúncio ou o viu, quando a Apple as fornece. Só é possível se o rastreio já estiver permitido para a app quando o token é gerado: por exemplo, se tiver permitido o rastreio no pedido ATT existente descrito em Medição de publicidade antes do envio do token (incluindo numa versão anterior da app), ou se o permitir mais tarde enquanto ainda não tiver sido enviado nenhum token para a sua conta porque uma tentativa anterior não foi concluída. Permitir o rastreio não apresenta nenhum pedido adicional. A app não pede o rastreio às pessoas que indicam ter menos de 18 anos, pelo que a atribuição detalhada só se lhes pode aplicar se o rastreio já tiver sido permitido para a app antes de indicarem a idade.',
        },
        {
          label: 'O que não é utilizado:',
          body: 'A atribuição do Apple Ads não utiliza o Identificador para Anunciantes (IDFA) nem acrescenta nenhuma nova permissão. Não envia o seu endereço de e-mail, nome, histórico de foco, nomes de etiquetas, notas de sessão nem escolhas da Proteção de foco.',
        },
        {
          label: 'Conservação e eliminação:',
          body: 'O RevenueCat conserva a atribuição com o registo de compras associado à sua conta enquanto esse registo existir. Quando apaga a sua conta, pedimos ao RevenueCat que apague permanentemente esse registo, bem como a atribuição. A Apple trata os seus próprios dados do Apple Ads de acordo com a política de privacidade da Apple.',
        },
      ],
      learnMore: 'Saiba mais:',
      revenueCatLinkLabel: 'Política de Privacidade do RevenueCat',
      appleLinkLabel: 'Publicidade e privacidade da Apple',
    },
    appStoreUpdates: {
      title: 'Atualizações da App Store',
      body: 'Se utilizar «Procurar atualizações» nas Definições, a app pode contactar a Apple para verificar se existe uma versão mais recente disponível na App Store.',
    },
    launchAtLogin: {
      title: 'Abrir ao iniciar sessão (Mac)',
      body: 'Se ativar Abrir ao iniciar sessão nas Definições, no Mac, a app utiliza as APIs de sistema do macOS para se registar como elemento de início de sessão. Esta preferência é controlada por si e pode ser desativada a qualquer momento.',
    },
    notifications: {
      title: 'Notificações e Atividades em direto (iPhone e iPad)',
      body: 'No iPhone e no iPad, as notificações locais e as Atividades em direto opcionais ajudam-no a saber quando uma sessão termina ou a manter uma sessão ativa visível no ecrã bloqueado e na Dynamic Island. A partir do iOS 1.17, a app também pode agendar um lembrete local antes do fim de uma avaliação gratuita elegível; os alertas de fim de sessão e os lembretes de avaliação são notificações locais, e não mensagens push dos nossos servidores. A permissão é pedida quando opta por ativar as funcionalidades relacionadas. A partir do iOS 1.21, quando tem sessão iniciada em mais do que um iPhone ou iPad, os nossos servidores enviam pushes silenciosos em segundo plano e atualizações de Atividades em direto através do Apple Push Notification service, para que uma sessão iniciada, pausada ou parada num dispositivo se reflita nos outros. Estes pushes contêm apenas informações do temporizador (fase, horas de início e de fim, tempo em pausa e o número de sessões e o tempo de foco de hoje), e não o seu e-mail, nomes de etiquetas nem notas de sessão. A entrega é gerida pela Apple e não é garantida. Pode desativar as Atividades em direto da app nas Definições do iOS.',
    },
    whatWeDoNotDo: {
      title: 'O que não fazemos',
      items: [
        'Não são apresentados anúncios na app',
        'Não vendemos informações pessoais',
        'Não partilhamos o seu e-mail, ID da conta, histórico de foco, nomes de etiquetas, notas de sessão nem escolhas da Proteção de foco com plataformas de publicidade',
        'Não acedemos aos seus contactos, fotografias, localização exata, câmara ou microfone para fins de análise',
        'Não recolhemos nem enviamos detalhes de utilização do Tempo de ecrã além dos tokens opacos que a Apple fornece para a Proteção de foco no seu dispositivo',
      ],
    },
    children: {
      title: 'Crianças',
      body: `O ${PULSE_APP_NAME} não recolhe intencionalmente informações pessoais de crianças além do que uma conta necessita para sincronizar, conforme descrito acima. Os sinais de análise do produto são anónimos e não incluem conteúdo pessoal. A partir do iOS 1.17, as pessoas que indicam ter menos de 18 anos através da folha de intervalo etário declarado da Apple nunca são medidas para fins publicitários pela Meta, pelo TikTok ou pelo Google, e, no iOS 26 ou posterior, o pedido da App Tracking Transparency só é apresentado a quem indica ter 18 anos ou mais. A partir do iOS 1.25, a atribuição padrão do Apple Ads, que não requer permissão de rastreio, aplica-se a todos os utilizadores de iPhone com sessão iniciada, também às pessoas com menos de 18 anos. Como a app não pede o rastreio às pessoas que indicam ter menos de 18 anos, a atribuição detalhada só se lhes aplica se o rastreio já tiver sido permitido para a app antes de indicarem a idade.`,
    },
    privacyRights: {
      title: 'Os seus direitos de privacidade (RGPD, KVKK e outros)',
      intro:
        'Consoante o local onde vive, pode ter direitos ao abrigo do Regulamento Geral sobre a Proteção de Dados da UE/do Reino Unido (RGPD, em inglês GDPR), da Lei de Proteção de Dados Pessoais da Turquia (KVKK) e de leis semelhantes. Nos termos da legislação aplicável, estes podem incluir o direito de:',
      items: [
        'Pedir acesso aos dados pessoais que temos sobre a sua conta',
        'Pedir a retificação de dados pessoais inexatos',
        'Exportar os seus dados a partir da app (Definições → Conta → Exportar os meus dados)',
        'Apagar a sua conta e os dados sincronizados (Definições → Conta → Apagar conta, ou o menu da conta do ecrã de assinatura do iPhone) ou pedir-nos ajuda com a eliminação',
        'Opor-se a determinados tratamentos ou limitá-los, quando a lei preveja esse direito',
        'Apresentar reclamação junto da autoridade de proteção de dados local',
      ],
      closing:
        'Os dados da conta e de sincronização são guardados na União Europeia junto do nosso subcontratante Supabase. Para exercer estes direitos, utilize os controlos na app, quando disponíveis, ou contacte-nos através do e-mail indicado abaixo. Respondemos a pedidos verificados conforme exigido pela legislação aplicável. Não vendemos dados pessoais.',
    },
    changes: {
      title: 'Alterações',
      body: 'Se esta política for alterada, a versão atualizada será publicada neste URL com uma nova data de «Última atualização».',
    },
    contact: {
      title: 'Contacto',
      body: 'Questões sobre esta política ou sobre direitos de privacidade:',
    },
  },
}
