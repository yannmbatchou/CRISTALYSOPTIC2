import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { AGENCIES } from '../data/siteData';
import { AGENCY_HOURS_EN } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';
import { Reveal, type RevealDelay } from './Reveal';

export function AgenciesSection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  return (
    <section id="agences" className="bg-[#FAFAFC] ambient-soft border-y border-[#E6E6EC] py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#E30613] uppercase mb-1.5">
            {isEn ? 'Our optical agencies & locations' : 'Nos agences optiques & localisation'}
          </p>
          <h2 className="font-display text-[clamp(2rem,3.3vw,2.9rem)] font-semibold leading-[1.06] text-[#0D0D10]">
            {isEn
              ? 'Cristalys Optic has 04 optical agencies.'
              : "Cristalys Optic, c'est 04 agences optiques."}
          </h2>
          <p className="mt-2 text-sm text-[#4A4A52]">
            {isEn
              ? 'Click any storefront to open its exact location in Google Maps.'
              : 'Cliquez sur une façade pour ouvrir sa localisation exacte dans Google Maps.'}
          </p>
        </Reveal>

        {/* All 4 retouched facades on ONE single horizontal line on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {AGENCIES.map((agency, idx) => (
            <Reveal key={agency.id} delay={((idx + 1) as RevealDelay)} className="flex">
            <article
              className="card-editorial group glass-card-light rounded-[10px] hover:border-[#E30613] flex flex-col w-full overflow-hidden"
            >
              {/* Signature Frame Header */}
              <div className="bg-[#0D0D10] text-white px-3 py-1.5 flex items-center justify-between gap-2 border-b-2 border-[#E30613]">
                <span className="font-display text-[13px] font-bold tracking-[0.06em] truncate">
                  Cristalys Optic <span className="text-[#FF4D57]">·</span> {agency.city}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#E30613] shrink-0" aria-hidden="true" />
              </div>

              {/* Tightly Centered Facade-Only Storefront Photo */}
              <a
                href={agency.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={
                  isEn
                    ? `Open ${agency.title} on Google Maps`
                    : `Ouvrir ${agency.title} sur Google Maps`
                }
                aria-label={
                  isEn
                    ? `Open location of ${agency.title} on Google Maps`
                    : `Ouvrir la localisation de ${agency.title} sur Google Maps`
                }
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[#141418] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]"
              >
                <SafeImage
                  src={agency.image}
                  alt={agency.imageAlt}
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    agency.imageClassName || 'object-center'
                  }`}
                  fallbackTitle={agency.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-2.5 text-white">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#FF4D57]" />
                    <span>{isEn ? 'Open Maps' : 'Ouvrir Maps'}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </a>

              {/* Compact Location Details underneath */}
              <div className="p-3.5 flex-1 flex flex-col">
                <h3 className="font-display text-[20px] font-bold text-[#0D0D10] leading-tight">
                  {agency.title}
                </h3>

                <div className="mt-2 space-y-1.5 text-[12px] leading-snug text-[#4A4A52] flex-1">
                  <p className="flex items-start gap-1.5">
                    <Phone className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#E30613]" />
                    <span className="tabular-nums font-semibold text-[#0D0D10]">
                      {agency.phones}
                    </span>
                  </p>
                  <p className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#E30613]" />
                    <span>{agency.address}</span>
                  </p>
                  {agency.email && (
                    <p className="flex items-start gap-1.5">
                      <Mail className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#E30613]" />
                      <span className="break-all text-[11px]">{agency.email}</span>
                    </p>
                  )}
                </div>

                <div className="mt-2.5 pt-2 border-t border-[#ECECF1] flex items-center justify-between gap-2">
                  <span className="text-[10.5px] text-[#64646E] truncate">
                    {isEn ? AGENCY_HOURS_EN[agency.id] || agency.hours : agency.hours}
                  </span>
                  <a
                    href={agency.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#E30613] hover:text-[#0D0D10] whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>

        {/* Compact Signature Banner */}
        <div className="mt-5 rounded-[10px] bg-[#E30613] text-white px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium">
            <strong>Douala :</strong> Bonapriso · Bonamoussadi (Carrefour Market) · Bonanjo &nbsp;|&nbsp;{' '}
            <strong>Yaoundé :</strong> {isEn ? 'Nouvelle Route Bastos' : 'Nouvelle route Bastos'}
          </p>
          <a
            href="#rendez-vous"
            className="inline-flex items-center justify-center px-4 py-1.5 text-xs font-bold bg-white text-[#E30613] hover:bg-[#0D0D10] hover:text-white rounded-[2px] transition-colors whitespace-nowrap shrink-0"
          >
            {isEn ? 'Choose my agency' : 'Choisir mon agence'}
          </a>
        </div>

        {/* Local Presence & SEO Editorial Strip */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs leading-relaxed text-[#4A4A52]">
          <div className="glass-card-light rounded-[9px] p-4">
            <h3 className="font-display text-lg font-bold text-[#0D0D10] mb-1">
              {isEn ? 'Cameroon' : 'Cameroun'}
            </h3>
            <p>
              {isEn ? (
                <>
                  Since 2003, Cristalys Optic has been your trusted{' '}
                  <strong>optician in Cameroon</strong>, optical house and eye clinic for vision
                  exams, certified lenses and insurance care.
                </>
              ) : (
                <>
                  Depuis 2003, Cristalys Optic s’impose comme votre{' '}
                  <strong>opticien au Cameroun</strong>,{' '}
                  <strong>maison optique au Cameroun</strong> et{' '}
                  <strong>cabinet optique au Cameroun</strong> de référence.
                </>
              )}
            </p>
          </div>

          <div className="glass-card-light rounded-[9px] p-4">
            <h3 className="font-display text-lg font-bold text-[#0D0D10] mb-1">Douala</h3>
            <p>
              {isEn ? (
                <>
                  Visit our <strong>optician in Douala</strong> across Bonapriso, Bonamoussadi
                  (Carrefour Market) and Bonanjo — open Monday to Saturday.
                </>
              ) : (
                <>
                  Retrouvez votre <strong>opticien à Douala</strong>,{' '}
                  <strong>maison optique à Douala</strong> et{' '}
                  <strong>cabinet optique à Douala</strong> à Bonapriso, Bonamoussadi et Bonanjo
                  (lundi–samedi).
                </>
              )}
            </p>
          </div>

          <div className="glass-card-light rounded-[9px] p-4">
            <h3 className="font-display text-lg font-bold text-[#0D0D10] mb-1">Yaoundé</h3>
            <p>
              {isEn ? (
                <>
                  Our <strong>optician in Yaoundé</strong> on Nouvelle Route Bastos welcomes you for
                  eye exams, eyewear fittings and fast WhatsApp appointments.
                </>
              ) : (
                <>
                  Consultez votre <strong>opticien à Yaoundé</strong>,{' '}
                  <strong>maison optique à Yaoundé</strong> et{' '}
                  <strong>cabinet optique à Yaoundé</strong> sur la Nouvelle route Bastos
                  (lundi–samedi).
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
