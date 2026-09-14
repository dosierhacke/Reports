import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  Shield,
  AlertTriangle,
  Heart,
  TrendingUp,
  Mail,
  Monitor,
  ShoppingCart,
  UserX,
  Gift,
  Home,
  Briefcase,
  ChevronRight,
  Clock,
  CheckCircle,
  FileText,
  Users,
  Award,
  Menu,
  X,
  ExternalLink,
  DollarSign,
  MapPin,
  Send,
  Loader2,
  RefreshCw,
  User,
  Bitcoin,
  AlertCircle,
  Eye,
  Check,
  ArrowUp,
  Globe,
  ChevronDown,
  BookOpen,
  Lock,
  FileSignature,
  Building,
  Info,
} from 'lucide-react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Translations
const translations: Record<string, Record<string, string>> = {
  en: {
    brand: 'SentryShield',
    tagline: 'Trusted by over 50,000 consumers worldwide',
    heroTitle: 'Protect Yourself from',
    heroHighlight: 'Online Scams',
    heroDesc: 'Report fraud, Track cases, and join a global network protecting the world from financial harm. Confidential, secure, and free.',
    btnReport: 'Report a Scam Now',
    btnViewCases: 'View Live Cases',
    casesReported: 'Cases Reported',
    recovered: 'Recovered',
    satisfactionRate: 'Satisfaction Rate',
    supportAvailable: 'Support Available',
    trendingThreats: 'Trending Threats This Week',
    scamTypes: 'Common Scam Categories',
    scamTypesDesc: 'Learn to recognize different types of scams and protect yourself from fraud.',
    learnMore: 'Learn More',
    liveCases: 'Live Case Stream',
    liveCasesDesc: 'Real-time updates of reported scams in our system',
    refresh: 'Refresh',
    liveUpdates: 'Live Updates',
    newReport: 'New Report!',
    whyUs: 'Why SentryShield?',
    trustedPlatform: 'Trusted Platform',
    trustedPlatformDesc: 'Built with security-first principles to protect your data and privacy at every step.',
    realTimeTracking: 'Real-Time Tracking',
    realTimeTrackingDesc: 'Monitor your case status and see live updates as reports are processed.',
    communityPowered: 'Community Powered',
    communityPoweredDesc: 'Join thousands of users helping each other stay safe from fraud.',
    ctaTitle: 'Ready to Report a Scam?',
    ctaDesc: 'Your report can help protect others. Take action today and join our community in the fight against fraud.',
    ctaBtn: 'Register Your Case',
    footerRights: 'All rights reserved. Fighting fraud together.',
    about: 'About',
    resources: 'Resources',
    privacy: 'Privacy',
    terms: 'Terms',
    reportScam: 'Report a Scam',
    cases: 'Cases',
    featuredIn: 'Featured In',
    reportForm: {
      title: 'Report a Scam',
      desc: 'Provide details about the incident you encountered.',
      category: 'Scam Category',
      categoryRequired: 'Scam Category *',
      fullName: 'Your Full Name',
      fullNameRequired: 'Your Full Name *',
      email: 'Email',
      telephone: 'Telephone',
      description: 'Describe What Happened',
      descriptionRequired: 'Describe What Happened *',
      estimatedLoss: 'Estimated Loss (USD)',
      location: 'Location',
      cancel: 'Cancel',
      submit: 'Submit Report',
      submitting: 'Submitting...',
      success: 'Report Submitted Successfully!',
      successDesc: 'Thank you for helping protect others. Your case is now visible in the live stream.',
      caseNumber: 'Your Case Number',
      saveNumber: 'Save this number to track your case status.',
      selectCategory: 'Please select a scam category.',
      fillRequired: 'Please fill in your name and describe what happened.',
      dbError: 'Database connection not available. Please try again later.',
      submitError: 'Failed to submit report. Please try again.',
      unexpectedError: 'An unexpected error occurred. Please try again.',
    },
    categoryDetail: {
      warning: 'Warning Signs',
      protection: 'How to Protect Yourself',
      whatToDo: 'What to Do If Victimized',
    },
  },
  es: {
    brand: 'SentryShield',
    tagline: 'Más de 50,000 consumidores confían en nosotros',
    heroTitle: 'Protéjase de las',
    heroHighlight: 'Estafas en Línea',
    heroDesc: 'Reporte fraudes, rastree casos y únase a una red global que protege al mundo del daño financiero. Confidencial, seguro y gratuito.',
    btnReport: 'Reportar una Estafa',
    btnViewCases: 'Ver Casos en Vivo',
    casesReported: 'Casos Reportados',
    recovered: 'Recuperado',
    satisfactionRate: 'Tasa de Satisfacción',
    supportAvailable: 'Soporte Disponible',
    trendingThreats: 'Amenazas en Tendencia Esta Semana',
    scamTypes: 'Categorías Comunes de Estafas',
    scamTypesDesc: 'Aprenda a reconocer diferentes tipos de estafas y protéjase del fraude.',
    learnMore: 'Más Información',
    liveCases: 'Transmisión de Casos en Vivo',
    liveCasesDesc: 'Actualizaciones en tiempo real de estafas reportadas en nuestro sistema',
    refresh: 'Actualizar',
    liveUpdates: 'En Vivo',
    newReport: '¡Nuevo Reporte!',
    whyUs: '¿Por qué SentryShield?',
    trustedPlatform: 'Plataforma de Confianza',
    trustedPlatformDesc: 'Construido con principios de seguridad primero para proteger sus datos y privacidad en cada paso.',
    realTimeTracking: 'Seguimiento en Tiempo Real',
    realTimeTrackingDesc: 'Monitoree el estado de su caso y vea actualizaciones en vivo mientras se procesan los reportes.',
    communityPowered: 'Impulsado por la Comunidad',
    communityPoweredDesc: 'Únase a miles de usuarios que se ayudan mutuamente a mantenerse seguros del fraude.',
    ctaTitle: '¿Listo para Reportar una Estafa?',
    ctaDesc: 'Su reporte puede ayudar a proteger a otros. Tome acción hoy y únase a nuestra comunidad en la lucha contra el fraude.',
    ctaBtn: 'Registrar su Caso',
    footerRights: 'Todos los derechos reservados. Luchando contra el fraude juntos.',
    about: 'Acerca de',
    resources: 'Recursos',
    privacy: 'Privacidad',
    terms: 'Términos',
    reportScam: 'Reportar Estafa',
    cases: 'Casos',
    featuredIn: 'Destacado En',
    reportForm: {
      title: 'Reportar una Estafa',
      desc: 'Proporcione detalles sobre el incidente que encontró.',
      category: 'Categoría de Estafa',
      categoryRequired: 'Categoría de Estafa *',
      fullName: 'Su Nombre Completo',
      fullNameRequired: 'Su Nombre Completo *',
      email: 'Correo Electrónico',
      telephone: 'Teléfono',
      description: 'Describa lo que Sucedio',
      descriptionRequired: 'Describa lo que Sucedió *',
      estimatedLoss: 'Pérdida Estimada (USD)',
      location: 'Ubicación',
      cancel: 'Cancelar',
      submit: 'Enviar Reporte',
      submitting: 'Enviando...',
      success: '¡Reporte Enviado Exitosamente!',
      successDesc: 'Gracias por ayudar a proteger a otros. Su caso ahora es visible en la transmisión en vivo.',
      caseNumber: 'Su Número de Caso',
      saveNumber: 'Guarde este número para rastrear el estado de su caso.',
      selectCategory: 'Por favor seleccione una categoría de estafa.',
      fillRequired: 'Por favor complete su nombre y describa lo que sucedió.',
      dbError: 'Conexión a base de datos no disponible. Por favor intente más tarde.',
      submitError: 'Error al enviar el reporte. Por favor intente de nuevo.',
      unexpectedError: 'Ocurrió un error inesperado. Por favor intente de nuevo.',
    },
    categoryDetail: {
      warning: 'Señales de Alerta',
      protection: 'Cómo Protegerse',
      whatToDo: 'Qué Hacer si es Víctima',
    },
  },
  de: {
    brand: 'SentryShield',
    tagline: 'Über 50.000 Verbraucher vertrauen uns',
    heroTitle: 'Schützen Sie sich vor',
    heroHighlight: 'Online-Betrug',
    heroDesc: 'Melden Sie Betrug, verfolgen Sie Fälle und schließen Sie sich einem globalen Netzwerk an, das die Welt vor finanziellen Schäden schützt. Vertraulich, sicher und kostenlos.',
    btnReport: 'Betrug Melden',
    btnViewCases: 'Live-Fälle Anzeigen',
    casesReported: 'Gemeldete Fälle',
    recovered: 'Wiedererlangt',
    satisfactionRate: 'Zufriedenheitsrate',
    supportAvailable: 'Support Verfügbar',
    trendingThreats: 'Trend-Bedrohungen Diese Woche',
    scamTypes: 'Häufige Betrugskategorien',
    scamTypesDesc: 'Lernen Sie, verschiedene Arten von Betrug zu erkennen und schützen Sie sich vor Fraud.',
    learnMore: 'Mehr Erfahren',
    liveCases: 'Live-Fall-Stream',
    liveCasesDesc: 'Echtzeit-Updates gemeldeter Betrugsfälle in unserem System',
    refresh: 'Aktualisieren',
    liveUpdates: 'Live',
    newReport: 'Neuer Bericht!',
    whyUs: 'Warum SentryShield?',
    trustedPlatform: 'Vertrauenswürdige Plattform',
    trustedPlatformDesc: 'Mit Security-First-Prinzipien entwickelt, um Ihre Daten und Privatsphäre bei jedem Schritt zu schützen.',
    realTimeTracking: 'Echtzeit-Verfolgung',
    realTimeTrackingDesc: 'Überwachen Sie Ihren Fallstatus und sehen Sie Live-Updates während Berichte verarbeitet werden.',
    communityPowered: 'Community-getrieben',
    communityPoweredDesc: 'Schließen Sie sich Tausenden von Nutzern an, die sich gegenseitig vor Betrug schützen.',
    ctaTitle: 'Bereit, einen Betrug zu melden?',
    ctaDesc: 'Ihr Bericht kann andere schützen. Handeln Sie heute und schließen Sie sich unserer Gemeinschaft im Kampf gegen Betrug an.',
    ctaBtn: 'Fall Registrieren',
    footerRights: 'Alle Rechte vorbehalten. Gemeinsam gegen Betrug.',
    about: 'Über Uns',
    resources: 'Ressourcen',
    privacy: 'Datenschutz',
    terms: 'AGB',
    reportScam: 'Betrug Melden',
    cases: 'Fälle',
    featuredIn: 'Vorgestellt In',
    reportForm: {
      title: 'Betrug Melden',
      desc: 'Geben Sie Details zum Vorfall an, den Sie erlebt haben.',
      category: 'Betrugskategorie',
      categoryRequired: 'Betrugskategorie *',
      fullName: 'Ihr Vollständiger Name',
      fullNameRequired: 'Ihr Vollständiger Name *',
      email: 'E-Mail',
      telephone: 'Telefon',
      description: 'Beschreiben Sie was Passiert ist',
      descriptionRequired: 'Beschreiben Sie was Passiert ist *',
      estimatedLoss: 'Geschätzter Verlust (USD)',
      location: 'Standort',
      cancel: 'Abbrechen',
      submit: 'Bericht Einreichen',
      submitting: 'Einreichen...',
      success: 'Bericht Erfolgreich Eingereicht!',
      successDesc: 'Danke, dass Sie andere schützen. Ihr Fall ist jetzt im Live-Stream sichtbar.',
      caseNumber: 'Ihre Fallnummer',
      saveNumber: 'Speichern Sie diese Nummer, um Ihren Fallstatus zu verfolgen.',
      selectCategory: 'Bitte wählen Sie eine Betrugskategorie.',
      fillRequired: 'Bitte füllen Sie Ihren Namen aus und beschreiben Sie, was passiert ist.',
      dbError: 'Datenbankverbindung nicht verfügbar. Bitte versuchen Sie es später.',
      submitError: 'Fehler beim Einreichen des Berichts. Bitte versuchen Sie es erneut.',
      unexpectedError: 'Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es erneut.',
    },
    categoryDetail: {
      warning: 'Warnsignale',
      protection: 'Wie Sie Sich Schützen',
      whatToDo: 'Was Sie Tun Sollten',
    },
  },
  fr: {
    brand: 'SentryShield',
    tagline: 'Plus de 50 000 consommateurs nous font confiance',
    heroTitle: 'Protégez-vous des',
    heroHighlight: 'Arnaques en Ligne',
    heroDesc: 'Signalez les fraudes, suivez les dossiers et rejoignez un réseau mondial protégeant le monde contre les dangers financiers. Confidentiel, sécurisé et gratuit.',
    btnReport: 'Signaler une Arnaque',
    btnViewCases: 'Voir les Cas en Direct',
    casesReported: 'Cas Signalés',
    recovered: 'Récupéré',
    satisfactionRate: 'Taux de Satisfaction',
    supportAvailable: 'Support Disponible',
    trendingThreats: 'Menaces Tendances Cette Semaine',
    scamTypes: 'Catégories Courantes d\'Arnaques',
    scamTypesDesc: 'Apprenez à reconnaître différents types d\'arnaques et protégez-vous contre la fraude.',
    learnMore: 'En Savoir Plus',
    liveCases: 'Flux de Cas en Direct',
    liveCasesDesc: 'Mises à jour en temps réel des arnaques signalées dans notre système',
    refresh: 'Actualiser',
    liveUpdates: 'En Direct',
    newReport: 'Nouveau Signalement!',
    whyUs: 'Pourquoi SentryShield?',
    trustedPlatform: 'Plateforme de Confiance',
    trustedPlatformDesc: 'Construit avec des principes de sécurité pour protéger vos données et votre vie privée à chaque étape.',
    realTimeTracking: 'Suivi en Temps Réel',
    realTimeTrackingDesc: 'Surveillez le statut de votre dossier et voyez les mises à jour en direct.',
    communityPowered: 'Propulsé par la Communauté',
    communityPoweredDesc: 'Rejoignez des milliers d\'utilisateurs qui s\'entraident pour se protéger contre la fraude.',
    ctaTitle: 'Prêt à Signaler une Arnaque?',
    ctaDesc: 'Votre signalement peut aider à protéger les autres. Agissez aujourd\'hui et rejoignez notre communauté dans la lutte contre la fraude.',
    ctaBtn: 'Enregistrer Votre Cas',
    footerRights: 'Tous droits réservés. Luttons ensemble contre la fraude.',
    about: 'À Propos',
    resources: 'Ressources',
    privacy: 'Confidentialité',
    terms: 'Conditions',
    reportScam: 'Signaler Arnaque',
    cases: 'Cas',
    featuredIn: 'Vu Dans',
    reportForm: {
      title: 'Signaler une Arnaque',
      desc: 'Fournissez des détails sur l\'incident que vous avez rencontré.',
      category: 'Catégorie d\'Arnaque',
      categoryRequired: 'Catégorie d\'Arnaque *',
      fullName: 'Votre Nom Complet',
      fullNameRequired: 'Votre Nom Complet *',
      email: 'Email',
      telephone: 'Téléphone',
      description: 'Décrivez Ce Qui S\'est Passé',
      descriptionRequired: 'Décrivez Ce Qui S\'est Passé *',
      estimatedLoss: 'Perte Estimée (USD)',
      location: 'Localisation',
      cancel: 'Annuler',
      submit: 'Soumettre le Signalement',
      submitting: 'Soumission...',
      success: 'Signalement Soumis avec Succès!',
      successDesc: 'Merci d\'aider à protéger les autres. Votre cas est maintenant visible dans le flux en direct.',
      caseNumber: 'Votre Numéro de Cas',
      saveNumber: 'Sauvegardez ce numéro pour suivre le statut de votre cas.',
      selectCategory: 'Veuillez sélectionner une catégorie d\'arnaque.',
      fillRequired: 'Veuillez remplir votre nom et décrire ce qui s\'est passé.',
      dbError: 'Connexion à la base de données non disponible. Veuillez réessayer plus tard.',
      submitError: 'Échec de l\'envoi du signalement. Veuillez réessayer.',
      unexpectedError: 'Une erreur inattendue s\'est produite. Veuillez réessayer.',
    },
    categoryDetail: {
      warning: 'Signaux d\'Alerte',
      protection: 'Comment Se Protéger',
      whatToDo: 'Que Faire en Cas de Victime',
    },
  },
};

interface ScamReport {
  id: number;
  'Full Name': string;
  'Email': string;
  'Telephone': string;
  'Estimated loss (USD)': string;
  'Describe what happened': string;
  'Location': string;
  'Created at': string;
  status: string;
  case_number: string;
  scam_type: string;
}

const stats = [
  { icon: Users, value: '50K+', labelKey: 'casesReported' },
  { icon: DollarSign, value: '$2.3M', labelKey: 'recovered' },
  { icon: Award, value: '84%', labelKey: 'satisfactionRate' },
  { icon: Clock, value: '24/7', labelKey: 'supportAvailable' },
];

const trendingThreats = [
  { name: 'Crypto Wallet Drainer', change: '+34%', type: 'crypto' },
  { name: 'Fake Delivery Scams', change: '+21%', type: 'shopping' },
  { name: 'Romance Pig-Butchering', change: '+18%', type: 'romance' },
];

const featuredCompanies = [
  { name: 'Reuters', logo: 'REUTERS' },
  { name: 'BBC', logo: 'BBC' },
  { name: 'Bloomberg', logo: 'BLOOMBERG' },
  { name: 'The Guardian', logo: 'the Guardian' },
  { name: 'Forbes', logo: 'FORBES' },
];

const scamTypes = [
  {
    id: 'investment',
    name: 'Investment Scam',
    prefix: 'IS',
    icon: TrendingUp,
    color: 'purple',
    description: 'Fake investment opportunities with promised returns',
    details: {
      overview: 'Investment scams promise high returns with little or no risk. Scammers create fake trading platforms, fake investment advisors, or fraudulent cryptocurrency schemes to steal your money.',
      warningSigns: ['Unrealistic returns promised (e.g., "double your money in 30 days")', 'Pressure to invest immediately', 'Unregistered or unlicensed advisors', 'Lack of proper documentation', 'Requests for payment via gift cards or cryptocurrency'],
      protection: ['Research the company and verify registration with financial authorities', 'Never invest money you cannot afford to lose', 'Be skeptical of "guaranteed" returns', 'Check if the investment is registered with SEC or local regulators', 'Verify the identity of the advisor through official channels'],
      whatToDo: ['Stop all communication with the scammer', 'Report to your bank immediately if you transferred funds', 'File a report with financial regulators', 'Save all evidence including emails and chat logs', 'Report to SentryShield to help warn others'],
    },
  },
  {
    id: 'phishing',
    name: 'Phishing',
    prefix: 'PH',
    icon: Mail,
    color: 'red',
    description: 'Fraudulent attempts to obtain sensitive information',
    details: {
      overview: 'Phishing attacks use fake emails, texts, or websites that appear legitimate to trick you into revealing passwords, credit card numbers, or other sensitive information.',
      warningSigns: ['Urgent language creating panic or fear', 'Suspicious sender email addresses with slight misspellings', 'Links that lead to different URLs than displayed', 'Requests for personal information via email', 'Generic greetings instead of your name'],
      protection: ['Verify sender email addresses carefully', 'Never click links in unsolicited emails', 'Enable two-factor authentication everywhere', 'Use a password manager', 'Check URLs before entering credentials'],
      whatToDo: ['Do not respond or click any links', 'Forward phishing emails to report@phishing.gov', 'Change passwords if you entered credentials', 'Monitor accounts for suspicious activity', 'Report to SentryShield'],
    },
  },
  {
    id: 'romance',
    name: 'Romance Scam',
    prefix: 'RS',
    icon: Heart,
    color: 'rose',
    description: 'Fraudulent romantic relationships for financial gain',
    details: {
      overview: 'Romance scammers create fake profiles on dating sites and social media, building emotional connections before asking for money under various pretenses.',
      warningSigns: ['Perfect profile photos that look professional', 'Quick declarations of love or "soulmate" claims', 'Always has an excuse not to meet in person', 'Claims to be working overseas or in military', 'Requests for money for emergencies or travel'],
      protection: ['Reverse image search profile pictures', 'Video chat to verify identity before getting serious', 'Never send money to someone you haven\'t met', 'Be suspicious of tragic stories requiring money', 'Take your time getting to know someone'],
      whatToDo: ['Stop all communication immediately', 'Do not send any more money', 'Report the profile to the dating platform', 'Block the scammer on all channels', 'Report to SentryShield and authorities'],
    },
  },
  {
    id: 'shopping',
    name: 'Online Shopping',
    prefix: 'OS',
    icon: ShoppingCart,
    color: 'cyan',
    description: 'Fake online stores or products',
    details: {
      overview: 'Fake online stores mimic legitimate retailers, offering products at unrealistic prices to steal payment information or deliver counterfeit goods.',
      warningSigns: ['Prices too good to be true', 'Website has spelling errors or poor design', 'Only accepts wire transfers or gift cards', 'No physical address or contact information', 'Negative reviews or no reviews at all'],
      protection: ['Research the website before purchasing', 'Check for HTTPS and secure payment badges', 'Read reviews on independent sites', 'Use credit cards instead of debit cards', 'Verify the company address exists'],
      whatToDo: ['Contact your bank to dispute charges', 'Change passwords if you created an account', 'Monitor credit reports for fraud', 'Report to consumer protection agencies', 'Report to SentryShield'],
    },
  },
  {
    id: 'tech-support',
    name: 'Tech Support',
    prefix: 'TS',
    icon: Monitor,
    color: 'blue',
    description: 'Fake technical support to gain access or money',
    details: {
      overview: 'Tech support scammers claim your computer is infected or compromised, then charge you for unnecessary "repairs" or install malware to steal information.',
      warningSigns: ['Unsolicited calls claiming your computer has a virus', 'Pop-up warnings on websites with phone numbers', 'Request for remote access to your computer', 'Demand for payment via gift cards or wire transfer', 'Claims that your Microsoft/Apple account is compromised'],
      protection: ['Legitimate companies never call about viruses', 'Never give remote access to unsolicited callers', 'Use official support channels from websites', 'Install legitimate antivirus software', 'Hang up and verify through official channels'],
      whatToDo: ['Disconnect from internet if you gave remote access', 'Run a legitimate antivirus scan', 'Change all passwords immediately', 'Contact your bank if you made payments', 'Report to SentryShield'],
    },
  },
  {
    id: 'crypto',
    name: 'Crypto Scam',
    prefix: 'CS',
    icon: Bitcoin,
    color: 'orange',
    description: 'Fraudulent cryptocurrency schemes',
    details: {
      overview: 'Cryptocurrency scams include fake exchanges, fraudulent ICOs, Ponzi schemes disguised as crypto investments, and wallets that steal your private keys.',
      warningSigns: ['Guaranteed returns on crypto investments', 'Unregistered exchanges or trading platforms', 'Pressure to invest before a "deadline"', 'Celebrity endorsements that seem suspicious', 'Wallets asking for your recovery phrase'],
      protection: ['Only use well-known, regulated exchanges', 'Never share your recovery phrase or private keys', 'Research any project thoroughly before investing', 'Be skeptical of social media promotions', 'Verify smart contracts independently'],
      whatToDo: ['Stop transferring funds immediately', 'Report to the exchange if applicable', 'File complaints with financial regulators', 'Document all transactions and communications', 'Report to SentryShield'],
    },
  },
  {
    id: 'identity',
    name: 'Identity Theft',
    prefix: 'IT',
    icon: UserX,
    color: 'slate',
    description: 'Unauthorized use of personal information',
    details: {
      overview: 'Identity thieves steal personal information to open accounts, file taxes, or commit crimes in your name. This can happen through data breaches, phishing, or physical theft.',
      warningSigns: ['Unfamiliar accounts on your credit report', 'Bills for services you didn\'t use', 'Tax return rejected due to duplicate filing', 'Denial of credit for unknown reasons', 'Unfamiliar login attempts on accounts'],
      protection: ['Use strong, unique passwords everywhere', 'Enable credit monitoring and freezes', 'Shred sensitive documents', 'Be careful sharing personal information', 'Check credit reports regularly'],
      whatToDo: ['Place a fraud alert with credit bureaus', 'Freeze your credit immediately', 'File an identity theft report with FTC', 'Dispute fraudulent accounts', 'Report to SentryShield'],
    },
  },
  {
    id: 'lottery',
    name: 'Lottery Scam',
    prefix: 'LS',
    icon: Gift,
    color: 'pink',
    description: 'False claims of lottery wins',
    details: {
      overview: 'Lottery scammers claim you\'ve won a prize but require upfront fees for taxes, shipping, or processing before you can claim your "winnings."',
      warningSigns: ['You "won" a lottery you never entered', 'Required fees before receiving prizes', 'Requests for bank account information', 'Emails from free email services (not official domains)', 'Pressure to act quickly'],
      protection: ['Legitimate lotteries never require upfront fees', 'Research the "lottery" organization', 'Never pay to claim a prize', 'Don\'t share personal or financial information', 'Delete suspicious emails immediately'],
      whatToDo: ['Do not respond or send money', 'Block the sender', 'Report to consumer protection agencies', 'Warn family and friends', 'Report to SentryShield'],
    },
  },
  {
    id: 'rental',
    name: 'Rental Scam',
    prefix: 'RN',
    icon: Home,
    color: 'amber',
    description: 'Fake property listings',
    details: {
      overview: 'Rental scammers post fake listings of real properties, often at below-market prices, then demand deposits or personal information before you can view the property.',
      warningSigns: ['Rent prices significantly below market rate', 'Unable to view the property in person', "Landlord claims to be 'traveling' or 'overseas'", 'Requests for deposit before signing lease', 'Requests via WhatsApp or unusual payment methods'],
      protection: ['Always view the property in person', 'Verify the property is legitimately for rent', 'Research the landlord or property management', 'Use official rental platforms with verification', 'Never pay deposits before viewing'],
      whatToDo: ['Do not send any money', 'Report the listing to the platform', 'Document all communications', 'Alert local authorities if money was lost', 'Report to SentryShield'],
    },
  },
  {
    id: 'employment',
    name: 'Employment',
    prefix: 'EM',
    icon: Briefcase,
    color: 'emerald',
    description: 'Fake job offers',
    details: {
      overview: 'Employment scammers create fake job postings or send unsolicited offers, often asking for personal information, upfront payments for "equipment," or involving you in money laundering.',
      warningSigns: ['Job offers without interviews', 'Requests for bank information early', 'Payment required for training or equipment', 'Work-from-home jobs with high pay for little work', 'Emails from personal addresses, not company domains'],
      protection: ['Research the company thoroughly', 'Verify job postings on official company sites', 'Be wary of unsolicited offers', 'Never pay to get a job', 'Check that interviewers use company email'],
      whatToDo: ['Stop all communication', 'Do not send money or personal documents', 'Report to the real company if impersonated', 'File reports with employment agencies', 'Report to SentryShield'],
    },
  },
];

const statusConfig: Record<string, { label: string; color: string; icon: React.ComponentType<{ className?: string }> }> = {
  'pending': { label: 'Pending', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30', icon: Clock },
  'under review': { label: 'Under Review', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30', icon: Eye },
  'verified': { label: 'Verified', color: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30', icon: Check },
  'escalated': { label: 'Escalated', color: 'bg-rose-500/20 text-rose-400 border-rose-500/30', icon: ArrowUp },
  'resolved': { label: 'Resolved', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', icon: CheckCircle },
};

// About page content
const aboutContent = {
  mission: 'SentryShield is a global consumer protection platform dedicated to fighting fraud and helping victims of financial crimes. Our mission is to create a safer digital world by empowering consumers with the tools and resources they need to identify, report, and recover from scams.',
  story: 'Founded in 2023, SentryShield was born from the personal experience of our founders who witnessed the devastating impact of online fraud. As a CISA cybersecurity intelligence initiative, what started as a simple reporting tool has evolved into a comprehensive platform trusted by consumers worldwide with an impressive success rate over the years.',
  values: [
    { title: 'Transparency', desc: 'We believe in open, honest communication with our users about how we handle their data and cases.' },
    { title: 'Security', desc: 'Your privacy and data security are our top priorities. We use industry-leading encryption and security practices.' },
    { title: 'Accessibility', desc: 'Our platform is free and available to everyone, regardless of technical expertise or financial resources.' },
    { title: 'Community', desc: 'We are powered by a global community of consumers helping each other stay safe from fraud.' },
  ],
};

const resourcesContent = [
  { title: 'Scam Prevention Guide', desc: 'A comprehensive guide to identifying and avoiding common scams.' },
  { title: 'Recovery Resources', desc: 'Step-by-step guides for recovering from identity theft and financial fraud.' },
  { title: 'Report Fraud', desc: 'File a report with SentryShield to help warn others about active scams.' },
  { title: 'Government Resources', desc: 'Links to official government agencies and consumer protection organizations.' },
];

function App() {
  const [language, setLanguage] = useState('en');
  const [reports, setReports] = useState<ScamReport[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [showCategory, setShowCategory] = useState<string | null>(null);
  const [showAbout, setShowAbout] = useState(false);
  const [showResources, setShowResources] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedCaseNumber, setSubmittedCaseNumber] = useState('');
  const [liveIndicator, setLiveIndicator] = useState(false);
  const [currentHighlight, setCurrentHighlight] = useState<number | null>(null);
  const [selectedScamType, setSelectedScamType] = useState('');
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [tick, setTick] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    telephone: '',
    estimatedLoss: '',
    description: '',
    location: '',
  });

  const t = translations[language] || translations.en;

  const fetchReports = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase
      .from('reports')
      .select('*')
      .order('id', { ascending: false })
      .limit(5);
    if (data) setReports(data as ScamReport[]);
  }, []);

  useEffect(() => {
    if (supabase) {
      fetchReports();

      const channel = supabase
        .channel('reports_changes')
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'reports' },
          (payload) => {
            const newReport = payload.new as ScamReport;
            setReports((prev) => {
              if (prev.some(r => r.id === newReport.id)) return prev;
              return [newReport, ...prev].slice(0, 5);
            });
            setLiveIndicator(true);
            setTimeout(() => setLiveIndicator(false), 2000);
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [fetchReports]);

  // Real-time timestamp updates every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTick((t) => t + 1);
    }, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (reports.length === 0) return;
    const interval = setInterval(() => {
      setCurrentHighlight((prev) => {
        if (prev === null) return 0;
        return (prev + 1) % reports.length;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [reports.length]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!supabase) {
      setFormError(t.reportForm.dbError);
      return;
    }

    if (!selectedScamType) {
      setFormError(t.reportForm.selectCategory);
      return;
    }

    if (!formData.fullName.trim() || !formData.description.trim()) {
      setFormError(t.reportForm.fillRequired);
      return;
    }

    setFormLoading(true);
    try {
      const scamType = scamTypes.find((s) => s.id === selectedScamType);
      const prefix = scamType?.prefix || 'SC';

      const lastNum = reports.reduce((max, r) => {
        const match = r.case_number?.match(/-(\d+)$/);
        if (match) {
          const num = parseInt(match[1], 10);
          return Math.max(max, num);
        }
        return max;
      }, 39999);

      const newCaseNumber = `${prefix}-${Math.max(lastNum + 1, 40000)}`;

      const { data, error } = await supabase
        .from('reports')
        .insert({
          'Full Name': formData.fullName,
          'Email': formData.email,
          'Telephone': formData.telephone,
          'Estimated loss (USD)': formData.estimatedLoss,
          'Describe what happened': formData.description,
          'Location': formData.location,
          'Created at': new Date().toISOString(),
          status: 'pending',
          case_number: newCaseNumber,
          scam_type: selectedScamType,
        })
        .select()
        .maybeSingle();

      if (error) {
        console.error('Supabase insert error:', error);
        setFormError(t.reportForm.submitError);
        return;
      }

      if (data) {
        setReports((prev) => {
          if (prev.some(r => r.id === data.id)) return prev;
          return [data as ScamReport, ...prev].slice(0, 5);
        });
        setLiveIndicator(true);
        setTimeout(() => setLiveIndicator(false), 2000);

        setSubmittedCaseNumber(newCaseNumber);
        setFormSuccess(true);
        setFormData({
          fullName: '',
          email: '',
          telephone: '',
          estimatedLoss: '',
          description: '',
          location: '',
        });
        setSelectedScamType('');
        setTimeout(() => {
          setShowForm(false);
          setFormSuccess(false);
          setSubmittedCaseNumber('');
        }, 4000);
      }
    } catch (err) {
      console.error('Submit error:', err);
      setFormError(t.reportForm.unexpectedError);
    } finally {
      setFormLoading(false);
    }
  };

  const formatDate = useCallback((dateStr: string) => {
    // Force re-computation when tick changes
    const _ = tick;
    if (!dateStr) {
      return language === 'de' ? 'Gerade eben' : language === 'fr' ? 'À l\'instant' : language === 'es' ? 'Recién' : 'Just now';
    }
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    // Less than 1 minute
    if (diffSecs < 60) {
      return language === 'de' ? 'Gerade eben' : language === 'fr' ? 'À l\'instant' : language === 'es' ? 'Recién' : 'Just now';
    }
    // 1-59 minutes
    if (diffMins < 60) {
      if (language === 'de') return `vor ${diffMins} Min.`;
      if (language === 'fr') return `il y a ${diffMins} min`;
      if (language === 'es') return `hace ${diffMins} min`;
      return `${diffMins}m ago`;
    }
    // 1-23 hours
    if (diffHours < 24) {
      if (language === 'de') return `vor ${diffHours} Std.`;
      if (language === 'fr') return `il y a ${diffHours}h`;
      if (language === 'es') return `hace ${diffHours}h`;
      return `${diffHours}h ago`;
    }
    // 1-6 days
    if (diffDays < 7) {
      if (language === 'de') return `vor ${diffDays} Tag${diffDays > 1 ? 'en' : ''}`;
      if (language === 'fr') return `il y a ${diffDays}j`;
      if (language === 'es') return `hace ${diffDays}d`;
      return `${diffDays}d ago`;
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }, [language, tick]);

  const formatLoss = (lossStr: string) => {
    if (!lossStr) return null;
    const loss = parseFloat(String(lossStr).replace(/[^0-9.]/g, ''));
    if (isNaN(loss) || loss === 0) return null;
    return `$${loss.toLocaleString()}`;
  };

  const getScamType = (scamType: string) => {
    return scamTypes.find((t) => t.id === scamType) || scamTypes[0];
  };

  const getStatusBadge = (status: string) => {
    return statusConfig[status] || statusConfig['pending'];
  };

  const selectedCategoryData = scamTypes.find((s) => s.id === showCategory);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/30">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Sentry<span className="text-blue-400">Shield</span>
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#types" className="text-slate-400 hover:text-blue-400 transition-colors font-medium">
                {t.scamTypes}
              </a>
              <a href="#live-cases" className="text-slate-400 hover:text-blue-400 transition-colors font-medium">
                {t.cases}
              </a>
              <button onClick={() => setShowAbout(true)} className="text-slate-400 hover:text-blue-400 transition-colors font-medium">
                {t.about}
              </button>
              <button onClick={() => setShowForm(true)} className="btn-primary">
                {t.reportScam}
                <AlertTriangle className="w-4 h-4 ml-2" />
              </button>

              {/* Language Switcher */}
              <div className="relative">
                <button
                  onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-slate-400 hover:text-blue-400 hover:bg-slate-800/50 rounded-lg transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  {language.toUpperCase()}
                  <ChevronDown className="w-3 h-3" />
                </button>
                {langDropdownOpen && (
                  <div className="absolute right-0 mt-1 w-32 bg-slate-900 border border-slate-700 rounded-lg shadow-xl overflow-hidden z-50">
                    {['en', 'es', 'de', 'fr'].map((lang) => (
                      <button
                        key={lang}
                        onClick={() => { setLanguage(lang); setLangDropdownOpen(false); }}
                        className={`w-full px-4 py-2 text-left text-sm hover:bg-slate-800 ${language === lang ? 'bg-blue-500/20 text-blue-400' : 'text-slate-300'}`}
                      >
                        {lang === 'en' ? 'English' : lang === 'es' ? 'Español' : lang === 'de' ? 'Deutsch' : 'Français'}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <button
              className="md:hidden p-2 rounded-lg hover:bg-slate-800 text-slate-400"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-slate-800 py-4 px-4 space-y-3">
            <a href="#types" className="block py-2 px-4 rounded-lg hover:bg-slate-800 text-slate-300 font-medium" onClick={() => setMobileMenuOpen(false)}>
              {t.scamTypes}
            </a>
            <a href="#live-cases" className="block py-2 px-4 rounded-lg hover:bg-slate-800 text-slate-300 font-medium" onClick={() => setMobileMenuOpen(false)}>
              {t.cases}
            </a>
            <button onClick={() => { setShowAbout(true); setMobileMenuOpen(false); }} className="block w-full text-left py-2 px-4 rounded-lg hover:bg-slate-800 text-slate-300 font-medium">
              {t.about}
            </button>
            <div className="flex gap-2 px-4">
              {['en', 'es', 'de', 'fr'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-3 py-1 text-sm rounded-lg ${language === lang ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400'}`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
            <button onClick={() => { setShowForm(true); setMobileMenuOpen(false); }} className="btn-primary w-full">
              {t.reportScam}
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
          <div className="absolute inset-0 opacity-30">
            <img
              src="https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=1920"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950/50 to-slate-950" />
        </div>

        {/* Animated grid background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.4) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>

        {/* Glow effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 backdrop-blur-sm border border-blue-500/20 text-blue-300 text-sm font-medium mb-6 animate-fade-in">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-lg shadow-cyan-400/50" />
              {t.tagline}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 animate-slide-up text-balance">
              {t.heroTitle}{' '}
              <span className="gradient-text-bright glow-text">
                {t.heroHighlight}
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 mb-8 max-w-2xl mx-auto animate-slide-up stagger-1">
              {t.heroDesc}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up stagger-2">
              <button onClick={() => setShowForm(true)} className="btn-primary text-lg px-8 py-4">
                {t.btnReport}
                <ChevronRight className="w-5 h-5 ml-2" />
              </button>
              <a href="#live-cases" className="btn-secondary bg-blue-500/10 border-blue-500/30 text-blue-400 hover:bg-blue-500/20 hover:border-blue-500/50">
                {t.btnViewCases}
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 mb-12 grid grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up stagger-3">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="relative card-dark p-6 text-center hover:border-blue-500/30 transition-all duration-300">
                  <IconComponent className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-500">{t[stat.labelKey as keyof typeof t]}</div>
                </div>
              );
            })}
          </div>

          {/* Trending Threats */}
          <div className="card-dark p-6 animate-slide-up stagger-4">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-rose-400" />
              <span className="text-white font-semibold">{t.trendingThreats}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {trendingThreats.map((threat, index) => (
                <div key={index} className="flex items-center justify-between bg-slate-800/50 rounded-lg px-4 py-3 border border-slate-700/50">
                  <span className="text-slate-300 text-sm">{threat.name}</span>
                  <span className="text-rose-400 font-semibold text-sm">{threat.change}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured In Section */}
      <section className="py-12 bg-slate-900/50 border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-slate-600 text-sm mb-6 uppercase tracking-wide">{t.featuredIn}</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50">
            {featuredCompanies.map((company, index) => (
              <div key={index} className="text-slate-300 font-semibold text-lg tracking-tight">
                {company.logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scam Types Section */}
      <section id="types" className="py-16 lg:py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t.scamTypes}</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              {t.scamTypesDesc}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {scamTypes.map((type) => {
              const IconComponent = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => setShowCategory(type.id)}
                  className="card p-6 text-left group cursor-pointer transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:scale-110 bg-${type.color}-500/20`}>
                    <IconComponent className={`w-6 h-6 text-${type.color}-400`} />
                  </div>
                  <h3 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition-colors">{type.name}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2">{type.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Cases Dashboard */}
      <section id="live-cases" className="py-16 lg:py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">{t.liveCases}</h2>
              <p className="text-lg text-slate-400">{t.liveCasesDesc}</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={fetchReports} className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-400 hover:text-blue-400 hover:bg-slate-800 rounded-lg transition-colors">
                <RefreshCw className="w-4 h-4" />
                {t.refresh}
              </button>
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-500 ${liveIndicator ? 'bg-blue-500/20 ring-2 ring-blue-500/50 scale-105' : 'bg-slate-800'}`}>
                <div className={`w-2 h-2 rounded-full transition-all duration-300 ${liveIndicator ? 'bg-blue-400 scale-125' : 'bg-cyan-400 animate-pulse'}`} />
                <span className={`text-sm font-medium transition-colors ${liveIndicator ? 'text-blue-400' : 'text-cyan-400'}`}>
                  {liveIndicator ? t.newReport : t.liveUpdates}
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            {reports.map((report, index) => {
              const scamType = getScamType(report.scam_type);
              const IconComponent = scamType.icon;
              const status = getStatusBadge(report.status);
              const StatusIcon = status.icon;
              const isHighlighted = currentHighlight === index;

              return (
                <div
                  key={report.id}
                  className={`card p-6 cursor-pointer group transition-all duration-500 ${isHighlighted ? 'ring-2 ring-blue-500/50 border-blue-500/30' : ''}`}
                >
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-shrink-0">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center bg-${scamType.color}-500/20`}>
                        <IconComponent className={`w-7 h-7 text-${scamType.color}-400`} />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="font-mono text-sm font-bold text-blue-400">{report.case_number || `#${report.id}`}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium inline-flex items-center gap-1 ${status.color}`}>
                          <StatusIcon className="w-3 h-3" />
                          {status.label}
                        </span>
                      </div>

                      <h3 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition-colors">
                        {report['Full Name'] || 'Anonymous'}
                      </h3>

                      <p className="text-sm text-slate-400 line-clamp-2 mb-3">
                        {report['Describe what happened'] || 'No description provided'}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                        {report['Location'] && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {report['Location']}
                          </span>
                        )}
                        {formatLoss(report['Estimated loss (USD)']) && (
                          <span className="flex items-center gap-1 text-rose-400 font-medium">
                            <DollarSign className="w-3 h-3" />
                            {formatLoss(report['Estimated loss (USD)'])} lost
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                          {scamType.name}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatDate(report['Created at'])}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {reports.length === 0 && (
            <div className="text-center py-16 card">
              <FileText className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-500">No cases reported yet. Be the first to report!</p>
            </div>
          )}
        </div>
      </section>

      {/* Why SentryShield */}
      <section id="about" className="py-16 lg:py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">{t.whyUs}</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{t.trustedPlatform}</h3>
                    <p className="text-slate-400">{t.trustedPlatformDesc}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{t.realTimeTracking}</h3>
                    <p className="text-slate-400">{t.realTimeTrackingDesc}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{t.communityPowered}</h3>
                    <p className="text-slate-400">{t.communityPoweredDesc}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-slate-800/50">
              <img src="https://images.pexels.com/photos/7319070/pexels-photo-7319070.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Cybersecurity operations center" className="w-full h-auto" />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-950/50 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-950 relative overflow-hidden">
        {/* Animated grid background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.4) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>
        {/* Glow effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">{t.ctaTitle}</h2>
          <p className="text-lg sm:text-xl text-slate-400 mb-8">{t.ctaDesc}</p>
          <button onClick={() => setShowForm(true)} className="btn-primary text-lg px-8 py-4">
            {t.ctaBtn}
            <FileText className="w-5 h-5 ml-2" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-500 py-12 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-8 h-8 text-blue-400" />
                <span className="text-lg font-bold text-white">Sentry<span className="text-blue-400">Shield</span></span>
              </div>
              <p className="text-sm text-slate-500">Fighting fraud together. A global platform for consumer protection.</p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><button onClick={() => setShowAbout(true)} className="text-sm hover:text-blue-400 transition-colors">{t.about}</button></li>
                <li><button onClick={() => setShowResources(true)} className="text-sm hover:text-blue-400 transition-colors">{t.resources}</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><button onClick={() => setShowPrivacy(true)} className="text-sm hover:text-blue-400 transition-colors">{t.privacy}</button></li>
                <li><button onClick={() => setShowTerms(true)} className="text-sm hover:text-blue-400 transition-colors">{t.terms}</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Language</h4>
              <div className="flex gap-2">
                {['en', 'es', 'de', 'fr'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-3 py-1 text-xs rounded-lg transition-colors ${language === lang ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-500 hover:bg-slate-700'}`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-600">2025 SentryShield. {t.footerRights}</p>
          </div>
        </div>
      </footer>

      {/* Category Detail Modal */}
      {showCategory && selectedCategoryData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative bg-slate-900 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-scale-in border border-slate-800">
            <button onClick={() => setShowCategory(null)} className="absolute top-4 right-4 p-2 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-slate-300">
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 border-b border-slate-800">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center bg-${selectedCategoryData.color}-500/20`}>
                  <selectedCategoryData.icon className={`w-7 h-7 text-${selectedCategoryData.color}-400`} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{selectedCategoryData.name}</h2>
                  <p className="text-slate-400">{selectedCategoryData.description}</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Info className="w-5 h-5 text-blue-400" />
                  <h3 className="font-semibold text-white">Overview</h3>
                </div>
                <p className="text-slate-400">{selectedCategoryData.details.overview}</p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                  <h3 className="font-semibold text-white">{t.categoryDetail.warning}</h3>
                </div>
                <ul className="space-y-2">
                  {selectedCategoryData.details.warningSigns.map((sign, index) => (
                    <li key={index} className="flex items-start gap-2 text-slate-400 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                      {sign}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-semibold text-white">{t.categoryDetail.protection}</h3>
                </div>
                <ul className="space-y-2">
                  {selectedCategoryData.details.protection.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-slate-400 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-5 h-5 text-blue-400" />
                  <h3 className="font-semibold text-white">{t.categoryDetail.whatToDo}</h3>
                </div>
                <ul className="space-y-2">
                  {selectedCategoryData.details.whatToDo.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-slate-400 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => { setShowCategory(null); setShowForm(true); setSelectedScamType(selectedCategoryData.id); }}
                  className="btn-primary w-full"
                >
                  {t.btnReport}
                  <ChevronRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Report Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative bg-slate-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in border border-slate-800">
            <button onClick={() => { setShowForm(false); setFormError(null); setSelectedScamType(''); }} className="absolute top-4 right-4 p-2 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-slate-300">
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 border-b border-slate-800">
              <h2 className="text-2xl font-bold text-white">{t.reportForm.title}</h2>
              <p className="text-slate-400 mt-1">{t.reportForm.desc}</p>
            </div>

            {formSuccess ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6 animate-scale-in">
                  <CheckCircle className="w-10 h-10 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{t.reportForm.success}</h3>
                <p className="text-slate-400 mb-6">{t.reportForm.successDesc}</p>
                <div className="inline-flex flex-col items-center gap-2 px-6 py-4 bg-blue-500/10 rounded-xl border border-blue-500/20 mb-4">
                  <span className="text-xs text-slate-500 uppercase tracking-wide">{t.reportForm.caseNumber}</span>
                  <span className="font-mono text-2xl font-bold text-blue-400">{submittedCaseNumber}</span>
                </div>
                <p className="text-sm text-slate-500">{t.reportForm.saveNumber}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {formError && (
                  <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-lg flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-rose-300">{formError}</p>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">{t.reportForm.categoryRequired}</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {scamTypes.map((type) => {
                      const IconComponent = type.icon;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setSelectedScamType(type.id)}
                          className={`p-3 rounded-lg border-2 text-left transition-all ${selectedScamType === type.id ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700 hover:border-slate-600 bg-slate-800/50'}`}
                        >
                          <IconComponent className={`w-5 h-5 mb-1 text-${type.color}-400`} />
                          <div className="text-xs font-medium text-slate-300">{type.name}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">{t.reportForm.fullNameRequired}</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder={language === 'en' ? 'Enter your full name' : ''}
                      className="input-field pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">{t.reportForm.email}</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                      type="text"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                      className="input-field pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">{t.reportForm.telephone}</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.telephone}
                      onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                      placeholder="+1 234 567 8900"
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">{t.reportForm.descriptionRequired}</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder={language === 'en' ? 'Please describe the scam incident in detail...' : ''}
                    className="input-field"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">{t.reportForm.estimatedLoss}</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input
                        type="text"
                        value={formData.estimatedLoss}
                        onChange={(e) => setFormData({ ...formData, estimatedLoss: e.target.value })}
                        placeholder="0.00"
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">{t.reportForm.location}</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder={language === 'en' ? 'City, Country' : ''}
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => { setShowForm(false); setFormError(null); }} className="flex-1 btn-secondary">{t.reportForm.cancel}</button>
                  <button type="submit" disabled={formLoading} className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
                    {formLoading ? (
                      <><Loader2 className="w-4 h-4 mr-2 animate-spin" />{t.reportForm.submitting}</>
                    ) : (
                      <><Send className="w-4 h-4 mr-2" />{t.reportForm.submit}</>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* About Modal */}
      {showAbout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative bg-slate-900 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-scale-in border border-slate-800">
            <button onClick={() => setShowAbout(false)} className="absolute top-4 right-4 p-2 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-slate-300">
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 border-b border-slate-800">
              <h2 className="text-2xl font-bold text-white">{t.about}</h2>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="w-5 h-5 text-blue-400" />
                  <h3 className="font-semibold text-white">Our Mission</h3>
                </div>
                <p className="text-slate-400">{aboutContent.mission}</p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Building className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-semibold text-white">Our Story</h3>
                </div>
                <p className="text-slate-400">{aboutContent.story}</p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-amber-400" />
                  <h3 className="font-semibold text-white">Our Values</h3>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {aboutContent.values.map((value, index) => (
                    <div key={index} className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                      <h4 className="font-semibold text-white mb-1">{value.title}</h4>
                      <p className="text-sm text-slate-400">{value.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Resources Modal */}
      {showResources && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative bg-slate-900 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-scale-in border border-slate-800">
            <button onClick={() => setShowResources(false)} className="absolute top-4 right-4 p-2 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-slate-300">
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 border-b border-slate-800">
              <h2 className="text-2xl font-bold text-white">{t.resources}</h2>
            </div>

            <div className="p-6 space-y-4">
              {resourcesContent.map((resource, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer border border-slate-700/50">
                  <BookOpen className="w-5 h-5 text-blue-400 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-white">{resource.title}</h3>
                    <p className="text-sm text-slate-400">{resource.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Privacy Modal */}
      {showPrivacy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative bg-slate-900 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-scale-in border border-slate-800">
            <button onClick={() => setShowPrivacy(false)} className="absolute top-4 right-4 p-2 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-slate-300">
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 border-b border-slate-800">
              <h2 className="text-2xl font-bold text-white">{t.privacy} Policy</h2>
            </div>

            <div className="p-6 space-y-4 text-slate-400">
              <p>Last updated: January 2025</p>
              <p>SentryShield is committed to protecting your privacy. This policy outlines how we collect, use, and safeguard your information.</p>

              <h3 className="font-semibold text-white pt-4">Information We Collect</h3>
              <p>We collect information you provide when submitting scam reports, including your name, contact information, and details of the incident. We may also collect usage data to improve our services.</p>

              <h3 className="font-semibold text-white pt-4">How We Use Your Information</h3>
              <p>Your information is used to process scam reports, track case status, inform other users about threats, and improve our fraud prevention services. We never sell your personal data to third parties.</p>

              <h3 className="font-semibold text-white pt-4">Data Security</h3>
              <p>We employ industry-standard encryption and security measures to protect your data. All reports are anonymized before being displayed publicly.</p>

              <h3 className="font-semibold text-white pt-4">Your Rights</h3>
              <p>You have the right to access, correct, or delete your personal information. Contact us at support@sentryshield.online to exercise these rights.</p>

              <h3 className="font-semibold text-white pt-4">Contact</h3>
              <p>For privacy-related inquiries, please contact us at support@sentryshield.online.</p>
            </div>
          </div>
        </div>
      )}

      {/* Terms Modal */}
      {showTerms && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative bg-slate-900 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-scale-in border border-slate-800">
            <button onClick={() => setShowTerms(false)} className="absolute top-4 right-4 p-2 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-slate-300">
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 border-b border-slate-800">
              <h2 className="text-2xl font-bold text-white">Terms of {t.terms}</h2>
            </div>

            <div className="p-6 space-y-4 text-slate-400">
              <p>Last updated: January 2025</p>
              <p>By using SentryShield, you agree to these terms of service.</p>

              <h3 className="font-semibold text-white pt-4">Acceptance of Terms</h3>
              <p>By accessing or using SentryShield, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>

              <h3 className="font-semibold text-white pt-4">Use License</h3>
              <p>Permission is granted to temporarily use SentryShield for personal, non-commercial purposes. This is the grant of a license, not a transfer of title.</p>

              <h3 className="font-semibold text-white pt-4">User Responsibilities</h3>
              <p>You agree to provide accurate information when submitting reports, not to submit false claims, and to use the platform responsibly. Abuse of the system may result in account termination.</p>

              <h3 className="font-semibold text-white pt-4">Disclaimer</h3>
              <p>SentryShield provides scam reporting, investigation and recovery resources but does not guarantee recovery of losses. We are not liable for any decisions made based on information provided on this platform.</p>

              <h3 className="font-semibold text-white pt-4">Limitation of Liability</h3>
              <p>SentryShield shall not be liable for any indirect, incidental, special, consequential or punitive damages resulting from your use of the service.</p>

              <h3 className="font-semibold text-white pt-4">Changes to Terms</h3>
              <p>We reserve the right to modify these terms at any time. Continued use of SentryShield after changes constitutes acceptance of the new terms.</p>

              <h3 className="font-semibold text-white pt-4">Contact</h3>
              <p>For questions about these terms, please contact support@sentryshield.online.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
