import { PULSE_APP_NAME } from '../../constants'
import type { PulseMessages } from './types'

export const esMessages: PulseMessages = {
  languageLabel: 'Idioma de la página',
  video: {
    ariaLabel: `Recorrido por ${PULSE_APP_NAME}`,
    playLabel: 'Ver recorrido',
    unsupported: 'Tu navegador no admite video incrustado.',
  },
  landing: {
    metaTitle: `${PULSE_APP_NAME} — Temporizador de concentración para iPhone y Mac`,
    metaDescription: `${PULSE_APP_NAME} es un temporizador Pomodoro tranquilo para iPhone y Mac con historial de concentración, objetivos diarios, inicio de sesión con Apple y Google, y una sincronización entre tus dispositivos que funciona sin conexión.`,
    heroImageAlt: `Temporizador de concentración de ${PULSE_APP_NAME} y resumen del historial semanal`,
    backToProjects: 'Volver a los proyectos',
    availableOnAppStore: 'Disponible en el App Store',
    availabilityLine: 'iOS 17+ · macOS 14.6+',
    eyebrow: 'Temporizador de concentración para iPhone y Mac',
    tagline: 'Un temporizador Pomodoro amable que te ayuda a concentrarte, en el iPhone y en la barra de menús de tu Mac.',
    description:
      'Inicia una sesión de concentración, tómate un descanso y lleva tu historial contigo. Inicia sesión con Apple o Google para que tus objetivos diarios, tu historial de concentración y tus preferencias sincronizadas se mantengan en tu cuenta en el iPhone y el Mac, mientras el temporizador sigue funcionando sin conexión.',
    downloadCta: 'Descargar en el App Store',
    watchDemo: 'Míralo en acción',
    supportCta: 'Soporte',
    stats: {
      platformLabel: 'Plataformas',
      platformValue: 'iPhone y Mac',
      languagesLabel: 'Idiomas',
      languagesValue: '13 idiomas',
      dataLabel: 'Sincronización',
      dataValue: 'Funciona sin conexión',
      builtWithLabel: 'Desarrollada con',
      builtWithValue: 'SwiftUI + AppKit',
    },
    demo: {
      eyebrow: 'Una forma más tranquila de concentrarte',
      title: 'Tu temporizador está ahí cuando lo necesitas y desaparece cuando no.',
      description: `En el Mac, abre ${PULSE_APP_NAME} desde la barra de menús, elige una sesión y cierra la ventana emergente. En el iPhone, inicia Concentración desde Inicio y sigue con Actividades en vivo en los dispositivos compatibles. El temporizador sigue funcionando mientras tanto.`,
      caption:
        'Temporizadores de concentración y descanso, objetivos diarios, historial de concentración, seguimiento de rachas, localización en 13 idiomas y alertas opcionales al completar.',
    },
    rhythm: {
      eyebrow: 'Un ritmo que tú controlas',
      title: 'Concéntrate, haz una pausa, recupérate, repite.',
      description: `${PULSE_APP_NAME} sugiere lo que viene después, pero nunca inicia una sesión por ti. Puedes ajustar cada duración a tu día.`,
    },
    featureShowcases: [
      {
        title: 'Concentración',
        badge: '1–120 min',
        description:
          'El temporizador avanza en silencio mientras trabajas. Pausa, reinicia u omite: tú tienes el control en el iPhone y el Mac.',
        imageFile: 'focus-running.png',
        alt: `Sesión de concentración en curso en ${PULSE_APP_NAME} con controles de pausa y tiempo restante`,
      },
      {
        title: 'Barra de menús',
        badge: 'Mac',
        description:
          'En el Mac, muestra u oculta el tiempo restante en la barra de menús. El elemento de estado de ancho fijo se mantiene en su sitio sin desplazar la ventana emergente, hasta 120:00.',
        imageFile: 'menubar.png',
        alt: `Tiempo restante de ${PULSE_APP_NAME} en la barra de menús de macOS`,
      },
      {
        title: 'Personalización',
        badge: 'A tu manera',
        description:
          'Duraciones flexibles, objetivos diarios, sonidos y animaciones al completar, interfaz en 13 idiomas y preferencias de apariencia.',
        imageFile: 'settings.png',
        alt: `Ajustes de ${PULSE_APP_NAME} para duraciones, alertas al completar, idioma y objetivos`,
      },
    ],
    history: {
      eyebrow: 'Progreso sin presión',
      title: 'Mira cómo se acumula tu trabajo.',
      description:
        'Abre el historial de concentración para revisar totales y rachas. Cuando tienes la sesión iniciada, el historial puede sincronizarse entre tu iPhone y tu Mac para que tu progreso te acompañe.',
      items: [
        'Tiempo total de concentración',
        'Número de sesiones completadas',
        'Racha actual',
        'Mejor racha',
        'Objetivos diarios',
      ],
      imageAlt: `Historial semanal de concentración de ${PULSE_APP_NAME} con número de sesiones, horas de concentración y racha`,
    },
    feedback: {
      eyebrow: 'Avisos suaves, a tu manera',
      title: 'Haz que terminar sea gratificante.',
      description: `Elige entre seis sonidos tranquilos al completar y seis celebraciones con animales, o desactiva cualquiera de ellos. ${PULSE_APP_NAME} muestra el mensaje adecuado cuando termina una sesión de Concentración, Descanso corto o Descanso largo.`,
      items: [
        'Título y subtítulo de finalización según el tipo de sesión',
        'Interfaz en 13 idiomas con el idioma del sistema por defecto',
        'Preferencias de idioma y apariencia en cada dispositivo',
        'Notificaciones y Actividades en vivo opcionales en el iPhone',
      ],
      settingsImageAlt: `Ajustes de ${PULSE_APP_NAME} para duraciones, idioma, sonidos al completar y objetivos`,
      celebrationImageAlt: `Animación de celebración del conejo de ${PULSE_APP_NAME} al completar una sesión`,
      soundNames: [
        'Pájaros del bosque',
        'Campanilla de cristal',
        'Marimba suave',
        'Gotas de lluvia',
        'Campana suave',
        'Gong zen',
      ],
      animalNames: ['Mono', 'Koala', 'Gato', 'Zorro', 'Panda', 'Conejo'],
    },
    native: {
      eyebrow: 'Nativa por diseño',
      title: 'Creada para sentirse como en casa en los dispositivos Apple.',
      description: `SwiftUI, AppKit y las convenciones del sistema hacen que ${PULSE_APP_NAME} sea rápida y familiar, con etiquetas de VoiceOver y compatibilidad con Reducir movimiento en toda la app.`,
      features: [
        {
          title: 'Barra de menús del Mac e Inicio del iPhone',
          description: 'Un compañero discreto en la barra de menús del Mac y una pantalla de Inicio pensada para concentrarte en el iPhone.',
        },
        {
          title: 'Siempre precisa',
          description:
            'Las sesiones se mantienen correctas tras el reposo, la reactivación y los reinicios de la app, y el historial se registra a la hora real de finalización.',
        },
        {
          title: 'Sincronización que funciona sin conexión',
          description:
            'Sigue concentrándote sin conexión. Cuando vuelvas a estar en línea, los cambios hechos con la sesión iniciada se sincronizan con tu cuenta.',
        },
        {
          title: 'Habla tu idioma',
          description:
            'Interfaz completa en inglés, turco, alemán, japonés, coreano, chino simplificado, chino tradicional, español, portugués (Portugal), italiano, polaco, tailandés y vietnamita, con el idioma del sistema por defecto y la opción de cambiarlo manualmente en Ajustes.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Privada por diseño',
      title: 'Tu concentración es solo tuya.',
      description: `${PULSE_APP_NAME} usa una cuenta para que el historial pueda sincronizarse entre tus dispositivos. Solo almacenamos lo que necesita la sincronización, nunca vendemos tus datos y mantenemos la analítica del producto separada de tu historial de concentración.`,
      items: [
        'Inicia sesión con Apple o Google',
        'Concentración sin conexión en cada dispositivo',
        'Sincronización en la nube del historial y las preferencias sincronizadas',
        'Sin anuncios dentro de la app',
        'Elimina tu cuenta cuando quieras desde Ajustes o desde el menú de la pantalla de suscripción del iPhone',
      ],
    },
    closing: {
      title: 'Haz espacio para el trabajo concentrado.',
      description: `Descarga ${PULSE_APP_NAME} en el App Store para iPhone y Mac, o consulta la política de privacidad y la página de soporte si necesitas ayuda.`,
      getSupport: 'Obtener ayuda',
      privacy: 'Privacidad',
    },
  },
  support: {
    metaTitle: `Soporte de ${PULSE_APP_NAME}`,
    metaDescription: `Soporte y preguntas frecuentes de ${PULSE_APP_NAME} para iPhone y Mac, incluidas la suscripción Pomodoro Pro de iOS 1.17, la prueba gratuita, la restauración de compras, Protección de concentración, el inicio de sesión, la sincronización y la eliminación de la cuenta.`,
    title: `Soporte de ${PULSE_APP_NAME}`,
    intro: `${PULSE_APP_NAME} es un temporizador Pomodoro tranquilo para iPhone y Mac. Inicia sesión con Apple o Google para sincronizar tu historial de concentración entre tus dispositivos. A partir de iOS 1.17, para usar la app principal de iPhone se necesita una suscripción activa a Pomodoro Pro, una prueba gratuita elegible o un acceso De por vida comprado anteriormente. La app de Mac mantiene su modelo de acceso actual y no requiere suscripción.`,
    gettingStarted: {
      title: 'Primeros pasos',
      items: [
        {
          question: '¿Cómo inicio, pauso, reanudo o completo una sesión de concentración?',
          answer:
            'En el Mac, haz clic en el icono de la app en la barra de menús, elige Concentración, Descanso corto o Descanso largo y haz clic en Iniciar. En el iPhone, abre la app, elige una sesión y toca Iniciar. Pausa y reanuda desde los controles de la sesión en curso. Cuando el temporizador llega a cero, la sesión se completa automáticamente; también puedes detenerla u omitirla desde los controles. Puedes salir de la app mientras el temporizador está en marcha. En iOS 1.17 o posterior, necesitas un acceso Pro activo para que el temporizador principal esté disponible.',
        },
        {
          question: '¿Cómo funcionan los temporizadores de concentración y descanso?',
          answer:
            'Concentración es para el trabajo profundo. Descanso corto y Descanso largo son sesiones de descanso. La app puede sugerir lo que viene después cuando terminas, pero nunca inicia automáticamente la siguiente sesión por ti. Abre Ajustes para cambiar la duración de Concentración, Descanso corto y Descanso largo, o elige un ritmo predefinido y afina los minutos.',
        },
        {
          question: '¿Cómo funcionan las etiquetas y las etiquetas personalizadas?',
          answer:
            'Puedes etiquetar las sesiones con etiquetas integradas o crear etiquetas personalizadas con tus propios nombres y colores. La etiqueta que elijas se guarda con la sesión y puede sincronizarse con tu cuenta. En el iPhone, las etiquetas están disponibles con un acceso Pomodoro Pro activo.',
        },
        {
          question: '¿Cómo funcionan los objetivos diarios y las rachas?',
          answer:
            'En Ajustes, define cuántas sesiones de concentración quieres hacer cada día. El progreso aparece en Inicio y en el historial de concentración. Las rachas registran los días consecutivos con sesiones de concentración completadas cuando tienes la sesión iniciada.',
        },
        {
          question: '¿Cómo veo las estadísticas de productividad y el historial de sesiones?',
          answer:
            'Abre el historial de concentración (pantalla Resumen) para revisar totales, rachas, progreso semanal, sesiones anteriores, Estadísticas por etiqueta y filtros. En el iPhone, estas vistas requieren un acceso Pomodoro Pro activo.',
        },
        {
          question: '¿Cómo cambio el idioma y la apariencia?',
          answer:
            'En Ajustes, elige Idioma (Sistema o un idioma compatible) y Apariencia (Sistema, Claro u Oscuro). Estas preferencias se guardan en cada dispositivo y no se sincronizan. Los idiomas compatibles son inglés, turco, alemán, japonés, coreano, chino simplificado, chino tradicional, español, portugués (Portugal), italiano, polaco, tailandés y vietnamita.',
        },
      ],
    },
    accounts: {
      title: 'Cuentas',
      items: [
        {
          question: '¿Por qué es necesario iniciar sesión?',
          answer:
            'Una cuenta permite que tu historial de concentración, tus objetivos diarios y tus preferencias sincronizadas te acompañen en el iPhone y el Mac. En las instalaciones nuevas se te pide iniciar sesión antes de usar el temporizador. Los dispositivos que se actualizan desde versiones anteriores pueden seguir usando el historial local hasta que inicies sesión. Las compras de Pomodoro Pro en el iPhone permanecen vinculadas a la cuenta con la que iniciaste sesión.',
        },
        {
          question: '¿Cómo inicio sesión con Apple o Google?',
          answer:
            'En la pantalla de inicio de sesión, elige Continuar con Apple o Continuar con Google y completa el proceso del proveedor. Apple puede ofrecerte Hide My Email (Ocultar mi correo electrónico).',
        },
        {
          question: '¿Cómo cierro sesión?',
          answer:
            'Abre Ajustes → Cuenta → Cerrar sesión. Si algunos cambios aún no se han sincronizado, la app puede pedirte que sincronices primero o que cierres sesión de todos modos. En la pantalla de suscripción de iOS 1.17, abre el menú de la cuenta en la esquina superior derecha y elige Cerrar sesión. Cerrar sesión no elimina tu cuenta.',
        },
        {
          question: '¿Cómo vuelvo a iniciar sesión?',
          answer:
            'Usa el mismo método de Apple o Google en la pantalla de inicio de sesión. Tu historial en la nube se restaura en el dispositivo para esa cuenta.',
        },
        {
          question: '¿Qué pasa si uso otra cuenta?',
          answer:
            'Cada cuenta tiene su propio historial. Iniciar sesión con otra cuenta no combina historiales no relacionados. Piénsalo bien antes de confirmar que añades un historial a una cuenta en un dispositivo que ya tiene sesiones locales.',
        },
        {
          question: '¿Puedo vincular Apple y Google a la misma cuenta?',
          answer:
            'Sí. En Ajustes → Cuenta puedes vincular el otro método de inicio de sesión si no lo usa ya otra cuenta.',
        },
      ],
    },
    cloudSync: {
      title: 'Sincronización en la nube',
      items: [
        {
          question: '¿Qué se sincroniza entre dispositivos?',
          answer:
            'El historial de sesiones de concentración y descanso (incluidas la etiqueta que elegiste y cualquier nota de sesión), las etiquetas que creas, los registros del objetivo diario, los datos de la cuenta relacionados con las rachas y las preferencias sincronizadas, como la duración de las sesiones, el objetivo diario, el sonido, las animaciones, el sonido al completar y el animal de celebración.',
        },
        {
          question: '¿Qué pasa si no tengo internet?',
          answer:
            'Una vez que hayas iniciado sesión, puedes seguir usando el temporizador sin conexión. Las sesiones nuevas y los cambios se quedan en el dispositivo hasta que haya conexión. En el iPhone, un acceso Pro ya verificado puede seguir funcionando sin conexión hasta que termine el período del acceso almacenado en caché.',
        },
        {
          question: '¿Qué pasa cuando vuelvo a estar en línea?',
          answer:
            'La app sincroniza los cambios pendientes con tu cuenta. La sincronización prioriza el funcionamiento sin conexión y los datos acaban siendo coherentes con el tiempo. No es una colaboración instantánea en tiempo real.',
        },
        {
          question: '¿Cómo uso la misma cuenta en el iPhone y el Mac?',
          answer:
            'Instala la app en ambos dispositivos e inicia sesión con la misma cuenta de Apple o Google. Cuando termine la restauración, tu historial de concentración puede aparecer en ambos. Una compra de Pomodoro Pro en el iPhone desbloquea Pro para esa cuenta con sesión iniciada en todos los dispositivos compatibles con las funciones Pro.',
        },
        {
          question: '¿Y si falta parte del historial?',
          answer:
            'Comprueba que hayas iniciado sesión con la misma cuenta, espera a que termine la restauración o la sincronización y vuelve a revisar el historial de concentración. Si iniciaste sesión con otra cuenta, esa cuenta mostrará su propio historial.',
        },
      ],
    },
    migration: {
      title: 'Actualizar desde una versión anterior',
      items: [
        {
          question: '¿Qué pasa con mi historial local actual?',
          answer:
            'El historial local existente no se elimina sin avisarte. Después de iniciar sesión, la app te pregunta antes de añadir ese historial a tu cuenta. Cuando actualizas a iOS 1.17, tu historial de sesiones, tus etiquetas y tus preferencias se conservan, aunque pase a ser necesaria una suscripción activa en el iPhone.',
        },
        {
          question: '¿Cómo añado mi historial a mi cuenta?',
          answer:
            'Inicia sesión con la cuenta a la que debe pertenecer el historial, revisa la pantalla Añade tu historial y elige Añadir a esta cuenta. Si la cuenta que se muestra no es la correcta, usa otra cuenta. Las sesiones no se pueden mover a otra cuenta más adelante.',
        },
        {
          question: '¿Y si los ajustes del dispositivo y de la cuenta son distintos?',
          answer:
            'La app puede preguntarte si quieres conservar los ajustes de este dispositivo o usar los de la cuenta. El idioma, la apariencia, las preferencias de notificaciones y las opciones de Protección de concentración se quedan solo en el dispositivo.',
        },
      ],
    },
    notifications: {
      title: 'Notificaciones y Actividades en vivo',
      items: [
        {
          question: '¿Cómo activo las notificaciones en el iPhone?',
          answer:
            'Abre Ajustes → Notificaciones y elige Activar, o abre los Ajustes del sistema si antes denegaste el permiso. Las alertas de fin de sesión necesitan permiso de notificaciones. Durante la explicación de la prueba de iOS 1.17, la app también puede pedirte permiso de notificaciones para recordarte antes de que termine una prueba gratuita.',
        },
        {
          question: '¿Cómo funcionan las Actividades en vivo?',
          answer:
            'En los iPhone compatibles, una Actividad en vivo opcional puede mostrar una sesión activa en la pantalla de bloqueo y en la Dynamic Island. Puedes activar o desactivar las Actividades en vivo en Ajustes. Las Actividades en vivo no usan notificaciones push de nuestros servidores.',
        },
        {
          question: '¿Y si las notificaciones están desactivadas?',
          answer:
            'Sin permiso de notificaciones, no pueden aparecer las alertas de fin de sesión ni el recordatorio de la prueba gratuita. Usa Ajustes → Notificaciones → Abrir Ajustes para activarlas en los Ajustes de iOS.',
        },
      ],
    },
    pomodoroPro: {
      title: 'Pomodoro Pro y suscripciones',
      items: [
        {
          question: '¿Necesito una suscripción en el iPhone?',
          answer:
            'A partir de iOS 1.17, sí. Para acceder a la app principal de iPhone se necesita una suscripción Mensual o Anual activa, una prueba gratuita activa elegible o un acceso De por vida comprado anteriormente. Los usuarios gratuitos actuales deben suscribirse para seguir usando la app en el iPhone. Tu historial de sesiones, tus etiquetas y tus preferencias se conservan. Pomodoro Pro no es una mejora opcional en iOS 1.17.',
        },
        {
          question: '¿La app de Mac requiere suscripción?',
          answer:
            'No. La app de Mac mantiene su modelo de acceso actual y no requiere Pomodoro Pro. El inicio de sesión y la sincronización siguen funcionando igual. Protección de concentración y otras funciones exclusivas del iPhone siguen disponibles solo en el iPhone con un acceso Pro activo.',
        },
        {
          question: '¿Qué planes de suscripción hay disponibles?',
          answer:
            'En el iPhone, Pomodoro Pro se ofrece como suscripciones Mensual y Anual de renovación automática a través del App Store. El plan Mensual no incluye prueba gratuita introductoria. El plan Anual puede incluir una prueba gratuita introductoria de 3 días para las cuentas de Apple elegibles. Los precios actuales se muestran en la app y dependen de tu tienda del App Store. Los planes De por vida y Anual limitado ya no están disponibles para nuevas compras.',
        },
        {
          question: '¿Quién obtiene la prueba gratuita del plan Anual?',
          answer:
            'La elegibilidad para la prueba la determina el sistema de suscripciones de Apple para tu cuenta de Apple. La pantalla de suscripción muestra una prueba gratuita solo cuando StoreKit confirma que eres elegible, y la duración de la prueba se muestra en la pantalla de suscripción y en la hoja de compra del App Store antes de que confirmes. No todas las cuentas nuevas de Pomodoro reciben una prueba gratuita. Si no eres elegible, se muestra el precio estándar del plan Anual.',
        },
        {
          question: '¿Qué pasa con los suscriptores actuales y con quienes compraron De por vida?',
          answer:
            'Los suscriptores actuales conservan el acceso de su suscripción vigente. Según la transición de precios aprobada, los suscriptores actuales mantienen su precio de renovación actual. Quienes compraron anteriormente De por vida conservan el acceso permanente y pueden restaurarlo. Los suscriptores actuales de Anual limitado conservan los derechos de su suscripción vigente. Los nuevos clientes ya no pueden comprar De por vida ni Anual limitado.',
        },
        {
          question: '¿Dónde inicio una suscripción o veo mi plan?',
          answer:
            'En el iPhone, completa el inicio de sesión y la configuración inicial si se te pide. Las cuentas elegibles ven una explicación de la prueba gratuita y, después, la pantalla de suscripción con el plan Anual preseleccionado. Después de la compra, abre Ajustes → Pomodoro Pro para revisar tu plan. Pro permanece vinculado a la cuenta con la que iniciaste sesión.',
        },
        {
          question: '¿Cómo restauro las compras?',
          answer:
            'En la pantalla de suscripción de iOS 1.17, toca Restaurar compras cerca de la parte inferior (bajo ¿Problemas con la compra?) y confirma. Una vez que tengas acceso, también puedes restaurar desde Ajustes → Pomodoro Pro. Usa la misma cuenta de Apple con la que hiciste la compra, mantén la conexión a internet y no cierres sesión en tu cuenta de Pomodoro. Reinstalar la app no restablece la elegibilidad para ofertas introductorias.',
        },
      ],
    },
    purchases: {
      title: 'Gestionar suscripciones y compras',
      items: [
        {
          question: '¿Cómo inicio una prueba gratuita elegible del plan Anual?',
          answer:
            'Inicia sesión en el iPhone, completa la configuración inicial, revisa la explicación de la prueba gratuita si aparece, selecciona Anual en la pantalla de suscripción cuando ofrezca una prueba gratuita y confirma en la hoja de compra del App Store. Apple inicia la prueba solo si tu cuenta de Apple es elegible. Cancela al menos 24 horas antes de que termine la prueba si no quieres que se renueve como una suscripción Anual de pago.',
        },
        {
          question: '¿Cómo gestiono o cancelo una suscripción?',
          answer:
            'Apple se encarga de cobrar las suscripciones. En el iPhone, abre el menú de la cuenta de la pantalla de suscripción (arriba a la derecha) → Gestionar suscripción, ve a Ajustes → Pomodoro Pro → Gestionar suscripción, o abre Ajustes de iOS → [tu nombre] → Suscripciones y selecciona Pomodoro. Cancela al menos 24 horas antes de la renovación o antes de que termine una prueba gratuita. Cancelar no siempre pone fin al acceso de inmediato; conservas el acceso hasta que termine el período de prueba o de pago restante, según las condiciones de suscripción de Apple. Guía oficial de Apple: https://support.apple.com/en-us/118428',
        },
        {
          question: '¿Cómo solicito un reembolso?',
          answer:
            'Las solicitudes de reembolso del App Store las gestiona Apple, no Pomodoro. Visita https://reportaproblem.apple.com/, inicia sesión con la cuenta de Apple que usaste para la compra, busca la transacción y envía una solicitud de reembolso. Apple decide si aprueba el reembolso y la aprobación no está garantizada.',
        },
        {
          question: '¿Por qué veo la pantalla de suscripción si ya pagué?',
          answer:
            'Comprueba que hayas iniciado sesión en la cuenta de Pomodoro a la que debe pertenecer Pro y que tu dispositivo use la cuenta de Apple con la que compraste la suscripción o el desbloqueo De por vida. Toca Restaurar compras en la pantalla de suscripción, espera a tener conexión y vuelve a intentarlo. Si el pago está pendiente (por ejemplo, con Solicitar la compra), Pro se desbloquea después de la aprobación. Si tienes problemas de pago con una suscripción activa, actualiza tu método de pago en los ajustes del App Store.',
        },
        {
          question: '¿Y si Restaurar compras no encuentra mi compra De por vida?',
          answer:
            'De por vida era una compra única en el App Store y ya no se vende, pero quienes la compraron conservan el acceso. Inicia sesión en Pomodoro, usa la misma cuenta de Apple con la que compraste De por vida, toca Restaurar compras en la pantalla de suscripción con conexión a internet y espera la confirmación. Si en el App Store tienes la sesión iniciada con otra cuenta de Apple, cambia de cuenta en los Ajustes de iOS y vuelve a restaurar.',
        },
        {
          question: '¿Eliminar la app o mi cuenta de Pomodoro cancela mi suscripción?',
          answer:
            'No. Eliminar la app o tu cuenta de Pomodoro no cancela una suscripción del App Store. Cancela la suscripción por separado en los ajustes de suscripciones de Apple. Del mismo modo, cancelar una suscripción no elimina tu cuenta de Pomodoro ni tu historial de concentración.',
        },
      ],
    },
    focusProtection: {
      title: 'Protección de concentración',
      items: [
        {
          question: '¿Qué es Protección de concentración?',
          answer:
            'Protección de concentración es una función del iPhone disponible con un acceso Pomodoro Pro activo. Usa las API de Tiempo de uso de Apple para bloquear las apps, categorías o sitios web que elijas mientras hay una sesión de concentración en curso. Los descansos nunca se bloquean. Cuando la sesión termina, las apps bloqueadas se desbloquean automáticamente. Lo que eliges bloquear se queda en ese iPhone y no se sube ni se sincroniza.',
        },
        {
          question: '¿Cómo la configuro?',
          answer:
            'Con Pro activo, abre Ajustes → Protección de concentración. Permite el acceso a Tiempo de uso cuando se te pida, elige qué bloquear y activa Protección de concentración. Inicia una sesión de concentración para aplicar los bloqueos.',
        },
        {
          question: '¿Cómo la desactivo o desbloqueo apps?',
          answer:
            'Abre Protección de concentración en Ajustes y desactiva la función, o usa las opciones de desbloqueo de la pantalla de protección después de una sesión. Para quitarle a la app todo acceso a Tiempo de uso, ve a Ajustes de iOS → Tiempo de uso → Apps con acceso a Tiempo de uso.',
        },
        {
          question: '¿Y si Protección de concentración no funciona?',
          answer:
            'Comprueba que Pro esté activo, que el acceso a Tiempo de uso esté permitido y que hayas seleccionado apps o categorías para bloquear. Protección de concentración solo se aplica durante las sesiones de concentración, no en los descansos. Si se revocó el acceso en los Ajustes del sistema, abre la app y vuelve a permitirlo. Reiniciar el iPhone puede ayudar después de un cambio de permisos.',
        },
      ],
    },
    accountPrivacy: {
      title: 'Cuenta y privacidad',
      items: [
        {
          question: '¿Cómo elimino mi cuenta si no tengo suscripción?',
          answer:
            'En la pantalla de suscripción de iOS 1.17, abre el menú de la cuenta en la esquina superior derecha, elige Eliminar cuenta y confirma. No necesitas una suscripción activa para acceder a este menú. Una vez que tengas acceso a la app, también puedes usar Ajustes → Cuenta → Eliminar cuenta. La eliminación requiere conexión a la red y no se puede deshacer.',
        },
        {
          question: '¿A qué afecta la eliminación de la cuenta?',
          answer:
            'Se eliminan los datos sincronizados en la nube de esa cuenta, se revoca la autorización de Sign in with Apple cuando está almacenada, se solicita a nuestro proveedor de compras que elimine el registro de compras vinculado a tu cuenta (incluida cualquier atribución de Apple Ads almacenada con él) y se eliminan los datos de la cuenta del dispositivo desde el que la eliminas. Las copias locales en otros dispositivos ya no pueden sincronizarse; elimina la app o borra esas copias allí si es necesario. Las copias de seguridad del proveedor pueden conservar los datos eliminados durante un período de recuperación limitado. Apple conserva sus propios registros de transacciones del App Store. Eliminar tu cuenta de Pomodoro no cancela una suscripción del App Store.',
        },
        {
          question: '¿Cómo exporto mis datos?',
          answer:
            'Ajustes → Cuenta → Exportar mis datos guarda un archivo JSON con las sesiones, los objetivos diarios, los ajustes sincronizados y el perfil de la cuenta. Los datos locales que aún no se han añadido a una cuenta también se pueden exportar desde la pantalla de inicio de sesión. La confirmación para eliminar la cuenta también puede ofrecerte exportar los datos antes de la eliminación.',
        },
        {
          question: '¿Dónde está la Política de privacidad?',
          answer:
            'Abre la Política de privacidad desde el sitio web del producto o desde el enlace Privacidad de la pantalla de suscripción, o usa el enlace de privacidad de las páginas de producto de este sitio.',
        },
      ],
    },
    requirements: {
      title: 'Requisitos',
      body: 'iPhone: iOS 17 o posterior. Mac: macOS 14.6 o posterior. A partir de iOS 1.17, se necesita Pomodoro Pro (Mensual, Anual, prueba elegible o De por vida comprado anteriormente) para usar la app principal de iPhone. Protección de concentración está disponible en el iPhone con Pro. La app de Mac no requiere suscripción.',
    },
    contact: {
      title: 'Contacto',
      body: 'Para ayuda, comentarios o informes de errores:',
    },
    privacyPolicyLink: 'Política de privacidad',
  },
  privacy: {
    metaTitle: `Política de privacidad de ${PULSE_APP_NAME}`,
    metaDescription: `Política de privacidad de ${PULSE_APP_NAME}: inicio de sesión con Apple y Google, sincronización en la nube, la suscripción Pomodoro Pro de iOS 1.17 a través de RevenueCat, Protección de concentración, analítica con TelemetryDeck, medición publicitaria en el iPhone, atribución de Apple Ads a través de RevenueCat, eliminación de la cuenta y derechos de privacidad.`,
    title: 'Política de privacidad',
    subtitle: `${PULSE_APP_NAME} — Temporizador Pomodoro para Mac, iPhone y iPad`,
    lastUpdated: 'Última actualización: 27 de diciembre de 2026',
    summary: {
      title: 'Resumen',
      body: 'Cuando inicias sesión con Apple o Google, tu cuenta mantiene sincronizados tu historial de concentración, tus objetivos diarios y los ajustes del temporizador entre tu Mac y tu iPhone. Solo almacenamos lo que la app necesita para ello: tu dirección de correo electrónico, un identificador de cuenta y los datos de concentración que generas. Nunca vendemos los datos de tu cuenta ni tus datos de concentración. A partir de iOS 1.17, se necesita Pomodoro Pro en el iPhone para usar la app principal; Apple procesa los pagos del App Store y RevenueCat mantiene el estado de las compras y de los derechos de acceso vinculado a tu cuenta para que Pro funcione dondequiera que inicies sesión. Las apps que eliges en Protección de concentración nunca salen de tu iPhone. Puedes exportar tus datos o eliminar tu cuenta en cualquier momento desde Ajustes o desde el menú de la cuenta de la pantalla de suscripción del iPhone. Por otra parte, la app puede enviar analítica de producto que preserva la privacidad a través de TelemetryDeck. A partir de iOS 1.17, la app de iPhone también puede medir si nuestros propios anuncios generan instalaciones y suscripciones, como se describe más abajo en Medición publicitaria. La app de Mac no incluye esos kits de medición publicitaria. A partir de iOS 1.25, después de que inicias sesión en el iPhone, la app también envía a RevenueCat un token de atribución de Apple Ads generado por Apple, junto con tu ID de cuenta, para que podamos saber si una instalación provino de una de nuestras campañas de Apple Ads, como se describe más abajo en Atribución de Apple Ads. A partir de iOS 1.21, un temporizador en curso también puede compartirse en vivo entre tu iPhone y tu iPad con la sesión iniciada, mediante mensajes push entregados por Apple, como se describe más abajo en Temporizador compartido.',
    },
    localData: {
      title: 'Datos almacenados en tu dispositivo',
      body: 'Tus ajustes del temporizador, tus preferencias de sesión y tu historial de concentración se guardan localmente en tu Mac o iPhone mediante el almacenamiento estándar del sistema, para que el temporizador siga funcionando sin conexión. Cada cuenta con la que se inicia sesión en un dispositivo tiene su propio almacenamiento local independiente. Tu sesión iniciada se guarda en el Llavero del sistema. El idioma, la apariencia, Abrir al iniciar sesión, las preferencias de notificaciones, las preferencias de Actividades en vivo, las respuestas del cuestionario de configuración inicial y las selecciones de Protección de concentración se quedan en cada dispositivo y no se sincronizan como respuestas sin procesar. El contenido del historial de concentración en sí no se sube a nuestro proveedor de analítica.',
      migrationSafety:
        'La primera vez que inicias sesión en un dispositivo que ya tiene historial de concentración, la app te pregunta antes de mover ese historial a tu cuenta. Hasta que el traslado se confirma en nuestros servidores, más 90 días, la app conserva la copia local anterior y un archivo de copia de seguridad local en el dispositivo como medida de seguridad, y después los elimina automáticamente.',
    },
    accountAndSync: {
      title: 'Tu cuenta y los datos sincronizados',
      intro: 'Si inicias sesión, tratamos:',
      items: [
        'Datos de contacto: la dirección de correo electrónico que comparte Sign in with Apple (que puede ser una dirección de reenvío privada mediante Hide My Email) o Google. No solicitamos tu nombre.',
        'Identificadores: un ID de cuenta creado al iniciar sesión y un ID aleatorio para cada instalación, que se usan solo para sincronizar, para identificar qué dispositivo hizo un cambio y (en iPhone y iPad) para enviar las actualizaciones del temporizador compartido al dispositivo correcto.',
        'Datos de concentración: las sesiones de concentración y descanso completadas y eliminadas (horas, duraciones, día y zona horaria locales, la etiqueta que elegiste y cualquier nota de sesión), las etiquetas que creas (nombre y color), los objetivos diarios, tu mejor racha y los ajustes sincronizados (duración de las sesiones, objetivo diario, sonido, animaciones, sonido al completar, animal de celebración).',
        'Temporizador compartido (iPhone y iPad, a partir de iOS 1.21): el estado de la sesión que está en curso en tu cuenta (su fase, la hora de inicio, el tiempo planificado o transcurrido, el ID de la etiqueta seleccionada y qué dispositivo la cambió por última vez), que se guarda como un único registro que cada nueva sesión sobrescribe. Para mantener actualizados el temporizador y su Actividad en vivo en tu otro iPhone o iPad, también almacenamos, para cada dispositivo, los tokens push emitidos por Apple para las actualizaciones en segundo plano y las Actividades en vivo, el identificador de paquete (bundle identifier) y el entorno de compilación de la app, el idioma de la app y los resultados técnicos de entrega (hora, estado e ID del mensaje de Apple). La app de Mac no participa en el temporizador compartido.',
      ],
      closing:
        'Estos datos se usan solo para ofrecer la sincronización, el historial y las funciones de la cuenta. Están vinculados a tu cuenta, no se usan para el rastreo publicitario y no se comparten con terceros, salvo con los encargados del tratamiento indicados más abajo para esos fines.',
    },
    onboarding: {
      title: 'Configuración inicial y personalización (iPhone)',
      body: 'A partir de iOS 1.17, la app de iPhone incluye una configuración inicial rediseñada que te ayuda a crear un plan de concentración. Las respuestas que eliges allí (como actividades de concentración, dificultades, preferencias sobre distracciones, objetivos diarios, duración preferida de las sesiones y ajustes relacionados del plan) se guardan en ese dispositivo para personalizar el plan. Los ajustes que resultan de tu plan (por ejemplo, las etiquetas seleccionadas, el objetivo diario y las preferencias de duración de las sesiones) pueden sincronizarse con tu cuenta como otras preferencias sincronizadas. No subimos el cuestionario completo de configuración inicial como un registro independiente a plataformas de analítica ni de publicidad. La analítica del producto y la medición publicitaria pueden registrar que se mostró o completó un paso de la configuración inicial (por ejemplo, un nombre de paso como activity o daily_goal), no el texto de tus respuestas.',
    },
    processors: {
      title: 'Encargados del tratamiento y ubicación del almacenamiento',
      bodyBeforeSupabase: 'Los datos de la cuenta y de sincronización se almacenan en',
      bodyAfterSupabase:
        '(base de datos y autenticación) en la Unión Europea. El inicio de sesión lo gestiona',
      orWord: 'o',
      bodyAfterProviders:
        ', según la opción que elijas. Las compras y los derechos de acceso de Pomodoro Pro en el iPhone y, a partir de iOS 1.25, la atribución de Apple Ads se gestionan con',
      bodyAfterRevenueCat:
        '(consulta Compras y Atribución de Apple Ads más abajo). Las actualizaciones del temporizador compartido para iPhone y iPad se envían desde nuestros servidores de Supabase a través del servicio de notificaciones push de Apple (Apple Push Notification service). Los encargados del tratamiento para la medición publicitaria que se usan en el iPhone se describen en Medición publicitaria. Los datos se cifran en tránsito y el acceso está restringido para que cada cuenta solo pueda leer sus propios datos.',
    },
    purchases: {
      title: 'Compras y suscripciones (iPhone)',
      bodyBeforeRevenueCat:
        'A partir de iOS 1.17, Pomodoro Pro en el iPhone se vende a través del App Store como suscripciones Mensual y Anual de renovación automática. Las cuentas de Apple elegibles pueden recibir una breve prueba gratuita introductoria solo en el plan Anual; el plan Mensual no tiene prueba. Los planes De por vida y Anual limitado ya no se ofrecen para nuevas compras, pero los derechos de acceso De por vida y Anual limitado existentes siguen desbloqueando Pro. StoreKit de Apple procesa los pagos del App Store y la elegibilidad para las pruebas, y nunca recibimos los datos de tu tarjeta de pago. Para verificar el estado de la suscripción, gestionar los derechos de acceso, restaurar compras anteriores y sincronizar los derechos de compra elegibles entre los dispositivos compatibles de tu cuenta con sesión iniciada, la app comparte tu ID de cuenta con',
      bodyAfterRevenueCat:
        ', que conserva el historial de compras y derechos de acceso (productos, fechas de compra y renovación, estado de la prueba o de la suscripción, y desbloqueo De por vida) vinculado a ese ID. Este registro de compras se usa para conceder y restaurar el acceso a Pro. Por otra parte, cuando la medición publicitaria está activa en el iPhone, pueden enviarse eventos de conversión relacionados con compras como se describe en Medición publicitaria. A partir de iOS 1.25, RevenueCat también recibe el token de atribución de Apple Ads y conserva la atribución de campaña resultante con el mismo registro de compras, como se describe en Atribución de Apple Ads. No se envía nada a RevenueCat antes de que inicies sesión.',
    },
    focusProtection: {
      title: 'Protección de concentración (iPhone)',
      body: 'Protección de concentración usa los frameworks de Tiempo de uso de Apple (incluidos Family Controls, Managed Settings y Device Activity) para bloquear las apps, categorías y sitios web que elijas mientras hay una sesión de concentración en curso. Apple solo le da a la app tokens opacos de tus selecciones: no podemos ver qué apps o sitios web elegiste, cómo los usas ni ninguna otra información de uso de Tiempo de uso. Tus selecciones se quedan en ese iPhone, nunca se suben ni se sincronizan con nuestros servidores y no se envían a proveedores de analítica ni de medición publicitaria. No recopilamos ni vendemos datos de Tiempo de uso. Puedes desactivar Protección de concentración en la app en cualquier momento o quitarle el acceso a la app en Ajustes → Tiempo de uso → Apps con acceso a Tiempo de uso.',
    },
    retention: {
      title: 'Conservación, copias de seguridad y eliminación',
      items: [
        'Tus datos sincronizados se conservan mientras exista tu cuenta.',
        'Los tokens push del temporizador compartido se eliminan cuando cierras sesión en ese dispositivo, cuando Apple indica que ya no son válidos o después de 60 días sin actualizarse. El registro del temporizador compartido se conserva mientras exista tu cuenta y solo contiene la última sesión.',
        'Eliminar cuenta elimina de forma permanente tu cuenta y todos los datos sincronizados de nuestra base de datos activa, revoca la autorización de Sign in with Apple de la app cuando hay una almacenada, solicita a RevenueCat que elimine el registro de compras vinculado a tu cuenta (incluida cualquier atribución de Apple Ads almacenada con él) y elimina los datos de esa cuenta del dispositivo en el que la eliminas. En iOS 1.17 puedes acceder a Eliminar cuenta desde Ajustes → Cuenta o desde el menú de la cuenta de la pantalla de suscripción, incluso sin una suscripción activa. Las copias locales en tus otros dispositivos ya no pueden sincronizarse y permanecen allí hasta que elimines la app en esos dispositivos o las borres desde la pantalla de inicio de sesión cuando te ofrezca hacerlo.',
        'Nuestro proveedor de base de datos conserva copias de seguridad diarias durante 7 días. Los datos eliminados pueden permanecer en esas copias hasta que caduquen; las copias de seguridad se usan solo para la recuperación ante desastres. También podemos conservar una copia de seguridad semanal cifrada durante un máximo de 90 días con el mismo fin.',
        'Eliminar tu cuenta no cancela una suscripción del App Store; gestiónala o cancélala en los ajustes de tu cuenta de Apple. Apple conserva su propio registro de tus transacciones del App Store.',
        'Cerrar sesión no elimina tus datos sincronizados; solo elimina los tokens push del temporizador compartido de ese dispositivo. Los cambios que aún no se han sincronizado se quedan en el dispositivo hasta que la misma cuenta vuelva a iniciar sesión.',
        'TelemetryDeck gestiona los registros de analítica del producto según sus prácticas de conservación, y estos no se usan para restaurar tu historial de concentración. Los socios de medición publicitaria conservan los datos de eventos según sus propias políticas.',
        'La atribución de Apple Ads (iPhone, a partir de iOS 1.25) la conserva RevenueCat con el registro de compras vinculado a tu cuenta mientras ese registro exista. Cerrar sesión no la elimina. Cuando eliminas tu cuenta, solicitamos a RevenueCat que elimine de forma permanente ese registro, incluida la atribución; RevenueCat procesa las solicitudes de eliminación de forma asíncrona. El token de atribución en sí caduca 24 horas después de que Apple lo genera.',
      ],
    },
    export: {
      title: 'Exportación',
      body: 'Ajustes → Cuenta → Exportar mis datos guarda un archivo JSON con tus sesiones, tus objetivos diarios, los ajustes sincronizados y el perfil de la cuenta. Los datos que aún no se han movido a una cuenta también se pueden exportar desde la pantalla de inicio de sesión. No se incluyen el registro temporal del temporizador compartido ni los tokens push.',
    },
    analytics: {
      title: 'Analítica del producto',
      introBeforeLink: 'Usamos',
      introAfterLink:
        ', un servicio de analítica centrado en la privacidad, para entender cómo se usa la app en el Mac y el iPhone (por ejemplo: sesiones de concentración o descanso iniciadas o completadas, apertura del historial, cambios en los ajustes, resultados del permiso de notificaciones, progreso en los pasos de la configuración inicial, eventos del embudo de la pantalla de suscripción y de suscripción, y determinados diagnósticos de valoraciones o de migración). Las señales no incluyen texto libre, nombres, correos electrónicos, notas de sesión ni el contenido de tu historial de concentración.',
      identifier:
        'TelemetryDeck identifica las instalaciones con un identificador cifrado mediante hash y limitado al dispositivo, y puede añadir metadatos del dispositivo no personales (como el modelo, la versión del sistema operativo y la configuración regional). Estos datos de analítica del producto se usan para mejorar la app, nosotros no los vinculamos a tu identidad y están separados de la medición publicitaria que se describe más abajo.',
      learnMore: 'Más información:',
      faqLabel: 'Preguntas frecuentes sobre privacidad de TelemetryDeck',
    },
    advertising: {
      title: 'Medición publicitaria (iPhone, a partir de iOS 1.17)',
      intro:
        'Anunciamos Pomodoro en plataformas como Google, Instagram y TikTok. La app no muestra anuncios. A partir de iOS 1.17, la app de iPhone incluye Google Analytics for Firebase, el Meta SDK y el TikTok Events SDK para que podamos medir si nuestros propios anuncios generan instalaciones, configuraciones iniciales completadas, visualizaciones de la pantalla de suscripción, pruebas y suscripciones. Estos kits están vinculados solo a la app de iPhone, no a la de Mac. La atribución de Apple Ads a través de RevenueCat, añadida en iOS 1.25, funciona de otra manera y se describe en su propia sección más abajo.',
      items: [
        {
          label: 'Para todos (sin rastreo):',
          body: 'Cuando no se autoriza el rastreo, las instalaciones elegibles fuera de las regiones excluidas que se indican más abajo pueden seguir usando Google Analytics for Firebase con los consentimientos publicitarios denegados. En ese modo, los eventos se usan para establecer los valores de conversión de SKAdNetwork de Apple, de modo que Apple pueda informar a las redes publicitarias (incluidas Meta y TikTok) de una atribución de instalaciones anónima y diferida. El TikTok Events SDK se inicia al abrir la app en un modo limitado con el rastreo desactivado; sus eventos de instalación y apertura se quedan en el dispositivo y solo se envían a TikTok si más adelante permites el rastreo. Meta no recibe datos de medición en este modo. Esta vía limitada de Google Analytics es una medición de la app mediante el mecanismo de atribución de Apple, no un rastreo entre apps con el identificador para anunciantes (IDFA).',
        },
        {
          label: 'Solo si permites el rastreo:',
          body: 'Después de tu primera sesión de Concentración o Cronómetro completada, la app solicita permiso mediante App Tracking Transparency. De iOS 17 a iOS 25, la solicitud de ATT se muestra directamente. En iOS 26 o posterior, primero se muestra la hoja de rango de edad declarado de Apple, y la solicitud de ATT solo aparece después si indicas que tienes 18 años o más. Si permites el rastreo, los momentos de la app que se indican más abajo también pueden enviarse a Meta, TikTok y Google. Los datos que se usan para el rastreo cuando lo permites incluyen el ID del dispositivo (IDFA), la interacción con el producto, la ubicación aproximada y el historial de compras, junto con identificadores del dispositivo limitados a la app (como el identificador para el proveedor) e información básica del dispositivo (como el modelo, la versión del sistema operativo, el idioma, la zona horaria y la dirección IP) para que esos socios puedan relacionarlos con interacciones con nuestros anuncios. En esta versión no se añadieron nuevos tipos de datos. Puedes cambiar tu elección más adelante en Ajustes de iOS → Privacidad y seguridad → Rastreo. Todas las funciones de la app funcionan igual elijas lo que elijas. La personalización de anuncios siempre está desactivada en nuestra configuración de Firebase. A partir de iOS 1.25, permitir el rastreo también puede hacer que la atribución de Apple Ads sea Detallada, como se describe en Atribución de Apple Ads.',
        },
        {
          label: 'Los momentos de la app:',
          body: 'Los momentos que pueden medirse incluyen la apertura o activación de la app, el progreso y la finalización de la configuración inicial, la presentación de la pantalla de suscripción, la primera sesión de concentración completada y las conversiones de prueba gratuita, suscripción o compra De por vida (incluidos el identificador del producto, el precio, la moneda y el identificador de transacción del App Store cuando corresponda). También pueden registrarse diagnósticos del embudo de suscripción en Firebase cuando ese proveedor está habilitado.',
        },
        {
          label: 'Lo que nunca se envía:',
          body: 'Lo que nunca se envía a los socios de medición publicitaria: tu dirección de correo electrónico, tu nombre, tu ID de cuenta de Pomodoro, el contenido de tu historial de concentración, los nombres de las etiquetas, las notas de sesión ni tus selecciones de Protección de concentración. RevenueCat, que gestiona las compras de Pomodoro Pro, recibe tu ID de cuenta junto con el token de atribución de Apple Ads, como se describe en Atribución de Apple Ads.',
        },
        {
          label: 'Dónde se desactiva la medición:',
          body: 'Meta y TikTok no reciben datos de las personas que indican una edad inferior a 18 años o que rechazan la solicitud de edad o de ATT, de las instalaciones desde TestFlight o App Review, ni de las cuentas del App Store del Espacio Económico Europeo, el Reino Unido y Suiza. Para esos usuarios, Google Analytics for Firebase funciona con todos los consentimientos publicitarios denegados. La atribución de instalaciones de todos los usuarios puede seguir realizándose a través de SKAdNetwork de Apple, que preserva la privacidad: Apple envía a las redes publicitarias (incluidas TikTok y Meta) notificaciones de instalación (postbacks) agregadas y anonimizadas. Google Analytics for Firebase establece los valores de conversión de SKAdNetwork. La atribución Estándar de Apple Ads a través de RevenueCat no está limitada por estas exclusiones; consulta Atribución de Apple Ads más abajo.',
        },
      ],
      learnMore: 'Más información:',
      googleLinkLabel: 'Cómo usa Google la información de las apps que utilizan sus servicios',
      metaLinkLabel: 'Política de privacidad de Meta',
      tiktokLinkLabel: 'Política de privacidad de TikTok',
    },
    appleAdsAttribution: {
      title: 'Atribución de Apple Ads (iPhone, a partir de iOS 1.25)',
      intro:
        'También anunciamos Pomodoro con Apple Ads en el App Store. A partir de iOS 1.25, la app de iPhone usa RevenueCat, que ya gestiona las compras de Pomodoro Pro, para saber si una instalación provino de una de nuestras campañas de Apple Ads, de modo que podamos ver qué campañas generan pruebas y suscripciones. Para ello se usa el framework AdServices de Apple a través del SDK de RevenueCat (versión 5.98.0). La app de Mac no usa la atribución de Apple Ads.',
      items: [
        {
          label: 'Qué se envía y cuándo:',
          body: 'Después de que inicias sesión en el iPhone, el framework AdServices de Apple genera en tu dispositivo un token de atribución válido durante 24 horas. La app envía este token a RevenueCat junto con tu ID de cuenta de Pomodoro, el mismo identificador que RevenueCat ya usa para tus compras. Al igual que todas las solicitudes del SDK de RevenueCat, esta solicitud también incluye el identificador para el proveedor (IDFV) de la app e información básica del dispositivo (como el modelo y la versión del sistema operativo). No se envía nada antes de que inicies sesión. Si ya tienes la sesión iniciada cuando actualizas a iOS 1.25, el token se envía la primera vez que abres la app actualizada. El token se envía como máximo una vez por cada cuenta en cada instalación de la app.',
        },
        {
          label: 'Qué recibe RevenueCat de Apple:',
          body: 'RevenueCat usa el token para solicitar a Apple el registro de atribución. Si la instalación provino de una de nuestras campañas de Apple Ads, RevenueCat almacena los valores que devuelve Apple, como la campaña, el grupo de anuncios, la palabra clave, el anuncio y el país o región de la campaña, con el registro de cliente vinculado a tu cuenta, para que las pruebas, las suscripciones y las renovaciones puedan atribuirse a esa campaña. Si la instalación no provino de Apple Ads, o Apple no puede relacionarla, no se registra ninguna campaña.',
        },
        {
          label: 'Atribución Estándar (no requiere permiso de rastreo):',
          body: 'La atribución Estándar no requiere el permiso de App Tracking Transparency (ATT). Se usa sea cual sea tu elección de rastreo, incluso si rechazas el rastreo o nunca se te pregunta, y no está limitada por las exclusiones de edad, región o TestFlight descritas en Medición publicitaria. En un nuevo inicio de sesión, el token se envía justo después de iniciar sesión, antes de la pregunta de rastreo que sigue a tu primera sesión completada, por lo que la atribución suele ser Estándar.',
        },
        {
          label: 'Atribución Detallada (solo si permites el rastreo):',
          body: 'La atribución Detallada también puede incluir la fecha y la hora en que tocaste o viste el anuncio, cuando Apple las proporciona. Solo es posible si el rastreo ya está permitido para la app cuando se genera el token: por ejemplo, si permitiste el rastreo en la solicitud de ATT existente descrita en Medición publicitaria antes del envío del token (incluso en una versión anterior de la app), o si lo permites más tarde mientras todavía no se ha enviado ningún token para tu cuenta porque un intento anterior no se completó. Permitir el rastreo no muestra ninguna solicitud adicional. La app no pide el rastreo a las personas que indican una edad inferior a 18 años, por lo que la atribución Detallada solo se les puede aplicar si el rastreo ya estaba permitido para la app antes de que indicaran su edad.',
        },
        {
          label: 'Lo que no se usa:',
          body: 'La atribución de Apple Ads no usa el identificador para anunciantes (IDFA) ni añade ningún permiso nuevo. No envía tu dirección de correo electrónico, tu nombre, tu historial de concentración, los nombres de las etiquetas, las notas de sesión ni tus selecciones de Protección de concentración.',
        },
        {
          label: 'Conservación y eliminación:',
          body: 'RevenueCat conserva la atribución con el registro de compras vinculado a tu cuenta mientras ese registro exista. Cuando eliminas tu cuenta, solicitamos a RevenueCat que elimine de forma permanente ese registro, incluida la atribución. Apple gestiona sus propios datos de Apple Ads conforme a la política de privacidad de Apple.',
        },
      ],
      learnMore: 'Más información:',
      revenueCatLinkLabel: 'Política de privacidad de RevenueCat',
      appleLinkLabel: 'Publicidad y privacidad de Apple',
    },
    appStoreUpdates: {
      title: 'Actualizaciones del App Store',
      body: 'Si usas “Buscar actualizaciones” en Ajustes, la app puede conectarse con Apple para comprobar si hay una versión más reciente disponible en el App Store.',
    },
    launchAtLogin: {
      title: 'Abrir al iniciar sesión (Mac)',
      body: 'Si activas Abrir al iniciar sesión en Ajustes en el Mac, la app usa las API del sistema macOS para registrarse como elemento de inicio de sesión. Tú controlas esta preferencia y puedes desactivarla en cualquier momento.',
    },
    notifications: {
      title: 'Notificaciones y Actividades en vivo (iPhone y iPad)',
      body: 'En el iPhone y el iPad, las notificaciones locales y las Actividades en vivo opcionales te ayudan a ver cuándo termina una sesión o a mantener visible una sesión activa en la pantalla de bloqueo y en la Dynamic Island. A partir de iOS 1.17, la app también puede programar un recordatorio local antes de que termine una prueba gratuita elegible; las alertas de fin de sesión y los recordatorios de la prueba son notificaciones locales, no mensajes push de nuestros servidores. El permiso se solicita cuando decides activar las funciones relacionadas. A partir de iOS 1.21, cuando tienes la sesión iniciada en más de un iPhone o iPad, nuestros servidores envían notificaciones push silenciosas en segundo plano y actualizaciones de Actividades en vivo a través del servicio de notificaciones push de Apple (Apple Push Notification service), para que una sesión iniciada, pausada o detenida en un dispositivo se refleje en los demás. Estas notificaciones push solo contienen información del temporizador (fase, horas de inicio y fin, tiempo en pausa, y el número de sesiones y el tiempo de concentración de hoy), no tu correo electrónico, los nombres de las etiquetas ni las notas de sesión. Apple se encarga de la entrega, que no está garantizada. Puedes desactivar las Actividades en vivo de la app en los Ajustes de iOS.',
    },
    whatWeDoNotDo: {
      title: 'Lo que no hacemos',
      items: [
        'No mostramos anuncios dentro de la app',
        'No vendemos información personal',
        'No compartimos tu correo electrónico, tu ID de cuenta, tu historial de concentración, los nombres de las etiquetas, las notas de sesión ni tus selecciones de Protección de concentración con plataformas publicitarias',
        'No accedemos a tus contactos, fotos, ubicación precisa, cámara ni micrófono con fines de analítica',
        'No recopilamos ni subimos detalles de uso de Tiempo de uso más allá de los tokens opacos que Apple proporciona para Protección de concentración en tu dispositivo',
      ],
    },
    children: {
      title: 'Niños',
      body: `${PULSE_APP_NAME} no recopila a sabiendas información personal de niños más allá de lo que una cuenta necesita para sincronizarse, como se describe arriba. Las señales de analítica del producto son anónimas y no incluyen contenido personal. A partir de iOS 1.17, Meta, TikTok y Google nunca miden con fines publicitarios a las personas que indican una edad inferior a 18 años a través de la hoja de rango de edad declarado de Apple, y en iOS 26 o posterior la solicitud de App Tracking Transparency solo se muestra a quienes indican que tienen 18 años o más. A partir de iOS 1.25, la atribución Estándar de Apple Ads, que no requiere permiso de rastreo, se aplica a todos los usuarios de iPhone con sesión iniciada, incluidas las personas menores de 18 años. Como la app no pide el rastreo a las personas que indican una edad inferior a 18 años, la atribución Detallada solo se les aplica si el rastreo ya estaba permitido para la app antes de que indicaran su edad.`,
    },
    privacyRights: {
      title: 'Tus derechos de privacidad (incluidos el RGPD y la KVKK)',
      intro:
        'Según dónde vivas, puedes tener derechos en virtud del Reglamento General de Protección de Datos de la UE y el Reino Unido (RGPD, en inglés GDPR), la Ley de Protección de Datos Personales de Turquía (KVKK) y leyes similares. Con sujeción a la legislación aplicable, estos pueden incluir el derecho a:',
      items: [
        'Solicitar acceso a los datos personales que tenemos sobre tu cuenta',
        'Solicitar la rectificación de datos personales inexactos',
        'Exportar tus datos desde la app (Ajustes → Cuenta → Exportar mis datos)',
        'Eliminar tu cuenta y los datos sincronizados (Ajustes → Cuenta → Eliminar cuenta, o el menú de la cuenta de la pantalla de suscripción del iPhone) o pedirnos ayuda con la eliminación',
        'Oponerte a determinados tratamientos o limitarlos cuando la ley reconozca ese derecho',
        'Presentar una reclamación ante tu autoridad local de protección de datos',
      ],
      closing:
        'Los datos de la cuenta y de sincronización se almacenan en la Unión Europea con nuestro encargado del tratamiento Supabase. Para ejercer estos derechos, usa los controles de la app cuando estén disponibles o escríbenos a la dirección de correo electrónico que aparece más abajo. Respondemos a las solicitudes verificadas según lo exija la legislación aplicable. No vendemos datos personales.',
    },
    changes: {
      title: 'Cambios',
      body: 'Si esta política cambia, la versión actualizada se publicará en esta URL con una nueva fecha de “Última actualización”.',
    },
    contact: {
      title: 'Contacto',
      body: 'Preguntas sobre esta política o sobre los derechos de privacidad:',
    },
  },
}
