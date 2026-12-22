interface BrandLogoProps {
  name: string;
  className?: string;
}

/**
 * Custom crisp SVG brand logotypes for every eyewear & lens brand cited across Cristalys Optic.
 */
export function BrandLogo({ name, className = 'h-10 w-auto' }: BrandLogoProps) {
  const key = name.trim().toLowerCase();

  if (key.includes('kanza')) {
    return (
      <svg viewBox="0 0 180 48" className={className} role="img" aria-label="Kanza Eyewear">
        <path
          d="M12 20c4-6 14-6 18 0m6 0c4-6 14-6 18 0M30 20h6"
          fill="none"
          stroke="#7A1626"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <text
          x="64"
          y="26"
          fill="#0D0D10"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontWeight="700"
          fontSize="24"
          letterSpacing="2.5"
        >
          KANZA
        </text>
        <text
          x="65"
          y="39"
          fill="#7A1626"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
          fontSize="7.8"
          letterSpacing="4.2"
        >
          EYEWEAR
        </text>
      </svg>
    );
  }

  if (key.includes('gino')) {
    return (
      <svg viewBox="0 0 190 48" className={className} role="img" aria-label="Gino Vega">
        <circle cx="24" cy="24" r="13" fill="none" stroke="#1E6B3A" strokeWidth="1.8" />
        <path
          d="M20 27c1.5-6 6-9 10-8.5-.5 5-4 9-10 8.5Z"
          fill="#1E6B3A"
        />
        <text
          x="48"
          y="27"
          fill="#1E6B3A"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontWeight="700"
          fontSize="22"
          letterSpacing="1.6"
        >
          GINO VEGA
        </text>
        <text
          x="49"
          y="38"
          fill="#4A6B55"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="500"
          fontSize="7.2"
          letterSpacing="1.8"
        >
          ECO ACETATE
        </text>
      </svg>
    );
  }

  if (key.includes('rosalba')) {
    return (
      <svg viewBox="0 0 180 48" className={className} role="img" aria-label="RosalBa">
        <text
          x="90"
          y="30"
          textAnchor="middle"
          fill="#0D0D10"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontWeight="700"
          fontStyle="italic"
          fontSize="30"
          letterSpacing="1"
        >
          Rosal<tspan fill="#E30613" fontStyle="normal">Ba</tspan>
        </text>
        <line x1="48" y1="36" x2="132" y2="36" stroke="#C9A34E" strokeWidth="1.2" />
      </svg>
    );
  }

  if (key.includes('hugo')) {
    return (
      <svg viewBox="0 0 160 48" className={className} role="img" aria-label="Hugo">
        <rect x="26" y="10" width="108" height="28" fill="#0D0D10" />
        <text
          x="80"
          y="31"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize="20"
          letterSpacing="6"
        >
          HUGO
        </text>
        <rect x="26" y="38" width="108" height="2.5" fill="#E30613" />
      </svg>
    );
  }

  if (key.includes('moloka')) {
    return (
      <svg viewBox="0 0 180 48" className={className} role="img" aria-label="Moloka">
        <circle cx="24" cy="24" r="10" fill="none" stroke="#E30613" strokeWidth="2.4" />
        <circle cx="24" cy="24" r="3.5" fill="#0D0D10" />
        <text
          x="44"
          y="30"
          fill="#0D0D10"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize="21"
          letterSpacing="2.4"
        >
          MOLOKA
        </text>
      </svg>
    );
  }

  if (key.includes('epoka')) {
    return (
      <svg viewBox="0 0 170 48" className={className} role="img" aria-label="Epoka">
        <rect
          x="18"
          y="10"
          width="134"
          height="28"
          fill="none"
          stroke="#4A2E1A"
          strokeWidth="2"
        />
        <text
          x="85"
          y="30"
          textAnchor="middle"
          fill="#4A2E1A"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontWeight="700"
          fontSize="21"
          letterSpacing="5"
        >
          EPOKA
        </text>
      </svg>
    );
  }

  if (key.includes('color')) {
    return (
      <svg viewBox="0 0 180 48" className={className} role="img" aria-label="H Colors">
        <rect x="16" y="12" width="24" height="24" fill="#E30613" />
        <text
          x="28"
          y="30"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize="16"
        >
          H
        </text>
        <text
          x="48"
          y="31"
          fill="#0D0D10"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize="21"
          letterSpacing="1.8"
        >
          COLORS
        </text>
      </svg>
    );
  }

  if (key.includes('essilor')) {
    return (
      <svg viewBox="0 0 180 48" className={className} role="img" aria-label="Essilor">
        <ellipse cx="32" cy="24" rx="19" ry="12" fill="none" stroke="#0055A4" strokeWidth="2.6" />
        <circle cx="32" cy="24" r="6" fill="#0055A4" />
        <circle cx="34.5" cy="21.8" r="2" fill="#FFFFFF" />
        <text
          x="60"
          y="31"
          fill="#0055A4"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="700"
          fontSize="24"
          letterSpacing="0.5"
        >
          essilor
        </text>
      </svg>
    );
  }

  return (
    <span className="font-display text-2xl font-bold text-[#0D0D10]">{name}</span>
  );
}
