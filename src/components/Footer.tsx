import { BRAND_ASSETS, CONTACT_INFO, buildWhatsAppUrl } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { SafeImage } from './SafeImage';

export function Footer() {
  const { lang } = useLanguage();
  const { navigate } = useRouter();
  const isEn = lang === 'en';

  return (
    <footer className="relative bg-white px-3 sm:px-6 pt-3 pb-4 sm:pb-6">
      <div className="relative max-w-7xl mx-auto rounded-[22px] overflow-hidden bg-[#09090D] shadow-[0_22px_50px_-24px_rgba(13,13,16,0.55)]">
        {/* Ambient glow orbs behind the dark frosted glass surface */}
        <div
          className="pointer-events-none absolute -top-20 left-[10%] w-80 h-56 rounded-full bg-[#E30613]/32 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-[12%] w-72 h-52 rounded-full bg-[#C8A24A]/26 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#E30613]/90 to-transparent z-20"
          aria-hidden="true"
        />

        {/* Rounded dark frosted glass container */}
        <div className="relative z-10 glass-footer-dark rounded-[22px] text-white">
          <div className="px-5 sm:px-8 py-7">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Logo + Slogan */}
              <div className="flex items-center gap-4">
                <span className="relative inline-block shrink-0 leading-none">
                  <SafeImage
                    src={BRAND_ASSETS.logo}
                    alt="Cristalys Optic"
                    className="h-8 w-auto object-contain brightness-0 invert block"
                    fallbackTitle="Cristalys Optic"
                  />
                  <span
                    className="pointer-events-none absolute left-[49.2%] top-[38.6%] -translate-x-1/2 -translate-y-1/2 w-[3.5px] h-[3.5px] rounded-full bg-[#09090D]"
                    aria-hidden="true"
                  />
                </span>
                <span className="hidden sm:inline h-5 w-px bg-white/20" aria-hidden="true" />
                <p className="hidden sm:block text-xs text-white/75 italic">
                  {isEn ? 'Your vision, our priority' : CONTACT_INFO.slogan}
                </p>
              </div>

              {/* Concise Single-Line Links */}
              <nav
                className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-white/85"
                aria-label={isEn ? 'Footer links' : 'Liens de pied de page'}
              >
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/');
                  }}
                  className="hover:text-[#FF5E67] transition-colors"
                >
                  {isEn ? 'Home' : 'Accueil'}
                </a>
                <a
                  href="/collections"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/collections');
                  }}
                  className="hover:text-[#FF5E67] transition-colors"
                >
                  Collections
                </a>
                <a
                  href="/catalogue"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/catalogue');
                  }}
                  className="hover:text-[#FF5E67] transition-colors"
                >
                  {isEn ? 'Catalog' : 'Catalogue'}
                </a>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services');
                  }}
                  className="hover:text-[#FF5E67] transition-colors"
                >
                  Services
                </a>
                <a
                  href="/assurances"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/assurances');
                  }}
                  className="hover:text-[#FF5E67] transition-colors"
                >
                  {isEn ? 'Insurance' : 'Assurances'}
                </a>
                <a
                  href="/agences"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/agences');
                  }}
                  className="hover:text-[#FF5E67] transition-colors"
                >
                  {isEn ? '04 Agencies' : '04 Agences'}
                </a>
                <a href="#rendez-vous" className="hover:text-[#FF5E67] transition-colors">
                  {isEn ? 'Book Now' : 'Prendre RDV'}
                </a>
              </nav>

              {/* Compact Frosted Glass Social Icons */}
              <div className="flex items-center gap-2.5">
                <a
                  href={CONTACT_INFO.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Cristalys Optic"
                  className="w-8.5 h-8.5 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/20 hover:border-[#E30613] hover:bg-[#E30613] flex items-center justify-center transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 22v-8.5h2.9l.4-3.3h-3.3V8.1c0-1 .3-1.6 1.7-1.6h1.8V3.5c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.3H7v3.3h3V22h3.5Z" />
                  </svg>
                </a>
                <a
                  href={CONTACT_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Cristalys Optic"
                  className="w-8.5 h-8.5 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/20 hover:border-[#E30613] hover:bg-[#E30613] flex items-center justify-center transition-colors"
                >
                  <svg
                    className="w-3.5 h-3.5 stroke-current fill-none"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" className="fill-current stroke-none" />
                  </svg>
                </a>
                <a
                  href={CONTACT_INFO.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok Cristalys Optic"
                  className="w-8.5 h-8.5 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/20 hover:border-[#E30613] hover:bg-[#E30613] flex items-center justify-center transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.5 6.8a4.7 4.7 0 0 1-3.1-1.2A4.8 4.8 0 0 1 15 2.4V2h-3.2v13.2a2.6 2.6 0 1 1-1.8-2.5V9.4a5.8 5.8 0 1 0 5 5.8V8.5a7.8 7.8 0 0 0 4.5 1.4V6.8Z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/14 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/65">
              <p>© 2026 Cristalys Optic — Douala &amp; Yaoundé, {isEn ? 'Cameroon' : 'Cameroun'}.</p>
              <p className="text-center text-[10px] text-white/35">
                {isEn ? 'Built & SEO by ' : 'Réalisation & SEO par '}
                <a
                  href="https://yannmbatchou.site/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/45 hover:text-white/80 transition-colors"
                >
                  Yann Mbatchou
                </a>
              </p>
              <p className="tabular-nums flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
                <a
                  href={buildWhatsAppUrl(
                    CONTACT_INFO.mainWhatsAppDigits,
                    isEn
                      ? 'Hello Cristalys Optic, I would like information.'
                      : 'Bonjour Cristalys Optic, je souhaite obtenir des renseignements.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF5E67] transition-colors"
                >
                  +237 6 77 69 23 73
                </a>
                <span aria-hidden="true">/</span>
                <a
                  href={buildWhatsAppUrl(
                    CONTACT_INFO.secondaryWhatsAppDigits,
                    isEn
                      ? 'Hello Cristalys Optic, I would like information.'
                      : 'Bonjour Cristalys Optic, je souhaite obtenir des renseignements.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF5E67] transition-colors"
                >
                  +237 6 59 08 52 75
                </a>
                <span className="text-white/45">(WhatsApp)</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
