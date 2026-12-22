import type { FrameCategory } from './siteData';

export const CATEGORY_LABELS_EN: Record<FrameCategory, string> = {
  Toutes: 'All',
  Optiques: 'Optical',
  Solaires: 'Sunglasses',
  'Papillon & Cat-Eye': 'Butterfly & Cat-Eye',
  'Carrées & Géométriques': 'Square & Geometric',
  'Rondes & Aviateur': 'Round & Aviator',
  Enfants: 'Kids',
};

export const HERO_SLIDES_EN: Record<
  string,
  {
    kicker: string;
    title: string;
    accentWord: string;
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    imageAlt: string;
  }
> = {
  'slide-flagship': {
    kicker: 'Optician & Eyewear Stylist · Since 2003',
    title: 'Your vision,',
    accentWord: 'our priority.',
    description:
      'Over 15,000 clients cared for by our opticians in Douala & Yaoundé. In-booth eye exams, wide selection of frames, insurance assistance and precise in-house lens fitting.',
    primaryCtaLabel: 'Book appointment',
    secondaryCtaLabel: 'Find my frame',
    imageAlt: 'Signature portrait in front of Cristalys Optic',
  },
  'slide-accueil': {
    kicker: 'Welcoming Lounge · Douala & Yaoundé',
    title: 'A space designed for',
    accentWord: 'your comfort.',
    description:
      'Have a seat in our red velvet reception lounge. Our styling opticians advise you personally based on your prescription and face shape.',
    primaryCtaLabel: 'Discover our 4 agencies',
    secondaryCtaLabel: 'Our story',
    imageAlt: 'Cristalys Optic reception lounge with red velvet chairs and coffee table',
  },
  'slide-editorial': {
    kicker: 'New Arrivals · Curated Selection',
    title: 'The right look,',
    accentWord: 'frame by frame.',
    description:
      'Handpicked models — Kanza Eyewear, Gino Vega, RosalBa, Hugo, Moloka, Epoka — compatible with progressive, single-vision or blue-light filter lenses.',
    primaryCtaLabel: 'View collection',
    secondaryCtaLabel: 'Take the style quiz',
    imageAlt: 'Editorial portrait wearing a tortoiseshell and gold frame from Cristalys Optic',
  },
  'slide-examen': {
    kicker: 'Opticians in Douala & Yaoundé · Medical Precision',
    title: 'Eye exams & fitting',
    accentWord: 'in-house.',
    description:
      'Comprehensive vision checks conducted in equipped exam booths by our optician stylists, with precision lens cutting and fitting in our workshops.',
    primaryCtaLabel: 'Book an eye exam',
    secondaryCtaLabel: 'Our services',
    imageAlt: 'Eye exam inside a Cristalys Optic booth',
  },
};

export const BRAND_SHOWCASE_EN: Record<string, { origin: string; specialty: string }> = {
  'Kanza Eyewear': {
    origin: 'Optical collection',
    specialty: 'Refined round & burgundy silhouettes',
  },
  'Gino Vega': {
    origin: 'Eco-acetate',
    specialty: 'Lightweight & translucent frames',
  },
  RosalBa: {
    origin: 'Contemporary elegance',
    specialty: 'Double bridges & golden finishes',
  },
  Hugo: {
    origin: 'Urban collection',
    specialty: 'Timeless & durable classics',
  },
  Moloka: {
    origin: 'Optical & Sun',
    specialty: 'Bold colors & everyday comfort',
  },
  Epoka: {
    origin: 'Architectural design',
    specialty: 'Sculpted & geometric acetates',
  },
  'H Colors': {
    origin: 'Handcrafted',
    specialty: 'Vibrant two-tone palettes',
  },
  Essilor: {
    origin: 'Lens partner',
    specialty: 'High-precision corrective lenses',
  },
};

export const CATALOG_ITEMS_EN: Record<
  string,
  { shape: string; material: string; lensCompatibility: string; description: string; name?: string }
> = {
  'gino-vega-crystal': {
    shape: 'Structured rectangular',
    material: 'Eco-designed biodegradable acetate',
    lensCompatibility: 'Single-vision, progressive, blue-light filter',
    description:
      'A translucent frame with clean lines that brightens your gaze while delivering remarkable all-day lightness.',
  },
  'kanza-bordeaux-or': {
    shape: 'Combined round',
    material: 'Gold metal & burgundy acetate',
    lensCompatibility: 'Single-vision, progressive, photochromic',
    description:
      'Deep burgundy rim accented by delicate golden metalwork. A refined balance between warmth and jewel-like precision.',
  },
  'rosalba-double-pont': {
    shape: 'Geometric aviator',
    material: 'Crystal acetate & gold metal',
    lensCompatibility: 'Single-vision, thinned, anti-reflective',
    description:
      'Luminous golden double bridge and airy transparent front: ideal for defining facial features effortlessly.',
  },
  'clip-solaire-ecaille': {
    shape: 'Round pantos',
    material: 'Tortoiseshell acetate & gold clip',
    lensCompatibility: 'Prescription + snap-on UV400 sun clip',
    description:
      'One frame, two instant uses: medical prescription indoors and magnetic brown sun clip outdoors.',
  },
  'papillon-caramel-ecaille': {
    name: 'Caramel & Tortoise Butterfly',
    shape: 'Two-tone butterfly',
    material: 'Matte acetate & marbled temples',
    lensCompatibility: 'Single-vision, blue-light filter',
    description:
      'Graphic pairing of matte caramel and monochrome tortoiseshell for a distinctive contemporary look.',
  },
  'ecaille-or-couture': {
    name: 'Tortoise & Gold Temples',
    shape: 'Structured butterfly',
    material: 'Dark tortoiseshell acetate & gold metal',
    lensCompatibility: 'Single-vision, progressive, thinned',
    description:
      'High-elegance frame blending geometric tortoiseshell and sculpted golden temples to elevate every gaze.',
  },
  'ecaille-demi-cristal': {
    name: 'Half-Crystal Tortoise',
    shape: 'Two-tone cat-eye',
    material: 'Amber tortoiseshell & crystal lower rim',
    lensCompatibility: 'Single-vision, thinned, anti-reflective',
    description:
      'Luminous tortoiseshell brow line and clear lower rim to soften the face while framing the eyebrows.',
  },
  'bordeaux-imperial': {
    name: 'Imperial Burgundy',
    shape: 'Subtly winged square',
    material: 'Garnet acetate & gold inserts',
    lensCompatibility: 'Single-vision, progressive, anti-reflective',
    description:
      'Rich garnet hue enhanced by golden hinge inserts for a sober, warm and confident signature.',
  },
  'ivoire-geometrique': {
    name: 'Geometric Ivory',
    shape: 'Softened oversized square',
    material: 'Polished chalk-white acetate',
    lensCompatibility: 'Single-vision, blue-light, photochromic',
    description:
      'Bright silhouette in pure white acetate offering modern contrast and comfortable lightweight wear all day.',
  },
  'prisme-arc-en-ciel': {
    name: 'Multicolor Prism',
    shape: 'Butterfly square',
    material: 'Polychrome translucent acetate',
    lensCompatibility: 'Single-vision, blue-light filter',
    description:
      'A vibrant gradient of translucent hues crafted to express an original, creative everyday style.',
  },
  'carree-dalmate-signature': {
    name: 'Dalmatian Signature',
    shape: 'Graphic square',
    material: 'Printed black & white acetate',
    lensCompatibility: 'Single-vision, blue-light filter, thinned',
    description:
      'Striking black-and-white graphic motif: our boutique favorite for a resolutely modern look.',
  },
  'coffret-grenat-boutique': {
    name: 'Garnet Box Edition',
    shape: 'Soft butterfly',
    material: 'Burgundy acetate & gold trim',
    lensCompatibility: 'Single-vision, progressive, anti-reflective',
    description:
      'Presented in its official Cristalys Optic red velvet case — a soft, timeless frame ready to gift or wear.',
  },
  'aviateur-bordeaux-executive': {
    name: 'Burgundy Aviator',
    shape: 'Oversized aviator',
    material: 'Burgundy acetate & gold temples',
    lensCompatibility: 'Tinted UV400 sun lenses',
    description:
      'Statement double bridge and soft rose-tinted lenses offering immediate comfort against urban glare.',
  },
  'masque-solaire-couture': {
    name: 'Couture Sun Shield',
    shape: 'Wrap-around shield',
    material: 'Smoked gradient lens & gold medallions',
    lensCompatibility: 'Maximum UV protection',
    description:
      'Wide smoked gradient shield protecting the eye contour completely with unmistakable glamour.',
  },
  'solaire-coques-metal': {
    name: 'Class Side-Shield Sun',
    shape: 'Retro-technical round',
    material: 'Black acetate & perforated steel',
    lensCompatibility: 'UV400 sun lenses with or without Rx',
    description:
      'Enhanced sun protection with perforated metal side shields for an architectural look.',
  },
  'collection-enfants-scolaire': {
    name: 'Junior Range',
    shape: 'Flexible rectangular',
    material: 'TR90 & durable acetate',
    lensCompatibility: 'Shatterproof polycarbonate & anti-reflective',
    description:
      'Ultra-light, impact-resistant frames built to support kids every day and during play.',
  },
};

export const COMMITMENTS_EN: Record<string, { title: string; description: string }> = {
  '01': {
    title: 'Prevent and protect your vision',
    description:
      'Screen visual disorders effectively with comprehensive exams and modern equipment in private booths.',
  },
  '02': {
    title: 'Deliver tailored guidance',
    description:
      'Advise every patient based on prescription, face shape and daily lifestyle.',
  },
  '03': {
    title: 'Guarantee quality and precision',
    description:
      'Select durable frames and high-performance lenses (anti-reflective, blue-light, progressive).',
  },
  '04': {
    title: 'Simplify your paperwork',
    description:
      'Assist you in preparing and submitting claims with health insurers and mutual funds.',
  },
};

export const SERVICE_TABS_EN: Record<
  string,
  {
    shortLabel: string;
    title: string;
    subtitle: string;
    summary: string;
    points: string[];
    ctaLabel: string;
    whatsappMessage: string;
  }
> = {
  examens: {
    shortLabel: 'Eye Exams',
    title: 'Eye exams & vision checks in private booths',
    subtitle: 'Qualified optometrists · Accurate screening',
    summary:
      'Our exam booths are equipped with modern optical gear so our optician stylists can evaluate your visual acuity with care.',
    points: [
      'Vision testing and screening performed by our opticians in Douala & Yaoundé.',
      'Personalized eye health advice and medical referral whenever needed.',
      'Tailored lens recommendations for your habits (screens, driving, reading).',
    ],
    ctaLabel: 'Schedule an eye exam',
    whatsappMessage: 'Hello Cristalys Optic, I would like to schedule an eye exam in one of your agencies.',
  },
  lunettes: {
    shortLabel: 'Glasses & Lenses',
    title: 'Optical frames, sunglasses & high-precision lenses',
    subtitle: 'Adults & kids · Optician & Eyewear Stylist',
    summary:
      'A wide curated range of durable, stylish frames paired with high-performance corrective lenses.',
    points: [
      'Medical frames for adults and children: Hugo, Moloka, Kanza, Gino Vega, RosalBa, Epoka, H Colors.',
      'Custom corrective lenses: single-vision, progressive, photochromic, thinned, blue-light filter, anti-reflective and anti-scratch.',
      'Sunglasses: optimal UV400 protection with or without prescription.',
    ],
    ctaLabel: 'Style advice on WhatsApp',
    whatsappMessage: 'Hello Cristalys Optic, I would like styling advice to choose my glasses.',
  },
  atelier: {
    shortLabel: 'Workshop & Care',
    title: 'Precision lens cutting, fitting & in-house care',
    subtitle: 'Opticians in Douala & Yaoundé · Lasting follow-up',
    summary:
      'Every pair is cut, inspected and fitted in-house for accurate centration and an impeccable finish.',
    points: [
      'High-precision lens cutting and mounting directly in our agencies.',
      'Complimentary fitting adjustments, ultrasonic cleaning and regular maintenance.',
      'Repairs, nose-pad and hinge replacement with responsive after-sales support.',
    ],
    ctaLabel: 'Contact workshop care',
    whatsappMessage: 'Hello Cristalys Optic, I need an adjustment, cleaning or workshop quote.',
  },
  lentilles: {
    shortLabel: 'Contact Lenses',
    title: 'Contact lenses & personalized fitting',
    subtitle: 'Soft · Rigid · Corrective · Aesthetic',
    summary:
      'Enjoy total visual freedom with lens ranges chosen for optimal oxygen permeability and hydration.',
    points: [
      'Soft, rigid, daily, monthly, corrective or tinted aesthetic contact lenses.',
      'Practical guidance on adaptation, insertion, handling and cleaning.',
      'Ongoing follow-up to protect the comfort and health of your eyes.',
    ],
    ctaLabel: 'Request a lens consultation',
    whatsappMessage: 'Hello Cristalys Optic, I would like information about contact lenses.',
  },
};

export const INSURANCE_CATEGORY_EN: Record<string, string> = {
  'Assurance santé': 'Health insurance',
  'Assurance maladie': 'Medical insurance',
  'Couverture optique': 'Optical coverage',
  'Courtage santé': 'Health brokerage',
  'Gestion tiers-payant': 'Third-party billing',
  'Mutuelle & santé': 'Mutual & health',
  'Conventions B2B': 'Corporate plans',
};

export const INSURANCE_ADVANTAGES_EN: Record<string, { title: string; description: string }> = {
  '01': {
    title: 'Immediate standardized quote',
    description: 'Fast issuance of your optical quote compliant with your health insurer requirements.',
  },
  '02': {
    title: 'File preparation & follow-up',
    description: 'We verify your supporting documents and coordinate directly with your insurance provider.',
  },
  '03': {
    title: 'Transparent out-of-pocket cost',
    description: 'You know the exact covered amount before we start lens fitting in our workshop.',
  },
};

export const BOOKING_SERVICES_EN: Record<string, string> = {
  examen: 'Eye exam & vision check',
  essayage: 'Frame fitting & styling advice',
  progressifs: 'Progressive lenses / renewal',
  lentilles: 'Contact lenses & fitting',
  atelier: 'Workshop, adjustment & repair',
  assurance: 'Insurance quote & claim file',
};

export const AGENCY_HOURS_EN: Record<string, string> = {
  bonapriso: 'Mon–Sat 8:00 AM–6:30 PM',
  bonamoussadi: 'Mon–Sat · Carrefour Market hours',
  'yaounde-bastos': 'Mon–Sat 8:00 AM–6:30 PM',
  bonanjo: 'Mon–Sat 8:00 AM–6:30 PM',
};
