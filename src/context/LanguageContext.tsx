import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { SEO_PAGES, SITE_ORIGIN } from '../data/seoPages';
import { useRouter } from './RouterContext';

export type Language = 'fr' | 'en';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const STORAGE_KEY = 'cristalys_lang';

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'fr',
  setLang: () => undefined,
  toggleLang: () => undefined,
});

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'fr';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'fr') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'fr';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);
  const { route } = useRouter();

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage access issues
    }
  };

  const toggleLang = () => setLang(lang === 'fr' ? 'en' : 'fr');

  useEffect(() => {
    document.documentElement.lang = lang;

    const page = SEO_PAGES[route];
    const currentUrl = page.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${page.path}`;

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', currentUrl);

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', currentUrl);

    ['fr-CM', 'en-CM', 'x-default'].forEach((hreflang) => {
      let altLink = document.querySelector<HTMLLinkElement>(
        `link[rel="alternate"][hreflang="${hreflang}"]`
      );
      if (!altLink) {
        altLink = document.createElement('link');
        altLink.setAttribute('rel', 'alternate');
        altLink.setAttribute('hreflang', hreflang);
        document.head.appendChild(altLink);
      }
      altLink.setAttribute('href', currentUrl);
    });

    const title = lang === 'en' ? page.titleEn : page.titleFr;
    const description = lang === 'en' ? page.descriptionEn : page.descriptionFr;

    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', description);
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute('content', lang === 'en' ? 'en_CM' : 'fr_CM');
  }, [lang, route]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
