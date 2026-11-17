import React from 'react';
import { NavLink } from 'react-router-dom';
import { LANGUAGES, UI_TEXT, DEFAULT_LANGUAGE } from './wedding/translations';
import { useLanguage } from './LanguageContext';
import './TopBar.css';

export default function TopBar() {
  const { language, setLanguage } = useLanguage();
  const t = (key) => UI_TEXT[language][key] ?? UI_TEXT[DEFAULT_LANGUAGE][key];

  return (
    <header className="site-topbar">
      <img src="/logo.png" alt="Priya &amp; Sreekar" className="site-topbar-logo" />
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
      <nav className="site-topbar-nav" aria-label="Site navigation">
        <NavLink to="/" end className={({ isActive }) => `site-nav-link${isActive ? ' site-nav-link-active' : ''}`}>
          {t('navSchedule')}
        </NavLink>
        <NavLink to="/stay" className={({ isActive }) => `site-nav-link${isActive ? ' site-nav-link-active' : ''}`}>
          {t('navStay')}
        </NavLink>
        <NavLink to="/travel" className={({ isActive }) => `site-nav-link${isActive ? ' site-nav-link-active' : ''}`}>
          {t('navTravel')}
        </NavLink>
        <NavLink to="/day-plan" className={({ isActive }) => `site-nav-link${isActive ? ' site-nav-link-active' : ''}`}>
          {t('navDayPlan')}
        </NavLink>
      </nav>
    </header>
  );
}
