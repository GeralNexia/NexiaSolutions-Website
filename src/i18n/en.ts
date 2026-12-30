import type { Dictionary } from "./pt";

export const en: Dictionary = {
  meta: {
    title: "Nexia Solutions | Consulting, Process Automation and Websites",
    description:
      "Process consulting, AI automation and websites for businesses. We connect the systems you already use and put an end to repetitive work.",
  },
  nav: {
    links: {
      servicos: "Services",
      processo: "How we work",
      calculadora: "Calculator",
      websites: "Websites",
      faq: "FAQ",
      contacto: "Contact",
    },
    cta: "Free assessment",
    toggleTheme: "Toggle dark mode",
    openMenu: "Open menu",
    language: "Language",
  },
  hero: {
    title: "We take repetitive work off your team's hands.",
    subtitle:
      "Invoices copied into Excel, PDFs read line by line, emails forwarded by hand. We connect the systems you already use so that it gets done on its own. We also build websites.",
    cta: "Get a free assessment",
    ctaSecondary: "Calculate my savings",
    example: {
      invoice: "Invoice",
      supplier: "Example Stationery Ltd.",
      date: "Date",
      due: "Due date",
      item1: "A4 paper",
      item2: "Black toner",
      net: "Net",
      vat: "VAT 23%",
      total: "Total",
      extracted: "Extracted data",
      fieldSupplier: "Supplier",
      fieldNumber: "No.",
      posted: "Posted to the ERP",
      caption: "A PDF invoice and what reaches your system. Example with fictional data.",
    },
  },
  services: {
    title: "What we do",
    consulting: {
      title: "Process consulting",
      text: "Before touching any technology, we look at how your team works and tell you what is worth changing.",
      items: [
        "Map of your current processes",
        "Tasks that add nothing",
        "List of improvements by priority",
        "Indicators to measure the result",
      ],
    },
    automation: {
      title: "Automation and AI",
      text: "We connect your programs and use AI to read documents. This is our main focus.",
      items: [
        "Emails, alerts, approvals and reports",
        "Reading invoices, contracts and PDFs",
        "Connecting ERP, CRM, Excel and Outlook",
        "Internal assistants and document sorting",
      ],
    },
    web: {
      title: "Websites and software",
      text: "Custom websites and applications, which can be connected to your automations.",
      items: [
        "Business websites",
        "Multilingual websites",
        "Customer portals",
        "Internal applications",
      ],
    },
  },
  beforeAfter: {
    title: "One invoice, before and after",
    description: "What happens to a supplier invoice that arrives by email.",
    manualLabel: "Today, by hand",
    autoLabel: "With automation",
    manualSteps: [
      "Open the email and download the PDF",
      "Read the invoice line by line",
      "Copy the data into Excel",
      "Enter everything into the ERP",
      "File it in the right folder",
      "Email the accounting team",
    ],
    autoSteps: [
      "The invoice arrives by email",
      "AI reads it, checks it and posts it to the ERP",
      "The file is archived and accounting is notified",
      "Your team only reviews exceptions",
    ],
    metricLabels: ["Time per invoice", "Errors", "If volume doubles"],
    manualMetrics: ["About 15 minutes", "Typing mistakes", "Twice the hours"],
    autoMetrics: ["Seconds", "Automatic validation", "Just more exceptions to review"],
    note: "Illustrative example of a typical process. Actual figures depend on each business.",
  },
  calculator: {
    title: "How much is repetitive work costing you?",
    description: "Adjust the values to get an estimate.",
    people: "People involved",
    hours: "Hours per week on repetitive tasks (per person)",
    cost: "Hourly cost per person",
    hoursUnit: "h",
    perYear: "per year",
    savedMoney: "Estimated savings",
    savedHours: "Hours recovered",
    savedDays: "Working days freed up",
    assumption:
      "Estimate assuming 60% of repetitive work can be automated, over 46 working weeks per year.",
    cta: "Request an assessment with these values",
    prefillProblem: "Automate repetitive tasks",
    prefill:
      "Calculator estimate: {people} person(s) × {hours} h/week on repetitive tasks, at €{cost}/hour. Estimated savings: {money} per year ({savedHours} hours).",
  },
  websites: {
    title: "We build your website",
    description:
      "We design and code the site, work on the copy with your help and get it ready for Google. If you like, every enquiry goes straight into your CRM.",
    features: [
      {
        title: "Designed for your business",
        text: "We start from your brand and what your customers look for.",
      },
      {
        title: "Loads quickly",
        text: "Even on a weak mobile connection.",
      },
      {
        title: "Ready for Google",
        text: "Structure, copy and data handled from the start.",
      },
      {
        title: "Made for phones",
        text: "That is where most people will open it.",
      },
      {
        title: "In several languages",
        text: "This one, for example, is in four.",
      },
      {
        title: "Connected to the rest",
        text: "Enquiries can go into your CRM and trigger an alert.",
      },
    ],
    showcaseNote: "We designed and built this website.",
    cta: "Talk about my website",
    prefillProblem: "New website or website redesign",
  },
  process: {
    title: "How we work",
    step: "Step",
    duration: "Time",
    youGet: "What you get",
    items: [
      {
        title: "Assessment",
        text: "A conversation about your processes, to see what makes sense to automate.",
        duration: "Free, 1 meeting",
        deliverable: "Report with opportunities, by priority",
      },
      {
        title: "Requirements",
        text: "We define what the project covers, the systems to connect and the goals.",
        duration: "1 to 2 weeks",
        deliverable: "Proposal with fixed scope, timeline and price",
      },
      {
        title: "Development",
        text: "We build the solution and show you each part as it is ready.",
        duration: "1 week to 3 months",
        deliverable: "Regular demos",
      },
      {
        title: "Implementation",
        text: "We get everything running, migrate the data and train your team.",
        duration: "1 to 2 weeks",
        deliverable: "Solution in use and team trained",
      },
      {
        title: "Support",
        text: "We watch the workflows, fix what fails and improve what needs it.",
        duration: "Ongoing",
        deliverable: "Monitoring, fixes and improvements",
      },
    ],
  },
  useCases: {
    title: "What we can automate",
    items: [
      {
        title: "Reading PDFs in bulk",
        text: "With validation and a record of what was read.",
      },
      {
        title: "Sorting documents",
        text: "Every file in the right folder, with tags.",
      },
      {
        title: "Regular reports",
        text: "Generated and sent on the agreed date.",
      },
      {
        title: "Emails",
        text: "Sorting, replies and forwarding.",
      },
      {
        title: "Spreadsheets",
        text: "The ones updated by hand every week.",
      },
      {
        title: "Invoicing",
        text: "Issuing, checking and reconciliation.",
      },
    ],
    sectors:
      "It makes the biggest difference where there are many documents: law firms, solicitors, accounting firms, consultancies, clinics, manufacturers, and finance or HR departments.",
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      {
        q: "How much does it cost?",
        a: "It depends on the scope. We work per project and, where it makes sense, with a monthly support fee. The initial assessment is free and ends with a clear proposal, with no hidden costs.",
      },
      {
        q: "How long does it take?",
        a: "Simple automations are ready in 1 to 3 weeks. Custom software projects or complex integrations take between 1 and 3 months, with partial deliveries along the way.",
      },
      {
        q: "Can it integrate with my ERP?",
        a: "Yes. We integrate with the leading ERPs and CRMs on the market via APIs, databases or files. If there is no API, we find a secure alternative.",
      },
      {
        q: "Is my data safe?",
        a: "Yes. We use encrypted communication, role-based access, audit logs and European hosting. We comply with the GDPR and sign NDAs whenever needed.",
      },
      {
        q: "How does the AI work?",
        a: "The models read your documents and return structured data. Nothing is published or used to train external models, and you can keep human validation at critical points.",
      },
      {
        q: "Do you provide support?",
        a: "We do. After delivery we monitor the workflows, track errors and implement continuous improvements with agreed response times.",
      },
    ],
  },
  contact: {
    stepOf: "Step {n} of 2",
    step1Title: "The essentials",
    step2Title: "Optional details",
    step2Hint: "These details help us prepare your assessment, but you can leave them blank.",
    next: "Continue",
    back: "Back",
    needLabel: "What do you need?",
    promises: [
      "Free, no-obligation assessment",
      "Reply in less than 24 hours",
      "Data handled under GDPR",
    ],
    title: "Request your free assessment",
    description: "Tell us the problem you want to solve. We'll reply with a concrete proposal.",
    talkTitle: "Talk to us",
    talkText: "Prefer to talk directly? We're available.",
    location: "Portugal · remote and on-site work",
    fields: {
      nome: { label: "Name", placeholder: "Your name" },
      empresa: { label: "Company", placeholder: "Company name" },
      email: { label: "Email", placeholder: "name@company.com" },
      telefone: { label: "Phone", placeholder: "+351 900 000 000" },
      colaboradores: { label: "Number of employees", placeholder: "E.g.: 25" },
      area: { label: "Industry", placeholder: "E.g.: Accounting" },
      problema: { label: "Problem you want to solve", placeholder: "E.g.: Manual invoice reading" },
      descricao: {
        label: "Describe the problem",
        placeholder:
          "Which processes are manual today? Which systems do you use? What is the monthly volume?",
      },
    },
    submit: "Request free assessment",
    submitting: "Sending...",
    privacyNote:
      "Your data is handled confidentially, in compliance with the GDPR. Learn more in our",
    privacyLink: "Privacy Policy",
    successTitle: "Request sent",
    successDesc: "Our team will get back to you within 24 hours.",
    errorTitle: "Your request was not submitted",
    errorDesc:
      "Due to a failure, your request was not submitted. The details you entered are still in the form: please try again or contact us at geralnexia@gmail.com.",
  },
  pages: {
    websites: {
      title: "Business website design | Nexia Solutions",
      description:
        "We design and code your company's website: fast, ready for Google and connected to your CRM if you like.",
    },
    calculadora: {
      title: "Savings calculator | Nexia Solutions",
      description:
        "Work out what repetitive work costs your business each year and how much automation could recover.",
    },
    processo: {
      title: "How we work | Nexia Solutions",
      description:
        "The five stages of a project, from the free assessment to support, with timings and what you get at each one.",
    },
    contacto: {
      title: "Contact | Nexia Solutions",
      description: "Request a free assessment or talk to us by phone, email or WhatsApp.",
    },
  },
  websitesPage: {
    link: "See the websites page",
    featuresTitle: "What is included",
    stepsTitle: "How your site gets made",
    steps: [
      {
        title: "Conversation",
        text: "We talk about your business, your customers and what the site has to do. You get a proposal with timeline and price.",
      },
      {
        title: "Design and copy",
        text: "We work on the look and the content with you before moving on to the rest.",
      },
      {
        title: "Build",
        text: "We code the site and show you each part as it is ready.",
      },
      {
        title: "Launch",
        text: "We put the site live on your domain and check that everything works.",
      },
    ],
    faqTitle: "Questions about websites",
    faq: [
      {
        q: "How much does a website cost?",
        a: "It depends on the number of pages, the languages and the connections to other systems. The first conversation is free and the proposal has a fixed price.",
      },
      {
        q: "How long does it take?",
        a: "A small site is quicker to build than a portal. The timeline is written in the proposal.",
      },
      {
        q: "I already have a site. Can you redo it?",
        a: "Yes. We look at what is worth keeping and what is better rebuilt.",
      },
      {
        q: "What happens after launch?",
        a: "If you like, we keep looking after the site for a monthly support fee.",
      },
    ],
  },
  calculatorMethod: {
    title: "How we work it out",
    items: [
      {
        title: "Hours per year",
        text: "We multiply the people by the hours per week and by 46 weeks, to allow for holidays.",
      },
      {
        title: "What can be automated",
        text: "We count only 60% of those hours. This is our assumption, not a guarantee: some tasks allow more and others less.",
      },
      {
        title: "Value in euros",
        text: "We multiply the recovered hours by the hourly cost you entered.",
      },
      {
        title: "What is left out",
        text: "The cost of the project and support. Those figures go in the proposal, so you can compare.",
      },
    ],
  },
  closing: {
    title: "Tell us what takes up your time.",
    text: "The first meeting is free. By the end, you know what is worth automating and where to start.",
  },
  footer: {
    tagline: "Process automation, consulting and websites for businesses. Ponte de Lima, Portugal.",
    servicesTitle: "Services",
    services: ["Process consulting", "Automation and AI", "Websites"],
    companyTitle: "Company",
    company: ["How we work", "What we can automate", "FAQ"],
    legalTitle: "Legal",
    complaintsBook: "Electronic Complaints Book",
    nif: "Tax ID (NIF)",
    rights: "All rights reserved.",
    privacy: "Privacy",
    terms: "Terms",
    cookies: "Cookies",
  },
  legal: {
    pages: {
      "/politica-de-privacidade": "Privacy Policy",
      "/termos-de-utilizacao": "Terms of Use",
      "/politica-de-cookies": "Cookie Policy",
      "/livro-de-reclamacoes": "Complaints Book",
    },
    info: "Legal information",
    back: "Back to home",
    lastUpdated: "Last updated",
    otherDocs: "Other legal documents",
    identification: {
      entity: "Entity",
      nif: "Tax ID (NIF)",
      address: "Address",
      email: "Email",
      phone: "Phone",
      phoneNote: "(call to a Portuguese mobile network)",
    },
    ptOnlyNotice:
      "This is a translation provided for your convenience. In the event of any discrepancy, the Portuguese version prevails.",
  },
  floating: {
    whatsapp: "Chat on WhatsApp",
    whatsappMessage: "Hi! I'd like to know more about Nexia Solutions' services.",
  },
  cookieBanner: {
    label: "Cookie notice",
    text: "This website does not use tracking or advertising cookies. We only store the theme and language you choose, in your browser.",
    accept: "Got it",
    more: "Learn more",
    close: "Close cookie notice",
  },
  notFound: {
    pageTitle: "Page not found",
    title: "Page not found",
    text: "The address may be wrong or the page may no longer exist.",
    home: "Back to home",
    cta: "Get a free assessment",
    maybe: "Maybe you're looking for",
  },
  error: {
    title: "This page couldn't be loaded",
    text: "An unexpected error occurred. Try refreshing the page or go back to the home page.",
    retry: "Try again",
    home: "Back to home",
  },
};
