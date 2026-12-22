import { useMemo, type CSSProperties } from 'react';

interface FlakeSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  isStar: boolean;
}

/**
 * Ultra-discreet, airy Christmas snow overlay (pointer-events-none, low opacity so nothing is ever obscured).
 */
export function SubtleChristmasOverlay() {
  const flakes = useMemo<FlakeSpec[]>(() => {
    const positions = [4, 10, 17, 24, 31, 38, 46, 53, 61, 68, 75, 82, 88, 94];
    return positions.map((left, idx) => ({
      id: idx,
      left: `${left}%`,
      size: idx % 3 === 0 ? 7 : 5,
      duration: `${13 + (idx % 5) * 2.8}s`,
      delay: `-${(idx * 1.9) % 14}s`,
      drift: `${idx % 2 === 0 ? 22 : -18}px`,
      opacity: idx % 4 === 0 ? 0.42 : 0.28,
      isStar: idx % 5 === 0,
    }));
  }, []);

  return (
    <div
      className="fixed inset-0 z-30 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake-soft"
          style={
            {
              left: flake.left,
              width: flake.size,
              height: flake.size,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              '--drift': flake.drift,
              '--flake-opacity': flake.opacity,
            } as CSSProperties
          }
        >
          {flake.isStar ? (
            <svg viewBox="0 0 12 12" className="w-full h-full fill-[#C8A24A]">
              <path d="M6 0L7.3 4.7L12 6L7.3 7.3L6 12L4.7 7.3L0 6L4.7 4.7Z" />
            </svg>
          ) : (
            <span className="block w-full h-full rounded-full bg-[#E30613]/45 shadow-[0_0_4px_rgba(255,255,255,0.9)]" />
          )}
        </span>
      ))}
    </div>
  );
}

/**
 * Tiny minimalist 4-point star accent for discreet festive touches.
 */
export function MinimalStar({ className = 'w-3 h-3 text-[#C8A24A]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 0.5L9.8 6.2L15.5 8L9.8 9.8L8 15.5L6.2 9.8L0.5 8L6.2 6.2Z" />
    </svg>
  );
}
