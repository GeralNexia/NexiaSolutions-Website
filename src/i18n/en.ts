import type { Dictionary } from "./pt";

export const en: Dictionary = {
  meta: {
    title: "Nexia Solutions | Consulting, Process Automation and Websites",
    description:
      "Process consulting and improvement, AI-powered automation and outstanding websites for businesses that want to work better and grow.",
  },
  nav: {
    links: {
      servicos: "Services",
      processo: "How We Work",
      setores: "Industries",
      calculadora: "Calculator",
      websites: "Websites",
      faq: "FAQ",
      contacto: "Contact",
    },
    cta: "Free Assessment",
    toggleTheme: "Toggle dark mode",
    openMenu: "Open menu",
    language: "Language",
  },
  hero: {
    badge: "Automation and AI for businesses",
    title1: "We automate processes.",
    title2: "We empower businesses.",
    subtitle:
      "We analyse how your business works, automate what is repetitive and build websites worthy of your brand. Less time wasted, more results.",
    cta: "Get a Free Assessment",
    ctaSecondary: "Calculate my savings",
    pillars: [
      {
        label: "Consulting",
        detail: "We analyse and improve processes",
      },
      {
        label: "Automation & AI",
        detail: "We eliminate repetitive tasks",
      },
      {
        label: "Websites",
        detail: "Sites that convert visitors",
      },
    ],
    areasLabel: "Specialists in",
    areas: ["Process automation", "Financial processes", "Smart logistics", "Artificial Intelligence", "Benchmark websites"],
    pipelineTitle: "Nexia Solutions · Automation Pipeline",
    steps: [
      { label: "PDF", detail: "Document received" },
      { label: "AI", detail: "Smart reading" },
      { label: "Data Extraction", detail: "Structured fields" },
      { label: "Dashboard", detail: "Real-time view" },
      { label: "Automation", detail: "Workflow triggered" },
      { label: "Result", detail: "Time saved" },
    ],
  },
  problems: {
    eyebrow: "The Problem",
    title: "What holds your operation back every day",
    description: "Before automating, we pinpoint exactly where time and money are slipping away.",
    items: [
      { title: "Wasted hours", text: "Teams stuck on low-value repetitive tasks." },
      { title: "Manual processes", text: "Workflows that rely on copy-paste and human memory." },
      { title: "Human error", text: "Data entry mistakes with a real cost." },
      { title: "Scattered information", text: "Data spread across emails, Excel, drives and shared folders." },
      { title: "Lack of integration", text: "Systems that don't talk to each other." },
      { title: "PDFs reviewed by hand", text: "Contracts and invoices read line by line." },
    ],
    cta: "We solve these problems.",
  },
  services: {
    eyebrow: "Services",
    title: "Three fronts, one goal: a business that runs better",
    description: "We start by understanding your business, automate what makes sense and give you a digital presence that matches it.",
    focus: "Our focus",
    consulting: {
      tag: "01 · Consulting",
      title: "Process consulting and improvement",
      text: "Before touching technology, we look at how your team works. We map, measure and propose concrete improvements.",
      items: [
        "Process mapping",
        "Waste identification",
        "Prioritised improvement plan",
        "Performance indicators",
      ],
    },
    automation: {
      tag: "02 · Automation & AI",
      ai: "AI",
      title: "Process automation with Artificial Intelligence",
      text: "We connect systems, read documents and trigger automatic workflows, so your team can focus on what really creates value.",
      capabilities: [
        {
          title: "Automated workflows",
          text: "Emails, alerts, approvals and reports with no manual work.",
        },
        {
          title: "AI applied to your business",
          text: "Classification, internal assistants and predictive analysis.",
        },
        {
          title: "Intelligent document reading",
          text: "Invoices, contracts and PDFs turned into data.",
        },
        {
          title: "Systems integration",
          text: "ERP, CRM, Excel, Outlook and APIs talking to each other.",
        },
      ],
    },
    web: {
      tag: "03 · Websites & Software",
      title: "Outstanding websites and custom software",
      text: "Fast, beautiful sites built to convert, connected to your automations so every lead goes straight into your process.",
      items: [
        "Custom design",
        "Optimised for Google and mobile",
        "Multilingual",
        "Portals and web apps",
      ],
      browser: "your-business.com",
    },
  },
  beforeAfter: {
    eyebrow: "Before and after",
    title: "The same process. A fraction of the time.",
    description: "See what happens to a supplier invoice arriving by email, today and with a Nexia automation.",
    manualLabel: "Today (manual)",
    autoLabel: "With Nexia",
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
      "AI reads, validates and posts it to the ERP",
      "Filing and notification done automatically",
      "Your team only reviews exceptions",
    ],
    metricLabels: ["Time per invoice", "Errors", "Volume"],
    manualMetrics: ["~15 minutes", "Typing mistakes", "More invoices, more people"],
    autoMetrics: ["Seconds", "Automatic validation", "Scales without hiring"],
    note: "Illustrative example based on a typical process. Actual figures depend on each business.",
  },
  calculator: {
    eyebrow: "Savings calculator",
    title: "How much is repetitive work costing you?",
    description: "Adjust the values and get a quick estimate of what automation could give back to your business.",
    people: "People involved",
    hours: "Hours per week on repetitive tasks (per person)",
    cost: "Hourly cost per person",
    hoursUnit: "h",
    perYear: "per year",
    savedMoney: "Estimated savings",
    savedHours: "Hours recovered",
    savedDays: "Working days freed up",
    assumption: "Estimate assuming 60% of repetitive work can be automated, over 46 working weeks per year.",
    cta: "I want these savings: get an assessment",
    prefillProblem: "Automate repetitive tasks",
    prefill: "Calculator estimate: {people} person(s) × {hours} h/week on repetitive tasks, at €{cost}/hour. Estimated savings: {money} per year ({savedHours} hours).",
  },
  websites: {
    eyebrow: "Websites",
    title: "Websites that impress and work for you",
    description:
      "A website shouldn't be a static business card. We build fast, beautiful sites that turn visits into leads and send every request straight into your processes.",
    features: [
      { title: "Custom design", text: "No generic templates: a site with your brand's identity." },
      { title: "Fast and light", text: "Optimised to load quickly, even on mobile data." },
      { title: "Found on Google", text: "Structure, copy and data ready for SEO from day one." },
      { title: "Perfect on mobile", text: "Designed first for the screen your customers use." },
      { title: "Multilingual", text: "Reach customers in other markets, in their language." },
      { title: "Connected to automations", text: "Every lead goes into your CRM, triggers alerts and gets an automatic reply." },
    ],
    showcaseNote: "You're looking at an example: this website was designed and built by Nexia Solutions.",
    mockUrl: "your-business.com",
    mockTitle: "Your brand, front and centre",
    mockCta: "Get a quote",
    notifications: ["New quote request", "Contact added to CRM", "Automatic reply sent"],
    cta: "I want a site like this",
    prefillProblem: "New website or website redesign",
  },
  process: {
    eyebrow: "How We Work",
    title: "A clear path, from first contact to ongoing support",
    step: "Step",
    youGet: "You get",
    items: [
      { title: "Assessment", text: "We analyse your processes and identify automation opportunities.", duration: "Free · 1 meeting", deliverable: "Report with prioritised opportunities" },
      { title: "Requirements gathering", text: "We define scope, integrations, data and measurable goals.", duration: "1 to 2 weeks", deliverable: "Proposal with fixed scope, timeline and price" },
      { title: "Development", text: "We build a tailored solution, with iterative and visible deliveries.", duration: "1 week to 3 months", deliverable: "Regular demos of what is being built" },
      { title: "Implementation", text: "We go live, train your team and migrate your data.", duration: "1 to 2 weeks", deliverable: "Solution live and team trained" },
      { title: "Support", text: "Ongoing follow-up, improvements and workflow monitoring.", duration: "Ongoing", deliverable: "Monitoring, fixes and improvements" },
    ],
  },
  whyUs: {
    eyebrow: "Why Nexia",
    title: "Why choose Nexia Solutions",
    description: "We don't just sell software. We transform businesses through technology.",
    reasons: [
      "Custom development",
      "Artificial Intelligence",
      "Security",
      "Scalability",
      "Integration with existing systems",
      "Technical support",
      "Code built to grow",
      "End-to-end automation",
    ],
  },
  stats: {
    eyebrow: "Potential",
    title: "What automation can change in your business",
    upTo: "up to",
    note: "Reference averages of what is possible in automation projects. Your business's real potential is assessed in the free assessment.",
    labels: [
      "Fewer repetitive tasks",
      "Faster processes",
      "Lower operating costs",
      "Automated processes",
    ],
  },
  sectors: {
    eyebrow: "Industries",
    title: "We work with those who handle lots of information",
    items: [
      "Law firms",
      "Solicitors",
      "Accounting firms",
      "Consultancies",
      "SMEs",
      "Manufacturing",
      "Healthcare",
      "Human Resources",
      "Finance",
    ],
  },
  useCases: {
    eyebrow: "Use Cases",
    title: "Real examples of what we automate",
    items: [
      { title: "Automatic reading of thousands of PDFs", text: "Batch processing with validation and full history." },
      { title: "Automatic document classification", text: "Every file in the right place, with tags and metadata." },
      { title: "Information extraction", text: "Names, dates, amounts and clauses turned into data." },
      { title: "Automatic report generation", text: "Recurring reports generated and sent without intervention." },
      { title: "Email automation", text: "Automatic triage, replies and forwarding." },
      { title: "Excel automation", text: "No more spreadsheets updated by hand every week." },
      { title: "ERP integration", text: "Two-way sync with your management system." },
      { title: "Invoicing automation", text: "Automatic issuing, checking and reconciliation." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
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
    eyebrow: "Contact",
    stepOf: "Step {n} of 2",
    step1Title: "The essentials",
    step2Title: "Optional details",
    step2Hint: "These details help us prepare your assessment, but you can leave them blank.",
    next: "Continue",
    back: "Back",
    needLabel: "What do you need?",
    promises: ["Free, no-obligation assessment", "Reply in less than 24 hours", "Data handled under GDPR"],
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
        placeholder: "Which processes are manual today? Which systems do you use? What is the monthly volume?",
      },
    },
    submit: "Request Free Assessment",
    submitting: "Sending...",
    privacyNote: "Your data is handled confidentially, in compliance with the GDPR. Learn more in our",
    privacyLink: "Privacy Policy",
    successTitle: "Request sent successfully!",
    successDesc: "Our team will get back to you within 24 hours.",
    errorTitle: "Your request was not submitted",
    errorDesc: "Due to a failure, your request was not submitted. The details you entered are still in the form: please try again or contact us at geralnexia@gmail.com.",
  },
  pages: {
  websites: {
    title: "Business website design | Nexia Solutions",
    description: "We design and code your company's website: fast, ready for Google and connected to your CRM if you like."
  },
  calculadora: {
    title: "Savings calculator | Nexia Solutions",
    description: "Work out what repetitive work costs your business each year and how much automation could recover."
  },
  processo: {
    title: "How we work | Nexia Solutions",
    description: "The five stages of a project, from the free assessment to support, with timings and what you get at each one."
  },
  contacto: {
    title: "Contact | Nexia Solutions",
    description: "Request a free assessment or talk to us by phone, email or WhatsApp."
  }
},
  websitesPage: {
  link: "See the websites page",
  featuresTitle: "What is included",
  stepsTitle: "How your site gets made",
  steps: [
    {
      title: "Conversation",
      text: "We talk about your business, your customers and what the site has to do. You get a proposal with timeline and price."
    },
    {
      title: "Design and copy",
      text: "We work on the look and the content with you before moving on to the rest."
    },
    {
      title: "Build",
      text: "We code the site and show you each part as it is ready."
    },
    {
      title: "Launch",
      text: "We put the site live on your domain and check that everything works."
    }
  ],
  faqTitle: "Questions about websites",
  faq: [
    {
      q: "How much does a website cost?",
      a: "It depends on the number of pages, the languages and the connections to other systems. The first conversation is free and the proposal has a fixed price."
    },
    {
      q: "How long does it take?",
      a: "A small site is quicker to build than a portal. The timeline is written in the proposal."
    },
    {
      q: "I already have a site. Can you redo it?",
      a: "Yes. We look at what is worth keeping and what is better rebuilt."
    },
    {
      q: "What happens after launch?",
      a: "If you like, we keep looking after the site for a monthly support fee."
    }
  ]
},
  calculatorMethod: {
  title: "How we work it out",
  items: [
    {
      title: "Hours per year",
      text: "We multiply the people by the hours per week and by 46 weeks, to allow for holidays."
    },
    {
      title: "What can be automated",
      text: "We count only 60% of those hours. This is our assumption, not a guarantee: some tasks allow more and others less."
    },
    {
      title: "Value in euros",
      text: "We multiply the recovered hours by the hourly cost you entered."
    },
    {
      title: "What is left out",
      text: "The cost of the project and support. Those figures go in the proposal, so you can compare."
    }
  ]
},
  footer: {
    tagline:
      "We transform businesses through technology: automation, Artificial Intelligence and custom-built software.",
    servicesTitle: "Services",
    services: [
      "Process Consulting",
      "Business Automation",
      "Artificial Intelligence",
      "Systems Integration",
      "Websites and Software",
    ],
    companyTitle: "Company",
    company: ["How We Work", "Industries", "Use Cases", "FAQ"],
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
    ptOnlyNotice: "This is a translation provided for your convenience. In the event of any discrepancy, the Portuguese version prevails.",
  },
  intro: {
    boot: "Connecting systems",
    tagline: "Technology that transforms operations",
    lines: ["Process automation", "Frictionless finance", "Smart logistics", "Benchmark websites"],
    skip: "Skip intro",
    ready: "Ready",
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
    title: "This page wasn't automated… because it doesn't exist.",
    text: "The page you're looking for may have been moved or removed, or the address may be incorrect. But we can help you find the right way.",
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
