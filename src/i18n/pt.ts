export const pt = {
  meta: {
    title: "Nexia Solutions | Consultoria, Automação de Processos e Websites",
    description:
      "Consultoria de processos, automação com IA e websites para empresas. Ligamos os sistemas que já usa e acabamos com o trabalho repetitivo.",
  },
  nav: {
    links: {
      servicos: "Serviços",
      processo: "Como trabalhamos",
      calculadora: "Calculadora",
      websites: "Websites",
      faq: "FAQ",
      contacto: "Contacto",
    },
    cta: "Diagnóstico gratuito",
    toggleTheme: "Alternar modo escuro",
    openMenu: "Abrir menu",
    language: "Idioma",
  },
  hero: {
    title: "Tiramos o trabalho repetitivo das mãos da sua equipa.",
    subtitle:
      "Faturas copiadas para o Excel, PDFs lidos linha a linha, emails reencaminhados à mão. Ligamos os sistemas que já usa para que isso se faça sozinho. Também fazemos websites.",
    cta: "Pedir diagnóstico gratuito",
    ctaSecondary: "Calcular a minha poupança",
    example: {
      invoice: "Fatura",
      supplier: "Papelaria Exemplo, Lda.",
      date: "Data",
      due: "Vencimento",
      item1: "Papel A4",
      item2: "Toner preto",
      net: "Base",
      vat: "IVA 23%",
      total: "Total",
      extracted: "Dados extraídos",
      fieldSupplier: "Fornecedor",
      fieldNumber: "N.º",
      posted: "Lançado no ERP",
      caption: "Uma fatura em PDF e o que chega ao seu sistema. Exemplo com dados fictícios.",
    },
  },
  services: {
    title: "O que fazemos",
    consulting: {
      title: "Consultoria de processos",
      text: "Antes de mexer em tecnologia, olhamos para a forma como a sua equipa trabalha e dizemos-lhe o que vale a pena mudar.",
      items: [
        "Mapa dos processos atuais",
        "Tarefas que não acrescentam nada",
        "Lista de melhorias por prioridade",
        "Indicadores para medir o resultado",
      ],
    },
    automation: {
      title: "Automação e IA",
      text: "Ligamos os seus programas e usamos IA para ler documentos. É o nosso foco principal.",
      items: [
        "Emails, alertas, aprovações e relatórios",
        "Leitura de faturas, contratos e PDFs",
        "Ligação entre ERP, CRM, Excel e Outlook",
        "Assistentes internos e classificação de documentos",
      ],
    },
    web: {
      title: "Websites e software",
      text: "Sites e aplicações feitos à medida, que podem ficar ligados às automações.",
      items: [
        "Sites para empresas",
        "Sites em vários idiomas",
        "Portais de cliente",
        "Aplicações internas",
      ],
    },
  },
  beforeAfter: {
    title: "Uma fatura, antes e depois",
    description: "O que acontece a uma fatura de fornecedor que chega por email.",
    manualLabel: "Hoje, à mão",
    autoLabel: "Com a automação",
    manualSteps: [
      "Abrir o email e descarregar o PDF",
      "Ler a fatura linha a linha",
      "Copiar os dados para o Excel",
      "Introduzir tudo no ERP",
      "Arquivar o ficheiro na pasta certa",
      "Avisar a contabilidade por email",
    ],
    autoSteps: [
      "A fatura chega ao email",
      "A IA lê, valida e lança no ERP",
      "O ficheiro é arquivado e a contabilidade avisada",
      "A equipa só revê as exceções",
    ],
    metricLabels: ["Tempo por fatura", "Erros", "Se o volume duplicar"],
    manualMetrics: ["Cerca de 15 minutos", "Erros de digitação", "O dobro das horas"],
    autoMetrics: ["Segundos", "Validação automática", "Só há mais exceções para rever"],
    note: "Exemplo ilustrativo de um processo típico. Os valores reais dependem de cada empresa.",
  },
  calculator: {
    title: "Quanto lhe custa o trabalho repetitivo?",
    description: "Ajuste os valores para ter uma estimativa.",
    people: "Pessoas envolvidas",
    hours: "Horas por semana em tarefas repetitivas (por pessoa)",
    cost: "Custo por hora de cada pessoa",
    hoursUnit: "h",
    perYear: "por ano",
    savedMoney: "Poupança estimada",
    savedHours: "Horas recuperadas",
    savedDays: "Dias de trabalho libertados",
    assumption:
      "Estimativa assumindo que 60% do trabalho repetitivo é automatizável, ao longo de 46 semanas de trabalho por ano.",
    cta: "Pedir diagnóstico com estes valores",
    prefillProblem: "Automatizar tarefas repetitivas",
    prefill:
      "Estimativa da calculadora: {people} pessoa(s) × {hours} h/semana em tarefas repetitivas, a {cost} €/hora. Poupança estimada: {money} por ano ({savedHours} horas).",
  },
  websites: {
    title: "Fazemos o seu website",
    description:
      "Desenhamos e programamos o site, tratamos dos textos com a sua ajuda e deixamo-lo pronto para o Google. Se quiser, cada pedido de contacto entra logo no seu CRM.",
    features: [
      {
        title: "Desenhado para a sua empresa",
        text: "Partimos da sua marca e do que os seus clientes procuram.",
      },
      {
        title: "Abre depressa",
        text: "Também com rede móvel fraca.",
      },
      {
        title: "Preparado para o Google",
        text: "Estrutura, textos e dados tratados desde o início.",
      },
      {
        title: "Pensado para o telemóvel",
        text: "É onde a maioria das pessoas o vai abrir.",
      },
      {
        title: "Em vários idiomas",
        text: "Este, por exemplo, está em quatro.",
      },
      {
        title: "Ligado ao resto",
        text: "Os contactos podem entrar no CRM e gerar um alerta.",
      },
    ],
    showcaseNote: "Este site foi desenhado e desenvolvido por nós.",
    cta: "Falar sobre o meu site",
    prefillProblem: "Website novo ou renovação do site",
  },
  process: {
    title: "Como trabalhamos",
    step: "Etapa",
    duration: "Prazo",
    youGet: "O que recebe",
    items: [
      {
        title: "Diagnóstico",
        text: "Uma conversa sobre os seus processos, para ver o que faz sentido automatizar.",
        duration: "Gratuito, 1 reunião",
        deliverable: "Relatório com as oportunidades, por prioridade",
      },
      {
        title: "Requisitos",
        text: "Definimos o que entra no projeto, os sistemas a ligar e os objetivos.",
        duration: "1 a 2 semanas",
        deliverable: "Proposta com âmbito, prazos e preço fechados",
      },
      {
        title: "Desenvolvimento",
        text: "Construímos a solução e mostramos-lhe o que vai ficando pronto.",
        duration: "1 semana a 3 meses",
        deliverable: "Demonstrações regulares",
      },
      {
        title: "Implementação",
        text: "Pomos tudo a funcionar, migramos os dados e formamos a equipa.",
        duration: "1 a 2 semanas",
        deliverable: "Solução em uso e equipa formada",
      },
      {
        title: "Suporte",
        text: "Vigiamos os fluxos, corrigimos o que falhar e melhoramos o que for preciso.",
        duration: "Contínuo",
        deliverable: "Monitorização, correções e melhorias",
      },
    ],
  },
  useCases: {
    title: "O que podemos automatizar",
    items: [
      {
        title: "Leitura de PDFs em lote",
        text: "Com validação e histórico do que foi lido.",
      },
      {
        title: "Classificação de documentos",
        text: "Cada ficheiro na pasta certa, com etiquetas.",
      },
      {
        title: "Relatórios periódicos",
        text: "Gerados e enviados na data combinada.",
      },
      {
        title: "Emails",
        text: "Triagem, respostas e encaminhamento.",
      },
      {
        title: "Folhas de Excel",
        text: "As que hoje são atualizadas à mão todas as semanas.",
      },
      {
        title: "Faturação",
        text: "Emissão, conferência e reconciliação.",
      },
    ],
    sectors:
      "Faz mais diferença em quem lida com muitos documentos: advogados, solicitadores, gabinetes de contabilidade, consultoras, clínicas, indústria e departamentos financeiros ou de recursos humanos.",
  },
  faq: {
    title: "Perguntas frequentes",
    items: [
      {
        q: "Quanto custa?",
        a: "Depende do âmbito. Trabalhamos por projeto e, sempre que faz sentido, com um valor mensal de suporte. O diagnóstico inicial é gratuito e termina com uma proposta clara, sem custos escondidos.",
      },
      {
        q: "Quanto demora?",
        a: "Automações simples ficam prontas em 1 a 3 semanas. Projetos de software à medida ou integrações complexas variam entre 1 e 3 meses, com entregas parciais ao longo do caminho.",
      },
      {
        q: "Posso integrar com o meu ERP?",
        a: "Sim. Integramos com os principais ERPs e CRMs do mercado através de APIs, base de dados ou ficheiros. Se não existir API, encontramos uma alternativa segura.",
      },
      {
        q: "Os meus dados ficam seguros?",
        a: "Sim. Usamos comunicação encriptada, acessos por perfil, registo de auditoria e alojamento europeu. Cumprimos o RGPD e assinamos NDA sempre que necessário.",
      },
      {
        q: "Como funciona a IA?",
        a: "Os modelos leem os seus documentos e devolvem dados estruturados. Nada é publicado nem usado para treinar modelos externos, e pode manter validação humana nos pontos críticos.",
      },
      {
        q: "Fazem suporte?",
        a: "Fazemos. Após a entrega acompanhamos os fluxos, monitorizamos erros e implementamos melhorias contínuas com tempos de resposta acordados.",
      },
    ],
  },
  contact: {
    stepOf: "Passo {n} de 2",
    step1Title: "O essencial",
    step2Title: "Detalhes opcionais",
    step2Hint: "Estes dados ajudam-nos a preparar o diagnóstico, mas pode deixá-los em branco.",
    next: "Continuar",
    back: "Voltar",
    needLabel: "O que precisa?",
    promises: [
      "Diagnóstico gratuito e sem compromisso",
      "Resposta em menos de 24 horas",
      "Dados tratados segundo o RGPD",
    ],
    title: "Peça o seu diagnóstico gratuito",
    description: "Conte-nos o problema que quer resolver. Respondemos com uma proposta concreta.",
    talkTitle: "Fale connosco",
    talkText: "Prefere falar diretamente? Estamos disponíveis.",
    location: "Portugal · trabalho remoto e presencial",
    fields: {
      nome: { label: "Nome", placeholder: "O seu nome" },
      empresa: { label: "Empresa", placeholder: "Nome da empresa" },
      email: { label: "Email", placeholder: "nome@empresa.pt" },
      telefone: { label: "Telefone", placeholder: "+351 900 000 000" },
      colaboradores: { label: "Número de colaboradores", placeholder: "Ex.: 25" },
      area: { label: "Área de atividade", placeholder: "Ex.: Contabilidade" },
      problema: {
        label: "Problema que quer resolver",
        placeholder: "Ex.: Leitura manual de faturas",
      },
      descricao: {
        label: "Descreva o problema",
        placeholder: "Que processos são manuais hoje? Que sistemas usa? Qual o volume mensal?",
      },
    },
    submit: "Pedir diagnóstico gratuito",
    submitting: "A enviar...",
    privacyNote:
      "Os seus dados são tratados de forma confidencial, em conformidade com o RGPD. Saiba mais na nossa",
    privacyLink: "Política de Privacidade",
    successTitle: "Pedido enviado",
    successDesc: "A nossa equipa entra em contacto consigo em menos de 24 horas.",
    errorTitle: "O pedido não foi submetido",
    errorDesc:
      "Devido a uma falha, o seu pedido não foi submetido. Os dados que preencheu continuam no formulário: tente novamente ou contacte-nos para geralnexia@gmail.com.",
  },
  pages: {
    websites: {
      title: "Criação de websites para empresas | Nexia Solutions",
      description:
        "Desenhamos e programamos o website da sua empresa: rápido, preparado para o Google e ligado ao seu CRM, se quiser.",
    },
    calculadora: {
      title: "Calculadora de poupança | Nexia Solutions",
      description:
        "Calcule quanto custa por ano o trabalho repetitivo na sua empresa e quanto pode recuperar com automação.",
    },
    processo: {
      title: "Como trabalhamos | Nexia Solutions",
      description:
        "As cinco etapas de um projeto, do diagnóstico gratuito ao suporte, com prazos e o que recebe em cada uma.",
    },
    contacto: {
      title: "Contacto | Nexia Solutions",
      description: "Peça um diagnóstico gratuito ou fale connosco por telefone, email ou WhatsApp.",
    },
  },
  websitesPage: {
    link: "Ver a página de websites",
    featuresTitle: "O que inclui",
    stepsTitle: "Como se faz o seu site",
    steps: [
      {
        title: "Conversa",
        text: "Falamos sobre a empresa, os clientes e o que o site tem de fazer. Recebe uma proposta com prazo e preço.",
      },
      {
        title: "Desenho e textos",
        text: "Tratamos do aspeto e do conteúdo consigo, antes de avançar para o resto.",
      },
      {
        title: "Construção",
        text: "Programamos o site e mostramos-lhe o que vai ficando pronto.",
      },
      {
        title: "Publicação",
        text: "Pomos o site no ar, no seu domínio, e confirmamos que tudo funciona.",
      },
    ],
    faqTitle: "Perguntas sobre websites",
    faq: [
      {
        q: "Quanto custa um website?",
        a: "Depende do número de páginas, dos idiomas e das ligações a outros sistemas. A primeira conversa é gratuita e a proposta traz o preço fechado.",
      },
      {
        q: "Quanto tempo demora?",
        a: "Um site pequeno faz-se mais depressa do que um portal. O prazo fica escrito na proposta.",
      },
      {
        q: "Já tenho um site. Podem renová-lo?",
        a: "Sim. Vemos o que vale a pena aproveitar e o que é melhor refazer.",
      },
      {
        q: "E depois de publicado?",
        a: "Se quiser, continuamos a acompanhar o site com um valor mensal de suporte.",
      },
    ],
  },
  calculatorMethod: {
    title: "Como fazemos a conta",
    items: [
      {
        title: "Horas por ano",
        text: "Multiplicamos as pessoas pelas horas por semana e por 46 semanas, para descontar férias e feriados.",
      },
      {
        title: "O que se pode automatizar",
        text: "Contamos só 60% dessas horas. É um pressuposto nosso, não uma garantia: há tarefas que dão mais e outras que dão menos.",
      },
      {
        title: "Valor em euros",
        text: "Multiplicamos as horas recuperadas pelo custo por hora que indicou.",
      },
      {
        title: "O que fica de fora",
        text: "O custo do projeto e do suporte. Esses valores vão na proposta, para poder comparar.",
      },
    ],
  },
  closing: {
    title: "Diga-nos o que lhe tira tempo.",
    text: "A primeira reunião é gratuita. No fim, sabe o que vale a pena automatizar e por onde começar.",
  },
  footer: {
    tagline:
      "Automação de processos, consultoria e websites para empresas. Ponte de Lima, Portugal.",
    servicesTitle: "Serviços",
    services: ["Consultoria de processos", "Automação e IA", "Websites"],
    companyTitle: "Empresa",
    company: ["Como trabalhamos", "O que podemos automatizar", "FAQ"],
    legalTitle: "Legal",
    complaintsBook: "Livro de Reclamações Eletrónico",
    nif: "NIF",
    rights: "Todos os direitos reservados.",
    privacy: "Privacidade",
    terms: "Termos",
    cookies: "Cookies",
  },
  legal: {
    pages: {
      "/politica-de-privacidade": "Política de Privacidade",
      "/termos-de-utilizacao": "Termos de Utilização",
      "/politica-de-cookies": "Política de Cookies",
      "/livro-de-reclamacoes": "Livro de Reclamações",
    },
    info: "Informação legal",
    back: "Voltar ao início",
    lastUpdated: "Última atualização",
    otherDocs: "Outros documentos legais",
    identification: {
      entity: "Entidade",
      nif: "NIF",
      address: "Morada",
      email: "Email",
      phone: "Telefone",
      phoneNote: "(chamada para rede móvel nacional)",
    },
    ptOnlyNotice: "",
  },
  floating: {
    whatsapp: "Falar no WhatsApp",
    whatsappMessage: "Olá! Gostaria de saber mais sobre os serviços da Nexia Solutions.",
  },
  cookieBanner: {
    label: "Aviso de cookies",
    text: "Este site não usa cookies de seguimento nem publicidade. Guardamos apenas, no seu navegador, o tema e o idioma que escolher.",
    accept: "Entendi",
    more: "Saber mais",
    close: "Fechar aviso de cookies",
  },
  notFound: {
    pageTitle: "Página não encontrada",
    title: "Página não encontrada",
    text: "O endereço pode estar errado ou a página já não existir.",
    home: "Voltar ao início",
    cta: "Pedir diagnóstico gratuito",
    maybe: "Talvez procure",
  },
  error: {
    title: "Não foi possível carregar esta página",
    text: "Ocorreu um erro inesperado. Tente atualizar a página ou volte ao início.",
    retry: "Tentar novamente",
    home: "Voltar ao início",
  },
};

export type Dictionary = typeof pt;
