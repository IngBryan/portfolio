import { createContext, useContext } from 'react';
import type { Dictionary } from './es';

export type Language = 'es' | 'en';

export interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: Dictionary;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useI18n() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useI18n debe usarse dentro de LanguageProvider');
  return context;
}
