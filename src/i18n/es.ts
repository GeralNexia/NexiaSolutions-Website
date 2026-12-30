import type { Dictionary } from "./pt";

export const es: Dictionary = {
  meta: {
    title: "Nexia Solutions | Consultoría, Automatización de Procesos y Webs",
    description:
      "Consultoría y mejora de procesos, automatización con Inteligencia Artificial y webs de excelencia para empresas que quieren trabajar mejor y crecer.",
  },
  nav: {
    links: {
      servicos: "Servicios",
      processo: "Cómo Trabajamos",
      setores: "Sectores",
      calculadora: "Calculadora",
      websites: "Webs",
      faq: "FAQ",
      contacto: "Contacto",
    },
    cta: "Diagnóstico Gratuito",
    toggleTheme: "Cambiar modo oscuro",
    openMenu: "Abrir menú",
    language: "Idioma",
  },
  hero: {
    badge: "Automatización e IA para empresas",
    title1: "Automatizamos procesos.",
    title2: "Impulsamos empresas.",
    subtitle:
      "Analizamos cómo trabaja su empresa, automatizamos lo repetitivo y creamos webs a la altura de su negocio. Menos tiempo perdido, más resultados.",
    cta: "Solicitar Diagnóstico Gratuito",
    ctaSecondary: "Calcular mi ahorro",
    pillars: [
      {
        label: "Consultoría",
        detail: "Analizamos y mejoramos procesos",
      },
      {
        label: "Automatización & IA",
        detail: "Eliminamos tareas repetitivas",
      },
      {
        label: "Webs",
        detail: "Sitios que convierten visitas",
      },
    ],
    areasLabel: "Especialistas en",
    areas: ["Automatización de procesos", "Procesos financieros", "Logística inteligente", "Inteligencia Artificial", "Webs de referencia"],
    pipelineTitle: "Nexia Solutions · Pipeline de Automatización",
    steps: [
      { label: "PDF", detail: "Documento recibido" },
      { label: "IA", detail: "Lectura inteligente" },
      { label: "Extracción de Datos", detail: "Campos estructurados" },
      { label: "Dashboard", detail: "Visión en tiempo real" },
      { label: "Automatización", detail: "Flujo activado" },
      { label: "Resultado", detail: "Tiempo ahorrado" },
    ],
  },
  problems: {
    eyebrow: "El Problema",
    title: "Lo que frena su operación cada día",
    description:
      "Antes de automatizar, identificamos exactamente dónde se escapan el tiempo y el dinero.",
    items: [
      { title: "Horas desperdiciadas", text: "Equipos atrapados en tareas repetitivas de bajo valor." },
      { title: "Procesos manuales", text: "Flujos que dependen de copiar, pegar y de la memoria humana." },
      { title: "Errores humanos", text: "Fallos en la introducción de datos con un coste real." },
      { title: "Información dispersa", text: "Datos repartidos entre emails, Excel, unidades y carpetas compartidas." },
      { title: "Falta de integración", text: "Sistemas que no se comunican entre sí." },
      { title: "PDFs revisados a mano", text: "Contratos y facturas leídos línea a línea." },
    ],
    cta: "Nosotros resolvemos estos problemas.",
  },
  services: {
    eyebrow: "Servicios",
    title: "Tres frentes, un objetivo: su empresa funcionando mejor",
    description: "Empezamos por entender su negocio, automatizamos lo que tiene sentido y le damos una presencia digital a la altura.",
    focus: "Nuestro foco",
    consulting: {
      tag: "01 · Consultoría",
      title: "Consultoría y mejora de procesos",
      text: "Antes de tocar la tecnología, observamos cómo trabaja su equipo. Mapeamos, medimos y proponemos mejoras concretas.",
      items: [
        "Mapeo de procesos",
        "Identificación de desperdicios",
        "Plan de mejora priorizado",
        "Indicadores de rendimiento",
      ],
    },
    automation: {
      tag: "02 · Automatización & IA",
      ai: "IA",
      title: "Automatización de procesos con Inteligencia Artificial",
      text: "Conectamos sistemas, leemos documentos y lanzamos flujos de trabajo automáticos, para que su equipo se dedique a lo que realmente aporta valor.",
      capabilities: [
        {
          title: "Workflows automáticos",
          text: "Emails, alertas, aprobaciones e informes sin intervención manual.",
        },
        {
          title: "IA aplicada al negocio",
          text: "Clasificación, asistentes internos y análisis predictivo.",
        },
        {
          title: "Lectura inteligente de documentos",
          text: "Facturas, contratos y PDFs convertidos en datos.",
        },
        {
          title: "Integración de sistemas",
          text: "ERP, CRM, Excel, Outlook y APIs comunicándose entre sí.",
        },
      ],
    },
    web: {
      tag: "03 · Webs & Software",
      title: "Webs de excelencia y software a medida",
      text: "Sitios rápidos, atractivos y pensados para convertir, conectados a sus automatizaciones para que cada contacto entre directo en su proceso.",
      items: [
        "Diseño a medida",
        "Optimizadas para Google y móvil",
        "Multilingües",
        "Portales y aplicaciones web",
      ],
      browser: "su-negocio.es",
    },
  },
  beforeAfter: {
    eyebrow: "Antes y después",
    title: "El mismo proceso. Una fracción del tiempo.",
    description: "Vea lo que ocurre con una factura de proveedor que llega por email, hoy y con una automatización Nexia.",
    manualLabel: "Hoy (manual)",
    autoLabel: "Con Nexia",
    manualSteps: [
      "Abrir el email y descargar el PDF",
      "Leer la factura línea a línea",
      "Copiar los datos a Excel",
      "Introducirlo todo en el ERP",
      "Archivar el fichero en la carpeta correcta",
      "Avisar a contabilidad por email",
    ],
    autoSteps: [
      "La factura llega al email",
      "La IA la lee, valida y registra en el ERP",
      "Archivo y aviso automáticos",
      "El equipo solo revisa las excepciones",
    ],
    metricLabels: ["Tiempo por factura", "Errores", "Volumen"],
    manualMetrics: ["~15 minutos", "Errores de tecleo", "Más facturas, más personas"],
    autoMetrics: ["Segundos", "Validación automática", "Escala sin contratar"],
    note: "Ejemplo ilustrativo basado en un proceso típico. Los valores reales dependen de cada empresa.",
  },
  calculator: {
    eyebrow: "Calculadora de ahorro",
    title: "¿Cuánto le cuesta el trabajo repetitivo?",
    description: "Ajuste los valores y vea una estimación rápida de lo que la automatización puede devolver a su empresa.",
    people: "Personas implicadas",
    hours: "Horas semanales en tareas repetitivas (por persona)",
    cost: "Coste por hora de cada persona",
    hoursUnit: "h",
    perYear: "al año",
    savedMoney: "Ahorro estimado",
    savedHours: "Horas recuperadas",
    savedDays: "Días de trabajo liberados",
    assumption: "Estimación suponiendo que el 60 % del trabajo repetitivo es automatizable, durante 46 semanas laborables al año.",
    cta: "Quiero este ahorro: solicitar diagnóstico",
    prefillProblem: "Automatizar tareas repetitivas",
    prefill: "Estimación de la calculadora: {people} persona(s) × {hours} h/semana en tareas repetitivas, a {cost} €/hora. Ahorro estimado: {money} al año ({savedHours} horas).",
  },
  websites: {
    eyebrow: "Webs",
    title: "Webs que impresionan y trabajan por usted",
    description:
      "Una web no debería ser una tarjeta de visita inmóvil. Creamos webs rápidas y atractivas que convierten visitas en contactos y envían cada solicitud directamente a sus procesos.",
    features: [
      { title: "Diseño a medida", text: "Nada de plantillas genéricas: una web con la identidad de su marca." },
      { title: "Rápida y ligera", text: "Optimizada para abrir rápido, incluso con datos móviles." },
      { title: "Encontrada en Google", text: "Estructura, textos y datos preparados para SEO desde el primer día." },
      { title: "Perfecta en el móvil", text: "Pensada primero para la pantalla de sus clientes." },
      { title: "Multilingüe", text: "Llegue a clientes de otros mercados, en su idioma." },
      { title: "Conectada a sus automatizaciones", text: "Cada contacto entra en el CRM, genera alertas y recibe respuesta automática." },
    ],
    showcaseNote: "Está viendo un ejemplo: esta web ha sido diseñada y desarrollada por Nexia Solutions.",
    mockUrl: "su-negocio.es",
    mockTitle: "Su marca, en primer plano",
    mockCta: "Pedir presupuesto",
    notifications: ["Nueva solicitud de presupuesto", "Contacto añadido al CRM", "Respuesta automática enviada"],
    cta: "Quiero una web así",
    prefillProblem: "Web nueva o renovación de la web",
  },
  process: {
    eyebrow: "Cómo Trabajamos",
    title: "Un recorrido claro, del primer contacto al soporte",
    step: "Etapa",
    youGet: "Recibe",
    items: [
      { title: "Diagnóstico", text: "Analizamos sus procesos e identificamos oportunidades de automatización.", duration: "Gratis · 1 reunión", deliverable: "Informe con las oportunidades priorizadas" },
      { title: "Análisis de requisitos", text: "Definimos alcance, integraciones, datos y objetivos medibles.", duration: "1 a 2 semanas", deliverable: "Propuesta con alcance, plazos y precio cerrados" },
      { title: "Desarrollo", text: "Construimos la solución a medida, con entregas iterativas y visibles.", duration: "1 semana a 3 meses", deliverable: "Demostraciones periódicas de lo que se construye" },
      { title: "Implementación", text: "Ponemos en producción, formamos al equipo y migramos los datos.", duration: "1 a 2 semanas", deliverable: "Solución en producción y equipo formado" },
      { title: "Soporte", text: "Seguimiento continuo, mejoras y monitorización de los flujos.", duration: "Continuo", deliverable: "Monitorización, correcciones y mejoras" },
    ],
  },
  whyUs: {
    eyebrow: "Por qué Nexia",
    title: "Por qué elegir Nexia Solutions",
    description: "No solo vendemos software. Transformamos empresas a través de la tecnología.",
    reasons: [
      "Desarrollo personalizado",
      "Inteligencia Artificial",
      "Seguridad",
      "Escalabilidad",
      "Integración con sistemas existentes",
      "Soporte técnico",
      "Código preparado para crecer",
      "Automatización completa",
    ],
  },
  stats: {
    eyebrow: "Potencial",
    title: "Lo que la automatización puede cambiar en su empresa",
    upTo: "hasta",
    note: "Medias de referencia de lo que es posible en proyectos de automatización. El potencial real de su empresa se evalúa en el diagnóstico gratuito.",
    labels: [
      "Reducción de tareas repetitivas",
      "Más rapidez en los procesos",
      "Reducción de costes operativos",
      "Procesos automáticos",
    ],
  },
  sectors: {
    eyebrow: "Sectores",
    title: "Trabajamos con quienes gestionan mucha información",
    items: [
      "Abogados",
      "Procuradores",
      "Asesorías contables",
      "Consultoras",
      "PYMEs",
      "Industria",
      "Salud",
      "Recursos Humanos",
      "Finanzas",
    ],
  },
  useCases: {
    eyebrow: "Casos de Uso",
    title: "Ejemplos reales de lo que automatizamos",
    items: [
      { title: "Lectura automática de miles de PDFs", text: "Procesamiento por lotes con validación e historial completo." },
      { title: "Clasificación automática de documentos", text: "Cada archivo en su sitio, con etiquetas y metadatos." },
      { title: "Extracción de información", text: "Nombres, fechas, importes y cláusulas convertidos en datos." },
      { title: "Generación automática de informes", text: "Informes recurrentes generados y enviados sin intervención." },
      { title: "Automatización de emails", text: "Clasificación, respuestas y reenvíos automáticos." },
      { title: "Automatización de Excel", text: "Se acabaron las hojas actualizadas a mano cada semana." },
      { title: "Integración ERP", text: "Sincronización bidireccional con su sistema de gestión." },
      { title: "Automatización de facturación", text: "Emisión, verificación y conciliación automáticas." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Preguntas frecuentes",
    items: [
      {
        q: "¿Cuánto cuesta?",
        a: "Depende del alcance. Trabajamos por proyecto y, cuando tiene sentido, con una cuota mensual de soporte. El diagnóstico inicial es gratuito y termina con una propuesta clara, sin costes ocultos.",
      },
      {
        q: "¿Cuánto tiempo lleva?",
        a: "Las automatizaciones sencillas están listas en 1 a 3 semanas. Los proyectos de software a medida o integraciones complejas llevan entre 1 y 3 meses, con entregas parciales a lo largo del camino.",
      },
      {
        q: "¿Puedo integrarlo con mi ERP?",
        a: "Sí. Nos integramos con los principales ERPs y CRMs del mercado a través de APIs, bases de datos o archivos. Si no existe API, encontramos una alternativa segura.",
      },
      {
        q: "¿Mis datos están seguros?",
        a: "Sí. Utilizamos comunicación cifrada, accesos por perfil, registros de auditoría y alojamiento europeo. Cumplimos el RGPD y firmamos acuerdos de confidencialidad siempre que sea necesario.",
      },
      {
        q: "¿Cómo funciona la IA?",
        a: "Los modelos leen sus documentos y devuelven datos estructurados. Nada se publica ni se utiliza para entrenar modelos externos, y puede mantener validación humana en los puntos críticos.",
      },
      {
        q: "¿Ofrecen soporte?",
        a: "Sí. Tras la entrega hacemos seguimiento de los flujos, monitorizamos errores e implementamos mejoras continuas con tiempos de respuesta acordados.",
      },
    ],
  },
  contact: {
    eyebrow: "Contacto",
    stepOf: "Paso {n} de 2",
    step1Title: "Lo esencial",
    step2Title: "Detalles opcionales",
    step2Hint: "Estos datos nos ayudan a preparar el diagnóstico, pero puede dejarlos en blanco.",
    next: "Continuar",
    back: "Volver",
    needLabel: "¿Qué necesita?",
    promises: ["Diagnóstico gratuito y sin compromiso", "Respuesta en menos de 24 horas", "Datos tratados según el RGPD"],
    title: "Solicite su diagnóstico gratuito",
    description:
      "Cuéntenos el problema que quiere resolver. Le responderemos con una propuesta concreta.",
    talkTitle: "Hable con nosotros",
    talkText: "¿Prefiere hablar directamente? Estamos disponibles.",
    location: "Portugal · trabajo remoto y presencial",
    fields: {
      nome: { label: "Nombre", placeholder: "Su nombre" },
      empresa: { label: "Empresa", placeholder: "Nombre de la empresa" },
      email: { label: "Email", placeholder: "nombre@empresa.es" },
      telefone: { label: "Teléfono", placeholder: "+34 600 000 000" },
      colaboradores: { label: "Número de empleados", placeholder: "Ej.: 25" },
      area: { label: "Sector de actividad", placeholder: "Ej.: Contabilidad" },
      problema: { label: "Problema que quiere resolver", placeholder: "Ej.: Lectura manual de facturas" },
      descricao: {
        label: "Describa el problema",
        placeholder: "¿Qué procesos son manuales hoy? ¿Qué sistemas utiliza? ¿Cuál es el volumen mensual?",
      },
    },
    submit: "Solicitar Diagnóstico Gratuito",
    submitting: "Enviando...",
    privacyNote:
      "Sus datos se tratan de forma confidencial, de conformidad con el RGPD. Más información en nuestra",
    privacyLink: "Política de Privacidad",
    successTitle: "¡Solicitud enviada con éxito!",
    successDesc: "Nuestro equipo se pondrá en contacto con usted en menos de 24 horas.",
    errorTitle: "Su solicitud no se ha enviado",
    errorDesc: "Debido a un fallo, su solicitud no se ha enviado. Los datos que ha introducido siguen en el formulario: inténtelo de nuevo o contáctenos en geralnexia@gmail.com.",
  },
  pages: {
  websites: {
    title: "Creación de webs para empresas | Nexia Solutions",
    description: "Diseñamos y programamos la web de su empresa: rápida, preparada para Google y conectada a su CRM, si quiere."
  },
  calculadora: {
    title: "Calculadora de ahorro | Nexia Solutions",
    description: "Calcule cuánto cuesta al año el trabajo repetitivo en su empresa y cuánto puede recuperar con la automatización."
  },
  processo: {
    title: "Cómo trabajamos | Nexia Solutions",
    description: "Las cinco etapas de un proyecto, del diagnóstico gratuito al soporte, con plazos y lo que recibe en cada una."
  },
  contacto: {
    title: "Contacto | Nexia Solutions",
    description: "Solicite un diagnóstico gratuito o hable con nosotros por teléfono, email o WhatsApp."
  }
},
  websitesPage: {
  link: "Ver la página de webs",
  featuresTitle: "Qué incluye",
  stepsTitle: "Cómo se hace su web",
  steps: [
    {
      title: "Conversación",
      text: "Hablamos de la empresa, de los clientes y de lo que la web tiene que hacer. Recibe una propuesta con plazo y precio."
    },
    {
      title: "Diseño y textos",
      text: "Trabajamos el aspecto y el contenido con usted antes de pasar al resto."
    },
    {
      title: "Construcción",
      text: "Programamos la web y le enseñamos lo que va quedando listo."
    },
    {
      title: "Publicación",
      text: "Publicamos la web en su dominio y comprobamos que todo funciona."
    }
  ],
  faqTitle: "Preguntas sobre webs",
  faq: [
    {
      q: "¿Cuánto cuesta una web?",
      a: "Depende del número de páginas, de los idiomas y de las conexiones con otros sistemas. La primera conversación es gratuita y la propuesta lleva el precio cerrado."
    },
    {
      q: "¿Cuánto tiempo lleva?",
      a: "Una web pequeña se hace más rápido que un portal. El plazo queda escrito en la propuesta."
    },
    {
      q: "Ya tengo una web. ¿Pueden renovarla?",
      a: "Sí. Vemos qué merece la pena aprovechar y qué es mejor rehacer."
    },
    {
      q: "¿Y después de publicarla?",
      a: "Si quiere, seguimos cuidando la web con una cuota mensual de soporte."
    }
  ]
},
  calculatorMethod: {
  title: "Cómo hacemos la cuenta",
  items: [
    {
      title: "Horas al año",
      text: "Multiplicamos las personas por las horas semanales y por 46 semanas, para descontar vacaciones y festivos."
    },
    {
      title: "Lo que se puede automatizar",
      text: "Contamos solo el 60 % de esas horas. Es un supuesto nuestro, no una garantía: hay tareas que dan más y otras que dan menos."
    },
    {
      title: "Valor en euros",
      text: "Multiplicamos las horas recuperadas por el coste por hora que ha indicado."
    },
    {
      title: "Lo que queda fuera",
      text: "El coste del proyecto y del soporte. Esos importes van en la propuesta, para que pueda comparar."
    }
  ]
},
  footer: {
    tagline:
      "Transformamos empresas a través de la tecnología: automatización, Inteligencia Artificial y software a medida.",
    servicesTitle: "Servicios",
    services: [
      "Consultoría de Procesos",
      "Automatización Empresarial",
      "Inteligencia Artificial",
      "Integración de Sistemas",
      "Webs y Software",
    ],
    companyTitle: "Empresa",
    company: ["Cómo Trabajamos", "Sectores", "Casos de Uso", "FAQ"],
    legalTitle: "Legal",
    complaintsBook: "Libro de Reclamaciones Electrónico",
    nif: "NIF",
    rights: "Todos los derechos reservados.",
    privacy: "Privacidad",
    terms: "Términos",
    cookies: "Cookies",
  },
  legal: {
    pages: {
      "/politica-de-privacidade": "Política de Privacidad",
      "/termos-de-utilizacao": "Términos de Uso",
      "/politica-de-cookies": "Política de Cookies",
      "/livro-de-reclamacoes": "Libro de Reclamaciones",
    },
    info: "Información legal",
    back: "Volver al inicio",
    lastUpdated: "Última actualización",
    otherDocs: "Otros documentos legales",
    identification: {
      entity: "Entidad",
      nif: "NIF (número fiscal)",
      address: "Dirección",
      email: "Correo electrónico",
      phone: "Teléfono",
      phoneNote: "(llamada a red móvil portuguesa)",
    },
    ptOnlyNotice: "Esta es una traducción facilitada a título informativo. En caso de discrepancia, prevalece la versión portuguesa.",
  },
  intro: {
    boot: "Conectando sistemas",
    tagline: "Tecnología que transforma operaciones",
    lines: ["Automatización de procesos", "Finanzas sin fricción", "Logística inteligente", "Webs de referencia"],
    skip: "Saltar intro",
    ready: "Listo",
  },
  floating: {
    whatsapp: "Hablar por WhatsApp",
    whatsappMessage: "¡Hola! Me gustaría saber más sobre los servicios de Nexia Solutions.",
  },
  cookieBanner: {
    label: "Aviso de cookies",
    text: "Este sitio no utiliza cookies de seguimiento ni de publicidad. Solo guardamos, en su navegador, el tema y el idioma que elija.",
    accept: "Entendido",
    more: "Saber más",
    close: "Cerrar aviso de cookies",
  },
  notFound: {
    pageTitle: "Página no encontrada",
    title: "Esta página no se automatizó… porque no existe.",
    text: "Es posible que la página que busca se haya movido o eliminado, o que la dirección sea incorrecta. Pero podemos ayudarle a encontrar el camino correcto.",
    home: "Volver al inicio",
    cta: "Solicitar diagnóstico gratuito",
    maybe: "Quizás busca",
  },
  error: {
    title: "No se ha podido cargar esta página",
    text: "Se ha producido un error inesperado. Intente actualizar la página o vuelva al inicio.",
    retry: "Intentar de nuevo",
    home: "Volver al inicio",
  },
};
