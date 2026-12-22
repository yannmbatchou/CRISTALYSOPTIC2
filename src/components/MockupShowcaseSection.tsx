import { ArrowRight, Clock, Award, Eye, HeartHandshake, Sparkles, CalendarCheck } from 'lucide-react';
import { BRAND_ASSETS } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { MinimalStar } from './SubtleChristmasOverlay';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, type RevealDelay } from './Reveal';

const SERVICE_CARDS = [
  {
    titleFr: 'Vente de montures',
    titleEn: 'Frames Collection',
    descFr:
      'Découvrez notre sélection unique de montures alliant élégance, robustesse et modernité pour tous.',
    descEn:
      'Discover our curated selection of frames combining elegance, durability and modern style for everyone.',
    image: BRAND_ASSETS.vitrineWall,
    altFr: 'Mur de montures Cristalys Optic',
    altEn: 'Cristalys Optic frames wall',
    href: '#catalogue',
    offset: false,
  },
  {
    titleFr: 'Examen de la vue',
    titleEn: 'Eye Exam',
    descFr:
      'Bilan visuel complet réalisé en cabine équipée par nos opticiens à Douala & Yaoundé.',
    descEn:
      'Comprehensive vision check carried out in equipped exam booths by our opticians in Douala & Yaoundé.',
    image: BRAND_ASSETS.eyeExam,
    altFr: 'Examen de la vue chez Cristalys Optic',
    altEn: 'Eye exam at Cristalys Optic',
    href: '#services',
    offset: true,
  },
  {
    titleFr: 'Conseil personnalisé',
    titleEn: 'Personal Styling',
    descFr:
      'Un accompagnement visagiste expert pour choisir vos lunettes selon votre morphologie et votre style.',
    descEn:
      'Expert face-shape guidance to help you pick glasses tailored to your features and everyday style.',
    image: BRAND_ASSETS.accueilSalon,
    altFr: 'Salon de conseil personnalisé Cristalys Optic',
    altEn: 'Cristalys Optic personal styling lounge',
    href: '#quiz-montures',
    offset: true,
  },
  {
    titleFr: 'Service après-vente',
    titleEn: 'After-Sales Care',
    descFr:
      'Taillage de précision, ajustage, entretien et réparations garantissant votre confort au quotidien.',
    descEn:
      'Precision lens cutting, fitting adjustments, cleaning and repairs for lasting everyday comfort.',
    image: BRAND_ASSETS.atelierMachine,
    altFr: 'Atelier de montage et service après-vente Cristalys Optic',
    altEn: 'Cristalys Optic fitting workshop and care',
    href: '#services',
    offset: false,
  },
];

const WHY_PILLARS = [
  {
    number: '01',
    icon: Award,
    titleFr: "23 ans d'expertise",
    titleEn: '23 years of expertise',
    descFr: 'Savoir-faire reconnu en optique médicale au Cameroun depuis 2003.',
    descEn: 'Trusted know-how in medical optics in Cameroon since 2003.',
  },
  {
    number: '02',
    icon: Clock,
    titleFr: 'Service express',
    titleEn: 'Express service',
    descFr: 'Préparation soignée et ajustage minute de vos montures en boutique.',
    descEn: 'Careful preparation and fast in-store fitting of your frames.',
  },
  {
    number: '03',
    icon: Eye,
    titleFr: 'Hautes technologies de diagnostic',
    titleEn: 'High-tech diagnostics',
    descFr: 'Équipements modernes de contrôle visuel et montage soigné en interne.',
    descEn: 'Modern vision testing gear and careful in-house lens fitting.',
  },
  {
    number: '04',
    icon: HeartHandshake,
    titleFr: 'Suivi personnalisé',
    titleEn: 'Personalized care',
    descFr: 'De votre bilan initial au montage final et à l’entretien durable.',
    descEn: 'From your initial eye exam to final fitting and ongoing maintenance.',
  },
  {
    number: '05',
    icon: Sparkles,
    titleFr: 'Clarté & confort',
    titleEn: 'Clarity & comfort',
    descFr: 'Votre vue, notre priorité : des verres certifiés haute précision.',
    descEn: 'Your vision, our priority: certified high-precision corrective lenses.',
  },
];

export function MockupShowcaseSection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  return (
    <div className="relative bg-[#FAFAFC] ambient-soft overflow-hidden border-t border-[#E6E6EC]">
      {/* Subtle architectural curved motif */}
      <div
        className="pointer-events-none hidden lg:block absolute -left-24 top-12 w-[500px] h-[500px] rounded-full border-[48px] border-[#E30613]/[0.04]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none hidden lg:block absolute -right-24 top-32 w-[460px] h-[460px] rounded-full border-[44px] border-[#E30613]/[0.04]"
        aria-hidden="true"
      />

      {/* NOS SERVICES — 4 discreet glass cards */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-8 lg:pt-12 lg:pb-10">
        <Reveal className="text-center max-w-xl mx-auto mb-7">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#E30613] uppercase mb-2">
            <MinimalStar className="w-2.5 h-2.5 text-[#C8A24A]" />
            <span>{isEn ? 'Cristalys Expertise' : 'Savoir-faire Cristalys'}</span>
            <MinimalStar className="w-2.5 h-2.5 text-[#C8A24A]" />
          </p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold tracking-[0.05em] uppercase text-[#0D0D10]">
            {isEn ? (
              <>
                Our <span className="text-[#E30613]">Services</span>
              </>
            ) : (
              <>
                Nos <span className="text-[#E30613]">Services</span>
              </>
            )}
          </h2>
          <p className="mt-2 text-sm sm:text-[15px] text-[#44444C]">
            {isEn
              ? 'Tailored optical solutions crafted for your everyday vision needs.'
              : 'Solutions optiques sur mesure adaptées à vos besoins visuels.'}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {SERVICE_CARDS.map((card, idx) => {
            const title = isEn ? card.titleEn : card.titleFr;
            const description = isEn ? card.descEn : card.descFr;
            const alt = isEn ? card.altEn : card.altFr;
            return (
              <Reveal key={card.titleFr} delay={((idx + 1) as RevealDelay)} className={card.offset ? 'lg:mt-6' : ''}>
              <article
                className="card-editorial glass-card-light rounded-[10px] overflow-hidden hover:border-[#E30613]/50 flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2F2F5]">
                  <SafeImage
                    src={card.image}
                    alt={alt}
                    className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.04]"
                    fallbackTitle={title}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col text-center">
                  <h3 className="font-display text-2xl font-bold text-[#E30613] leading-tight">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#3A3A42] flex-1">
                    {description}
                  </p>
                  <a
                    href={card.href}
                    className="mt-4 inline-flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#0D0D10] hover:text-[#E30613] transition-colors"
                  >
                    <span>{isEn ? 'Learn more' : 'En savoir plus'}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E30613]" />
                  </a>
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* POURQUOI NOUS CHOISIR — Fully harmonized grid with aligned heights & glass effects */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pb-10 lg:pb-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-4 border-b border-[#E2E2EC]">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E30613] uppercase mb-2">
              {isEn ? 'Quality Commitment' : 'Engagement qualité'}
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.06] text-[#0D0D10]">
              {isEn ? 'Why choose Cristalys Optic' : 'Pourquoi choisir Cristalys Optic'}
            </h2>
          </div>
          <p className="text-sm text-[#4A4A52] max-w-sm">
            {isEn
              ? 'Five concrete pillars guiding the care of our 15,000+ clients in Douala and Yaoundé.'
              : "Cinq piliers concrets qui guident l'accompagnement de nos 15 000+ clients à Douala et Yaoundé."}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-stretch">
          {WHY_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.number} delay={((idx + 1) as RevealDelay)} className="flex">
              <div
                className="card-editorial group glass-card-light rounded-[10px] p-5 flex flex-col justify-between w-full hover:border-[#E30613] border-t-2 border-t-[#0D0D10]/15 hover:border-t-[#E30613]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="w-10 h-10 rounded-full bg-[#FFF2F3] border border-[#E30613]/20 text-[#E30613] flex items-center justify-center transition-colors duration-200 group-hover:bg-[#E30613] group-hover:text-white">
                      <Icon className="w-4.5 h-4.5" strokeWidth={1.8} />
                    </span>
                    <span className="font-display text-lg font-bold text-[#9A9AA6] group-hover:text-[#E30613] tabular-nums transition-colors">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0D0D10] leading-tight">
                    {isEn ? pillar.titleEn : pillar.titleFr}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#4A4A52]">
                  {isEn ? pillar.descEn : pillar.descFr}
                </p>
              </div>
              </Reveal>
            );
          })}

          {/* Synchronized 6th Card: Primary Crimson PRISE DE RDV Action */}
          <Reveal delay={6} className="flex">
          <a
            href="#rendez-vous"
            className="card-editorial group bg-[#E30613] hover:bg-[#B8040E] text-white rounded-[10px] p-5 flex flex-col items-center justify-center text-center gap-3.5 shadow-[0_18px_36px_-18px_rgba(227,6,19,0.58)] border border-[#E30613] w-full"
          >
            <span className="w-12 h-12 rounded-full bg-white/15 border border-white/30 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <CalendarCheck className="w-6 h-6 text-white" strokeWidth={1.8} />
            </span>
            <div>
              <p className="font-display text-2xl font-bold leading-none text-white">
                {isEn ? 'Book Now' : 'Prise de RDV'}
              </p>
              <p className="mt-1.5 text-[11px] text-white/90">
                {isEn ? 'Fast confirmation via WhatsApp' : 'Confirmation rapide sur WhatsApp'}
              </p>
            </div>
            <span className="w-full inline-flex items-center justify-center gap-1.5 bg-white text-[#0D0D10] text-[11px] font-bold uppercase tracking-[0.08em] py-2 px-3 rounded-sm group-hover:bg-[#0D0D10] group-hover:text-white transition-colors">
              <span>{isEn ? 'Book' : 'Réserver'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </a>
          </Reveal>
        </div>
      </section>

      {/* ESSAYAGE & CONSEIL VISAGISTE Banner */}
      <section className="relative w-full overflow-hidden bg-[#151518]">
        <SafeImage
          src={BRAND_ASSETS.heroPortrait}
          alt={
            isEn
              ? 'Personal styling and frame fitting at Cristalys Optic'
              : 'Conseil visagiste et essayage Cristalys Optic'
          }
          className="absolute inset-0 w-full h-full object-cover object-[70%_22%] opacity-45"
          fallbackTitle={isEn ? 'Cristalys Optic Try-On' : 'Essayage Cristalys Optic'}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D10]/92 via-[#0D0D10]/72 to-[#0D0D10]/38" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 text-white">
            <span className="relative inline-block mb-4 leading-none">
              <SafeImage
                src={BRAND_ASSETS.logo}
                alt="Cristalys Optic"
                className="h-11 sm:h-12 w-auto object-contain brightness-0 invert block"
                fallbackTitle="Cristalys Optic"
              />
              <span
                className="pointer-events-none absolute left-[49.2%] top-[38.6%] -translate-x-1/2 -translate-y-1/2 w-[4.5px] h-[4.5px] rounded-full bg-[#09090D]"
                aria-hidden="true"
              />
            </span>
            <h2 className="font-display text-[clamp(2.3rem,4.4vw,3.9rem)] font-bold uppercase tracking-[0.03em] leading-none text-[#FF3B47]">
              {isEn ? 'Virtual Try-On & Styling' : 'Essayage & Visagisme'}
            </h2>
            <p className="mt-3 text-sm sm:text-base font-medium uppercase tracking-[0.08em] text-white/92 max-w-xl">
              {isEn
                ? 'In just a few clicks, find the ideal frame tailored to your face from home.'
                : 'En quelques clics, trouvez la monture idéale adaptée à votre visage depuis chez vous.'}
            </p>
            <a
              href="#quiz-montures"
              className="mt-7 inline-flex items-center gap-2.5 bg-[#E30613] hover:bg-[#B8040E] text-white text-xs sm:text-sm font-bold uppercase tracking-[0.09em] px-7 py-3.5 rounded-sm transition-colors shadow-lg"
            >
              <span>{isEn ? 'Find my glasses' : "J'essaie mes lunettes"}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-5 hidden sm:flex justify-end">
            <div className="glass-card-light text-[#0D0D10] p-4 rounded-[10px] shadow-2xl border-t-4 border-t-[#E30613] max-w-xs w-full">
              <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#E6E6EC]">
                <span className="font-display text-sm font-bold tracking-[0.12em] uppercase text-[#E30613]">
                  Cristalys Optic
                </span>
                <span className="text-[10px] font-semibold text-[#55555E]">
                  {isEn ? '4-question quiz' : 'Test 4 questions'}
                </span>
              </div>
              <div className="aspect-[16/10] overflow-hidden bg-[#F2F2F5] mb-3 rounded-[2px]">
                <SafeImage
                  src={BRAND_ASSETS.ecailleCrystal}
                  alt={
                    isEn
                      ? 'Cristalys Optic frame recommendation preview'
                      : 'Aperçu conseil monture Cristalys Optic'
                  }
                  className="w-full h-full object-cover object-top"
                  fallbackTitle={isEn ? 'Recommended frame' : 'Monture recommandée'}
                />
              </div>
              <p className="text-xs font-semibold text-[#0D0D10]">
                {isEn
                  ? 'Personalized recommendation + direct send to WhatsApp.'
                  : 'Recommandation personnalisée + envoi direct sur WhatsApp.'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
