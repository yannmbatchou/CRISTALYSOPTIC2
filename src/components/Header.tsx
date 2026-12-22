import { useState, useEffect } from 'react';
import { Menu, X, Tag, ArrowRight } from 'lucide-react';
import { BRAND_ASSETS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { type PageRoute } from '../data/seoPages';
import { SafeImage } from './SafeImage';
import { MinimalStar } from './SubtleChristmasOverlay';
import { SantaHat } from './WavingSanta';

const NAV_LINKS: { href: PageRoute; fr: string; en: string }[] = [
  { href: '/', fr: 'Accueil', en: 'Home' },
  { href: '/collections', fr: 'Collections', en: 'Collections' },
  { href: '/catalogue', fr: 'Catalogue', en: 'Catalog' },
  { href: '/services', fr: 'Services', en: 'Services' },
  { href: '/assurances', fr: 'Assurances', en: 'Insurance' },
  { href: '/agences', fr: 'Agences', en: 'Agencies' },
];

export function Header() {
  const { lang, setLang } = useLanguage();
  const { route, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isEn = lang === 'en';

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Compact Centered Black Friday Top Announcement Bar */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#09090C] via-[#26070B] to-[#09090C] text-white border-b border-[#E30613]/60 shadow-[0_4px_14px_-8px_rgba(227,6,19,0.55)]">
        <span
          className="bf-sheen pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-transparent via-white/16 to-transparent"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C8A24A]/65 to-transparent"
          aria-hidden="true"
        />

        <a
          href="/catalogue"
          onClick={(e) => {
            e.preventDefault();
            navigate('/catalogue');
          }}
          className="relative z-10 max-w-6xl mx-auto min-h-[24px] py-0.5 px-3 sm:px-6 flex items-center justify-center gap-2 text-center"
        >
          <MinimalStar className="hidden sm:block w-2.5 h-2.5 text-[#C8A24A] shrink-0" />
          <span className="inline-flex items-center gap-1 bg-[#E30613] text-white font-extrabold uppercase tracking-[0.09em] px-1.5 py-[1px] rounded-[3px] text-[8.5px] sm:text-[9px] leading-tight shrink-0">
            <Tag className="w-2 h-2 shrink-0" />
            <span>Black Friday</span>
          </span>
          <span className="text-[10px] sm:text-[11px] leading-tight font-medium tracking-wide text-white/95">
            {isEn ? (
              <>
                <strong className="text-[#F6D57A] font-extrabold tabular-nums">50% OFF</strong> all
                frames!
              </>
            ) : (
              <>
                Remise de{' '}
                <strong className="text-[#F6D57A] font-extrabold tabular-nums">-50 %</strong> sur
                toutes les montures !
              </>
            )}
          </span>
          <MinimalStar className="hidden sm:block w-2.5 h-2.5 text-[#C8A24A] shrink-0" />
        </a>
      </div>

      {/* Compact Floating Frosted Glass Navigation Bar */}
      <div
        className={`w-full transition-all duration-200 px-3 sm:px-6 ${
          scrolled ? 'py-1.5 bg-white/30 backdrop-blur-xs' : 'py-2 bg-white/55 backdrop-blur-xs'
        }`}
      >
        <div className="glass-nav max-w-6xl mx-auto rounded-[16px] px-3.5 sm:px-5 h-[52px] flex items-center justify-between gap-2.5 sm:gap-4">
          {/* Official Logo with Festive Santa Hat perched on the right end of the red arch */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="relative inline-flex items-center shrink-0 pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E30613]"
            aria-label={isEn ? 'Cristalys Optic — Home' : 'Cristalys Optic — Accueil'}
          >
            <SafeImage
              src={BRAND_ASSETS.logo}
              alt="Cristalys Optic"
              className="h-7 sm:h-8 w-auto object-contain"
              loading="eager"
              fallbackTitle="Cristalys Optic"
            />
            <SantaHat className="pointer-events-none absolute -top-[7px] right-[12%] sm:right-[11%] w-[21px] h-[17px] rotate-[18deg] drop-shadow-[0_1px_3px_rgba(0,0,0,0.3)] z-10" />
          </a>

          {/* Compact Centered Links inside Subtle Glass Track */}
          <nav
            className="hidden lg:flex items-center gap-0.5 bg-white/60 backdrop-blur-md border border-[#E2E2EC]/80 rounded-[12px] p-0.5"
            aria-label={isEn ? 'Main navigation' : 'Navigation principale'}
          >
            {NAV_LINKS.map((link) => {
              const active = route === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(link.href);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3 py-1 rounded-[9px] text-[12.5px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#E30613] bg-white shadow-[0_3px_10px_-6px_rgba(13,13,16,0.2)]'
                      : 'text-[#1E1E24] hover:text-[#E30613] hover:bg-white hover:shadow-[0_3px_10px_-6px_rgba(13,13,16,0.2)]'
                  }`}
                >
                  {isEn ? link.en : link.fr}
                </a>
              );
            })}
          </nav>

          {/* Language Switcher + Primary CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="inline-flex items-center bg-white/70 backdrop-blur-md border border-[#DCDCE6] rounded-[9px] p-0.5"
              role="group"
              aria-label={isEn ? 'Language switcher' : 'Sélecteur de langue'}
            >
              <button
                type="button"
                onClick={() => setLang('fr')}
                aria-pressed={lang === 'fr'}
                className={`px-2 py-1 text-[10.5px] font-bold leading-none rounded-[6px] transition-colors ${
                  lang === 'fr'
                    ? 'bg-[#0D0D10] text-white'
                    : 'text-[#4A4A52] hover:text-[#E30613]'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 py-1 text-[10.5px] font-bold leading-none rounded-[6px] transition-colors ${
                  lang === 'en'
                    ? 'bg-[#E30613] text-white'
                    : 'text-[#4A4A52] hover:text-[#E30613]'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#rendez-vous"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 text-[12.5px] font-bold text-white bg-[#E30613] hover:bg-[#B8040E] rounded-[10px] transition-colors whitespace-nowrap shrink-0 shadow-[0_6px_16px_-6px_rgba(227,6,19,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]"
            >
              <span>{isEn ? 'Book Now' : 'Prendre RDV'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-8.5 h-8.5 rounded-[10px] border border-[#E2E2EA] bg-white/90 text-[#0D0D10] hover:text-[#E30613] transition-colors"
              aria-label={
                mobileOpen
                  ? isEn
                    ? 'Close menu'
                    : 'Fermer le menu'
                  : isEn
                    ? 'Open menu'
                    : 'Ouvrir le menu'
              }
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Compact Glass Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden px-3 sm:px-6 pb-2.5">
          <div className="glass-card-light rounded-[14px] px-4 py-3.5">
            <nav
              className="flex flex-col gap-0.5"
              aria-label={isEn ? 'Mobile navigation' : 'Navigation mobile'}
            >
              {NAV_LINKS.map((link) => {
                const active = route === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileOpen(false);
                      navigate(link.href);
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`py-2 px-3 rounded-[9px] text-sm font-semibold transition-colors ${
                      active
                        ? 'text-[#E30613] bg-[#FFF5F5]'
                        : 'text-[#0D0D10] hover:text-[#E30613] hover:bg-[#F5F5F8]'
                    }`}
                  >
                    {isEn ? link.en : link.fr}
                  </a>
                );
              })}
              <a
                href="#rendez-vous"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-[#E30613] hover:bg-[#B8040E] rounded-[10px] transition-colors"
              >
                <span>{isEn ? 'Book on WhatsApp' : 'Prendre RDV sur WhatsApp'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
