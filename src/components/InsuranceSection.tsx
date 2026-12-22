import { ArrowRight, ShieldCheck } from 'lucide-react';
import {
  INSURANCE_PARTNERS,
  INSURANCE_ADVANTAGES,
  CONTACT_INFO,
  buildWhatsAppUrl,
} from '../data/siteData';
import { INSURANCE_CATEGORY_EN, INSURANCE_ADVANTAGES_EN } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { InsuranceLogo } from './InsuranceLogos';
import { Reveal } from './Reveal';

export function InsuranceSection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  return (
    <section
      id="assurances"
      className="relative bg-[#0D0D10] text-white py-10 lg:py-14 overflow-hidden"
    >
      {/* Discreet ambient glow for subtle glass refraction */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 w-[460px] h-[460px] rounded-full bg-[#E30613]/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/5 w-[400px] h-[400px] rounded-full bg-[#C8A24A]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top split */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-7">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-[#FF4D57] mb-3">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs font-semibold tracking-[0.16em] uppercase">
                {isEn ? 'Insurance & Mutual Funds' : 'Assurances & Mutuelles'}
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.2rem,3.8vw,3.4rem)] font-semibold leading-[1.06] text-white text-balance">
              {isEn
                ? 'Your optical coverage, simplified from A to Z'
                : 'Votre prise en charge optique, simplifiée de A à Z'}
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col sm:flex-row lg:justify-end items-start sm:items-center gap-5">
            <p className="text-sm text-white/80 max-w-sm leading-relaxed">
              {isEn
                ? 'Bring your prescription and insurance card: we prepare your standardized quote and follow up directly with your provider.'
                : "Présentez votre ordonnance et votre carte d'assuré : nous préparons votre devis normalisé et suivons votre dossier auprès de votre organisme."}
            </p>
            <a
              href={buildWhatsAppUrl(
                CONTACT_INFO.mainWhatsAppDigits,
                isEn
                  ? 'Hello Cristalys Optic, I would like to check if my insurance / mutual fund is covered.'
                  : 'Bonjour Cristalys Optic, je souhaite vérifier si mon assurance / mutuelle est prise en charge.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#E30613] hover:bg-[#B8040E] text-white rounded-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>{isEn ? 'Check my coverage' : 'Vérifier ma couverture'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>

        {/* Insurers Grid with Compact Official Partner Logos */}
        <Reveal delay={1} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-7">
          {INSURANCE_PARTNERS.map((insurer) => {
            const displayName =
              isEn && insurer.name === 'Mutuelles & Entreprises'
                ? 'Mutual Funds & Corporate'
                : insurer.name;
            const displayCategory = isEn
              ? INSURANCE_CATEGORY_EN[insurer.category] || insurer.category
              : insurer.category;
            return (
              <div
                key={insurer.name}
                className="card-editorial glass-card-dark hover:bg-white/[0.12] hover:border-[#FF4D57]/60 p-2.5 sm:p-3 rounded-[9px] flex flex-col items-center text-center gap-2 sm:flex-row sm:items-center sm:text-left sm:gap-2.5"
              >
                <div className="w-16 sm:w-14 h-9 shrink-0 rounded-[6px] bg-white px-1 py-0.5 flex items-center justify-center overflow-hidden shadow-sm">
                  <InsuranceLogo name={insurer.name} className="w-full h-full" />
                </div>
                <div className="min-w-0 w-full">
                  <p className="text-[12px] sm:text-[13px] font-semibold text-white leading-snug break-words">
                    {displayName}
                  </p>
                  <p className="text-[10.5px] text-white/70 leading-snug mt-0.5 break-words">
                    {displayCategory}
                  </p>
                </div>
              </div>
            );
          })}
        </Reveal>

        {/* 3-Step Workflow Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-6 border-t border-white/15">
          {INSURANCE_ADVANTAGES.map((adv) => {
            const enAdv = isEn ? INSURANCE_ADVANTAGES_EN[adv.number] : undefined;
            return (
              <div key={adv.number} className="flex items-start gap-4">
                <span className="font-display text-3xl font-semibold text-[#FF4D57] tabular-nums shrink-0 leading-none">
                  {adv.number}.
                </span>
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {enAdv?.title || adv.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                    {enAdv?.description || adv.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
