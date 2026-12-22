import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface SantaHatProps {
  className?: string;
}

/**
 * Compact festive Santa hat perched gracefully on the Cristalys Optic logo.
 */
export function SantaHat({ className = '' }: SantaHatProps) {
  return (
    <svg
      viewBox="0 0 64 52"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      {/* Curved red felt cone */}
      <path
        d="M11 33C13 18 25 6 41 6C48 6 52 11 54 19C49 16 44 15 41 18C38 21 41 28 43 33H11Z"
        fill="#E30613"
      />
      {/* Subtle velvet shadow */}
      <path
        d="M15 33C17 20 26 10 38 8C33 13 30 22 31 33H15Z"
        fill="#B8040E"
        opacity="0.35"
      />
      {/* Crisp highlight */}
      <path
        d="M23 18C27 12 33 9 39 9"
        stroke="#FF6B73"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Soft white fluffy brim */}
      <rect x="7" y="30" width="39" height="10" rx="5" fill="#FFFFFF" stroke="#E4E4EA" strokeWidth="1" />
      <circle cx="13" cy="35" r="4.5" fill="#FFFFFF" />
      <circle cx="23" cy="34.5" r="4.8" fill="#FFFFFF" />
      <circle cx="33" cy="35" r="4.6" fill="#FFFFFF" />
      <circle cx="42" cy="35" r="4.4" fill="#FFFFFF" />
      {/* Round white pom-pom */}
      <circle cx="55" cy="21" r="6" fill="#FFFFFF" stroke="#E4E4EA" strokeWidth="1" />
      <circle cx="53.5" cy="19.5" r="1.5" fill="#F4F4F7" />
    </svg>
  );
}

interface WavingSantaProps {
  triggerKey: number;
}

const GREETINGS_FR = [
  'Ho Ho Ho ! Joyeuses Fêtes !',
  'Bienvenue chez Cristalys Optic !',
  'Belles Fêtes & Bonne Vue !',
];

const GREETINGS_EN = [
  'Ho Ho Ho! Happy Holidays!',
  'Welcome to Cristalys Optic!',
  'Season’s Greetings & Clear Vision!',
];

/**
 * Animated waving Santa Claus that pops in smoothly from bottom-left on page
 * or navigation link clicks, waves politely, and exits after ~3 seconds.
 */
export function WavingSanta({ triggerKey }: WavingSantaProps) {
  const { lang } = useLanguage();
  const [visibleKey, setVisibleKey] = useState<number>(0);

  useEffect(() => {
    if (triggerKey === 0) return;
    setVisibleKey(triggerKey);
    const timer = window.setTimeout(() => {
      setVisibleKey((current) => (current === triggerKey ? 0 : current));
    }, 3050);
    return () => window.clearTimeout(timer);
  }, [triggerKey]);

  if (visibleKey === 0) return null;

  const list = lang === 'en' ? GREETINGS_EN : GREETINGS_FR;
  const greeting = list[visibleKey % list.length];

  return (
    <div
      key={visibleKey}
      className="fixed bottom-0 left-3 sm:left-6 z-50 pointer-events-none select-none flex flex-col items-start santa-pop"
      aria-hidden="true"
    >
      {/* Speech Bubble */}
      <div className="santa-bubble mb-1.5 ml-10 relative bg-white/95 backdrop-blur-md border border-[#E30613]/25 text-[#0D0D10] text-xs font-bold px-3.5 py-2 rounded-[12px] shadow-[0_12px_28px_-10px_rgba(13,13,16,0.35)] whitespace-nowrap">
        <span className="text-[#E30613] mr-1">✦</span>
        {greeting}
        <span
          className="absolute -bottom-1.5 left-4 w-3 h-3 bg-white border-r border-b border-[#E30613]/25 rotate-45"
          aria-hidden="true"
        />
      </div>

      {/* Stylized Vector Waving Santa */}
      <svg
        viewBox="0 0 132 132"
        className="w-28 h-28 sm:w-32 sm:h-32 drop-shadow-[0_12px_22px_rgba(0,0,0,0.28)]"
        fill="none"
      >
        {/* Left arm resting */}
        <path
          d="M36 90C24 94 20 105 22 118"
          stroke="#B8040E"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <circle cx="22" cy="118" r="8" fill="#1F1F24" />

        {/* Waving Right Arm */}
        <g className="santa-wave-arm">
          <path
            d="M86 84C98 76 105 64 109 50"
            stroke="#E30613"
            strokeWidth="15"
            strokeLinecap="round"
          />
          {/* White fur cuff */}
          <rect
            x="99"
            y="45"
            width="19"
            height="9"
            rx="4.5"
            transform="rotate(14 99 45)"
            fill="#FFFFFF"
          />
          {/* Gloved waving hand */}
          <circle cx="111" cy="41" r="8.5" fill="#1F1F24" />
          <ellipse cx="104" cy="39" rx="3.5" ry="5" transform="rotate(-24 104 39)" fill="#1F1F24" />
        </g>

        {/* Coat body */}
        <path
          d="M28 132C28 96 42 82 62 82C82 82 96 96 96 132H28Z"
          fill="#E30613"
        />
        {/* White coat trim */}
        <rect x="56" y="84" width="12" height="48" fill="#FFFFFF" />
        {/* Black belt */}
        <rect x="28" y="109" width="68" height="10" rx="2" fill="#19191E" />
        {/* Gold belt buckle */}
        <rect x="53" y="107" width="18" height="14" rx="3" fill="#C8A24A" stroke="#F6E2A1" strokeWidth="1.5" />
        <rect x="58" y="111" width="8" height="6" rx="1" fill="#19191E" />

        {/* Face */}
        <circle cx="62" cy="56" r="22" fill="#C68663" />
        {/* Rosy cheeks */}
        <ellipse cx="48" cy="60" rx="4.5" ry="3" fill="#E30613" opacity="0.28" />
        <ellipse cx="76" cy="60" rx="4.5" ry="3" fill="#E30613" opacity="0.28" />
        {/* Friendly eyes */}
        <circle cx="54" cy="52" r="2.6" fill="#19191E" />
        <circle cx="70" cy="52" r="2.6" fill="#19191E" />
        <circle cx="54.8" cy="51" r="0.8" fill="#FFFFFF" />
        <circle cx="70.8" cy="51" r="0.8" fill="#FFFFFF" />
        {/* Stylish Cristalys optical glasses! */}
        <rect x="46" y="47" width="14" height="10" rx="3" stroke="#19191E" strokeWidth="2" fill="rgba(255,255,255,0.22)" />
        <rect x="64" y="47" width="14" height="10" rx="3" stroke="#19191E" strokeWidth="2" fill="rgba(255,255,255,0.22)" />
        <line x1="60" y1="52" x2="64" y2="52" stroke="#19191E" strokeWidth="2" />

        {/* White eyebrows */}
        <path d="M48 44C51 41.5 55 41.5 58 44" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M66 44C69 41.5 73 41.5 76 44" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />

        {/* Fluffy full beard */}
        <path
          d="M39 58C38 77 47 93 62 93C77 93 86 77 85 58C80 65 72 68 62 68C52 68 44 65 39 58Z"
          fill="#FFFFFF"
        />
        {/* Mustache */}
        <path
          d="M62 64C56 61 50 62 46 68C52 69 57 68 62 66C67 68 72 69 78 68C74 62 68 61 62 64Z"
          fill="#F3F3F7"
        />
        {/* Warm nose */}
        <circle cx="62" cy="59" r="3.6" fill="#A9684A" />
        {/* Happy smile */}
        <path d="M57 70C59 74 65 74 67 70" stroke="#7A2424" strokeWidth="2" strokeLinecap="round" />

        {/* Santa Hat */}
        <path
          d="M37 40C40 18 56 8 76 12C88 14 96 24 96 36C90 31 85 28 80 31C76 34 79 39 81 40H37Z"
          fill="#E30613"
        />
        <rect x="35" y="34" width="52" height="11" rx="5.5" fill="#FFFFFF" stroke="#E4E4EA" strokeWidth="1" />
        <circle cx="96" cy="36" r="7" fill="#FFFFFF" stroke="#E4E4EA" strokeWidth="1" />
      </svg>
    </div>
  );
}
