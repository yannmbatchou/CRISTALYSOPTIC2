import { useState } from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { SERVICE_TABS, CONTACT_INFO, buildWhatsAppUrl } from '../data/siteData';
import { SERVICE_TABS_EN } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

export function ServicesSection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [activeTabId, setActiveTabId] = useState(SERVICE_TABS[0].id);
  const activeService = SERVICE_TABS.find((s) => s.id === activeTabId) || SERVICE_TABS[0];
  const enService = isEn ? SERVICE_TABS_EN[activeService.id] : undefined;

  return (
    <section id="services" className="bg-white py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#E30613] uppercase mb-3">
              {isEn ? 'Our services & expertise' : 'Nos services & savoir-faire'}
            </p>
            <h2 className="font-display text-[clamp(2.2rem,3.8vw,3.5rem)] font-semibold leading-[1.06] text-[#0E0E11] text-balance">
              {isEn
                ? 'Complete care for your vision'
                : 'Une prise en charge complète de votre vue'}
            </h2>
          </div>

          <a
            href="#rendez-vous"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#E30613] hover:text-[#0E0E11] transition-colors whitespace-nowrap shrink-0"
          >
            <span>
              {isEn ? 'Book an in-booth appointment' : 'Prendre rendez-vous en cabine'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </Reveal>

        {/* Interactive Service Tabs */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#E4E4E9] mb-10"
          role="tablist"
          aria-label={
            isEn ? 'Choose a Cristalys Optic service' : 'Choisir un service Cristalys Optic'
          }
        >
          {SERVICE_TABS.map((service) => {
            const isActive = service.id === activeTabId;
            const shortLabel = isEn
              ? SERVICE_TABS_EN[service.id]?.shortLabel || service.shortLabel
              : service.shortLabel;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTabId(service.id)}
                className={`text-left px-4 sm:px-6 py-5 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E30613] ${
                  isActive
                    ? 'border-[#E30613] bg-[#F6F6F8] text-[#0E0E11]'
                    : 'border-transparent bg-white text-[#6C6C76] hover:text-[#0E0E11] hover:bg-[#FAFAFB]'
                }`}
              >
                <span
                  className={`block font-display text-xl font-semibold tabular-nums ${
                    isActive ? 'text-[#E30613]' : 'text-[#9A9AA3]'
                  }`}
                >
                  {service.number}.
                </span>
                <span className="mt-1 block text-sm sm:text-[15px] font-semibold leading-snug">
                  {shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Service Panel */}
        <div key={activeService.id} className="panel-transition grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full rounded-[10px] border border-[#E4E4E9] p-2.5 bg-white">
              <div className="aspect-[16/11] lg:aspect-auto lg:h-full min-h-[300px] w-full rounded-[7px] overflow-hidden bg-[#F2F2F4]">
                <SafeImage
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  fallbackTitle={enService?.title || activeService.title}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#6C6C76] tracking-wide">
              {enService?.subtitle || activeService.subtitle}
            </p>
            <h3 className="mt-2 font-display text-3xl sm:text-[38px] font-semibold leading-[1.1] text-[#0E0E11] text-balance">
              {enService?.title || activeService.title}
            </h3>
            <p className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#44444C]">
              {enService?.summary || activeService.summary}
            </p>

            <ul className="mt-6 space-y-3.5 border-t border-[#EFEFF2] pt-6">
              {(enService?.points || activeService.points).map((point) => (
                <li
                  key={point}
                  className="text-[15px] leading-[1.6] text-[#36363D] pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-1.5 before:h-1.5 before:bg-[#E30613]"
                >
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl(
                  CONTACT_INFO.mainWhatsAppDigits,
                  enService?.whatsappMessage || activeService.whatsappMessage
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#E30613] hover:bg-[#B8040E] rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{enService?.ctaLabel || activeService.ctaLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
