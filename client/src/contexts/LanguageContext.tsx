import { createContext, useContext, useEffect, ReactNode, useMemo, useCallback } from 'react';
import { useLocation, useSearch } from 'wouter';
import { Language, getTranslations, Translations } from '@/lib/i18n';
import { getSpecTranslations, SpecTranslations } from '@/lib/specTranslations';
import { hrefForLanguage, languageFromSearch } from '@/lib/seo/multilingualUrls';

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  tSpec: SpecTranslations;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const search = useSearch();
  const [, navigate] = useLocation();
  const currentLanguage = languageFromSearch(search);

  const setLanguage = useCallback((lang: Language) => {
    const next = hrefForLanguage(
      `${window.location.pathname}${window.location.search}${window.location.hash}`,
      lang,
    );
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) navigate(next);
  }, [navigate]);

  useEffect(() => {
    document.documentElement.lang = currentLanguage;
  }, [currentLanguage]);

  useEffect(() => {
    if (currentLanguage !== 'en') return;

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = (event.target as Element | null)?.closest('a');
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;
      const raw = anchor.getAttribute('href');
      if (!raw || /^(https?:|mailto:|tel:|#|\/\/)/i.test(raw)) return;
      const next = hrefForLanguage(raw, 'en');
      const here = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (next === here) return;
      event.preventDefault();
      navigate(next);
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [currentLanguage, navigate]);

  const t = useMemo(() => getTranslations(currentLanguage), [currentLanguage]);
  const tSpec = useMemo(() => getSpecTranslations(currentLanguage), [currentLanguage]);

  const contextValue = useMemo(() => ({
    currentLanguage,
    setLanguage,
    t,
    tSpec
  }), [currentLanguage, setLanguage, t, tSpec]);

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export { LanguageContext };
