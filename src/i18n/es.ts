import type { Dictionary } from "./pt";

export const es: Dictionary = {
  meta: {
    title: "Nexia Solutions | Consultoría, Automatización de Procesos y Webs",
    description:
      "Consultoría de procesos, automatización con IA y webs para empresas. Conectamos los sistemas que ya utiliza y acabamos con el trabajo repetitivo.",
  },
  nav: {
    links: {
      servicos: "Servicios",
      processo: "Cómo trabajamos",
      calculadora: "Calculadora",
      websites: "Webs",
      faq: "FAQ",
      contacto: "Contacto",
    },
    cta: "Diagnóstico gratuito",
    toggleTheme: "Cambiar modo oscuro",
    openMenu: "Abrir menú",
    language: "Idioma",
  },
  hero: {
    title: "Quitamos el trabajo repetitivo de las manos de su equipo.",
    subtitle:
      "Facturas copiadas a Excel, PDFs leídos línea a línea, emails reenviados a mano. Conectamos los sistemas que ya utiliza para que todo eso se haga solo. También hacemos webs.",
    cta: "Solicitar diagnóstico gratuito",
    ctaSecondary: "Calcular mi ahorro",
    example: {
      invoice: "Factura",
      supplier: "Papelería Ejemplo, S.L.",
      date: "Fecha",
      due: "Vencimiento",
      item1: "Papel A4",
      item2: "Tóner negro",
      net: "Base",
      vat: "IVA 23 %",
      total: "Total",
      extracted: "Datos extraídos",
      fieldSupplier: "Proveedor",
      fieldNumber: "N.º",
      posted: "Registrada en el ERP",
      caption: "Una factura en PDF y lo que llega a su sistema. Ejemplo con datos ficticios.",
    },
  },
  services: {
    title: "Qué hacemos",
    consulting: {
      title: "Consultoría de procesos",
      text: "Antes de tocar la tecnología, miramos cómo trabaja su equipo y le decimos qué merece la pena cambiar.",
      items: [
        "Mapa de los procesos actuales",
        "Tareas que no aportan nada",
        "Lista de mejoras por prioridad",
        "Indicadores para medir el resultado",
      ],
    },
    automation: {
      title: "Automatización e IA",
      text: "Conectamos sus programas y usamos IA para leer documentos. Es nuestro foco principal.",
      items: [
        "Emails, alertas, aprobaciones e informes",
        "Lectura de facturas, contratos y PDFs",
        "Conexión entre ERP, CRM, Excel y Outlook",
        "Asistentes internos y clasificación de documentos",
      ],
    },
    web: {
      title: "Webs y software",
      text: "Webs y aplicaciones a medida, que pueden conectarse a sus automatizaciones.",
      items: [
        "Webs para empresas",
        "Webs en varios idiomas",
        "Portales de cliente",
        "Aplicaciones internas",
      ],
    },
  },
  beforeAfter: {
    title: "Una factura, antes y después",
    description: "Lo que ocurre con una factura de proveedor que llega por email.",
    manualLabel: "Hoy, a mano",
    autoLabel: "Con la automatización",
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
      "La IA la lee, la valida y la registra en el ERP",
      "El fichero se archiva y se avisa a contabilidad",
      "El equipo solo revisa las excepciones",
    ],
    metricLabels: ["Tiempo por factura", "Errores", "Si el volumen se duplica"],
    manualMetrics: ["Unos 15 minutos", "Errores de tecleo", "El doble de horas"],
    autoMetrics: ["Segundos", "Validación automática", "Solo más excepciones que revisar"],
    note: "Ejemplo ilustrativo de un proceso típico. Los valores reales dependen de cada empresa.",
  },
  calculator: {
    title: "¿Cuánto le cuesta el trabajo repetitivo?",
    description: "Ajuste los valores para obtener una estimación.",
    people: "Personas implicadas",
    hours: "Horas semanales en tareas repetitivas (por persona)",
    cost: "Coste por hora de cada persona",
    hoursUnit: "h",
    perYear: "al año",
    savedMoney: "Ahorro estimado",
    savedHours: "Horas recuperadas",
    savedDays: "Días de trabajo liberados",
    assumption:
      "Estimación suponiendo que el 60 % del trabajo repetitivo es automatizable, durante 46 semanas laborables al año.",
    cta: "Solicitar diagnóstico con estos valores",
    prefillProblem: "Automatizar tareas repetitivas",
    prefill:
      "Estimación de la calculadora: {people} persona(s) × {hours} h/semana en tareas repetitivas, a {cost} €/hora. Ahorro estimado: {money} al año ({savedHours} horas).",
  },
  websites: {
    title: "Hacemos su web",
    description:
      "Diseñamos y programamos la web, trabajamos los textos con su ayuda y la dejamos lista para Google. Si quiere, cada solicitud entra directamente en su CRM.",
    features: [
      {
        title: "Diseñada para su empresa",
        text: "Partimos de su marca y de lo que buscan sus clientes.",
      },
      {
        title: "Abre rápido",
        text: "También con mala cobertura móvil.",
      },
      {
        title: "Preparada para Google",
        text: "Estructura, textos y datos cuidados desde el principio.",
      },
      {
        title: "Pensada para el móvil",
        text: "Es donde la abrirá la mayoría de la gente.",
      },
      {
        title: "En varios idiomas",
        text: "Esta, por ejemplo, está en cuatro.",
      },
      {
        title: "Conectada con lo demás",
        text: "Los contactos pueden entrar en el CRM y generar una alerta.",
      },
    ],
    showcaseNote: "Esta web la hemos diseñado y desarrollado nosotros.",
    cta: "Hablar sobre mi web",
    prefillProblem: "Web nueva o renovación de la web",
  },
  process: {
    title: "Cómo trabajamos",
    step: "Etapa",
    duration: "Plazo",
    youGet: "Qué recibe",
    items: [
      {
        title: "Diagnóstico",
        text: "Una conversación sobre sus procesos, para ver qué tiene sentido automatizar.",
        duration: "Gratis, 1 reunión",
        deliverable: "Informe con las oportunidades, por prioridad",
      },
      {
        title: "Requisitos",
        text: "Definimos qué entra en el proyecto, los sistemas que hay que conectar y los objetivos.",
        duration: "1 a 2 semanas",
        deliverable: "Propuesta con alcance, plazos y precio cerrados",
      },
      {
        title: "Desarrollo",
        text: "Construimos la solución y le enseñamos lo que va quedando listo.",
        duration: "1 semana a 3 meses",
        deliverable: "Demostraciones periódicas",
      },
      {
        title: "Implementación",
        text: "Lo ponemos todo en marcha, migramos los datos y formamos al equipo.",
        duration: "1 a 2 semanas",
        deliverable: "Solución en uso y equipo formado",
      },
      {
        title: "Soporte",
        text: "Vigilamos los flujos, corregimos lo que falle y mejoramos lo que haga falta.",
        duration: "Continuo",
        deliverable: "Monitorización, correcciones y mejoras",
      },
    ],
  },
  useCases: {
    title: "Qué podemos automatizar",
    items: [
      {
        title: "Lectura de PDFs por lotes",
        text: "Con validación e historial de lo leído.",
      },
      {
        title: "Clasificación de documentos",
        text: "Cada archivo en su carpeta, con etiquetas.",
      },
      {
        title: "Informes periódicos",
        text: "Generados y enviados en la fecha acordada.",
      },
      {
        title: "Emails",
        text: "Clasificación, respuestas y reenvíos.",
      },
      {
        title: "Hojas de Excel",
        text: "Las que hoy se actualizan a mano cada semana.",
      },
      {
        title: "Facturación",
        text: "Emisión, verificación y conciliación.",
      },
    ],
    sectors:
      "Se nota más donde hay muchos documentos: abogados, procuradores, asesorías contables, consultoras, clínicas, industria y departamentos financieros o de recursos humanos.",
  },
  faq: {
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
    stepOf: "Paso {n} de 2",
    step1Title: "Lo esencial",
    step2Title: "Detalles opcionales",
    step2Hint: "Estos datos nos ayudan a preparar el diagnóstico, pero puede dejarlos en blanco.",
    next: "Continuar",
    back: "Volver",
    needLabel: "¿Qué necesita?",
    promises: [
      "Diagnóstico gratuito y sin compromiso",
      "Respuesta en menos de 24 horas",
      "Datos tratados según el RGPD",
    ],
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
      problema: {
        label: "Problema que quiere resolver",
        placeholder: "Ej.: Lectura manual de facturas",
      },
      descricao: {
        label: "Describa el problema",
        placeholder:
          "¿Qué procesos son manuales hoy? ¿Qué sistemas utiliza? ¿Cuál es el volumen mensual?",
      },
    },
    submit: "Solicitar diagnóstico gratuito",
    submitting: "Enviando...",
    privacyNote:
      "Sus datos se tratan de forma confidencial, de conformidad con el RGPD. Más información en nuestra",
    privacyLink: "Política de Privacidad",
    successTitle: "Solicitud enviada",
    successDesc: "Nuestro equipo se pondrá en contacto con usted en menos de 24 horas.",
    errorTitle: "Su solicitud no se ha enviado",
    errorDesc:
      "Debido a un fallo, su solicitud no se ha enviado. Los datos que ha introducido siguen en el formulario: inténtelo de nuevo o contáctenos en geralnexia@gmail.com.",
  },
  pages: {
    websites: {
      title: "Creación de webs para empresas | Nexia Solutions",
      description:
        "Diseñamos y programamos la web de su empresa: rápida, preparada para Google y conectada a su CRM, si quiere.",
    },
    calculadora: {
      title: "Calculadora de ahorro | Nexia Solutions",
      description:
        "Calcule cuánto cuesta al año el trabajo repetitivo en su empresa y cuánto puede recuperar con la automatización.",
    },
    processo: {
      title: "Cómo trabajamos | Nexia Solutions",
      description:
        "Las cinco etapas de un proyecto, del diagnóstico gratuito al soporte, con plazos y lo que recibe en cada una.",
    },
    contacto: {
      title: "Contacto | Nexia Solutions",
      description:
        "Solicite un diagnóstico gratuito o hable con nosotros por teléfono, email o WhatsApp.",
    },
  },
  websitesPage: {
    link: "Ver la página de webs",
    featuresTitle: "Qué incluye",
    stepsTitle: "Cómo se hace su web",
    steps: [
      {
        title: "Conversación",
        text: "Hablamos de la empresa, de los clientes y de lo que la web tiene que hacer. Recibe una propuesta con plazo y precio.",
      },
      {
        title: "Diseño y textos",
        text: "Trabajamos el aspecto y el contenido con usted antes de pasar al resto.",
      },
      {
        title: "Construcción",
        text: "Programamos la web y le enseñamos lo que va quedando listo.",
      },
      {
        title: "Publicación",
        text: "Publicamos la web en su dominio y comprobamos que todo funciona.",
      },
    ],
    faqTitle: "Preguntas sobre webs",
    faq: [
      {
        q: "¿Cuánto cuesta una web?",
        a: "Depende del número de páginas, de los idiomas y de las conexiones con otros sistemas. La primera conversación es gratuita y la propuesta lleva el precio cerrado.",
      },
      {
        q: "¿Cuánto tiempo lleva?",
        a: "Una web pequeña se hace más rápido que un portal. El plazo queda escrito en la propuesta.",
      },
      {
        q: "Ya tengo una web. ¿Pueden renovarla?",
        a: "Sí. Vemos qué merece la pena aprovechar y qué es mejor rehacer.",
      },
      {
        q: "¿Y después de publicarla?",
        a: "Si quiere, seguimos cuidando la web con una cuota mensual de soporte.",
      },
    ],
  },
  calculatorMethod: {
    title: "Cómo hacemos la cuenta",
    items: [
      {
        title: "Horas al año",
        text: "Multiplicamos las personas por las horas semanales y por 46 semanas, para descontar vacaciones y festivos.",
      },
      {
        title: "Lo que se puede automatizar",
        text: "Contamos solo el 60 % de esas horas. Es un supuesto nuestro, no una garantía: hay tareas que dan más y otras que dan menos.",
      },
      {
        title: "Valor en euros",
        text: "Multiplicamos las horas recuperadas por el coste por hora que ha indicado.",
      },
      {
        title: "Lo que queda fuera",
        text: "El coste del proyecto y del soporte. Esos importes van en la propuesta, para que pueda comparar.",
      },
    ],
  },
  closing: {
    title: "Díganos qué le quita tiempo.",
    text: "La primera reunión es gratuita. Al final, sabe qué merece la pena automatizar y por dónde empezar.",
  },
  footer: {
    tagline:
      "Automatización de procesos, consultoría y webs para empresas. Ponte de Lima, Portugal.",
    servicesTitle: "Servicios",
    services: ["Consultoría de procesos", "Automatización e IA", "Webs"],
    companyTitle: "Empresa",
    company: ["Cómo trabajamos", "Qué podemos automatizar", "FAQ"],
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
    ptOnlyNotice:
      "Esta es una traducción facilitada a título informativo. En caso de discrepancia, prevalece la versión portuguesa.",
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
    title: "Página no encontrada",
    text: "Puede que la dirección sea incorrecta o que la página ya no exista.",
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
