import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface InsuranceLogoProps {
  name: string;
  className?: string;
}

interface RealLogoConfig {
  src: string;
  alt: string;
  imgClass?: string;
}

function getRealLogo(name: string): RealLogoConfig | null {
  const key = name.trim().toLowerCase();

  if (key.includes('axa')) {
    return { src: '/assets/logos/axa.svg', alt: 'Logo officiel AXA Cameroun', imgClass: 'p-0.5' };
  }
  if (key.includes('activa')) {
    return { src: '/assets/logos/activa.png', alt: 'Logo officiel Activa Assurances', imgClass: 'p-0.5' };
  }
  if (key.includes('sanlam')) {
    return { src: '/assets/logos/sanlam.svg', alt: 'Logo officiel Sanlam (SanlamAllianz)', imgClass: 'p-1' };
  }
  if (key.includes('allianz')) {
    return { src: '/assets/logos/allianz.svg', alt: 'Logo officiel Allianz Cameroun', imgClass: 'p-1' };
  }
  if (key.includes('ascoma')) {
    return { src: '/assets/logos/ascoma.png', alt: 'Logo officiel Ascoma Cameroun', imgClass: 'p-0.5' };
  }
  if (key.includes('wtw') || key.includes('gras savoye')) {
    return { src: '/assets/logos/wtw.png', alt: 'Logo officiel WTW / Gras Savoye', imgClass: 'p-0.5' };
  }
  if (key.includes('chanas')) {
    return { src: '/assets/logos/chanas.jpg', alt: 'Logo officiel Chanas Assurances S.A.', imgClass: 'p-0.5' };
  }
  if (key.includes('pro assur')) {
    return {
      src: '/assets/logos/proassur-wafa.gif',
      alt: 'Logo officiel Wafa Assurance (Pro Assur S.A.)',
      imgClass: 'p-0.5',
    };
  }
  if (key.includes('zenithe')) {
    return { src: '/assets/logos/zenithe.svg', alt: 'Logo officiel Zenithe Insurance', imgClass: 'p-0.5' };
  }
  if (key.includes('area')) {
    return { src: '/assets/logos/area.png', alt: 'Logo officiel Area Assurances', imgClass: 'p-0.5' };
  }
  if (key.includes('saar')) {
    return { src: '/assets/logos/saar.png', alt: 'Logo officiel SAAR Assurances Cameroun', imgClass: 'p-0.5' };
  }

  return null;
}

/**
 * Displays the authentic official corporate logo image for each insurance
 * partner accepted by Cristalys Optic. Only the generic B2B "Mutuelles &
 * Entreprises" category uses a neutral building icon.
 */
export function InsuranceLogo({ name, className = 'w-full h-full' }: InsuranceLogoProps) {
  const [failed, setFailed] = useState(false);
  const logo = getRealLogo(name);

  if (logo && !failed) {
    return (
      <img
        src={logo.src}
        alt={logo.alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`${className} object-contain ${logo.imgClass ?? ''}`}
      />
    );
  }

  return (
    <div
      className={`${className} flex flex-col items-center justify-center bg-[#F4F4F7] text-[#18181D] rounded-[4px]`}
      aria-label={name}
    >
      <Building2 className="w-4 h-4 text-[#E30613]" />
      <span className="text-[7px] font-bold uppercase tracking-wider mt-0.5 text-[#33333B]">
        B2B
      </span>
    </div>
  );
}
