import { ArrowRight } from 'lucide-react';
import { BRAND_ASSETS, type FrameCategory } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';
import { Reveal, type RevealDelay } from './Reveal';

interface TargetAudienceSectionProps {
  onSelectCategory?: (category: FrameCategory) => void;
}

const AUDIENCE_GAMMES: {
  id: string;
  tagFr: string;
  tagEn: string;
  titleFr: string;
  titleEn: string;
  descFr: string;
  descEn: string;
  highlights: string[];
  image: string;
  alt: string;
  objectPosition: string;
  targetCategory: FrameCategory;
  ctaFr: string;
  ctaEn: string;
}[] = [
  {
    id: 'gamme-hommes',
    tagFr: 'Collection Masculine',
    tagEn: 'Men’s Collection',
    titleFr: 'Hommes',
    titleEn: 'Men',
    descFr:
      'Montures structurées en acétate ou titane, verres progressifs et solaires polarisants pour le bureau comme pour la route.',
    descEn:
      'Structured acetate or titanium frames, progressive lenses and polarized sunglasses for the office and the road.',
    highlights: ['Hugo', 'Gino Vega', 'Epoka'],
    image: '/assets/aistudio/Gemini_Generated_Image_6dee321f5b17eeab_22f6fbad.jpeg',
    alt: 'Collection de lunettes Hommes Cristalys Optic',
    objectPosition: 'object-top',
    targetCategory: 'Carrées & Géométriques',
    ctaFr: 'Voir la gamme Hommes',
    ctaEn: 'Explore Men’s range',
  },
  {
    id: 'gamme-femmes',
    tagFr: 'Collection Féminine',
    tagEn: 'Women’s Collection',
    titleFr: 'Femmes',
    titleEn: 'Women',
    descFr:
      'Silhouettes papillon, cat-eye, doubles ponts dorés et teintes lumineuses choisies pour sublimer chaque morphologie de visage.',
    descEn:
      'Butterfly silhouettes, cat-eye shapes, golden double bridges and luminous hues curated to flatter every face shape.',
    highlights: ['Kanza Eyewear', 'RosalBa', 'H Colors'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_20.51.27__1__1a291713.jpeg',
    alt: 'Collection de lunettes Femmes Cristalys Optic',
    objectPosition: 'object-top',
    targetCategory: 'Papillon & Cat-Eye',
    ctaFr: 'Voir la gamme Femmes',
    ctaEn: 'Explore Women’s range',
  },
  {
    id: 'gamme-enfants',
    tagFr: 'Collection Junior',
    tagEn: 'Junior Collection',
    titleFr: 'Enfants',
    titleEn: 'Kids',
    descFr:
      'Montures souples, légères et ultra-résistantes avec verres incassables en polycarbonate et traitement anti-lumière bleue.',
    descEn:
      'Flexible, lightweight, ultra-durable frames with shatterproof polycarbonate lenses and blue-light protection.',
    highlights: ['TR90 Flexible', 'Polycarbonate', 'UV400'],
    image: BRAND_ASSETS.kidsCollection,
    alt: 'Collection de lunettes Enfants Cristalys Optic',
    objectPosition: 'object-top',
    targetCategory: 'Enfants',
    ctaFr: 'Voir la gamme Enfants',
    ctaEn: 'Explore Kids’ range',
  },
];

export function TargetAudienceSection({ onSelectCategory }: TargetAudienceSectionProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  return (
    <section id="gammes" className="bg-white py-10 lg:py-12 border-b border-[#ECECF1]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-7">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#E30613] uppercase mb-2.5">
            {isEn ? 'Our Main Ranges' : 'Nos grandes gammes'}
          </p>
          <h2 className="font-display text-[clamp(2.2rem,3.8vw,3.4rem)] font-semibold leading-[1.06] text-[#0D0D10]">
            {isEn ? 'Men, Women & Kids' : 'Hommes, Femmes & Enfants'}
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-[#4A4A52] leading-relaxed">
            {isEn
              ? 'Dedicated collections for every gaze, tailored to your lifestyle and prescription across our 4 agencies.'
              : 'Des collections dédiées à chaque regard, adaptées à votre style de vie et à votre correction dans nos 04 agences.'}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {AUDIENCE_GAMMES.map((item, idx) => (
            <Reveal key={item.id} delay={((idx + 1) as RevealDelay)} variant="scale">
            <a
              href="#catalogue"
              onClick={() => onSelectCategory?.(item.targetCategory)}
              className="card-editorial group relative aspect-[4/5] overflow-hidden rounded-[10px] bg-[#141418] border border-[#E4E4E9] flex flex-col justify-end shadow-[0_18px_40px_-24px_rgba(13,13,16,0.35)]"
            >
              <SafeImage
                src={item.image}
                alt={item.alt}
                className={`absolute inset-0 w-full h-full object-cover ${item.objectPosition} transition-transform duration-700 group-hover:scale-[1.06]`}
                fallbackTitle={isEn ? item.titleEn : item.titleFr}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D10]/90 via-[#0D0D10]/35 to-transparent" />

              <div className="absolute top-4 left-4 z-10">
                <span className="inline-block bg-[#E30613] text-white text-[10px] font-bold uppercase tracking-[0.14em] px-3 py-1">
                  {isEn ? item.tagEn : item.tagFr}
                </span>
              </div>

              <div className="relative z-10 p-6 sm:p-7 text-white">
                <h3 className="font-display text-4xl sm:text-[42px] font-semibold leading-none tracking-tight">
                  {isEn ? item.titleEn : item.titleFr}
                </h3>
                <p className="mt-3 text-sm text-white/85 leading-relaxed">
                  {isEn ? item.descEn : item.descFr}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-white/90">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 border border-white/30 bg-white/10 backdrop-blur-[2px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-white/20 flex items-center justify-between text-xs font-bold uppercase tracking-[0.1em] text-white group-hover:text-[#FF4D57] transition-colors">
                  <span>{isEn ? item.ctaEn : item.ctaFr}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
