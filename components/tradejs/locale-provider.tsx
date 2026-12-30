'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { translations, type Locale, type Translations } from '@/lib/i18n';
import { saveLocale, subscribeToLocale } from '@/lib/locale-preference';

interface LocaleContextType {
  locale: Locale;
  t: Translations;
  toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextType | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');

  // Match the static HTML on first render, then restore the browser preference.
  useEffect(() => subscribeToLocale(setLocale), []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const toggleLocale = useCallback(() => {
    const next = locale === 'en' ? 'ru' : 'en';
    setLocale(next);
    saveLocale(next);
  }, [locale]);

  const t = translations[locale];

  return (
    <LocaleContext.Provider value={{ locale, t, toggleLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}
