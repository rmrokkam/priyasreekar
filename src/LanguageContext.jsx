import React, { createContext, useContext, useState } from 'react';
import { LANGUAGES, DEFAULT_LANGUAGE } from './wedding/translations';

const LANGUAGE_STORAGE_KEY = 'rw-wedding-lang';

function readStoredLanguage() {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return LANGUAGES.some((lang) => lang.code === stored) ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

const LanguageContext = createContext(null);

// Lifted above individual pages so the chosen language stays consistent once
// there's more than one page to navigate between.
export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(readStoredLanguage);

  const setLanguage = (code) => {
    setLanguageState(code);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
    } catch {
      // ignore storage failures (private browsing, etc.)
    }
  };

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
