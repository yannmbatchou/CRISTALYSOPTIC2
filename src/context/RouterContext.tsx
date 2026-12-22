import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { normalizeRoute, type PageRoute } from '../data/seoPages';

interface RouterContextValue {
  route: PageRoute;
  navigate: (to: PageRoute, hash?: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  route: '/',
  navigate: () => undefined,
});

function readCurrentRoute(): PageRoute {
  if (typeof window === 'undefined') return '/';
  return normalizeRoute(window.location.pathname);
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<PageRoute>(readCurrentRoute);

  useEffect(() => {
    const onPopState = () => {
      setRoute(readCurrentRoute());
      if (window.location.hash) {
        const id = window.location.hash.slice(1);
        window.setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to: PageRoute, hash?: string) => {
    const normalized = normalizeRoute(to);
    const targetUrl = hash ? `${normalized}#${hash}` : normalized;
    if (window.location.pathname !== normalized || (hash && window.location.hash !== `#${hash}`)) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(normalized);
    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <RouterContext.Provider value={{ route, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  return useContext(RouterContext);
}
