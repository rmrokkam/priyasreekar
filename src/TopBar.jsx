import React from 'react';
import { LANGUAGES } from './wedding/translations';
import { useLanguage } from './LanguageContext';
import './TopBar.css';

// Site-wide header. Currently just the language switcher (top-right); the
// left side is reserved for nav links once more pages/sections exist
// (schedule / stay / registry, etc.) so this doesn't need restructuring
// later — just fill in `site-topbar-left`.
export default function TopBar() {
  const { language, setLanguage } = useLanguage();

  return (
    <header className="site-topbar">
      <div className="site-topbar-left">
        <img src="/logo.png" alt="Priya &amp; Sreekar" className="site-topbar-logo" />
        <nav className="site-topbar-nav" aria-label="Site navigation" />
      </div>
      <div className="site-topbar-lang">
        {LANGUAGES.map((lang) => (
          <button
            key={lang.code}
            type="button"
            className={`site-lang-btn${lang.code === language ? ' site-lang-btn-active' : ''}`}
            onClick={() => setLanguage(lang.code)}
          >
            {lang.label}
          </button>
        ))}
      </div>
    </header>
  );
}
