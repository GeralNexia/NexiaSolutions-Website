import type { Dictionary } from "./pt";

export const fr: Dictionary = {
  meta: {
    title: "Nexia Solutions | Conseil, automatisation des processus et sites web",
    description:
      "Conseil et amélioration des processus, automatisation avec l'Intelligence Artificielle et sites web d'excellence pour les entreprises qui veulent mieux travailler et grandir.",
  },
  nav: {
    links: {
      servicos: "Services",
      processo: "Notre méthode",
      setores: "Secteurs",
      calculadora: "Calculateur",
      websites: "Sites web",
      faq: "FAQ",
      contacto: "Contact",
    },
    cta: "Diagnostic gratuit",
    toggleTheme: "Basculer le mode sombre",
    openMenu: "Ouvrir le menu",
    language: "Langue",
  },
  hero: {
    badge: "Automatisation et IA pour les entreprises",
    title1: "Nous automatisons les processus.",
    title2: "Nous propulsons les entreprises.",
    subtitle:
      "Nous analysons le fonctionnement de votre entreprise, automatisons ce qui est répétitif et créons des sites web à la hauteur de votre activité. Moins de temps perdu, plus de résultats.",
    cta: "Demander un diagnostic gratuit",
    ctaSecondary: "Calculer mes économies",
    pillars: [
      {
        label: "Conseil",
        detail: "Nous analysons et améliorons vos processus",
      },
      {
        label: "Automatisation & IA",
        detail: "Nous éliminons les tâches répétitives",
      },
      {
        label: "Sites web",
        detail: "Des sites qui convertissent",
      },
    ],
    areasLabel: "Experts en",
    areas: ["Automatisation des processus", "Processus financiers", "Logistique intelligente", "Intelligence Artificielle", "Sites web de référence"],
    pipelineTitle: "Nexia Solutions · Pipeline d'automatisation",
    steps: [
      { label: "PDF", detail: "Document reçu" },
      { label: "IA", detail: "Lecture intelligente" },
      { label: "Extraction de données", detail: "Champs structurés" },
      { label: "Tableau de bord", detail: "Vision en temps réel" },
      { label: "Automatisation", detail: "Flux déclenché" },
      { label: "Résultat", detail: "Temps gagné" },
    ],
  },
  problems: {
    eyebrow: "Le problème",
    title: "Ce qui freine votre activité au quotidien",
    description:
      "Avant d'automatiser, nous identifions précisément où le temps et l'argent s'échappent.",
    items: [
      { title: "Des heures perdues", text: "Des équipes bloquées sur des tâches répétitives à faible valeur." },
      { title: "Des processus manuels", text: "Des flux qui reposent sur le copier-coller et la mémoire humaine." },
      { title: "Des erreurs humaines", text: "Des erreurs de saisie au coût bien réel." },
      { title: "Une information dispersée", text: "Des données éparpillées entre emails, Excel, drives et dossiers partagés." },
      { title: "Un manque d'intégration", text: "Des systèmes qui ne communiquent pas entre eux." },
      { title: "Des PDF analysés à la main", text: "Contrats et factures lus ligne par ligne." },
    ],
    cta: "Nous résolvons ces problèmes.",
  },
  services: {
    eyebrow: "Services",
    title: "Trois axes, un objectif : une entreprise qui fonctionne mieux",
    description: "Nous commençons par comprendre votre activité, automatisons ce qui a du sens et vous offrons une présence digitale à la hauteur.",
    focus: "Notre priorité",
    consulting: {
      tag: "01 · Conseil",
      title: "Conseil et amélioration des processus",
      text: "Avant de toucher à la technologie, nous observons la façon dont votre équipe travaille. Nous cartographions, mesurons et proposons des améliorations concrètes.",
      items: [
        "Cartographie des processus",
        "Identification des gaspillages",
        "Plan d'amélioration priorisé",
        "Indicateurs de performance",
      ],
    },
    automation: {
      tag: "02 · Automatisation & IA",
      ai: "IA",
      title: "Automatisation des processus avec l'Intelligence Artificielle",
      text: "Nous connectons vos systèmes, lisons vos documents et déclenchons des flux automatiques, pour que votre équipe se concentre sur ce qui crée vraiment de la valeur.",
      capabilities: [
        {
          title: "Workflows automatiques",
          text: "E-mails, alertes, validations et rapports sans intervention manuelle.",
        },
        {
          title: "IA appliquée à votre activité",
          text: "Classification, assistants internes et analyse prédictive.",
        },
        {
          title: "Lecture intelligente de documents",
          text: "Factures, contrats et PDF transformés en données.",
        },
        {
          title: "Intégration de systèmes",
          text: "ERP, CRM, Excel, Outlook et API qui communiquent entre eux.",
        },
      ],
    },
    web: {
      tag: "03 · Sites web & Logiciels",
      title: "Sites web d'excellence et logiciels sur mesure",
      text: "Des sites rapides, élégants et conçus pour convertir, reliés à vos automatisations pour que chaque contact entre directement dans votre processus.",
      items: [
        "Design sur mesure",
        "Optimisés pour Google et le mobile",
        "Multilingues",
        "Portails et applications web",
      ],
      browser: "votre-entreprise.fr",
    },
  },
  beforeAfter: {
    eyebrow: "Avant et après",
    title: "Le même processus. Une fraction du temps.",
    description: "Voyez ce qui arrive à une facture fournisseur reçue par e-mail, aujourd'hui et avec une automatisation Nexia.",
    manualLabel: "Aujourd'hui (manuel)",
    autoLabel: "Avec Nexia",
    manualSteps: [
      "Ouvrir l'e-mail et télécharger le PDF",
      "Lire la facture ligne par ligne",
      "Copier les données dans Excel",
      "Tout saisir dans l'ERP",
      "Classer le fichier dans le bon dossier",
      "Prévenir la comptabilité par e-mail",
    ],
    autoSteps: [
      "La facture arrive par e-mail",
      "L'IA la lit, la valide et l'enregistre dans l'ERP",
      "Classement et notification automatiques",
      "L'équipe ne vérifie que les exceptions",
    ],
    metricLabels: ["Temps par facture", "Erreurs", "Volume"],
    manualMetrics: ["~15 minutes", "Erreurs de saisie", "Plus de factures, plus de personnes"],
    autoMetrics: ["Quelques secondes", "Validation automatique", "Croissance sans recruter"],
    note: "Exemple illustratif basé sur un processus type. Les valeurs réelles dépendent de chaque entreprise.",
  },
  calculator: {
    eyebrow: "Calculateur d'économies",
    title: "Combien vous coûte le travail répétitif ?",
    description: "Ajustez les valeurs et obtenez une estimation rapide de ce que l'automatisation peut rendre à votre entreprise.",
    people: "Personnes concernées",
    hours: "Heures par semaine de tâches répétitives (par personne)",
    cost: "Coût horaire par personne",
    hoursUnit: "h",
    perYear: "par an",
    savedMoney: "Économies estimées",
    savedHours: "Heures récupérées",
    savedDays: "Jours de travail libérés",
    assumption: "Estimation en supposant que 60 % du travail répétitif est automatisable, sur 46 semaines de travail par an.",
    cta: "Je veux ces économies : demander un diagnostic",
    prefillProblem: "Automatiser les tâches répétitives",
    prefill: "Estimation du calculateur : {people} personne(s) × {hours} h/semaine de tâches répétitives, à {cost} €/heure. Économies estimées : {money} par an ({savedHours} heures).",
  },
  websites: {
    eyebrow: "Sites web",
    title: "Des sites web qui impressionnent et travaillent pour vous",
    description:
      "Un site ne doit pas être une carte de visite figée. Nous créons des sites rapides et élégants qui transforment les visites en contacts et envoient chaque demande directement dans vos processus.",
    features: [
      { title: "Design sur mesure", text: "Pas de modèles génériques : un site à l'image de votre marque." },
      { title: "Rapide et léger", text: "Optimisé pour s'ouvrir vite, même en réseau mobile." },
      { title: "Trouvé sur Google", text: "Structure, textes et données prêts pour le SEO dès le premier jour." },
      { title: "Parfait sur mobile", text: "Pensé d'abord pour l'écran de vos clients." },
      { title: "Multilingue", text: "Touchez des clients sur d'autres marchés, dans leur langue." },
      { title: "Relié à vos automatisations", text: "Chaque contact entre dans le CRM, déclenche des alertes et reçoit une réponse automatique." },
    ],
    showcaseNote: "Vous en voyez un exemple : ce site a été conçu et développé par Nexia Solutions.",
    mockUrl: "votre-entreprise.fr",
    mockTitle: "Votre marque, à la une",
    mockCta: "Demander un devis",
    notifications: ["Nouvelle demande de devis", "Contact ajouté au CRM", "Réponse automatique envoyée"],
    cta: "Je veux un site comme celui-ci",
    prefillProblem: "Nouveau site ou refonte du site",
  },
  process: {
    eyebrow: "Notre méthode",
    title: "Un parcours clair, du premier contact au support",
    step: "Étape",
    youGet: "Vous recevez",
    items: [
      { title: "Diagnostic", text: "Nous analysons vos processus et identifions les opportunités d'automatisation.", duration: "Gratuit · 1 réunion", deliverable: "Rapport avec les opportunités priorisées" },
      { title: "Recueil des besoins", text: "Nous définissons le périmètre, les intégrations, les données et des objectifs mesurables.", duration: "1 à 2 semaines", deliverable: "Proposition avec périmètre, délais et prix fixés" },
      { title: "Développement", text: "Nous construisons la solution sur mesure, avec des livraisons itératives et visibles.", duration: "1 semaine à 3 mois", deliverable: "Démonstrations régulières de ce qui est construit" },
      { title: "Mise en œuvre", text: "Nous mettons en production, formons l'équipe et migrons les données.", duration: "1 à 2 semaines", deliverable: "Solution en production et équipe formée" },
      { title: "Support", text: "Suivi continu, améliorations et surveillance des flux.", duration: "En continu", deliverable: "Suivi, corrections et améliorations" },
    ],
  },
  whyUs: {
    eyebrow: "Pourquoi Nexia",
    title: "Pourquoi choisir Nexia Solutions",
    description:
      "Nous ne vendons pas seulement des logiciels. Nous transformons les entreprises grâce à la technologie.",
    reasons: [
      "Développement sur mesure",
      "Intelligence Artificielle",
      "Sécurité",
      "Évolutivité",
      "Intégration aux systèmes existants",
      "Assistance technique",
      "Un code conçu pour évoluer",
      "Automatisation complète",
    ],
  },
  stats: {
    eyebrow: "Potentiel",
    title: "Ce que l'automatisation peut changer dans votre entreprise",
    upTo: "jusqu'à",
    note: "Moyennes de référence de ce qui est possible dans les projets d'automatisation. Le potentiel réel de votre entreprise est évalué lors du diagnostic gratuit.",
    labels: [
      "De tâches répétitives en moins",
      "De rapidité en plus",
      "De coûts opérationnels en moins",
      "Processus automatiques",
    ],
  },
  sectors: {
    eyebrow: "Secteurs",
    title: "Nous travaillons avec ceux qui gèrent beaucoup d'informations",
    items: [
      "Avocats",
      "Huissiers et mandataires",
      "Cabinets comptables",
      "Cabinets de conseil",
      "PME",
      "Industrie",
      "Santé",
      "Ressources humaines",
      "Finance",
    ],
  },
  useCases: {
    eyebrow: "Cas d'usage",
    title: "Des exemples concrets de ce que nous automatisons",
    items: [
      { title: "Lecture automatique de milliers de PDF", text: "Traitement par lots avec validation et historique complet." },
      { title: "Classification automatique de documents", text: "Chaque fichier au bon endroit, avec étiquettes et métadonnées." },
      { title: "Extraction d'informations", text: "Noms, dates, montants et clauses transformés en données." },
      { title: "Génération automatique de rapports", text: "Des rapports récurrents générés et envoyés sans intervention." },
      { title: "Automatisation des emails", text: "Tri, réponses et transferts automatiques." },
      { title: "Automatisation d'Excel", text: "Fini les tableurs mis à jour à la main chaque semaine." },
      { title: "Intégration ERP", text: "Synchronisation bidirectionnelle avec votre système de gestion." },
      { title: "Automatisation de la facturation", text: "Émission, vérification et rapprochement automatiques." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions fréquentes",
    items: [
      {
        q: "Combien ça coûte ?",
        a: "Cela dépend du périmètre. Nous travaillons au projet et, lorsque cela a du sens, avec un forfait mensuel de support. Le diagnostic initial est gratuit et se termine par une proposition claire, sans frais cachés.",
      },
      {
        q: "Combien de temps faut-il ?",
        a: "Les automatisations simples sont prêtes en 1 à 3 semaines. Les projets de logiciels sur mesure ou les intégrations complexes prennent entre 1 et 3 mois, avec des livraisons partielles en cours de route.",
      },
      {
        q: "Puis-je l'intégrer à mon ERP ?",
        a: "Oui. Nous nous intégrons aux principaux ERP et CRM du marché via des API, des bases de données ou des fichiers. S'il n'existe pas d'API, nous trouvons une alternative sécurisée.",
      },
      {
        q: "Mes données sont-elles en sécurité ?",
        a: "Oui. Nous utilisons des communications chiffrées, des accès par profil, des journaux d'audit et un hébergement européen. Nous respectons le RGPD et signons des accords de confidentialité si nécessaire.",
      },
      {
        q: "Comment fonctionne l'IA ?",
        a: "Les modèles lisent vos documents et renvoient des données structurées. Rien n'est publié ni utilisé pour entraîner des modèles externes, et vous pouvez conserver une validation humaine aux étapes critiques.",
      },
      {
        q: "Proposez-vous du support ?",
        a: "Oui. Après la livraison, nous suivons les flux, surveillons les erreurs et mettons en œuvre des améliorations continues avec des délais de réponse convenus.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    stepOf: "Étape {n} sur 2",
    step1Title: "L'essentiel",
    step2Title: "Détails facultatifs",
    step2Hint: "Ces informations nous aident à préparer le diagnostic, mais vous pouvez les laisser vides.",
    next: "Continuer",
    back: "Retour",
    needLabel: "De quoi avez-vous besoin ?",
    promises: ["Diagnostic gratuit et sans engagement", "Réponse en moins de 24 heures", "Données traitées conformément au RGPD"],
    title: "Demandez votre diagnostic gratuit",
    description:
      "Décrivez-nous le problème que vous souhaitez résoudre. Nous vous répondons avec une proposition concrète.",
    talkTitle: "Parlons-en",
    talkText: "Vous préférez nous parler directement ? Nous sommes disponibles.",
    location: "Portugal · à distance et sur site",
    fields: {
      nome: { label: "Nom", placeholder: "Votre nom" },
      empresa: { label: "Entreprise", placeholder: "Nom de l'entreprise" },
      email: { label: "Email", placeholder: "nom@entreprise.fr" },
      telefone: { label: "Téléphone", placeholder: "+33 6 00 00 00 00" },
      colaboradores: { label: "Nombre de collaborateurs", placeholder: "Ex. : 25" },
      area: { label: "Secteur d'activité", placeholder: "Ex. : Comptabilité" },
      problema: { label: "Problème à résoudre", placeholder: "Ex. : Lecture manuelle des factures" },
      descricao: {
        label: "Décrivez le problème",
        placeholder: "Quels processus sont manuels aujourd'hui ? Quels systèmes utilisez-vous ? Quel est le volume mensuel ?",
      },
    },
    submit: "Demander un diagnostic gratuit",
    submitting: "Envoi en cours...",
    privacyNote:
      "Vos données sont traitées de manière confidentielle, conformément au RGPD. En savoir plus dans notre",
    privacyLink: "Politique de confidentialité",
    successTitle: "Demande envoyée avec succès !",
    successDesc: "Notre équipe vous recontactera dans les 24 heures.",
    errorTitle: "Votre demande n'a pas été envoyée",
    errorDesc: "En raison d'une défaillance, votre demande n'a pas été envoyée. Les informations saisies sont toujours dans le formulaire : veuillez réessayer ou nous contacter à geralnexia@gmail.com.",
  },
  pages: {
  websites: {
    title: "Création de sites web pour les entreprises | Nexia Solutions",
    description: "Nous concevons et programmons le site de votre entreprise : rapide, prêt pour Google et relié à votre CRM si vous le souhaitez."
  },
  calculadora: {
    title: "Calculateur d'économies | Nexia Solutions",
    description: "Calculez ce que le travail répétitif coûte chaque année à votre entreprise et ce que l'automatisation peut récupérer."
  },
  processo: {
    title: "Notre méthode | Nexia Solutions",
    description: "Les cinq étapes d'un projet, du diagnostic gratuit au support, avec les délais et ce que vous recevez à chacune."
  },
  contacto: {
    title: "Contact | Nexia Solutions",
    description: "Demandez un diagnostic gratuit ou parlez-nous par téléphone, e-mail ou WhatsApp."
  }
},
  websitesPage: {
  link: "Voir la page des sites web",
  featuresTitle: "Ce qui est inclus",
  stepsTitle: "Comment se fait votre site",
  steps: [
    {
      title: "Échange",
      text: "Nous parlons de votre entreprise, de vos clients et de ce que le site doit faire. Vous recevez une proposition avec délai et prix."
    },
    {
      title: "Design et textes",
      text: "Nous travaillons l'apparence et le contenu avec vous avant de passer à la suite."
    },
    {
      title: "Construction",
      text: "Nous programmons le site et vous montrons ce qui est prêt au fur et à mesure."
    },
    {
      title: "Mise en ligne",
      text: "Nous publions le site sur votre domaine et vérifions que tout fonctionne."
    }
  ],
  faqTitle: "Questions sur les sites web",
  faq: [
    {
      q: "Combien coûte un site web ?",
      a: "Cela dépend du nombre de pages, des langues et des liaisons avec d'autres systèmes. Le premier échange est gratuit et la proposition indique un prix fixe."
    },
    {
      q: "Combien de temps faut-il ?",
      a: "Un petit site se fait plus vite qu'un portail. Le délai est écrit dans la proposition."
    },
    {
      q: "J'ai déjà un site. Pouvez-vous le refaire ?",
      a: "Oui. Nous regardons ce qui mérite d'être gardé et ce qu'il vaut mieux refaire."
    },
    {
      q: "Et après la mise en ligne ?",
      a: "Si vous le souhaitez, nous continuons à suivre le site avec un forfait mensuel de support."
    }
  ]
},
  calculatorMethod: {
  title: "Comment nous faisons le calcul",
  items: [
    {
      title: "Heures par an",
      text: "Nous multiplions les personnes par les heures par semaine et par 46 semaines, pour tenir compte des congés."
    },
    {
      title: "Ce qui est automatisable",
      text: "Nous ne comptons que 60 % de ces heures. C'est notre hypothèse, pas une garantie : certaines tâches permettent plus, d'autres moins."
    },
    {
      title: "Valeur en euros",
      text: "Nous multiplions les heures récupérées par le coût horaire indiqué."
    },
    {
      title: "Ce qui n'est pas compté",
      text: "Le coût du projet et du support. Ces montants figurent dans la proposition, pour que vous puissiez comparer."
    }
  ]
},
  footer: {
    tagline:
      "Nous transformons les entreprises grâce à la technologie : automatisation, Intelligence Artificielle et logiciels sur mesure.",
    servicesTitle: "Services",
    services: [
      "Conseil en processus",
      "Automatisation d'entreprise",
      "Intelligence Artificielle",
      "Intégration de systèmes",
      "Sites web et logiciels",
    ],
    companyTitle: "Entreprise",
    company: ["Notre méthode", "Secteurs", "Cas d'usage", "FAQ"],
    legalTitle: "Mentions légales",
    complaintsBook: "Livre de réclamations électronique",
    nif: "NIF",
    rights: "Tous droits réservés.",
    privacy: "Confidentialité",
    terms: "Conditions",
    cookies: "Cookies",
  },
  legal: {
    pages: {
      "/politica-de-privacidade": "Politique de confidentialité",
      "/termos-de-utilizacao": "Conditions d'utilisation",
      "/politica-de-cookies": "Politique de cookies",
      "/livro-de-reclamacoes": "Livre de réclamations",
    },
    info: "Informations légales",
    back: "Retour à l'accueil",
    lastUpdated: "Dernière mise à jour",
    otherDocs: "Autres documents légaux",
    identification: {
      entity: "Entité",
      nif: "NIF (numéro fiscal)",
      address: "Adresse",
      email: "E-mail",
      phone: "Téléphone",
      phoneNote: "(appel vers un réseau mobile portugais)",
    },
    ptOnlyNotice: "Ceci est une traduction fournie à titre informatif. En cas de divergence, la version portugaise prévaut.",
  },
  intro: {
    boot: "Connexion des systèmes",
    tagline: "La technologie qui transforme les opérations",
    lines: ["Automatisation des processus", "Finance sans friction", "Logistique intelligente", "Sites web de référence"],
    skip: "Passer l'intro",
    ready: "Prêt",
  },
  floating: {
    whatsapp: "Discuter sur WhatsApp",
    whatsappMessage: "Bonjour ! J'aimerais en savoir plus sur les services de Nexia Solutions.",
  },
  cookieBanner: {
    label: "Avis sur les cookies",
    text: "Ce site n'utilise pas de cookies de suivi ni de publicité. Nous enregistrons uniquement, dans votre navigateur, le thème et la langue que vous choisissez.",
    accept: "Compris",
    more: "En savoir plus",
    close: "Fermer l'avis sur les cookies",
  },
  notFound: {
    pageTitle: "Page introuvable",
    title: "Cette page n'a pas été automatisée… car elle n'existe pas.",
    text: "La page que vous recherchez a peut-être été déplacée ou supprimée, ou l'adresse est incorrecte. Mais nous pouvons vous aider à retrouver votre chemin.",
    home: "Retour à l'accueil",
    cta: "Demander un diagnostic gratuit",
    maybe: "Vous cherchez peut-être",
  },
  error: {
    title: "Impossible de charger cette page",
    text: "Une erreur inattendue s'est produite. Essayez d'actualiser la page ou revenez à l'accueil.",
    retry: "Réessayer",
    home: "Retour à l'accueil",
  },
};
