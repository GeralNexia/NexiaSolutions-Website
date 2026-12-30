import type { Dictionary } from "./pt";

export const fr: Dictionary = {
  meta: {
    title: "Nexia Solutions | Conseil, automatisation des processus et sites web",
    description:
      "Conseil en processus, automatisation avec l'IA et sites web pour les entreprises. Nous relions les systèmes que vous utilisez déjà et mettons fin au travail répétitif.",
  },
  nav: {
    links: {
      servicos: "Services",
      processo: "Notre méthode",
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
    title: "Nous libérons votre équipe du travail répétitif.",
    subtitle:
      "Factures recopiées dans Excel, PDF lus ligne par ligne, e-mails transférés à la main. Nous relions les systèmes que vous utilisez déjà pour que tout cela se fasse tout seul. Nous créons aussi des sites web.",
    cta: "Demander un diagnostic gratuit",
    ctaSecondary: "Calculer mes économies",
    example: {
      invoice: "Facture",
      supplier: "Papeterie Exemple SARL",
      date: "Date",
      due: "Échéance",
      item1: "Papier A4",
      item2: "Toner noir",
      net: "HT",
      vat: "TVA 23 %",
      total: "Total",
      extracted: "Données extraites",
      fieldSupplier: "Fournisseur",
      fieldNumber: "N°",
      posted: "Enregistrée dans l'ERP",
      caption:
        "Une facture PDF et ce qui arrive dans votre système. Exemple avec des données fictives.",
    },
  },
  services: {
    title: "Ce que nous faisons",
    consulting: {
      title: "Conseil en processus",
      text: "Avant de toucher à la technologie, nous regardons comment votre équipe travaille et nous vous disons ce qui mérite d'être changé.",
      items: [
        "Carte des processus actuels",
        "Tâches qui n'apportent rien",
        "Liste d'améliorations par priorité",
        "Indicateurs pour mesurer le résultat",
      ],
    },
    automation: {
      title: "Automatisation et IA",
      text: "Nous relions vos logiciels et utilisons l'IA pour lire les documents. C'est notre priorité.",
      items: [
        "E-mails, alertes, validations et rapports",
        "Lecture de factures, contrats et PDF",
        "Liaison entre ERP, CRM, Excel et Outlook",
        "Assistants internes et classement de documents",
      ],
    },
    web: {
      title: "Sites web et logiciels",
      text: "Des sites et des applications sur mesure, qui peuvent être reliés à vos automatisations.",
      items: [
        "Sites d'entreprise",
        "Sites multilingues",
        "Portails clients",
        "Applications internes",
      ],
    },
  },
  beforeAfter: {
    title: "Une facture, avant et après",
    description: "Ce qui arrive à une facture fournisseur reçue par e-mail.",
    manualLabel: "Aujourd'hui, à la main",
    autoLabel: "Avec l'automatisation",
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
      "L'IA la lit, la vérifie et l'enregistre dans l'ERP",
      "Le fichier est classé et la comptabilité prévenue",
      "L'équipe ne vérifie que les exceptions",
    ],
    metricLabels: ["Temps par facture", "Erreurs", "Si le volume double"],
    manualMetrics: ["Environ 15 minutes", "Erreurs de saisie", "Deux fois plus d'heures"],
    autoMetrics: [
      "Quelques secondes",
      "Validation automatique",
      "Juste plus d'exceptions à vérifier",
    ],
    note: "Exemple illustratif d'un processus type. Les valeurs réelles dépendent de chaque entreprise.",
  },
  calculator: {
    title: "Combien vous coûte le travail répétitif ?",
    description: "Ajustez les valeurs pour obtenir une estimation.",
    people: "Personnes concernées",
    hours: "Heures par semaine de tâches répétitives (par personne)",
    cost: "Coût horaire par personne",
    hoursUnit: "h",
    perYear: "par an",
    savedMoney: "Économies estimées",
    savedHours: "Heures récupérées",
    savedDays: "Jours de travail libérés",
    assumption:
      "Estimation en supposant que 60 % du travail répétitif est automatisable, sur 46 semaines de travail par an.",
    cta: "Demander un diagnostic avec ces valeurs",
    prefillProblem: "Automatiser les tâches répétitives",
    prefill:
      "Estimation du calculateur : {people} personne(s) × {hours} h/semaine de tâches répétitives, à {cost} €/heure. Économies estimées : {money} par an ({savedHours} heures).",
  },
  websites: {
    title: "Nous créons votre site web",
    description:
      "Nous concevons et programmons le site, travaillons les textes avec vous et le préparons pour Google. Si vous le souhaitez, chaque demande arrive directement dans votre CRM.",
    features: [
      {
        title: "Conçu pour votre entreprise",
        text: "Nous partons de votre marque et de ce que cherchent vos clients.",
      },
      {
        title: "S'ouvre vite",
        text: "Même avec un réseau mobile faible.",
      },
      {
        title: "Prêt pour Google",
        text: "Structure, textes et données traités dès le départ.",
      },
      {
        title: "Pensé pour le mobile",
        text: "C'est là que la plupart des gens l'ouvriront.",
      },
      {
        title: "En plusieurs langues",
        text: "Celui-ci, par exemple, existe en quatre.",
      },
      {
        title: "Relié au reste",
        text: "Les contacts peuvent entrer dans le CRM et déclencher une alerte.",
      },
    ],
    showcaseNote: "Nous avons conçu et développé ce site.",
    cta: "Parler de mon site",
    prefillProblem: "Nouveau site ou refonte du site",
  },
  process: {
    title: "Notre méthode",
    step: "Étape",
    duration: "Délai",
    youGet: "Ce que vous recevez",
    items: [
      {
        title: "Diagnostic",
        text: "Une conversation sur vos processus, pour voir ce qu'il est utile d'automatiser.",
        duration: "Gratuit, 1 réunion",
        deliverable: "Rapport avec les opportunités, par priorité",
      },
      {
        title: "Besoins",
        text: "Nous définissons le contenu du projet, les systèmes à relier et les objectifs.",
        duration: "1 à 2 semaines",
        deliverable: "Proposition avec périmètre, délais et prix fixes",
      },
      {
        title: "Développement",
        text: "Nous construisons la solution et vous montrons ce qui est prêt au fur et à mesure.",
        duration: "1 semaine à 3 mois",
        deliverable: "Démonstrations régulières",
      },
      {
        title: "Mise en œuvre",
        text: "Nous mettons tout en service, migrons les données et formons l'équipe.",
        duration: "1 à 2 semaines",
        deliverable: "Solution en service et équipe formée",
      },
      {
        title: "Support",
        text: "Nous surveillons les flux, corrigeons ce qui échoue et améliorons ce qui doit l'être.",
        duration: "En continu",
        deliverable: "Suivi, corrections et améliorations",
      },
    ],
  },
  useCases: {
    title: "Ce que nous pouvons automatiser",
    items: [
      {
        title: "Lecture de PDF par lots",
        text: "Avec validation et historique de ce qui a été lu.",
      },
      {
        title: "Classement de documents",
        text: "Chaque fichier dans le bon dossier, avec des étiquettes.",
      },
      {
        title: "Rapports périodiques",
        text: "Générés et envoyés à la date convenue.",
      },
      {
        title: "E-mails",
        text: "Tri, réponses et transferts.",
      },
      {
        title: "Fichiers Excel",
        text: "Ceux qui sont mis à jour à la main chaque semaine.",
      },
      {
        title: "Facturation",
        text: "Émission, vérification et rapprochement.",
      },
    ],
    sectors:
      "La différence est plus nette là où il y a beaucoup de documents : avocats, huissiers et mandataires, cabinets comptables, cabinets de conseil, cliniques, industrie et services financiers ou RH.",
  },
  faq: {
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
    stepOf: "Étape {n} sur 2",
    step1Title: "L'essentiel",
    step2Title: "Détails facultatifs",
    step2Hint:
      "Ces informations nous aident à préparer le diagnostic, mais vous pouvez les laisser vides.",
    next: "Continuer",
    back: "Retour",
    needLabel: "De quoi avez-vous besoin ?",
    promises: [
      "Diagnostic gratuit et sans engagement",
      "Réponse en moins de 24 heures",
      "Données traitées conformément au RGPD",
    ],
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
      problema: {
        label: "Problème à résoudre",
        placeholder: "Ex. : Lecture manuelle des factures",
      },
      descricao: {
        label: "Décrivez le problème",
        placeholder:
          "Quels processus sont manuels aujourd'hui ? Quels systèmes utilisez-vous ? Quel est le volume mensuel ?",
      },
    },
    submit: "Demander un diagnostic gratuit",
    submitting: "Envoi en cours...",
    privacyNote:
      "Vos données sont traitées de manière confidentielle, conformément au RGPD. En savoir plus dans notre",
    privacyLink: "Politique de confidentialité",
    successTitle: "Demande envoyée",
    successDesc: "Notre équipe vous recontactera dans les 24 heures.",
    errorTitle: "Votre demande n'a pas été envoyée",
    errorDesc:
      "En raison d'une défaillance, votre demande n'a pas été envoyée. Les informations saisies sont toujours dans le formulaire : veuillez réessayer ou nous contacter à geralnexia@gmail.com.",
  },
  pages: {
    websites: {
      title: "Création de sites web pour les entreprises | Nexia Solutions",
      description:
        "Nous concevons et programmons le site de votre entreprise : rapide, prêt pour Google et relié à votre CRM si vous le souhaitez.",
    },
    calculadora: {
      title: "Calculateur d'économies | Nexia Solutions",
      description:
        "Calculez ce que le travail répétitif coûte chaque année à votre entreprise et ce que l'automatisation peut récupérer.",
    },
    processo: {
      title: "Notre méthode | Nexia Solutions",
      description:
        "Les cinq étapes d'un projet, du diagnostic gratuit au support, avec les délais et ce que vous recevez à chacune.",
    },
    contacto: {
      title: "Contact | Nexia Solutions",
      description:
        "Demandez un diagnostic gratuit ou parlez-nous par téléphone, e-mail ou WhatsApp.",
    },
  },
  websitesPage: {
    link: "Voir la page des sites web",
    featuresTitle: "Ce qui est inclus",
    stepsTitle: "Comment se fait votre site",
    steps: [
      {
        title: "Échange",
        text: "Nous parlons de votre entreprise, de vos clients et de ce que le site doit faire. Vous recevez une proposition avec délai et prix.",
      },
      {
        title: "Design et textes",
        text: "Nous travaillons l'apparence et le contenu avec vous avant de passer à la suite.",
      },
      {
        title: "Construction",
        text: "Nous programmons le site et vous montrons ce qui est prêt au fur et à mesure.",
      },
      {
        title: "Mise en ligne",
        text: "Nous publions le site sur votre domaine et vérifions que tout fonctionne.",
      },
    ],
    faqTitle: "Questions sur les sites web",
    faq: [
      {
        q: "Combien coûte un site web ?",
        a: "Cela dépend du nombre de pages, des langues et des liaisons avec d'autres systèmes. Le premier échange est gratuit et la proposition indique un prix fixe.",
      },
      {
        q: "Combien de temps faut-il ?",
        a: "Un petit site se fait plus vite qu'un portail. Le délai est écrit dans la proposition.",
      },
      {
        q: "J'ai déjà un site. Pouvez-vous le refaire ?",
        a: "Oui. Nous regardons ce qui mérite d'être gardé et ce qu'il vaut mieux refaire.",
      },
      {
        q: "Et après la mise en ligne ?",
        a: "Si vous le souhaitez, nous continuons à suivre le site avec un forfait mensuel de support.",
      },
    ],
  },
  calculatorMethod: {
    title: "Comment nous faisons le calcul",
    items: [
      {
        title: "Heures par an",
        text: "Nous multiplions les personnes par les heures par semaine et par 46 semaines, pour tenir compte des congés.",
      },
      {
        title: "Ce qui est automatisable",
        text: "Nous ne comptons que 60 % de ces heures. C'est notre hypothèse, pas une garantie : certaines tâches permettent plus, d'autres moins.",
      },
      {
        title: "Valeur en euros",
        text: "Nous multiplions les heures récupérées par le coût horaire indiqué.",
      },
      {
        title: "Ce qui n'est pas compté",
        text: "Le coût du projet et du support. Ces montants figurent dans la proposition, pour que vous puissiez comparer.",
      },
    ],
  },
  closing: {
    title: "Dites-nous ce qui vous prend du temps.",
    text: "La première réunion est gratuite. À la fin, vous savez ce qui mérite d'être automatisé et par où commencer.",
  },
  footer: {
    tagline:
      "Automatisation des processus, conseil et sites web pour les entreprises. Ponte de Lima, Portugal.",
    servicesTitle: "Services",
    services: ["Conseil en processus", "Automatisation et IA", "Sites web"],
    companyTitle: "Entreprise",
    company: ["Notre méthode", "Ce que nous pouvons automatiser", "FAQ"],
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
    ptOnlyNotice:
      "Ceci est une traduction fournie à titre informatif. En cas de divergence, la version portugaise prévaut.",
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
    title: "Page introuvable",
    text: "L'adresse est peut-être incorrecte ou la page n'existe plus.",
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
