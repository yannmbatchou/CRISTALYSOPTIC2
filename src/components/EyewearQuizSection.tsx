import { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  MessageCircle,
  Glasses,
  Sun,
  Monitor,
  Eye,
  Baby,
  Check,
} from 'lucide-react';
import {
  EYEWEAR_CATALOG,
  CONTACT_INFO,
  buildWhatsAppUrl,
  type QuizNeed,
  type QuizFaceShape,
  type QuizStyle,
  type QuizTone,
  type EyewearItem,
} from '../data/siteData';
import { CATALOG_ITEMS_EN } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';

interface EyewearQuizSectionProps {
  onBookWithModel?: (modelName: string) => void;
}

const NEED_OPTIONS: {
  value: QuizNeed;
  labelFr: string;
  labelEn: string;
  descFr: string;
  descEn: string;
  icon: typeof Glasses;
}[] = [
  {
    value: 'vue',
    labelFr: 'Vue au quotidien',
    labelEn: 'Everyday vision',
    descFr: 'Myopie, hypermétropie, astigmatisme',
    descEn: 'Myopia, hyperopia, astigmatism',
    icon: Glasses,
  },
  {
    value: 'ecrans',
    labelFr: 'Confort écrans',
    labelEn: 'Screen comfort',
    descFr: 'Filtre anti-lumière bleue & antireflets',
    descEn: 'Blue-light filter & anti-reflective',
    icon: Monitor,
  },
  {
    value: 'solaire',
    labelFr: 'Protection solaire',
    labelEn: 'Sun protection',
    descFr: 'Verres teintés UV400 avec ou sans vue',
    descEn: 'Tinted UV400 lenses with or without Rx',
    icon: Sun,
  },
  {
    value: 'progressifs',
    labelFr: 'Verres progressifs',
    labelEn: 'Progressive lenses',
    descFr: 'Vision nette de près comme de loin',
    descEn: 'Clear vision near and far',
    icon: Eye,
  },
  {
    value: 'enfant',
    labelFr: 'Pour un enfant',
    labelEn: 'For a child',
    descFr: 'Monture souple, légère et résistante',
    descEn: 'Flexible, lightweight & durable frame',
    icon: Baby,
  },
];

const FACE_OPTIONS: {
  value: QuizFaceShape;
  labelFr: string;
  labelEn: string;
  tipFr: string;
  tipEn: string;
}[] = [
  {
    value: 'rond',
    labelFr: 'Rond',
    labelEn: 'Round',
    tipFr: 'Des formes angulaires ou papillon affinent et structurent.',
    tipEn: 'Angular or butterfly shapes refine and add structure.',
  },
  {
    value: 'ovale',
    labelFr: 'Ovale',
    labelEn: 'Oval',
    tipFr: 'Forme équilibrée : presque toutes les silhouettes vous vont.',
    tipEn: 'Balanced proportions: almost every silhouette suits you.',
  },
  {
    value: 'carre',
    labelFr: 'Carré',
    labelEn: 'Square',
    tipFr: 'Les lignes rondes, pantos ou aviateur adoucissent les traits.',
    tipEn: 'Round, pantos or aviator lines soften angular features.',
  },
  {
    value: 'coeur',
    labelFr: 'Cœur / Triangle',
    labelEn: 'Heart / Triangle',
    tipFr: 'Les montures légères ou papillon équilibrent le front.',
    tipEn: 'Lightweight or butterfly frames balance the forehead.',
  },
];

const STYLE_OPTIONS: {
  value: QuizStyle;
  labelFr: string;
  labelEn: string;
  descFr: string;
  descEn: string;
}[] = [
  {
    value: 'discret',
    labelFr: 'Discret & intemporel',
    labelEn: 'Discreet & timeless',
    descFr: 'Lignes épurées, port facile chaque jour',
    descEn: 'Clean lines, effortless everyday wear',
  },
  {
    value: 'chic',
    labelFr: 'Chic & lumineux',
    labelEn: 'Chic & luminous',
    descFr: 'Accents dorés, élégance raffinée',
    descEn: 'Golden accents, refined elegance',
  },
  {
    value: 'geometrique',
    labelFr: 'Moderne & géométrique',
    labelEn: 'Modern & geometric',
    descFr: 'Angles assumés et caractère contemporain',
    descEn: 'Bold angles and contemporary character',
  },
  {
    value: 'audacieux',
    labelFr: 'Audacieux & mode',
    labelEn: 'Bold & fashion',
    descFr: 'Signature visuelle forte et assumée',
    descEn: 'Strong and confident visual signature',
  },
];

const TONE_OPTIONS: { value: QuizTone; labelFr: string; labelEn: string; swatches: string[] }[] = [
  { value: 'noir-ecaille', labelFr: 'Noir & Écaille', labelEn: 'Black & Tortoise', swatches: ['#141417', '#6E472B'] },
  { value: 'bordeaux-or', labelFr: 'Bordeaux & Doré', labelEn: 'Burgundy & Gold', swatches: ['#7A1626', '#C9A34E'] },
  { value: 'transparent', labelFr: 'Transparent & Ivoire', labelEn: 'Clear & Ivory', swatches: ['#E6E7EC', '#F8F7F3'] },
  { value: 'couleur', labelFr: 'Couleur & Imprimé', labelEn: 'Color & Printed', swatches: ['#E30613', '#2E7D8B'] },
];

const STEP_TITLES = [
  { fr: 'Quel est votre besoin principal ?', en: 'What is your primary need?' },
  { fr: 'Quelle est la forme de votre visage ?', en: 'What is your face shape?' },
  { fr: 'Quel style vous ressemble le plus ?', en: 'Which style fits you best?' },
  { fr: 'Quelle palette de couleurs préférez-vous ?', en: 'Which color palette do you prefer?' },
];

export function EyewearQuizSection({ onBookWithModel }: EyewearQuizSectionProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const [step, setStep] = useState(0);
  const [need, setNeed] = useState<QuizNeed | null>(null);
  const [faceShape, setFaceShape] = useState<QuizFaceShape | null>(null);
  const [style, setStyle] = useState<QuizStyle | null>(null);
  const [tone, setTone] = useState<QuizTone | null>(null);
  const [showResults, setShowResults] = useState(false);

  const recommendations = useMemo<EyewearItem[]>(() => {
    const scored = EYEWEAR_CATALOG.map((item) => {
      let score = 0;
      if (need && item.needs.includes(need)) score += 4;
      if (faceShape && item.faceShapes.includes(faceShape)) score += 3;
      if (style && item.styles.includes(style)) score += 2;
      if (tone && item.tones.includes(tone)) score += 2;
      return { item, score };
    });
    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((entry) => entry.item);
  }, [need, faceShape, style, tone]);

  const activeFaceOpt = FACE_OPTIONS.find((f) => f.value === faceShape);
  const activeFaceTip = activeFaceOpt ? (isEn ? activeFaceOpt.tipEn : activeFaceOpt.tipFr) : undefined;

  const canAdvance =
    (step === 0 && Boolean(need)) ||
    (step === 1 && Boolean(faceShape)) ||
    (step === 2 && Boolean(style)) ||
    (step === 3 && Boolean(tone));

  const handleNext = () => {
    if (!canAdvance) return;
    if (step < 3) {
      setStep((s) => s + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleReset = () => {
    setStep(0);
    setNeed(null);
    setFaceShape(null);
    setStyle(null);
    setTone(null);
    setShowResults(false);
  };

  const summaryMessage = isEn
    ? [
        'Hello Cristalys Optic, I just completed your frame finder quiz:',
        `• Need: ${NEED_OPTIONS.find((o) => o.value === need)?.labelEn || '—'}`,
        `• Face shape: ${FACE_OPTIONS.find((o) => o.value === faceShape)?.labelEn || '—'}`,
        `• Style: ${STYLE_OPTIONS.find((o) => o.value === style)?.labelEn || '—'}`,
        `• Color palette: ${TONE_OPTIONS.find((o) => o.value === tone)?.labelEn || '—'}`,
        `• Suggested models: ${recommendations
          .map((r) => CATALOG_ITEMS_EN[r.id]?.name || r.name)
          .join(', ')}`,
        'Could you advise me for a fitting in one of your agencies?',
      ].join('\n')
    : [
        'Bonjour Cristalys Optic, je viens de faire votre test de choix de monture :',
        `• Besoin : ${NEED_OPTIONS.find((o) => o.value === need)?.labelFr || '—'}`,
        `• Forme de visage : ${FACE_OPTIONS.find((o) => o.value === faceShape)?.labelFr || '—'}`,
        `• Style : ${STYLE_OPTIONS.find((o) => o.value === style)?.labelFr || '—'}`,
        `• Teinte : ${TONE_OPTIONS.find((o) => o.value === tone)?.labelFr || '—'}`,
        `• Modèles suggérés : ${recommendations.map((r) => r.name).join(', ')}`,
        'Pouvez-vous me conseiller pour un essayage en agence ?',
      ].join('\n');

  const progressPercent = showResults ? 100 : ((step + 1) / 4) * 100;

  return (
    <section
      id="quiz-montures"
      className="relative bg-[#0D0D10] text-white py-10 lg:py-14 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-[#E30613]/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/5 w-[380px] h-[380px] rounded-full bg-[#C8A24A]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#FF4D57] uppercase mb-3">
              {isEn ? 'Interactive Styling Advisor' : 'Conseiller visagiste interactif'}
            </p>
            <h2 className="font-display text-[clamp(2.2rem,3.8vw,3.4rem)] font-semibold leading-[1.06] text-white text-balance">
              {isEn
                ? 'Find your ideal frame in 4 questions'
                : 'Trouvez votre monture idéale en 4 questions'}
            </h2>
          </div>
          <p className="text-sm text-white/80 max-w-sm">
            {isEn
              ? 'Answer in under a minute to get a tailored selection matching your face shape and daily needs.'
              : "Répondez en moins d'une minute pour obtenir notre sélection personnalisée selon votre visage et votre usage."}
          </p>
        </div>

        <div className="glass-card-light rounded-[10px] text-[#0D0D10] overflow-hidden shadow-2xl">
          {/* Progress header */}
          <div className="px-6 sm:px-10 pt-6 pb-5 border-b border-[#E8E8EE] bg-[#FAFAFC]">
            <div className="flex items-center justify-between gap-4 mb-3">
              <span className="text-xs font-semibold tracking-[0.1em] uppercase text-[#E30613] tabular-nums">
                {showResults
                  ? isEn
                    ? 'Personalized result'
                    : 'Résultat personnalisé'
                  : isEn
                    ? `Question 0${step + 1} of 04`
                    : `Question 0${step + 1} sur 04`}
              </span>
              {(step > 0 || showResults) && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#55555E] hover:text-[#E30613] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Start over' : 'Recommencer'}</span>
                </button>
              )}
            </div>
            <div className="h-1.5 w-full bg-[#E6E6EC] overflow-hidden">
              <div
                className="h-full bg-[#E30613] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Quiz Body */}
          <div className="p-6 sm:p-10">
            {!showResults ? (
              <>
                <h3 className="font-display text-2xl sm:text-[34px] font-semibold text-[#0E0E11] leading-tight mb-7">
                  {isEn ? STEP_TITLES[step].en : STEP_TITLES[step].fr}
                </h3>

                {/* Step 0: Need */}
                {step === 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {NEED_OPTIONS.map((opt) => {
                      const Icon = opt.icon;
                      const selected = need === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setNeed(opt.value)}
                          className={`text-left p-5 border transition-all duration-200 flex items-start gap-4 ${
                            selected
                              ? 'border-[#E30613] bg-[#FFF5F5] shadow-[0_10px_25px_-12px_rgba(227,6,19,0.28)]'
                              : 'border-[#E2E2E8] bg-white hover:border-[#0E0E11] hover:shadow-sm'
                          }`}
                        >
                          <span
                            className={`w-10 h-10 shrink-0 flex items-center justify-center rounded-sm ${
                              selected ? 'bg-[#E30613] text-white' : 'bg-[#F3F3F6] text-[#0E0E11]'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-[#0E0E11]">
                              {isEn ? opt.labelEn : opt.labelFr}
                            </span>
                            <span className="block mt-1 text-xs text-[#64646E] leading-snug">
                              {isEn ? opt.descEn : opt.descFr}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Step 1: Face shape */}
                {step === 1 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {FACE_OPTIONS.map((opt) => {
                      const selected = faceShape === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setFaceShape(opt.value)}
                          className={`text-left p-5 border transition-all duration-200 flex flex-col justify-between ${
                            selected
                              ? 'border-[#E30613] bg-[#FFF5F5] shadow-[0_10px_25px_-12px_rgba(227,6,19,0.28)]'
                              : 'border-[#E2E2E8] bg-white hover:border-[#0E0E11]'
                          }`}
                        >
                          {/* Subtle geometric SVG face silhouette */}
                          <div className="mb-4 flex items-center justify-between">
                            <svg
                              viewBox="0 0 48 56"
                              className={`w-11 h-12 ${
                                selected ? 'stroke-[#E30613]' : 'stroke-[#1A1A20]'
                              } fill-none`}
                              strokeWidth="2"
                              aria-hidden="true"
                            >
                              {opt.value === 'rond' && <circle cx="24" cy="28" r="18" />}
                              {opt.value === 'ovale' && <ellipse cx="24" cy="28" rx="15" ry="21" />}
                              {opt.value === 'carre' && (
                                <rect x="8" y="10" width="32" height="36" rx="6" />
                              )}
                              {opt.value === 'coeur' && (
                                <path d="M9 18C9 10 18 8 24 14C30 8 39 10 39 18C39 32 24 46 24 46C24 46 9 32 9 18Z" />
                              )}
                            </svg>
                            {selected && (
                              <span className="w-6 h-6 rounded-full bg-[#E30613] text-white flex items-center justify-center">
                                <Check className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </div>
                          <div>
                            <span className="block text-sm font-semibold text-[#0E0E11]">
                              {isEn ? `${opt.labelEn} face` : `Visage ${opt.labelFr}`}
                            </span>
                            <span className="block mt-1 text-xs text-[#64646E] leading-relaxed">
                              {isEn ? opt.tipEn : opt.tipFr}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Step 2: Style */}
                {step === 2 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {STYLE_OPTIONS.map((opt) => {
                      const selected = style === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setStyle(opt.value)}
                          className={`text-left p-5 border transition-all duration-200 flex items-center justify-between gap-4 ${
                            selected
                              ? 'border-[#E30613] bg-[#FFF5F5] shadow-[0_10px_25px_-12px_rgba(227,6,19,0.28)]'
                              : 'border-[#E2E2E8] bg-white hover:border-[#0E0E11]'
                          }`}
                        >
                          <span>
                            <span className="block text-base font-semibold text-[#0E0E11]">
                              {isEn ? opt.labelEn : opt.labelFr}
                            </span>
                            <span className="block mt-1 text-xs text-[#64646E]">
                              {isEn ? opt.descEn : opt.descFr}
                            </span>
                          </span>
                          {selected && (
                            <span className="w-6 h-6 shrink-0 rounded-full bg-[#E30613] text-white flex items-center justify-center">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Step 3: Tone */}
                {step === 3 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {TONE_OPTIONS.map((opt) => {
                      const selected = tone === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setTone(opt.value)}
                          className={`text-left p-5 border transition-all duration-200 ${
                            selected
                              ? 'border-[#E30613] bg-[#FFF5F5] shadow-[0_10px_25px_-12px_rgba(227,6,19,0.28)]'
                              : 'border-[#E2E2E8] bg-white hover:border-[#0E0E11]'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-4">
                            {opt.swatches.map((hex) => (
                              <span
                                key={hex}
                                className="w-7 h-7 rounded-full border border-black/15"
                                style={{ backgroundColor: hex }}
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                          <span className="block text-sm font-semibold text-[#0E0E11]">
                            {isEn ? opt.labelEn : opt.labelFr}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Navigation Controls */}
                <div className="mt-9 pt-6 border-t border-[#ECECF1] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    disabled={step === 0}
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                      step === 0
                        ? 'text-[#A8A8B2] cursor-not-allowed'
                        : 'text-[#0E0E11] hover:text-[#E30613]'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{isEn ? 'Previous' : 'Précédent'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={!canAdvance}
                    onClick={handleNext}
                    className={`inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold rounded-sm transition-colors ${
                      canAdvance
                        ? 'bg-[#E30613] hover:bg-[#B8040E] text-white'
                        : 'bg-[#E4E4EA] text-[#8E8E98] cursor-not-allowed'
                    }`}
                  >
                    <span>
                      {step === 3
                        ? isEn
                          ? 'See my recommended frames'
                          : 'Voir mes montures recommandées'
                        : isEn
                          ? 'Next question'
                          : 'Question suivante'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              /* Tailored Recommendations View */
              <div>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-7 border-b border-[#ECECF1]">
                  <div>
                    <h3 className="font-display text-3xl sm:text-[36px] font-semibold text-[#0E0E11]">
                      {isEn ? 'Our selection for your gaze' : 'Notre sélection pour votre regard'}
                    </h3>
                    {activeFaceTip && (
                      <p className="mt-1.5 text-sm text-[#4A4A52]">
                        {isEn ? 'Styling tip:' : 'Conseil visagisme :'} {activeFaceTip}
                      </p>
                    )}
                  </div>

                  <a
                    href={buildWhatsAppUrl(CONTACT_INFO.mainWhatsAppDigits, summaryMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-sm transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {isEn
                        ? 'Send my result on WhatsApp'
                        : 'Envoyer mon résultat sur WhatsApp'}
                    </span>
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {recommendations.map((item, idx) => {
                    const en = isEn ? CATALOG_ITEMS_EN[item.id] : undefined;
                    const displayName = en?.name || item.name;
                    const displayShape = en?.shape || item.shape;
                    const displayDesc = en?.description || item.description;
                    return (
                      <article
                        key={item.id}
                        className="border border-[#E4E4E9] bg-[#FAFAFC] rounded-[10px] flex flex-col overflow-hidden shadow-sm"
                      >
                        <div className="relative aspect-[4/3] bg-[#F1F1F4] overflow-hidden">
                          <SafeImage
                            src={item.image}
                            alt={item.imageAlt}
                            className={`w-full h-full object-cover ${
                              item.objectPosition || 'object-center'
                            }`}
                            fallbackTitle={displayName}
                          />
                          <span className="absolute top-3 left-3 bg-[#E30613] text-white text-[11px] font-semibold px-2.5 py-1">
                            {isEn ? `#${idx + 1}` : `N°${idx + 1}`} · {item.brand}
                          </span>
                        </div>
                        <div className="p-5 flex-1 flex flex-col">
                          <h4 className="font-display text-2xl font-semibold text-[#0E0E11]">
                            {displayName}
                          </h4>
                          <p className="mt-1 text-xs text-[#64646E]">{displayShape}</p>
                          <p className="mt-2.5 text-sm text-[#44444C] flex-1">
                            {displayDesc}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              onBookWithModel?.(displayName);
                              document
                                .getElementById('rendez-vous')
                                ?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="mt-4 w-full py-2.5 text-xs font-semibold text-white bg-[#0E0E11] hover:bg-[#E30613] rounded-sm transition-colors"
                          >
                            {isEn ? 'Book a fitting' : 'Réserver un essayage'}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
