export type PageRoute =
  | '/'
  | '/collections'
  | '/catalogue'
  | '/services'
  | '/assurances'
  | '/agences';

export interface SeoPageConfig {
  path: PageRoute;
  labelFr: string;
  labelEn: string;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  kickerFr: string;
  kickerEn: string;
  h1Fr: string;
  h1En: string;
  leadFr: string;
  leadEn: string;
  seoParagraphsFr: string[];
  seoParagraphsEn: string[];
  highlightsFr: string[];
  highlightsEn: string[];
}

export const SITE_ORIGIN = 'https://cristalysoptic.com';

export const SEO_PAGES: Record<PageRoute, SeoPageConfig> = {
  '/': {
    path: '/',
    labelFr: 'Accueil',
    labelEn: 'Home',
    titleFr: 'Cristalys Optic — Opticien Visagiste Cameroun, Douala & Yaoundé',
    titleEn: 'Cristalys Optic — Optician & Eyewear Stylist Cameroon',
    descriptionFr:
      'Cristalys Optic : opticien visagiste, maison optique et cabinet optique au Cameroun (Douala & Yaoundé). Examen de vue, lunettes, assurances et RDV WhatsApp.',
    descriptionEn:
      'Cristalys Optic: trusted optician stylist, optical house & clinic in Cameroon (Douala & Yaoundé). Eye exams, frames, insurance support and WhatsApp booking.',
    kickerFr: 'Opticien Visagiste au Cameroun · Depuis 2003',
    kickerEn: 'Optician & Eyewear Stylist · Since 2003',
    h1Fr: 'Cristalys Optic — Opticien Visagiste au Cameroun, Douala & Yaoundé',
    h1En: 'Cristalys Optic — Optician & Eyewear Stylist in Cameroon',
    leadFr:
      'Votre vue, notre priorité : votre opticien visagiste, maison optique et cabinet optique au Cameroun dans 4 agences à Douala et Yaoundé.',
    leadEn:
      'Your vision, our priority: your trusted optical house and clinic across 4 agencies in Douala and Yaoundé.',
    seoParagraphsFr: [],
    seoParagraphsEn: [],
    highlightsFr: [],
    highlightsEn: [],
  },
  '/collections': {
    path: '/collections',
    labelFr: 'Collections',
    labelEn: 'Collections',
    titleFr: 'Collections Lunettes — Opticien Visagiste Cameroun | Cristalys',
    titleEn: 'Eyewear Collections — Optician & Stylist Douala & Yaoundé',
    descriptionFr:
      'Collections hommes, femmes et enfants chez votre opticien visagiste au Cameroun. Maison optique et cabinet optique à Douala et Yaoundé.',
    descriptionEn:
      'Men, women and kids eyewear collections at your optician stylist in Cameroon. Discover our optical house and clinic in Douala and Yaoundé.',
    kickerFr: 'Opticien visagiste & Maison optique · Hommes, Femmes & Enfants',
    kickerEn: 'Optician Stylist & Optical House · Men, Women & Kids',
    h1Fr: 'Nos collections de lunettes chez votre opticien visagiste au Cameroun',
    h1En: 'Eyewear collections at your optician stylist in Cameroon',
    leadFr:
      'Votre opticien visagiste, maison optique à Douala et maison optique à Yaoundé sélectionne des gammes Hommes, Femmes et Enfants pensées pour le style, la résistance et le confort visuel.',
    leadEn:
      'Our optical house in Douala and Yaoundé curates Men, Women and Kids collections designed for style, durability and visual comfort.',
    seoParagraphsFr: [
      'En tant qu’opticien visagiste au Cameroun depuis 2003, Cristalys Optic réunit des montures optiques et solaires adaptées à chaque morphologie et à chaque correction. Que vous recherchiez un opticien visagiste à Douala (Bonapriso, Bonamoussadi, Bonanjo) ou un opticien visagiste à Yaoundé (Bastos), nos équipes vous conseillent en boutique du lundi au samedi.',
      'Chaque collection proposée par notre cabinet optique au Cameroun est compatible avec des verres certifiés (progressifs, anti-lumière bleue, photochromiques). Profitez du savoir-faire d’un cabinet optique à Douala et d’un cabinet optique à Yaoundé pour associer élégance et santé visuelle.',
    ],
    seoParagraphsEn: [
      'As an optician in Cameroon since 2003, Cristalys Optic curates optical and sun frames suited to every face shape and prescription across Douala (Bonapriso, Bonamoussadi, Bonanjo) and Yaoundé (Bastos).',
      'Every collection is compatible with certified progressive, blue-light and photochromic lenses, fitted by our teams Monday through Saturday.',
    ],
    highlightsFr: [
      'Opticien à Douala & Yaoundé',
      'Maison optique au Cameroun',
      'Cabinet optique certifié',
    ],
    highlightsEn: [
      'Optician in Douala & Yaoundé',
      'Optical house in Cameroon',
      'Certified eye clinic',
    ],
  },
  '/catalogue': {
    path: '/catalogue',
    labelFr: 'Catalogue',
    labelEn: 'Catalog',
    titleFr: 'Catalogue Lunettes — Maison Optique Cameroun | Cristalys',
    titleEn: 'Frame Catalog — Optical House Cameroon | Cristalys',
    descriptionFr:
      'Explorez tout le catalogue de montures de notre maison optique à Douala et Yaoundé. Votre opticien visagiste et cabinet optique au Cameroun depuis 2003.',
    descriptionEn:
      'Browse the full eyewear catalog from our optical house in Douala and Yaoundé. Your optician and eye clinic in Cameroon since 2003.',
    kickerFr: 'Catalogue complet · Opticien visagiste à Douala & Yaoundé',
    kickerEn: 'Full Catalog · Optician Stylist in Douala & Yaoundé',
    h1Fr: 'Catalogue de montures — Maison optique à Douala & Yaoundé',
    h1En: 'Frame Catalog — Optical house in Douala & Yaoundé',
    leadFr:
      'Filtrez les modèles optiques et solaires disponibles dans votre maison optique au Cameroun et réservez un essayage avec votre opticien visagiste.',
    leadEn:
      'Filter optical and sun frames available across our optical house in Cameroon and book an in-store fitting at any agency.',
    seoParagraphsFr: [
      'Notre catalogue réunit les collections phares de votre opticien visagiste au Cameroun : montures carrées, rondes, papillon, aviateur, doubles ponts dorés et gammes enfants résistantes. Tous les modèles sont disponibles à l’essayage chez votre opticien à Douala et votre opticien à Yaoundé.',
      'Besoin d’un devis rapide ou d’une vérification de stock ? Contactez directement notre maison optique à Douala, notre maison optique à Yaoundé, ou notre cabinet optique au Cameroun sur WhatsApp au +237 6 77 69 23 73 ou +237 6 59 08 52 75.',
    ],
    seoParagraphsEn: [
      'Our catalog brings together signature square, round, butterfly, aviator and durable junior frames ready for fitting in Douala and Yaoundé.',
      'Need stock confirmation or a fast quote? Reach our optical house directly on WhatsApp at +237 6 77 69 23 73 or +237 6 59 08 52 75.',
    ],
    highlightsFr: [
      'Maison optique à Douala',
      'Maison optique à Yaoundé',
      'Essayage sur RDV WhatsApp',
    ],
    highlightsEn: [
      'Optical house in Douala',
      'Optical house in Yaoundé',
      'WhatsApp fitting booking',
    ],
  },
  '/services': {
    path: '/services',
    labelFr: 'Services',
    labelEn: 'Services',
    titleFr: 'Services & Examen — Cabinet Optique Cameroun | Cristalys',
    titleEn: 'Services & Eye Exams — Optical Clinic Cameroon | Cristalys',
    descriptionFr:
      'Examen de vue, atelier de montage et lentilles : votre cabinet optique et opticien visagiste au Cameroun, à Douala et à Yaoundé depuis 2003.',
    descriptionEn:
      'Eye exams, lens workshop and contact lenses at your optical clinic in Cameroon, Douala and Yaoundé. Trusted optician since 2003.',
    kickerFr: 'Cabinet optique au Cameroun · Hautes technologies de diagnostic',
    kickerEn: 'Optical Clinic in Cameroon · High-tech diagnostics',
    h1Fr: 'Services & examens de vue — Cabinet optique au Cameroun',
    h1En: 'Services & eye exams — Optical clinic in Cameroon',
    leadFr:
      'Nos cabines équipées accueillent vos bilans visuels et montages de précision dans notre cabinet optique à Douala et notre cabinet optique à Yaoundé.',
    leadEn:
      'Equipped exam suites provide thorough vision checks and precision fitting at our optical clinic in Douala and Yaoundé.',
    seoParagraphsFr: [
      'Cristalys Optic va au-delà de la simple vente de lunettes : c’est un véritable cabinet optique et opticien visagiste au Cameroun doté d’appareils modernes de diagnostic visuel. Votre opticien à Douala comme votre opticien à Yaoundé réalisent votre bilan visuel, l’adaptation de lentilles de contact et l’ajustage minute de vos montures.',
      'Reconnue comme une maison optique au Cameroun de confiance, notre équipe assure également le taillage et le montage sur mesure dans nos ateliers internes — pour une prise en charge complète dans notre maison optique à Douala et notre maison optique à Yaoundé.',
    ],
    seoParagraphsEn: [
      'Beyond frames, Cristalys Optic operates equipped vision exam suites with modern diagnostic technology across Douala and Yaoundé.',
      'From initial eye check to contact lenses and fast in-house lens fitting, every step is supervised by qualified opticians.',
    ],
    highlightsFr: [
      'Cabinet optique à Douala',
      'Cabinet optique à Yaoundé',
      'Diagnostic haute précision',
    ],
    highlightsEn: [
      'Optical clinic in Douala',
      'Optical clinic in Yaoundé',
      'High-precision diagnostics',
    ],
  },
  '/assurances': {
    path: '/assurances',
    labelFr: 'Assurances',
    labelEn: 'Insurance',
    titleFr: 'Assurances Optiques — Douala & Yaoundé | Cristalys Optic',
    titleEn: 'Optical Insurance — Douala & Yaoundé | Cristalys Optic',
    descriptionFr:
      'Prise en charge assurances et mutuelles chez votre opticien au Cameroun. Devis normalisés dans notre maison et cabinet optique à Douala et Yaoundé.',
    descriptionEn:
      'Insurance and mutual fund coverage at your optician in Cameroon. Standardized quotes across Douala and Yaoundé.',
    kickerFr: 'Tiers payant · Opticien & maison optique au Cameroun',
    kickerEn: 'Direct Billing · Optician & optical house in Cameroon',
    h1Fr: 'Assurances & mutuelles chez votre opticien à Douala & Yaoundé',
    h1En: 'Insurance & mutual funds at your optician in Douala & Yaoundé',
    leadFr:
      'Simplifiez vos démarches de remboursement optique dans notre cabinet optique au Cameroun, accepté par les principales compagnies et mutuelles.',
    leadEn:
      'Simplify your optical reimbursement paperwork at our clinics in Douala and Yaoundé, partnering with leading insurers.',
    seoParagraphsFr: [
      'Activa, Allianz, AREA, Ascoma, AXA, Chanas, ProAssur, SAAR, Sanlam, WTW et Zénithe : notre maison optique au Cameroun prépare vos devis normalisés et assure le suivi administratif directement avec votre organisme.',
      'Présentez votre ordonnance et votre carte d’assuré dans notre cabinet optique à Douala (Bonapriso, Bonamoussadi, Bonanjo) ou dans notre cabinet optique à Yaoundé (Bastos). Votre opticien au Cameroun vous accompagne de l’examen de vue à la remise finale des lunettes.',
    ],
    seoParagraphsEn: [
      'Activa, Allianz, AREA, Ascoma, AXA, Chanas, ProAssur, SAAR, Sanlam, WTW and Zénithe: our teams handle standardized quotes and follow-ups directly.',
      'Bring your prescription and insurance card to any Cristalys Optic agency in Douala or Yaoundé, Monday through Saturday.',
    ],
    highlightsFr: [
      'Devis normalisé immédiat',
      'Maison optique à Douala & Yaoundé',
      'Suivi mutuelles & entreprises',
    ],
    highlightsEn: [
      'Fast standardized quotes',
      'Douala & Yaoundé coverage',
      'Corporate & mutual support',
    ],
  },
  '/agences': {
    path: '/agences',
    labelFr: 'Agences',
    labelEn: 'Agencies',
    titleFr: 'Agences Optiques Douala & Yaoundé | Cristalys Optic',
    titleEn: 'Optical Agencies Douala & Yaoundé | Cristalys Optic',
    descriptionFr:
      'Nos 4 agences optiques : opticien visagiste, maison optique et cabinet optique à Douala (Bonapriso, Bonamoussadi, Bonanjo) et Yaoundé (Bastos).',
    descriptionEn:
      'Our 4 optical agencies: optician stylist, optical house and clinic in Douala (Bonapriso, Bonamoussadi, Bonanjo) and Yaoundé (Bastos).',
    kickerFr: '04 agences optiques · Opticien visagiste · Lundi au samedi',
    kickerEn: '04 optical agencies · Monday to Saturday (closed Sundays)',
    h1Fr: 'Nos 04 agences : opticien visagiste à Douala, Yaoundé & Cameroun',
    h1En: 'Our 04 agencies: optician stylist in Douala, Yaoundé & Cameroon',
    leadFr:
      'Localisez en un clic votre opticien visagiste, maison optique à Douala, maison optique à Yaoundé et nos cabinets optiques ouverts du lundi au samedi.',
    leadEn:
      'Locate our optical house and clinics in Douala and Yaoundé, open Monday through Saturday.',
    seoParagraphsFr: [
      'Cristalys Optic vous accueille dans 3 agences d’opticien visagiste à Douala : Bonapriso (Rue des Palmiers), Bonamoussadi (à l’intérieur de Carrefour Market) et Bonanjo (40 rue de l’ancien hôtel de ville). Chaque agence est à la fois une maison optique à Douala et un cabinet optique à Douala équipé.',
      'Dans la capitale politique, notre agence Bastos est votre opticien visagiste à Yaoundé, maison optique à Yaoundé et cabinet optique à Yaoundé sur la Nouvelle route Bastos (entre pharmacie des Congrès et Socrat). L’ensemble de nos 4 agences optiques au Cameroun sont ouvertes du lundi au samedi et fermées le dimanche.',
    ],
    seoParagraphsEn: [
      'Cristalys Optic welcomes you across 3 agencies in Douala (Bonapriso, Bonamoussadi Carrefour Market and Bonanjo) plus our flagship Bastos agency in Yaoundé.',
      'All 4 agencies in Cameroon are open Monday to Saturday and closed on Sundays.',
    ],
    highlightsFr: [
      'Opticien à Douala (3 agences)',
      'Opticien à Yaoundé (Bastos)',
      'Fermé le dimanche',
    ],
    highlightsEn: [
      'Optician in Douala (3 agencies)',
      'Optician in Yaoundé (Bastos)',
      'Closed on Sundays',
    ],
  },
};

export const ROUTE_LIST: PageRoute[] = [
  '/',
  '/collections',
  '/catalogue',
  '/services',
  '/assurances',
  '/agences',
];

export function normalizeRoute(rawPath: string): PageRoute {
  const clean = (rawPath || '/').replace(/\/+$/, '') || '/';
  if (clean in SEO_PAGES) {
    return clean as PageRoute;
  }
  return '/';
}
