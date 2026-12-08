import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Language = 'th' | 'en';

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  text: (thai: string, english: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'th';
    return window.localStorage.getItem('valopro-language') === 'en' ? 'en' : 'th';
  });

  const setLanguage = (next: Language) => setLanguageState(next);

  useEffect(() => {
    window.localStorage.setItem('valopro-language', language);
    document.documentElement.lang = language === 'th' ? 'th' : 'en';
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage,
    text: (thai, english) => language === 'th' ? thai : english,
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider');
  return value;
}
