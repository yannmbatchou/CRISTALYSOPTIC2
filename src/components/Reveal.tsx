import { useEffect, useRef, useState, type ReactNode } from 'react';

export type RevealVariant = 'up' | 'scale' | 'left' | 'right';
export type RevealDelay = 0 | 1 | 2 | 3 | 4 | 5 | 6;

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: RevealDelay;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'header' | 'figure';
  threshold?: number;
}

const DELAY_CLASS: Record<RevealDelay, string> = {
  0: '',
  1: 'reveal-delay-1',
  2: 'reveal-delay-2',
  3: 'reveal-delay-3',
  4: 'reveal-delay-4',
  5: 'reveal-delay-5',
  6: 'reveal-delay-6',
};

const VARIANT_CLASS: Record<RevealVariant, string> = {
  up: 'reveal-up',
  scale: 'reveal-scale',
  left: 'reveal-left',
  right: 'reveal-right',
};

/**
 * Lightweight, accessible scroll-reveal component using IntersectionObserver.
 * Respects `prefers-reduced-motion: reduce`, runs once per element, and animates
 * only GPU-composited `transform` and `opacity`.
 */
export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
  as = 'div',
  threshold = 0.1,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
    if (typeof IntersectionObserver === 'undefined') return true;
    return false;
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -28px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, visible]);

  const Component = as;
  const classes = `reveal ${VARIANT_CLASS[variant]} ${DELAY_CLASS[delay]} ${
    visible ? 'reveal-visible' : ''
  } ${className}`.trim();

  return (
    <Component ref={ref as never} className={classes}>
      {children}
    </Component>
  );
}
