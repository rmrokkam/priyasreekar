import React from 'react';
import { useLanguage } from '../LanguageContext';
import { useSheetData } from '../useSheetData';
import { UI_TEXT, DEFAULT_LANGUAGE, WEDDING_TITLE } from './translations';
import '../ReadableCard.css';
import './WeddingDayPlanPage.css';

export default function WeddingDayPlanPage() {
  const { language } = useLanguage();
  const { weddingDayPlan, lastSynced } = useSheetData();
  const t = (key) => UI_TEXT[language][key] ?? UI_TEXT[DEFAULT_LANGUAGE][key];

  return (
    <div className="rw-page">
      <header className="rw-hero">
        <p className="rw-hero-eyebrow">{t('navDayPlan')}</p>
        <h1 className="rw-hero-title">{WEDDING_TITLE[language] ?? WEDDING_TITLE[DEFAULT_LANGUAGE]}</h1>
      </header>

      <main className="rw-schedule">
        {weddingDayPlan.map((day, i) => (
          <section key={i}>
            <h2 className="rc-day-heading">{day.heading}</h2>
            <div className="rc-card">
              {day.blocks.map((block, j) => {
                if (block.type === 'note') {
                  return (
                    <div className="dp-note" key={j}>
                      {block.text}
                    </div>
                  );
                }
                if (block.type === 'event') {
                  return (
                    <div className="dp-row" key={j}>
                      <div className="dp-row-time">{block.time}</div>
                      <div className="dp-row-main">
                        <div className="dp-row-title">{block.event}</div>
                        {block.details ? <div className="dp-row-details">{block.details}</div> : null}
                      </div>
                    </div>
                  );
                }
                return (
                  <div className="dp-row" key={j}>
                    <div className="dp-row-time">{block.person}</div>
                    <div className="dp-row-main">
                      <div className="dp-row-title">{block.responsibility}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        {lastSynced ? (
          <p className="rc-last-synced">
            {t('lastUpdated')}: {new Date(lastSynced).toLocaleString()}
          </p>
        ) : null}
      </main>
    </div>
  );
}
