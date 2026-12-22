import { ArrowRight, ChevronRight, Home } from 'lucide-react';
import { type SeoPageConfig } from '../data/seoPages';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';

interface PageSeoBannerProps {
  page: SeoPageConfig;
}

export function PageSeoBanner({ page }: PageSeoBannerProps) {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const isEn = lang === 'en';

  const label = isEn ? page.labelEn : page.labelFr;
  const kicker = isEn ? page.kickerEn : page.kickerFr;
  const h1 = isEn ? page.h1En : page.h1Fr;
  const lead = isEn ? page.leadEn : page.leadFr;
  const paragraphs = isEn ? page.seoParagraphsEn : page.seoParagraphsFr;
  const highlights = isEn ? page.highlightsEn : page.highlightsFr;

  return (
    <section className="relative bg-[#0D0D10] text-white overflow-hidden border-b-2 border-[#E30613]">
      <div
        className="pointer-events-none absolute -top-20 left-[12%] w-[420px] h-[300px] rounded-full bg-[#E30613]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 right-[10%] w-[380px] h-[280px] rounded-full bg-[#C8A24A]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-9 lg:py-11">
        {/* Breadcrumb */}
        <nav
          aria-label={isEn ? 'Breadcrumb' : "Fil d'Ariane"}
          className="flex items-center gap-1.5 text-[11px] font-medium text-white/65 mb-4"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="inline-flex items-center gap-1 hover:text-white transition-colors"
          >
            <Home className="w-3 h-3" />
            <span>{isEn ? 'Home' : 'Accueil'}</span>
          </a>
          <ChevronRight className="w-3 h-3 text-white/40" />
          <span className="text-[#FF4D57] font-semibold">{label}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#FF4D57] uppercase mb-2">
              {kicker}
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.06] text-white text-balance">
              {h1}
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-2xl">
              {lead}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-[4px] bg-white/10 border border-white/20 text-white/95"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 glass-card-dark rounded-[10px] p-4 sm:p-5 space-y-2.5 text-xs sm:text-[12.5px] leading-relaxed text-white/80">
            {paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
            <div className="pt-2">
              <a
                href="#rendez-vous"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('rendez-vous')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF4D57] hover:text-white transition-colors"
              >
                <span>{isEn ? 'Book an appointment on WhatsApp' : 'Prendre RDV sur WhatsApp'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
