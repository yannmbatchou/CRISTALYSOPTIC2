export type FrameCategory =
  | 'Toutes'
  | 'Optiques'
  | 'Solaires'
  | 'Papillon & Cat-Eye'
  | 'Carrées & Géométriques'
  | 'Rondes & Aviateur'
  | 'Enfants';

export type QuizNeed = 'vue' | 'solaire' | 'ecrans' | 'progressifs' | 'enfant';
export type QuizFaceShape = 'rond' | 'ovale' | 'carre' | 'coeur';
export type QuizStyle = 'discret' | 'geometrique' | 'audacieux' | 'chic';
export type QuizTone = 'noir-ecaille' | 'bordeaux-or' | 'transparent' | 'couleur';

export interface EyewearItem {
  id: string;
  name: string;
  brand: string;
  category: Exclude<FrameCategory, 'Toutes'>[];
  shape: string;
  material: string;
  lensCompatibility: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  // Attributes for the interactive Visagisme Quiz matcher
  needs: QuizNeed[];
  faceShapes: QuizFaceShape[];
  styles: QuizStyle[];
  tones: QuizTone[];
}

export interface Agency {
  id: string;
  title: string;
  city: 'Douala' | 'Yaoundé';
  phones: string;
  whatsappDigits: string;
  address: string;
  email?: string;
  hours: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  /**
   * Remplacez ce lien par le lien Google Maps exact de l'agence.
   */
  mapUrl: string;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  title: string;
  accentWord: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  image: string;
  desktopImage?: string;
  imageAlt: string;
  objectPosition?: string;
  desktopObjectPosition?: string;
}

export interface ServiceTab {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  points: string[];
  ctaLabel: string;
  whatsappMessage: string;
  image: string;
  imageAlt: string;
}

export interface BrandPartner {
  name: string;
  origin: string;
  specialty: string;
  monogram: string;
  filterBrand?: string;
}

export interface InsurancePartner {
  name: string;
  category: string;
  monogram: string;
}

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/VRAI_LOGO_POUR_IMPRESSION__BON_ea7bcc17.png',
  heroPortrait: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.28_d2b8e009.jpeg',
  accueilSalon: '/assets/aistudio/ACCUEIL_CRISTALYS_f91345f5.jpeg',
  pdgPortrait: '/assets/aistudio/PDG_CRISTALYS_OPTIC_c558aad6.jpeg',
  eyeExam: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.30_6068779d.jpeg',
  atelierMachine: '/assets/aistudio/MACHINE_OPTIQUE_a76a7c32.jpeg',
  vitrineWall: '/assets/aistudio/VITRINE_2_b1880c6e.jpeg',
  giftShowcase: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.32_1dec116f.jpeg',
  bonaprisoNoel: '/assets/aistudio/AGENCE_CRISTALYS_BONAPRISO_EN_NOEL_0ee89586.jpeg',
  bonanjoFete: '/assets/aistudio/AGENCE_BONANJO_EN_FETE_bc6ac6b1.jpeg',
  ginoVega: '/assets/aistudio/GINO_VEGA_38c1db20.jpeg',
  kanzaEyewear: '/assets/aistudio/KENZA_EYEWEAR_1d9dfcd7.jpeg',
  rosalBa: '/assets/aistudio/ROSAL_BA_918fcea5.jpeg',
  clipSolaire: '/assets/aistudio/VERRES_e10bf8d4.jpeg',
  coquesMetal: '/assets/aistudio/LUNETTES_CLASS_5b50ac00.jpeg',
  kidsCollection: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.29__1__3cccb437.jpeg',
  goldTortoise: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.35_551b36e1.jpeg',
  ecailleCrystal: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.34__2__c96d8fe7.jpeg',
  aviateurRose: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.33__2__aa57eab5.jpeg',
};

export const CONTACT_INFO = {
  slogan: 'Votre vue, notre priorité',
  mainWhatsAppDigits: '237677692373',
  secondaryWhatsAppDigits: '237659085275',
  phonesDisplay: '+237 6 77 69 23 73 / +237 6 59 08 52 75',
  email: 'cristalysoptic.2003@gmail.com',
  hoursWeek: 'Lundi – Samedi : 08h00 – 18h30',
  hoursSunday: 'Dimanche : Fermé',
  socials: {
    facebook: 'https://web.facebook.com/p/Cristalys-Optic-100057092033940/?_rdc=1&_rdr#',
    instagram: 'https://www.instagram.com/cristalys_optic/',
    tiktok: 'https://www.tiktok.com/@cristalys.optic',
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-flagship',
    kicker: 'Opticien Visagiste · Depuis 2003',
    title: 'Votre vue,',
    accentWord: 'notre priorité.',
    description:
      'Plus de 15 000 clients accompagnés par nos opticiens à Douala & Yaoundé. Bilans visuels en cabine, large choix de montures, accompagnement assurances et montage précis en interne.',
    primaryCtaLabel: 'Prendre rendez-vous',
    primaryCtaHref: '#rendez-vous',
    secondaryCtaLabel: 'Trouver ma monture',
    secondaryCtaHref: '#quiz-montures',
    image: BRAND_ASSETS.heroPortrait,
    desktopImage: '/assets/hero/slide1-desktop.jpg',
    imageAlt: 'Portrait signature devant la boutique Cristalys Optic',
    objectPosition: 'object-[50%_20%]',
    desktopObjectPosition: 'lg:object-[center_18%]',
  },
  {
    id: 'slide-accueil',
    kicker: 'Espace d’accueil privilégié · Douala & Yaoundé',
    title: 'Un salon pensé pour',
    accentWord: 'votre écoute.',
    description:
      'Installez-vous dans notre espace d’accueil aux fauteuils velours rouge. Nos opticiens-visagistes vous conseillent individuellement selon votre correction et la forme de votre visage.',
    primaryCtaLabel: 'Découvrir nos 04 agences',
    primaryCtaHref: '#agences',
    secondaryCtaLabel: 'Notre histoire',
    secondaryCtaHref: '#accueil-salon',
    image: BRAND_ASSETS.accueilSalon,
    imageAlt: 'Salon d’accueil Cristalys Optic avec les deux fauteuils velours rouge et la petite table',
    objectPosition: 'object-center',
  },
  {
    id: 'slide-editorial',
    kicker: 'Nouvelles arrivées · Sélection unique',
    title: 'L’allure juste,',
    accentWord: 'monture par monture.',
    description:
      'Des pièces choisies une à une — Kanza Eyewear, Gino Vega, RosalBa, Hugo, Moloka, Epoka — compatibles avec vos verres progressifs, unifocaux ou anti-lumière bleue.',
    primaryCtaLabel: 'Voir la collection',
    primaryCtaHref: '#catalogue',
    secondaryCtaLabel: 'Faire le test visagisme',
    secondaryCtaHref: '#quiz-montures',
    image: BRAND_ASSETS.goldTortoise,
    desktopImage: '/assets/hero/slide3-desktop.jpg',
    imageAlt: 'Portrait éditorial portant une monture écaille et branches dorées Cristalys Optic',
    objectPosition: 'object-[50%_25%]',
    desktopObjectPosition: 'lg:object-[center_20%]',
  },
  {
    id: 'slide-examen',
    kicker: 'Opticiens à Douala & Yaoundé · Précision médicale',
    title: 'Contrôle visuel & montage',
    accentWord: 'en atelier.',
    description:
      'Examens de la vue réalisés en cabine équipée par nos opticiens visagistes, avec taillage et montage de haute précision dans nos ateliers.',
    primaryCtaLabel: 'Réserver un bilan visuel',
    primaryCtaHref: '#rendez-vous',
    secondaryCtaLabel: 'Nos services',
    secondaryCtaHref: '#services',
    image: BRAND_ASSETS.eyeExam,
    imageAlt: 'Examen de vue en cabine équipée chez Cristalys Optic',
    objectPosition: 'object-[12%_25%] lg:object-center',
  },
];

export const MARQUEE_BRANDS = [
  'Hugo',
  'Moloka',
  'Kanza Eyewear',
  'Gino Vega',
  'RosalBa',
  'Epoka',
  'H Colors',
  'Essilor',
  'Verres Progressifs',
  'Anti-Lumière Bleue',
  'Prise en charge Assurances',
  'Conseil Visagiste',
];

export const BRAND_SHOWCASE: BrandPartner[] = [
  {
    name: 'Kanza Eyewear',
    origin: 'Collection optique',
    specialty: 'Lignes rondes & bordeaux raffinées',
    monogram: 'KZ',
    filterBrand: 'Kanza',
  },
  {
    name: 'Gino Vega',
    origin: 'Éco-acétate',
    specialty: 'Montures légères & translucides',
    monogram: 'GV',
    filterBrand: 'Gino Vega',
  },
  {
    name: 'RosalBa',
    origin: 'Élégance contemporaine',
    specialty: 'Doubles ponts & finitions dorées',
    monogram: 'RB',
    filterBrand: 'RosalBa',
  },
  {
    name: 'Hugo',
    origin: 'Collection urbaine',
    specialty: 'Classiques intemporels & durables',
    monogram: 'HG',
  },
  {
    name: 'Moloka',
    origin: 'Optique & Solaire',
    specialty: 'Couleurs affirmées & confort quotidien',
    monogram: 'MK',
  },
  {
    name: 'Epoka',
    origin: 'Design architectural',
    specialty: 'Acétates épais & géométriques',
    monogram: 'EP',
  },
  {
    name: 'H Colors',
    origin: 'Fait main',
    specialty: 'Palettes bicolores vibrantes',
    monogram: 'HC',
  },
  {
    name: 'Essilor',
    origin: 'Partenaire verres',
    specialty: 'Verres correcteurs de haute précision',
    monogram: 'ES',
  },
];

export const INSURANCE_PARTNERS: InsurancePartner[] = [
  { name: 'AXA Cameroun', category: 'Assurance santé', monogram: 'AXA' },
  { name: 'Activa Assurances', category: 'Assurance maladie', monogram: 'ACT' },
  { name: 'Allianz Cameroun', category: 'Couverture optique', monogram: 'ALZ' },
  { name: 'SanlamAllianz', category: 'Assurance santé', monogram: 'SNL' },
  { name: 'Ascoma Cameroun', category: 'Courtage santé', monogram: 'ASC' },
  { name: 'Gras Savoye / WTW', category: 'Gestion tiers-payant', monogram: 'WTW' },
  { name: 'Chanas Assurances', category: 'Assurance santé', monogram: 'CHN' },
  { name: 'Pro Assur', category: 'Assurance maladie', monogram: 'PRO' },
  { name: 'Zenithe Insurance', category: 'Couverture optique', monogram: 'ZNT' },
  { name: 'Area Assurances', category: 'Assurance santé', monogram: 'ARA' },
  { name: 'SAAR Assurances', category: 'Mutuelle & santé', monogram: 'SAR' },
  { name: 'Mutuelles & Entreprises', category: 'Conventions B2B', monogram: 'B2B' },
];

export const UNIVERSE_CARDS: {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  targetFilter?: FrameCategory;
  targetHref: string;
  objectPosition?: string;
}[] = [
  {
    id: 'univ-optiques',
    title: 'Montures Optiques',
    subtitle: 'Pièces sélectionnées & verres sur mesure',
    image: BRAND_ASSETS.ginoVega,
    alt: 'Monture optique individuelle Gino Vega Crystal',
    targetFilter: 'Optiques',
    targetHref: '#catalogue',
  },
  {
    id: 'univ-solaires',
    title: 'Lunettes Solaires',
    subtitle: 'Protection UV400 avec ou sans correction',
    image: BRAND_ASSETS.aviateurRose,
    alt: 'Lunettes solaires bordeaux à verres rosés dégradés',
    targetFilter: 'Solaires',
    targetHref: '#catalogue',
    objectPosition: 'object-top',
  },
  {
    id: 'univ-tendances',
    title: 'Lignes Tendances',
    subtitle: 'Finitions dorées, écaille & acétate fin',
    image: BRAND_ASSETS.ecailleCrystal,
    alt: 'Monture papillon écaille et cristal',
    targetFilter: 'Papillon & Cat-Eye',
    targetHref: '#catalogue',
    objectPosition: 'object-top',
  },
  {
    id: 'univ-enfants',
    title: 'Gamme Enfants',
    subtitle: 'Montures souples, légères & incassables',
    image: BRAND_ASSETS.kidsCollection,
    alt: 'Enfants portant des lunettes adaptées',
    targetFilter: 'Enfants',
    targetHref: '#catalogue',
    objectPosition: 'object-top',
  },
];

export const FRAME_CATEGORIES: FrameCategory[] = [
  'Toutes',
  'Optiques',
  'Solaires',
  'Papillon & Cat-Eye',
  'Carrées & Géométriques',
  'Rondes & Aviateur',
  'Enfants',
];

/**
 * Catalogue strictement UNE monture / UN modèle par carte.
 */
export const EYEWEAR_CATALOG: EyewearItem[] = [
  {
    id: 'gino-vega-crystal',
    name: 'Gino Vega Crystal',
    brand: 'Gino Vega',
    category: ['Optiques', 'Carrées & Géométriques'],
    shape: 'Rectangulaire structurée',
    material: 'Acétate biodégradable éco-conçu',
    lensCompatibility: 'Unifocaux, progressifs, anti-lumière bleue',
    description:
      'Une monture translucide au dessin épuré qui éclaire le regard tout en garantissant une légèreté remarquable du matin au soir.',
    image: '/assets/aistudio/GINO_VEGA_38c1db20.jpeg',
    imageAlt: 'Monture optique Gino Vega en acétate transparent biodégradable',
    needs: ['vue', 'ecrans', 'progressifs'],
    faceShapes: ['rond', 'ovale'],
    styles: ['discret', 'geometrique'],
    tones: ['transparent'],
  },
  {
    id: 'kanza-bordeaux-or',
    name: 'Kanza Cerclée Or',
    brand: 'Kanza Eyewear',
    category: ['Optiques', 'Rondes & Aviateur'],
    shape: 'Ronde combinée',
    material: 'Métal doré & acétate bordeaux',
    lensCompatibility: 'Unifocaux, progressifs, photochromiques',
    description:
      'Cercle bordeaux profond souligné par de fines armatures dorées. Un équilibre délicat entre chaleur et précision joaillière.',
    image: '/assets/aistudio/KENZA_EYEWEAR_1d9dfcd7.jpeg',
    imageAlt: 'Monture ronde Kanza Eyewear bordeaux et or sur présentoir',
    needs: ['vue', 'progressifs', 'ecrans'],
    faceShapes: ['carre', 'ovale', 'coeur'],
    styles: ['chic', 'discret'],
    tones: ['bordeaux-or'],
  },
  {
    id: 'rosalba-double-pont',
    name: 'RosalBa Double Pont',
    brand: 'RosalBa',
    category: ['Optiques', 'Rondes & Aviateur'],
    shape: 'Aviateur géométrique',
    material: 'Acétate cristal & métal doré',
    lensCompatibility: 'Unifocaux, amincis, antireflets',
    description:
      'Double pont doré lumineux et face transparente aérienne : la monture idéale pour structurer les traits sans alourdir le visage.',
    image: '/assets/aistudio/ROSAL_BA_918fcea5.jpeg',
    imageAlt: 'Monture RosalBa transparente à double pont doré',
    needs: ['vue', 'ecrans', 'progressifs'],
    faceShapes: ['ovale', 'coeur', 'carre'],
    styles: ['chic', 'geometrique'],
    tones: ['transparent', 'bordeaux-or'],
  },
  {
    id: 'clip-solaire-ecaille',
    name: 'Duplex Clip Solaire',
    brand: 'Collection Duplex',
    category: ['Optiques', 'Solaires', 'Rondes & Aviateur'],
    shape: 'Pantos ronde',
    material: 'Acétate écaille & clip métal doré',
    lensCompatibility: 'Correcteurs + protection UV400 clipsable',
    description:
      'Une seule monture, deux usages instantanés : correction médicale à l’intérieur et clip solaire brun aimanté à l’extérieur.',
    image: '/assets/aistudio/VERRES_e10bf8d4.jpeg',
    imageAlt: 'Monture écaille ronde avec clip solaire doré aimanté',
    needs: ['vue', 'solaire', 'progressifs'],
    faceShapes: ['carre', 'ovale', 'coeur'],
    styles: ['discret', 'chic'],
    tones: ['noir-ecaille', 'bordeaux-or'],
  },
  {
    id: 'papillon-caramel-ecaille',
    name: 'Papillon Caramel & Écaille',
    brand: 'Cristalys Visagisme',
    category: ['Optiques', 'Papillon & Cat-Eye'],
    shape: 'Papillon bicolore',
    material: 'Acétate mat & branches marbrées',
    lensCompatibility: 'Unifocaux, anti-lumière bleue',
    description:
      'Alliance graphique de caramel mat et d’écaille monochrome blanc-noir pour une allure contemporaine et singulière.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.34__1__efa8feff.jpeg',
    imageAlt: 'Monture papillon unique caramel et écaille noir et blanc',
    needs: ['vue', 'ecrans'],
    faceShapes: ['rond', 'ovale', 'coeur'],
    styles: ['audacieux', 'chic'],
    tones: ['couleur', 'noir-ecaille'],
  },
  {
    id: 'ecaille-or-couture',
    name: 'Écaille & Branches Or',
    brand: 'Cristalys Prestige',
    category: ['Optiques', 'Papillon & Cat-Eye'],
    shape: 'Papillon structurée',
    material: 'Acétate écaille noire & métal doré',
    lensCompatibility: 'Unifocaux, progressifs, amincis',
    description:
      'Monture haute élégance mêlant écaille géométrique et branches dorées sculpturales pour sublimer tous les regards.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.35_551b36e1.jpeg',
    imageAlt: 'Portrait avec une monture unique écaille noire et dorée',
    objectPosition: 'object-top',
    needs: ['vue', 'progressifs', 'ecrans'],
    faceShapes: ['rond', 'ovale', 'coeur'],
    styles: ['chic', 'audacieux'],
    tones: ['bordeaux-or', 'noir-ecaille'],
  },
  {
    id: 'ecaille-demi-cristal',
    name: 'Écaille Demi-Cristal',
    brand: 'Cristalys Édition',
    category: ['Optiques', 'Papillon & Cat-Eye'],
    shape: 'Cat-Eye bicolore',
    material: 'Acétate écaille ambrée & base cristal',
    lensCompatibility: 'Unifocaux, amincis, antireflets',
    description:
      'Arc supérieur en écaille lumineuse et partie inférieure transparente pour adoucir le visage tout en soulignant la ligne des sourcils.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.34__2__c96d8fe7.jpeg',
    imageAlt: 'Portrait avec une monture papillon écaille ambrée et transparente',
    objectPosition: 'object-top',
    needs: ['vue', 'ecrans'],
    faceShapes: ['rond', 'ovale', 'carre'],
    styles: ['audacieux', 'chic'],
    tones: ['transparent', 'noir-ecaille'],
  },
  {
    id: 'bordeaux-imperial',
    name: 'Bordeaux Impérial',
    brand: 'Cristalys Visagisme',
    category: ['Optiques', 'Carrées & Géométriques'],
    shape: 'Carrée subtilement papillon',
    material: 'Acétate grenat & inserts dorés',
    lensCompatibility: 'Unifocaux, progressifs, antireflets',
    description:
      'Teinte grenat profonde rehaussée d’inserts dorés aux charnières pour une signature sobre, chaleureuse et affirmée.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.36_b7aa5eef.jpeg',
    imageAlt: 'Portrait avec une monture optique carrée bordeaux et détails dorés',
    objectPosition: 'object-top',
    needs: ['vue', 'progressifs'],
    faceShapes: ['rond', 'ovale'],
    styles: ['chic', 'discret'],
    tones: ['bordeaux-or'],
  },
  {
    id: 'ivoire-geometrique',
    name: 'Ivoire Géométrique',
    brand: 'Cristalys Visagisme',
    category: ['Optiques', 'Carrées & Géométriques'],
    shape: 'Carrée oversize adoucie',
    material: 'Acétate blanc craie poli',
    lensCompatibility: 'Unifocaux, lumière bleue, photochromiques',
    description:
      'Silhouette lumineuse en acétate blanc pur offrant un contraste moderne et un port léger tout au long de la journée.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.37_76b9fddd.jpeg',
    imageAlt: 'Portrait souriant avec une monture optique carrée blanche',
    objectPosition: 'object-top',
    needs: ['vue', 'ecrans'],
    faceShapes: ['rond', 'ovale'],
    styles: ['geometrique', 'audacieux'],
    tones: ['transparent', 'couleur'],
  },
  {
    id: 'prisme-arc-en-ciel',
    name: 'Prisme Multicolore',
    brand: 'Cristalys Édition',
    category: ['Optiques', 'Carrées & Géométriques'],
    shape: 'Carrée papillon',
    material: 'Acétate translucide polychrome',
    lensCompatibility: 'Unifocaux, anti-lumière bleue',
    description:
      'Un dégradé de teintes translucides plein de vitalité pour affirmer un style créatif et original au quotidien.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.35__1__fb7fcd43.jpeg',
    imageAlt: 'Portrait avec une monture carrée translucide multicolore',
    objectPosition: 'object-top',
    needs: ['vue', 'ecrans'],
    faceShapes: ['rond', 'ovale', 'coeur'],
    styles: ['audacieux', 'geometrique'],
    tones: ['couleur'],
  },
  {
    id: 'carree-dalmate-signature',
    name: 'Dalmate Signature',
    brand: 'Cristalys Sélection',
    category: ['Optiques', 'Carrées & Géométriques'],
    shape: 'Carrée graphique',
    material: 'Acétate imprimé noir & blanc',
    lensCompatibility: 'Unifocaux, anti-lumière bleue, amincis',
    description:
      'Motif graphique noir et blanc haute tenue : la pièce coup de cœur de notre boutique pour un regard résolument moderne.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.28_d2b8e009.jpeg',
    imageAlt: 'Portrait devant Cristalys Optic avec monture carrée noir et blanc',
    objectPosition: 'object-top',
    needs: ['vue', 'ecrans'],
    faceShapes: ['rond', 'ovale'],
    styles: ['audacieux', 'geometrique'],
    tones: ['noir-ecaille', 'couleur'],
  },
  {
    id: 'coffret-grenat-boutique',
    name: 'Grenat Atelier Coffret',
    brand: 'Cristalys Prestige',
    category: ['Optiques', 'Papillon & Cat-Eye'],
    shape: 'Papillon adoucie',
    material: 'Acétate bordeaux & finitions dorées',
    lensCompatibility: 'Unifocaux, progressifs, antireflets',
    description:
      'Présentée dans son écrin velours rouge officiel Cristalys Optic, une monture douce et intemporelle prête à offrir ou à adopter.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.32_1dec116f.jpeg',
    imageAlt: 'Monture optique bordeaux présentée dans son étui rouge Cristalys Optic',
    objectPosition: 'object-top',
    needs: ['vue', 'progressifs'],
    faceShapes: ['rond', 'ovale', 'carre', 'coeur'],
    styles: ['chic', 'discret'],
    tones: ['bordeaux-or'],
  },
  {
    id: 'aviateur-bordeaux-executive',
    name: 'Aviateur Bordeaux',
    brand: 'Cristalys Solaires',
    category: ['Solaires', 'Rondes & Aviateur'],
    shape: 'Aviateur oversize',
    material: 'Acétate bordeaux & branches dorées',
    lensCompatibility: 'Verres solaires teintés UV400',
    description:
      'Double pont affirmé et verres rosés translucides offrant un confort visuel immédiat face à l’éblouissement urbain.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.33__2__aa57eab5.jpeg',
    imageAlt: 'Portrait avec lunettes solaires aviateur bordeaux à verres rosés',
    objectPosition: 'object-top',
    needs: ['solaire'],
    faceShapes: ['carre', 'ovale', 'coeur'],
    styles: ['chic', 'audacieux'],
    tones: ['bordeaux-or'],
  },
  {
    id: 'masque-solaire-couture',
    name: 'Masque Solaire Couture',
    brand: 'Cristalys Solaires',
    category: ['Solaires'],
    shape: 'Masque enveloppant',
    material: 'Verre dégradé fumé & médaillons dorés',
    lensCompatibility: 'Protection UV maximale',
    description:
      'Large écran dégradé fumé protégeant intégralement le contour des yeux avec une présence glamour affirmée.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.26__1__5b1c242c.jpeg',
    imageAlt: 'Portrait avec lunettes solaires masque fumées à détails dorés',
    objectPosition: 'object-top',
    needs: ['solaire'],
    faceShapes: ['ovale', 'rond', 'coeur'],
    styles: ['audacieux', 'chic'],
    tones: ['noir-ecaille', 'bordeaux-or'],
  },
  {
    id: 'solaire-coques-metal',
    name: 'Coques Latérales Class',
    brand: 'Cristalys Solaires',
    category: ['Solaires', 'Rondes & Aviateur'],
    shape: 'Ronde rétro-technique',
    material: 'Acétate noir & acier ajouré',
    lensCompatibility: 'Solaire UV400 avec ou sans correction',
    description:
      'Protection solaire renforcée par des coques latérales en métal perforé pour une allure architecturale unique.',
    image: '/assets/aistudio/LUNETTES_CLASS_5b50ac00.jpeg',
    imageAlt: 'Lunettes solaires rondes avec coques latérales en métal',
    needs: ['solaire', 'vue'],
    faceShapes: ['carre', 'ovale'],
    styles: ['geometrique', 'audacieux'],
    tones: ['noir-ecaille'],
  },
  {
    id: 'collection-enfants-scolaire',
    name: 'Gamme Junior',
    brand: 'Cristalys Kids',
    category: ['Optiques', 'Enfants'],
    shape: 'Rectangulaire souple',
    material: 'TR90 & acétate résistant',
    lensCompatibility: 'Verres incassables polycarbonate & antireflets',
    description:
      'Montures ultra-légères et résistantes pensées pour accompagner les enfants au quotidien et pendant leurs activités.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.29__1__3cccb437.jpeg',
    imageAlt: 'Enfants portant des lunettes optiques adaptées',
    objectPosition: 'object-top',
    needs: ['enfant', 'vue'],
    faceShapes: ['rond', 'ovale', 'carre', 'coeur'],
    styles: ['discret', 'geometrique', 'audacieux', 'chic'],
    tones: ['couleur', 'noir-ecaille'],
  },
];

export const AGENCIES: Agency[] = [
  {
    id: 'bonapriso',
    title: 'Agence Bonapriso',
    city: 'Douala',
    phones: '+237 677 69 23 73 / 659 08 52 75',
    whatsappDigits: '237677692373',
    address: "Rue des Palmiers Bonapriso, non loin de l'école américaine face KMC",
    email: 'cristalysoptic.2003@gmail.com',
    hours: 'Lun–Sam 08h00–18h30',
    image: '/assets/aistudio/Gemini_Generated_Image_65eaafdb933f2611_24bb82bc.jpeg',
    imageAlt: 'Façade Cristalys Optic Agence Bonapriso — Opticien et cabinet optique à Douala',
    imageClassName: 'object-[50%_49%] scale-[2.15]',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cristalys+Optic+Bonapriso+Rue+des+Palmiers+Douala+Cameroun',
  },
  {
    id: 'bonamoussadi',
    title: 'Agence Bonamoussadi',
    city: 'Douala',
    phones: '+237 693 16 87 44 / 676 20 02 80',
    whatsappDigits: '237693168744',
    address: "À l'intérieur du supermarché Carrefour Market",
    hours: 'Lun–Sam · Horaires Carrefour Market',
    image: '/assets/aistudio/Gemini_Generated_Image_22cabb92c1d9500a__2__2064727b.jpeg',
    imageAlt: 'Façade Cristalys Optic Bonamoussadi Carrefour Market — Maison optique à Douala',
    imageClassName: 'object-center translate-x-[-2.59%] translate-y-[-2.22%] scale-[1.48]',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cristalys+Optic+Bonamoussadi+Carrefour+Market+Douala+Cameroun',
  },
  {
    id: 'yaounde-bastos',
    title: 'Agence Bastos',
    city: 'Yaoundé',
    phones: '+237 673 91 12 67 / 692 65 58 40',
    whatsappDigits: '237673911267',
    address: 'Nouvelle route Bastos, entre pharmacie des Congrès et Socrat',
    hours: 'Lun–Sam 08h00–18h30',
    image: '/assets/aistudio/Gemini_Generated_Image_22cabb92c1d9500a__3__ce91745d.jpeg',
    imageAlt: 'Façade Cristalys Optic Agence Bastos — Opticien et cabinet optique à Yaoundé',
    imageClassName: 'object-center translate-x-[11.34%] translate-y-[3.24%] scale-[1.62]',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cristalys+Optic+Nouvelle+Route+Bastos+Yaounde+Cameroun',
  },
  {
    id: 'bonanjo',
    title: 'Agence Bonanjo',
    city: 'Douala',
    phones: '+237 655 07 28 92 / 676 19 05 93',
    whatsappDigits: '237676190593',
    address: "40 rue de l'ancien hôtel de ville, à côté de Royal Air Maroc",
    hours: 'Lun–Sam 08h00–18h30',
    image: '/assets/aistudio/Gemini_Generated_Image_22cabb92c1d9500a__1__c598aa1b.jpeg',
    imageAlt: 'Façade Cristalys Optic Agence Bonanjo — Opticien au Cameroun à Douala',
    imageClassName: 'object-center translate-x-[-0.34%] translate-y-[10.08%] scale-[1.68]',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cristalys+Optic+40+rue+ancien+hotel+de+ville+Bonanjo+Douala',
  },
];

export const COMMITMENTS = [
  {
    number: '01',
    title: 'Prévenir et protéger votre vue',
    description:
      'Dépister efficacement les troubles visuels grâce à des bilans complets et du matériel moderne en cabine équipée.',
  },
  {
    number: '02',
    title: 'Offrir un accompagnement sur mesure',
    description:
      'Conseiller chaque patient selon sa correction, la morphologie de son visage et son mode de vie.',
  },
  {
    number: '03',
    title: 'Garantir la qualité et la précision',
    description:
      'Sélectionner des montures durables et des verres haute performance (antireflets, lumière bleue, progressifs).',
  },
  {
    number: '04',
    title: 'Faciliter vos démarches',
    description:
      'Vous accompagner dans la constitution et la prise en charge de vos dossiers auprès des mutuelles et assurances santé.',
  },
];

export const SERVICE_TABS: ServiceTab[] = [
  {
    id: 'examens',
    number: '01',
    shortLabel: 'Examens visuels',
    title: 'Examens et bilans visuels en cabine équipée',
    subtitle: 'Opticiens-optométristes diplômés · Dépistage précis',
    summary:
      'Nos cabines d’examen sont équipées de matériel optique moderne pour évaluer votre acuité visuelle avec rigueur par nos opticiens visagistes.',
    points: [
      'Contrôle de la vue et dépistage réalisés par nos opticiens à Douala & Yaoundé.',
      'Conseils personnalisés en santé oculaire et orientation médicale si nécessaire.',
      'Recommandation sur mesure des verres adaptés à vos habitudes (écrans, conduite, lecture).',
    ],
    ctaLabel: 'Planifier un examen de vue',
    whatsappMessage: 'Bonjour Cristalys Optic, je souhaite planifier un examen et bilan visuel en cabine.',
    image: BRAND_ASSETS.eyeExam,
    imageAlt: 'Examen de vue en cabine chez vos opticiens à Douala et Yaoundé Cristalys Optic',
  },
  {
    id: 'lunettes',
    number: '02',
    shortLabel: 'Lunettes & Verres',
    title: 'Montures optiques, solaires & verres haute précision',
    subtitle: 'Adultes & enfants · Opticien Visagiste',
    summary:
      'Un large choix de montures sélectionnées pour leur durabilité et leur esthétique, associées à des verres correcteurs de haute technologie.',
    points: [
      'Montures médicales pour adultes et enfants : Hugo, Moloka, Kanza, Gino Vega, RosalBa, Epoka, H Colors.',
      'Verres correcteurs sur mesure : unifocaux, progressifs, photochromiques, amincis, anti-lumière bleue, antireflets et anti-rayures.',
      'Lunettes solaires : protection UV400 optimale avec ou sans correction visuelle.',
    ],
    ctaLabel: 'Conseil visagiste sur WhatsApp',
    whatsappMessage: 'Bonjour Cristalys Optic, je souhaite un conseil visagiste pour choisir mes lunettes.',
    image: BRAND_ASSETS.vitrineWall,
    imageAlt: 'Mur vitrine présentant la collection de lunettes Cristalys Optic',
  },
  {
    id: 'atelier',
    number: '03',
    shortLabel: 'Atelier & SAV',
    title: 'Taillage de précision, montage & entretien en interne',
    subtitle: 'Opticiens à Douala & Yaoundé · Suivi durable',
    summary:
      'Chaque paire est taillée, contrôlée et montée avec exigence dans notre atelier interne afin d’assurer une centration parfaite et une finition irréprochable.',
    points: [
      'Taillage et montage de haute précision réalisés directement dans nos agences.',
      'Ajustage morphologique gratuit, nettoyage et entretien régulier.',
      'Réparation, remplacement de plaquettes, charnières et suivi après-vente réactif.',
    ],
    ctaLabel: 'Contacter l’atelier SAV',
    whatsappMessage: 'Bonjour Cristalys Optic, j’ai besoin d’un ajustage, d’un entretien ou d’un devis montage atelier.',
    image: BRAND_ASSETS.atelierMachine,
    imageAlt: 'Atelier de taillage et montage de précision Cristalys Optic au Cameroun',
  },
  {
    id: 'lentilles',
    number: '04',
    shortLabel: 'Lentilles',
    title: 'Lentilles de contact & adaptation personnalisée',
    subtitle: 'Souples · Rigides · Correctrices · Esthétiques',
    summary:
      'Retrouvez une liberté visuelle totale grâce à nos gammes de lentilles sélectionnées pour leur confort d’oxygénation et d’hydratation.',
    points: [
      'Fourniture de lentilles souples, rigides, journalières, mensuelles, correctrices ou esthétiques.',
      'Conseils pratiques d’adaptation, de pose, de manipulation et d’entretien.',
      'Suivi régulier pour préserver le confort et la santé de vos yeux.',
    ],
    ctaLabel: 'Demander un bilan lentilles',
    whatsappMessage: 'Bonjour Cristalys Optic, je souhaite des informations sur les lentilles de contact.',
    image: BRAND_ASSETS.giftShowcase,
    imageAlt: 'Présentation d’équipement optique Cristalys Optic',
  },
];

export const INSURANCE_ADVANTAGES = [
  {
    number: '01',
    title: 'Devis normalisé immédiat',
    description: 'Émission rapide de votre devis optique conforme aux exigences de votre assurance santé.',
  },
  {
    number: '02',
    title: 'Constitution & suivi du dossier',
    description: 'Nous vérifions vos pièces justificatives et facilitons les échanges avec votre mutuelle.',
  },
  {
    number: '03',
    title: 'Transparence sur le reste à charge',
    description: 'Vous connaissez exactement la part couverte avant le lancement en atelier.',
  },
];

export const BOOKING_SERVICES = [
  { id: 'examen', label: 'Examen et bilan visuel', duration: '25 min' },
  { id: 'essayage', label: 'Essayage & conseil visagisme', duration: '30 min' },
  { id: 'progressifs', label: 'Verres progressifs / renouvellement', duration: '30 min' },
  { id: 'lentilles', label: 'Lentilles de contact & adaptation', duration: '30 min' },
  { id: 'atelier', label: 'Atelier, ajustage & réparation', duration: '15 min' },
  { id: 'assurance', label: 'Devis & dossier assurance / mutuelle', duration: '20 min' },
];

export const BOOKING_TIME_SLOTS = [
  '08h30',
  '09h30',
  '10h30',
  '11h30',
  '13h00',
  '14h00',
  '15h00',
  '16h00',
  '17h00',
];

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}
