import { CalendarCheck } from 'lucide-react';
import { CONTACT_INFO, buildWhatsAppUrl } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

/**
 * Two clearly SEPARATE floating controls pinned to the bottom-right corner (z-50):
 * 1) Standalone "Prendre RDV / Book Now" button stacked above.
 * 2) Standalone circular WhatsApp LOGO-ONLY button (no text merged inside).
 */
export function FloatingWhatsApp() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const href = buildWhatsAppUrl(
    CONTACT_INFO.mainWhatsAppDigits,
    isEn
      ? 'Hello Cristalys Optic, I would like information or to book an appointment.'
      : 'Bonjour Cristalys Optic, je souhaite obtenir des renseignements ou prendre rendez-vous.'
  );

  return (
    <div className="fixed bottom-6 right-5 sm:right-6 z-50 flex flex-col items-end gap-3">
      {/* Separate standalone Prendre RDV button */}
      <a
        href="#rendez-vous"
        aria-label={isEn ? 'Book appointment' : 'Prendre rendez-vous'}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#E30613] hover:bg-[#B8040E] text-white text-xs font-bold tracking-wide border border-white/80 shadow-[0_10px_24px_-6px_rgba(227,6,19,0.65)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]"
      >
        <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
        <span>{isEn ? 'Book Now' : 'Prendre RDV'}</span>
      </a>

      {/* Separate standalone WhatsApp LOGO-ONLY floating button */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          isEn ? 'Contact Cristalys Optic on WhatsApp' : 'Contacter Cristalys Optic sur WhatsApp'
        }
        title={
          isEn ? 'Contact Cristalys Optic on WhatsApp' : 'Contacter Cristalys Optic sur WhatsApp'
        }
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1FB858] border-2 border-white shadow-[0_12px_28px_-4px_rgba(37,211,102,0.75)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
      >
        <span
          className="whatsapp-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
          aria-hidden="true"
        />
        <svg
          viewBox="0 0 32 32"
          className="relative z-10 w-8 h-8"
          fill="none"
          aria-hidden="true"
        >
          <path
            fill="#FFFFFF"
            d="M16 3.2C8.96 3.2 3.2 8.85 3.2 15.82c0 2.23.59 4.41 1.71 6.32L3.2 28.8l6.85-1.78a13.06 13.06 0 0 0 5.95 1.44h.01c7.03 0 12.79-5.66 12.79-12.64 0-3.38-1.33-6.55-3.75-8.94A12.82 12.82 0 0 0 16 3.2Z"
          />
          <path
            fill="#25D366"
            d="M16 5.4c5.87 0 10.64 4.68 10.64 10.42 0 5.75-4.77 10.43-10.63 10.43h-.01a10.8 10.8 0 0 1-5.43-1.46l-.39-.23-4.06 1.06 1.08-3.9-.25-.4a10.22 10.22 0 0 1-1.6-5.5C5.35 10.08 10.13 5.4 16 5.4Z"
          />
          <path
            fill="#FFFFFF"
            d="M21.48 18.92c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.95 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.11 3.21 5.11 4.5.72.31 1.27.49 1.71.63.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"
          />
        </svg>
      </a>
    </div>
  );
}
