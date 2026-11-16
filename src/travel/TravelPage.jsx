import React from 'react';
import { useLanguage } from '../LanguageContext';
import { useSheetData } from '../useSheetData';
import { UI_TEXT, DEFAULT_LANGUAGE, WEDDING_TITLE } from '../wedding/translations';
import ChatWidget from '../wedding/ChatWidget';
import '../wedding/WeddingPage.css';
import '../stay/StayPage.css';

export default function TravelPage() {
  const { language } = useLanguage();
  const { travel, lastSynced } = useSheetData();
  const t = (key) => UI_TEXT[language][key] ?? UI_TEXT[DEFAULT_LANGUAGE][key];

  return (
    <div className="rw-page">
      <header className="rw-hero">
        <p className="rw-hero-eyebrow">{t('navTravel')}</p>
        <h1 className="rw-hero-title">{WEDDING_TITLE[language] ?? WEDDING_TITLE[DEFAULT_LANGUAGE]}</h1>
      </header>

      <main className="rw-schedule">
        <section className="rw-day-card">
          <div className="rw-day-header">
            <span className="rw-day-label">{t('travelHeading')}</span>
          </div>
          <ul className="stay-list">
            {travel.map((row, i) => (
              <li className="stay-row" key={i}>
                <div className="stay-row-main">
                  <div className="stay-hotel">{row.familyMembers || row.departureFamilyMember || '—'}</div>
                  {row.arrivalDate ? (
                    <div className="stay-travel-line">
                      <strong>{t('arrival')}:</strong> {row.arrivalDate}
                      {row.arrivalTime ? `, ${row.arrivalTime}` : ''}
                      {row.arrivalDetails ? ` — ${row.arrivalDetails}` : ''}
                    </div>
                  ) : null}
                  {row.departureDate ? (
                    <div className="stay-travel-line">
                      <strong>{t('departure')}:</strong> {row.departureDate}
                      {row.departureDetails ? ` — ${row.departureDetails}` : ''}
                    </div>
                  ) : null}
                  {row.pickUp ? (
                    <div className="stay-travel-line">
                      <strong>{t('pickup')}:</strong> {row.pickUp}
                    </div>
                  ) : null}
                  {row.notes ? <div className="stay-travel-notes">{row.notes}</div> : null}
                </div>
              </li>
            ))}
          </ul>
        </section>

        {lastSynced ? (
          <p className="stay-last-synced">
            {t('lastUpdated')}: {new Date(lastSynced).toLocaleString()}
          </p>
        ) : null}
      </main>

      <ChatWidget t={t} />
    </div>
  );
}
