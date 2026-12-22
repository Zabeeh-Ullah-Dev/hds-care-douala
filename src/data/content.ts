export type Language = 'en' | 'fr';

export type ServiceId =
  | 'screen'
  | 'battery'
  | 'charge'
  | 'camera'
  | 'sound'
  | 'water'
  | 'software'
  | 'check';

export type ServiceCategory = 'hardware' | 'diagnostics';

export interface ServiceItem {
  id: ServiceId;
  category: ServiceCategory;
  problemIndex: number;
  title: string;
  description: string;
  specLabel: string;
}

export interface TextPair {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LocaleCopy {
  navRepair: string;
  navServices: string;
  navProcess: string;
  navFaq: string;
  navAction: string;
  heroLocation: string;
  heroRating: string;
  heroHeadline: string;
  heroLede: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroImageAlt: string;
  specRatingLabel: string;
  specRatingValue: string;
  specReviewsLabel: string;
  specReviewsValue: string;
  specBrandsLabel: string;
  specBrandsValue: string;
  specQuoteLabel: string;
  specQuoteValue: string;
  servicesIndex: string;
  servicesTitle: string;
  servicesSubtitle: string;
  filterAll: string;
  filterHardware: string;
  filterDiagnostics: string;
  serviceCta: string;
  builderIndex: string;
  builderTitle: string;
  builderSubtitle: string;
  builderStepProblem: string;
  builderStepBrand: string;
  builderStepModel: string;
  builderModelLabel: string;
  builderModelPlaceholder: string;
  builderUrgencyLabel: string;
  builderUrgencyStandard: string;
  builderUrgencyUrgent: string;
  builderTicketTitle: string;
  builderTicketTo: string;
  builderTicketDevice: string;
  builderTicketIssue: string;
  builderTicketPriority: string;
  builderSendCta: string;
  builderCopyCta: string;
  builderCopiedCta: string;
  builderModelHint: string;
  whyIndex: string;
  whyTitle: string;
  processIndex: string;
  processTitle: string;
  bannerTitle: string;
  bannerBody: string;
  bannerCta: string;
  faqIndex: string;
  faqTitle: string;
  faqSubtitle: string;
  faqContactAction: string;
  footerAbout: string;
  footerContact: string;
  footerPopular: string;
  footerLocation: string;
  footerNote: string;
  stickyCall: string;
  stickyWhatsApp: string;
  msgGeneral: string;
  msgPrice: string;
  msgService: (serviceTitle: string) => string;
  imageFallbackLabel: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
}

export const WHATSAPP_NUMBER = '237696216717';
export const PHONE_DISPLAY = '+237 6 96 21 67 17';
export const PHONE_TEL = 'tel:+237696216717';

export const BRANDS: readonly string[] = [
  'iPhone',
  'Samsung',
  'Tecno',
  'Infinix',
  'itel',
  'Xiaomi',
  'Huawei',
  'Other',
];

export const PROBLEMS: Record<Language, readonly string[]> = {
  en: [
    'Cracked screen',
    'Battery drains fast',
    'Not charging',
    "Won't turn on",
    'Camera problem',
    'Speaker / microphone',
    'Water damage',
    'Software / apps',
    'Something else',
  ],
  fr: [
    'Écran cassé',
    'Batterie se décharge vite',
    'Ne charge plus',
    "Ne s'allume plus",
    'Problème de caméra',
    'Haut-parleur / micro',
    "Dégât d'eau",
    'Logiciel / applications',
    'Autre problème',
  ],
};

export const SERVICES: Record<Language, readonly ServiceItem[]> = {
  en: [
    {
      id: 'screen',
      category: 'hardware',
      problemIndex: 0,
      title: 'Screen replacement',
      description:
        'Cracked, black, or unresponsive displays replaced with precision alignment so touch response and color accuracy feel right again.',
      specLabel: 'Display assembly · Touch calibration',
    },
    {
      id: 'battery',
      category: 'hardware',
      problemIndex: 1,
      title: 'Battery replacement',
      description:
        'Phone dying by midday or swelling? A fresh battery cell restores dependable full-day runtime without unexpected shutdowns.',
      specLabel: 'Lithium cell · Health check',
    },
    {
      id: 'charge',
      category: 'hardware',
      problemIndex: 2,
      title: 'Charging problems',
      description:
        'Loose port, intermittent cable connection, or no charge at all. We isolate whether the fault is the port, flex ribbon, or power line.',
      specLabel: 'USB port · Flex & board check',
    },
    {
      id: 'camera',
      category: 'hardware',
      problemIndex: 4,
      title: 'Camera repair',
      description:
        'Blurry photos, cracked outer glass, or a camera module that fails to focus. Restored for sharp optics.',
      specLabel: 'Lens glass · Module swap',
    },
    {
      id: 'sound',
      category: 'hardware',
      problemIndex: 5,
      title: 'Speaker & microphone',
      description:
        'Callers cannot hear you, or audio sounds muffled and distorted. We clean, test, and replace acoustic assemblies.',
      specLabel: 'Earpiece · Loudspeaker · Mic',
    },
    {
      id: 'water',
      category: 'diagnostics',
      problemIndex: 6,
      title: 'Water damage care',
      description:
        'Dropped in water? Power it off immediately, do not plug in a charger, and message us quickly for inspection.',
      specLabel: 'Internal drying · Corrosion inspection',
    },
    {
      id: 'software',
      category: 'diagnostics',
      problemIndex: 7,
      title: 'Software help',
      description:
        'Freezing, reboot loops, full storage, or misbehaving apps. Resolved cleanly without unnecessary resets.',
      specLabel: 'OS recovery · Storage cleanup',
    },
    {
      id: 'check',
      category: 'diagnostics',
      problemIndex: 8,
      title: 'Full phone check',
      description:
        'Not sure what caused the fault? Send a photo or short video on WhatsApp, or bring the phone in for a direct check.',
      specLabel: 'Fault isolation · Clear quote',
    },
  ],
  fr: [
    {
      id: 'screen',
      category: 'hardware',
      problemIndex: 0,
      title: "Remplacement d'écran",
      description:
        'Écran cassé, noir ou qui ne répond plus : remplacé avec précision pour retrouver un tactile fluide et un affichage net.',
      specLabel: 'Bloc écran · Calibration tactile',
    },
    {
      id: 'battery',
      category: 'hardware',
      problemIndex: 1,
      title: 'Remplacement de batterie',
      description:
        "Votre téléphone s'éteint avant midi ou gonfle ? Une batterie neuve vous rend une journée entière sans coupure.",
      specLabel: 'Cellule lithium · Contrôle autonomie',
    },
    {
      id: 'charge',
      category: 'hardware',
      problemIndex: 2,
      title: 'Problèmes de charge',
      description:
        'Port desserré, charge lente ou plus de charge du tout. Nous identifions exactement la panne avant intervention.',
      specLabel: 'Connecteur · Nappe & circuit',
    },
    {
      id: 'camera',
      category: 'hardware',
      problemIndex: 4,
      title: 'Réparation caméra',
      description:
        "Photos floues, vitre brisée ou caméra qui ne s'ouvre plus. Retrouvez une mise au point propre et nette.",
      specLabel: 'Vitre optique · Module caméra',
    },
    {
      id: 'sound',
      category: 'hardware',
      problemIndex: 5,
      title: 'Haut-parleur & micro',
      description:
        "On ne vous entend pas, ou le son est faible ? Nous nettoyons, testons et remplaçons les éléments audio.",
      specLabel: 'Écouteur · Haut-parleur · Micro',
    },
    {
      id: 'water',
      category: 'diagnostics',
      problemIndex: 6,
      title: "Dégât d'eau",
      description:
        "Tombé dans l'eau ? Éteignez-le immédiatement, ne le chargez pas et écrivez-nous rapidement pour inspection.",
      specLabel: 'Séchage interne · Contrôle oxydation',
    },
    {
      id: 'software',
      category: 'diagnostics',
      problemIndex: 7,
      title: 'Aide logicielle',
      description:
        'Blocages, redémarrages, mémoire pleine ou applications capricieuses. Réglé proprement sans perte inutile.',
      specLabel: 'Système · Nettoyage stockage',
    },
    {
      id: 'check',
      category: 'diagnostics',
      problemIndex: 8,
      title: 'Diagnostic complet',
      description:
        'Vous ne savez pas ce qui ne va pas ? Envoyez une photo ou une courte vidéo sur WhatsApp pour un avis clair.',
      specLabel: 'Recherche de panne · Devis clair',
    },
  ],
};

export const WHY_ITEMS: Record<Language, readonly TextPair[]> = {
  en: [
    {
      title: 'Rated 5.0 by customers',
      description:
        'A perfect 5.0 rating on Google from 22 customer reviews. People across Douala trust HDS Care with the devices they rely on every day.',
    },
    {
      title: 'Clear price before repair',
      description:
        'Tell us your exact model and fault on WhatsApp. We confirm the repair price and expected timing before any work starts.',
    },
    {
      title: 'Careful, honest work',
      description:
        'We explain what is wrong in plain words and only replace the parts your phone actually needs.',
    },
  ],
  fr: [
    {
      title: 'Noté 5,0 par les clients',
      description:
        "Une note parfaite de 5,0 sur Google d'après 22 avis clients. Les clients de Douala nous confient leurs téléphones au quotidien.",
    },
    {
      title: 'Prix clair avant réparation',
      description:
        'Indiquez votre modèle exact et la panne sur WhatsApp. Nous confirmons le prix et le délai avant de commencer.',
    },
    {
      title: 'Travail soigné et honnête',
      description:
        'Nous expliquons la panne avec des mots simples et ne remplaçons que ce dont votre téléphone a réellement besoin.',
    },
  ],
};

export const PROCESS_STEPS: Record<Language, readonly TextPair[]> = {
  en: [
    {
      title: 'Message us',
      description:
        'Build your repair summary above or open WhatsApp directly. Sending a quick photo of the damage helps us reply faster.',
    },
    {
      title: 'Get your price',
      description:
        'We confirm the price for your exact model and part availability, along with how long the repair should take.',
    },
    {
      title: 'Repair & collect',
      description:
        'Bring your phone to our shop in Douala, we handle the repair carefully, and you test it before collecting.',
    },
  ],
  fr: [
    {
      title: 'Écrivez-nous',
      description:
        "Préparez votre message ci-dessus ou ouvrez directement WhatsApp. Une photo du problème accélère l'estimation.",
    },
    {
      title: 'Recevez votre prix',
      description:
        'Nous confirmons le prix selon votre modèle exact, la pièce nécessaire et le délai estimé de réparation.',
    },
    {
      title: 'Réparation & retrait',
      description:
        'Apportez votre téléphone à Douala, nous le réparons avec soin et vous le testez avant de repartir.',
    },
  ],
};

export const FAQ_ITEMS: Record<Language, readonly FaqItem[]> = {
  en: [
    {
      question: 'How do I get the price for my repair?',
      answer:
        'Send us your phone model and the problem on WhatsApp at +237 6 96 21 67 17. Because pricing depends on the exact model and part, we confirm it with you before starting.',
    },
    {
      question: 'Which phone brands do you repair?',
      answer:
        'iPhone, Samsung, Tecno, Infinix, itel, Xiaomi, Huawei and more. If your brand is not listed, message us and ask.',
    },
    {
      question: 'My phone fell in water. What should I do?',
      answer:
        'Switch it off immediately, do not charge it, and do not keep pressing buttons. Message us on WhatsApp as soon as possible so we can advise you on next steps.',
    },
    {
      question: 'How long will my repair take?',
      answer:
        'It depends on the problem and the part needed. Tell us your exact model on WhatsApp and we will share a clear time estimate alongside your price.',
    },
    {
      question: 'Where are you in Douala?',
      answer:
        'We are in Douala, Cameroon. Message us on WhatsApp and we will send you the exact directions to reach the shop.',
    },
  ],
  fr: [
    {
      question: 'Comment connaître le prix de ma réparation ?',
      answer:
        'Envoyez-nous le modèle de votre téléphone et la panne sur WhatsApp au +237 6 96 21 67 17. Le prix dépend du modèle exact et de la pièce, nous le confirmons donc avant de commencer.',
    },
    {
      question: 'Quelles marques réparez-vous ?',
      answer:
        "iPhone, Samsung, Tecno, Infinix, itel, Xiaomi, Huawei et plus. Si votre marque n'est pas listée, écrivez-nous simplement.",
    },
    {
      question: "Mon téléphone est tombé dans l'eau. Que faire ?",
      answer:
        "Éteignez-le immédiatement, ne le chargez pas et n'appuyez plus sur les boutons. Écrivez-nous sur WhatsApp dès que possible pour être conseillé.",
    },
    {
      question: 'Combien de temps prendra la réparation ?',
      answer:
        'Cela dépend du problème et de la pièce nécessaire. Indiquez votre modèle sur WhatsApp et nous vous donnerons un délai clair avec votre prix.',
    },
    {
      question: 'Où êtes-vous à Douala ?',
      answer:
        "Nous sommes à Douala, au Cameroun. Écrivez-nous sur WhatsApp et nous vous enverrons l'itinéraire exact jusqu'à la boutique.",
    },
  ],
};

export const COPY: Record<Language, LocaleCopy> = {
  en: {
    navRepair: 'Quote',
    navServices: 'Repairs',
    navProcess: 'Process',
    navFaq: 'FAQ',
    navAction: 'WhatsApp',
    heroLocation: 'Douala, Cameroon',
    heroRating: '5.0 on Google · 22 reviews',
    heroHeadline: 'Phone repair engineered with care.',
    heroLede:
      'Cracked screens, worn batteries, charging faults, and water damage handled cleanly in Douala. Tell us your model on WhatsApp and get a clear price before you visit.',
    heroPrimaryCta: 'Start on WhatsApp',
    heroSecondaryCta: 'Call +237 6 96 21 67 17',
    heroImageAlt:
      'Minimalist smartphone repair workbench with precision screwdrivers, microscope, and an opened smartphone showing internal copper components',
    specRatingLabel: 'Google rating',
    specRatingValue: '5.0 / 5.0',
    specReviewsLabel: 'Customer reviews',
    specReviewsValue: '22 verified',
    specBrandsLabel: 'Supported brands',
    specBrandsValue: 'iPhone, Samsung, Tecno +5',
    specQuoteLabel: 'Pricing policy',
    specQuoteValue: 'Confirmed upfront',
    servicesIndex: '01. Capabilities',
    servicesTitle: 'Repairs handled at the bench',
    servicesSubtitle:
      'Not sure what failed? Send a photo or short video on WhatsApp and we will help you pinpoint the issue before you drop by.',
    filterAll: 'All repairs',
    filterHardware: 'Hardware',
    filterDiagnostics: 'Diagnostics & software',
    serviceCta: 'Quote this repair',
    builderIndex: '02. Repair quote',
    builderTitle: 'Build your WhatsApp message',
    builderSubtitle:
      'Select the issue and phone model below. Your message opens straight in WhatsApp—no account, no waiting for email.',
    builderStepProblem: 'Select the issue',
    builderStepBrand: 'Select brand',
    builderStepModel: 'Exact model (optional)',
    builderModelLabel: 'Phone model',
    builderModelPlaceholder: 'e.g. iPhone 13, Galaxy A54, Tecno Spark 20',
    builderUrgencyLabel: 'Timeline preference',
    builderUrgencyStandard: 'Standard',
    builderUrgencyUrgent: 'Urgent',
    builderTicketTitle: 'Message preview',
    builderTicketTo: 'To',
    builderTicketDevice: 'Device',
    builderTicketIssue: 'Issue',
    builderTicketPriority: 'Priority',
    builderSendCta: 'Open in WhatsApp',
    builderCopyCta: 'Copy message',
    builderCopiedCta: 'Copied',
    builderModelHint: 'Adding your exact model helps us check part availability immediately.',
    whyIndex: '03. Why HDS Care',
    whyTitle: 'Care is in our name. It shows in the bench work.',
    processIndex: '04. How it works',
    processTitle: 'Three straightforward steps',
    bannerTitle: 'Want the price before you come in?',
    bannerBody:
      'Every repair depends on your exact model and the part required. Message us first and we confirm price and timing before any work begins.',
    bannerCta: 'Ask for my price',
    faqIndex: '05. Questions',
    faqTitle: 'Good to know before visiting',
    faqSubtitle: 'Still have a specific question about your device?',
    faqContactAction: 'Message us on WhatsApp',
    footerAbout:
      'Phone repair in Douala, Cameroon. Screen, battery, charging, camera, and diagnostic care handled honestly.',
    footerContact: 'Direct contact',
    footerPopular: 'Frequent repairs',
    footerLocation: 'Douala, Cameroon',
    footerNote: 'Prices confirmed on WhatsApp before work begins',
    stickyCall: 'Call shop',
    stickyWhatsApp: 'WhatsApp',
    msgGeneral: 'Hello HDS Care, I need help with my phone. Please can you assist me? Thank you.',
    msgPrice:
      'Hello HDS Care, please can you tell me the price to repair my phone? My model is: . The problem is: . Thank you.',
    msgService: (serviceTitle: string) =>
      `Hello HDS Care, I need help with: ${serviceTitle}. My phone model is: . Please can you tell me the price? Thank you.`,
    imageFallbackLabel: 'HDS Care Repair Bench',
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
  },
  fr: {
    navRepair: 'Devis',
    navServices: 'Réparations',
    navProcess: 'Étapes',
    navFaq: 'FAQ',
    navAction: 'WhatsApp',
    heroLocation: 'Douala, Cameroun',
    heroRating: '5,0 sur Google · 22 avis',
    heroHeadline: 'La réparation mobile avec exigence.',
    heroLede:
      "Écran cassé, batterie fatiguée, panne de charge ou dégât d'eau traités avec soin à Douala. Indiquez votre modèle sur WhatsApp et obtenez un prix clair avant de venir.",
    heroPrimaryCta: 'Écrire sur WhatsApp',
    heroSecondaryCta: 'Appeler +237 6 96 21 67 17',
    heroImageAlt:
      "Atelier moderne de réparation de smartphones avec tournevis de précision, microscope et téléphone ouvert montrant ses composants internes",
    specRatingLabel: 'Note Google',
    specRatingValue: '5,0 / 5,0',
    specReviewsLabel: 'Avis clients',
    specReviewsValue: '22 vérifiés',
    specBrandsLabel: 'Marques prises en charge',
    specBrandsValue: 'iPhone, Samsung, Tecno +5',
    specQuoteLabel: 'Tarification',
    specQuoteValue: 'Confirmée avant travail',
    servicesIndex: '01. Services',
    servicesTitle: "Interventions à l'atelier",
    servicesSubtitle:
      'Vous ne savez pas ce qui ne va pas ? Envoyez une photo ou une courte vidéo sur WhatsApp pour orienter le diagnostic.',
    filterAll: 'Tout voir',
    filterHardware: 'Matériel',
    filterDiagnostics: 'Diagnostic & logiciel',
    serviceCta: 'Demander ce devis',
    builderIndex: '02. Devis rapide',
    builderTitle: 'Préparez votre message WhatsApp',
    builderSubtitle:
      'Choisissez la panne et le modèle ci-dessous. Votre message s’ouvre directement dans WhatsApp, sans compte ni attente.',
    builderStepProblem: 'Choisissez la panne',
    builderStepBrand: 'Choisissez la marque',
    builderStepModel: 'Modèle exact (optionnel)',
    builderModelLabel: 'Modèle du téléphone',
    builderModelPlaceholder: 'ex. iPhone 13, Galaxy A54, Tecno Spark 20',
    builderUrgencyLabel: 'Délai souhaité',
    builderUrgencyStandard: 'Standard',
    builderUrgencyUrgent: 'Urgent',
    builderTicketTitle: 'Aperçu du message',
    builderTicketTo: 'Vers',
    builderTicketDevice: 'Appareil',
    builderTicketIssue: 'Panne',
    builderTicketPriority: 'Priorité',
    builderSendCta: 'Ouvrir WhatsApp',
    builderCopyCta: 'Copier le message',
    builderCopiedCta: 'Copié',
    builderModelHint: 'Préciser le modèle exact permet de vérifier la pièce immédiatement.',
    whyIndex: '03. Pourquoi HDS Care',
    whyTitle: "Le soin est dans notre nom. Il se voit à l'atelier.",
    processIndex: '04. Comment ça marche',
    processTitle: 'Trois étapes simples',
    bannerTitle: 'Vous voulez le prix avant de vous déplacer ?',
    bannerBody:
      'Chaque réparation dépend du modèle exact et de la pièce nécessaire. Nous confirmons le prix et le délai sur WhatsApp avant de commencer.',
    bannerCta: 'Demander mon prix',
    faqIndex: '05. Questions',
    faqTitle: 'Bon à savoir avant de venir',
    faqSubtitle: 'Une question précise sur votre téléphone ?',
    faqContactAction: 'Écrire sur WhatsApp',
    footerAbout:
      'Réparation de téléphones à Douala, Cameroun. Écran, batterie, charge, caméra et diagnostic traités avec soin.',
    footerContact: 'Contact direct',
    footerPopular: 'Réparations fréquentes',
    footerLocation: 'Douala, Cameroun',
    footerNote: 'Prix confirmé sur WhatsApp avant réparation',
    stickyCall: 'Appeler',
    stickyWhatsApp: 'WhatsApp',
    msgGeneral: "Bonjour HDS Care, j'ai besoin d'aide pour mon téléphone. Pouvez-vous m'aider ? Merci.",
    msgPrice:
      'Bonjour HDS Care, pouvez-vous me dire le prix pour réparer mon téléphone ? Mon modèle est : . Le problème est : . Merci.',
    msgService: (serviceTitle: string) =>
      `Bonjour HDS Care, j'ai besoin d'aide pour : ${serviceTitle}. Le modèle de mon téléphone est : . Pouvez-vous me dire le prix ? Merci.`,
    imageFallbackLabel: 'Atelier HDS Care',
    menuOpenLabel: 'Ouvrir le menu',
    menuCloseLabel: 'Fermer le menu',
  },
};
