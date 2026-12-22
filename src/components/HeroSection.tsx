import { useState, useEffect, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, BRAND_SHOWCASE } from '../data/siteData';
import { HERO_SLIDES_EN } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';
import { BrandLogo } from './BrandLogos';

const KEY_FIGURES = [
  { value: '2003', fr: 'Année de fondation', en: 'Year founded' },
  { value: '15 000+', fr: 'Clients accompagnés', en: 'Clients cared for' },
  { value: '04', fr: 'Agences Douala & Yaoundé', en: 'Douala & Yaoundé agencies' },
  { value: '100%', fr: 'Montage interne atelier', en: 'In-house lens fitting' },
];

export function HeroSection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(nextSlide, 6000);
    return () => window.clearInterval(timer);
  }, [paused, nextSlide]);

  const rawSlide = HERO_SLIDES[currentIndex];
  const enSlide = isEn ? HERO_SLIDES_EN[rawSlide.id] : undefined;
  const activeSlide = enSlide ? { ...rawSlide, ...enSlide } : rawSlide;

  return (
    <section id="accueil" className="bg-white">
      {/* Full-bleed Editorial Carousel */}
      <div
        className="relative w-full h-[540px] sm:h-[600px] lg:h-[660px] bg-[#0D0D10] overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div key={activeSlide.id} className="hero-slide-active absolute inset-0">
          {activeSlide.desktopImage ? (
            <>
              <SafeImage
                src={activeSlide.image}
                alt={activeSlide.imageAlt}
                className={`lg:hidden w-full h-full object-cover ${
                  activeSlide.objectPosition || 'object-center'
                }`}
                loading="eager"
                fallbackTitle="Cristalys Optic"
              />
              <SafeImage
                src={activeSlide.desktopImage}
                alt={activeSlide.imageAlt}
                className={`hidden lg:block w-full h-full object-cover ${
                  activeSlide.desktopObjectPosition || 'lg:object-center'
                }`}
                loading="eager"
                fallbackTitle="Cristalys Optic"
              />
            </>
          ) : (
            <SafeImage
              src={activeSlide.image}
              alt={activeSlide.imageAlt}
              className={`w-full h-full object-cover ${
                activeSlide.objectPosition || 'object-center'
              }`}
              loading="eager"
              fallbackTitle="Cristalys Optic"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D10]/85 via-[#0D0D10]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D10]/65 via-transparent to-[#0D0D10]/15" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 h-full flex flex-col justify-center">
          <div key={`copy-${activeSlide.id}`} className="max-w-2xl hero-copy-stagger">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-[#FF4D57] uppercase mb-3.5">
              {activeSlide.kicker}
            </p>

            <h1 className="font-display text-[clamp(2.6rem,5.2vw,4.7rem)] font-semibold leading-[1.03] tracking-[-0.015em] text-white text-balance">
              {activeSlide.title}{' '}
              <span className="italic text-[#FF4D57]">{activeSlide.accentWord}</span>
            </h1>

            <p className="mt-5 text-[15px] sm:text-[17px] leading-[1.68] text-white/88 max-w-xl">
              {activeSlide.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={activeSlide.primaryCtaHref}
                className="btn-editorial inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#E30613] hover:bg-[#B8040E] rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{activeSlide.primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={activeSlide.secondaryCtaHref}
                className="btn-editorial inline-flex items-center gap-1.5 px-6 py-3.5 text-sm font-semibold text-white border border-white/55 hover:border-white hover:bg-white/10 rounded-sm whitespace-nowrap shrink-0"
              >
                <span>{activeSlide.secondaryCtaLabel}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="absolute z-10 inset-x-0 bottom-6 sm:bottom-8 max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          <div
            className="flex items-center gap-2.5"
            role="tablist"
            aria-label={isEn ? 'Slides' : 'Diapositives'}
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={isEn ? `Show slide ${idx + 1}` : `Afficher la diapositive ${idx + 1}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative h-1.5 overflow-hidden transition-all duration-300 ${
                    isActive
                      ? 'w-12 bg-white/30'
                      : 'w-5 bg-white/45 hover:bg-white/80'
                  }`}
                >
                  {isActive && (
                    <span
                      key={`bar-${activeSlide.id}`}
                      className={`hero-dot-progress block h-full w-full bg-[#E30613] ${
                        paused ? 'hero-dot-paused' : ''
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs font-medium text-white/80 tabular-nums mr-2">
              0{currentIndex + 1} / 0{HERO_SLIDES.length}
            </span>
            <button
              type="button"
              onClick={prevSlide}
              aria-label={isEn ? 'Previous slide' : 'Diapositive précédente'}
              className="w-10 h-10 flex items-center justify-center border border-white/40 bg-black/25 hover:bg-[#E30613] hover:border-[#E30613] text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label={isEn ? 'Next slide' : 'Diapositive suivante'}
              className="w-10 h-10 flex items-center justify-center border border-white/40 bg-black/25 hover:bg-[#E30613] hover:border-[#E30613] text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Brands Logo Marquee Strip */}
      <div className="bg-[#F6F6F8] border-y border-[#E4E4E9] py-4 overflow-hidden">
        <div className="animate-marquee flex items-center gap-12">
          {[...BRAND_SHOWCASE, ...BRAND_SHOWCASE].map((brand, idx) => (
            <div key={`${brand.name}-${idx}`} className="flex items-center gap-12 shrink-0">
              <div className="opacity-85 hover:opacity-100 transition-opacity px-2">
                <BrandLogo name={brand.name} className="h-8 w-auto" />
              </div>
              <span className="w-1.5 h-1.5 rotate-45 bg-[#E30613]/45 shrink-0" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      {/* Proof Figures Strip */}
      <div className="border-b border-[#ECECF1] bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-8 py-7">
            {KEY_FIGURES.map((stat) => (
              <div
                key={stat.fr}
                className="lg:border-r lg:border-[#E8E8EE] lg:last:border-r-0 lg:pr-6"
              >
                <dt className="text-xs text-[#64646E] leading-snug">
                  {isEn ? stat.en : stat.fr}
                </dt>
                <dd className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#0D0D10] tabular-nums tracking-tight">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
