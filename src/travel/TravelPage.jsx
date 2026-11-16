import React from 'react';
import { useLanguage } from '../LanguageContext';
import { useSheetData } from '../useSheetData';
import { UI_TEXT, DEFAULT_LANGUAGE, WEDDING_TITLE } from '../wedding/translations';
import ChatWidget from '../wedding/ChatWidget';
import '../wedding/WeddingPage.css';
import '../stay/StayPage.css';
import './TravelPage.css';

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
        <h2 className="travel-heading">{t('travelHeading')}</h2>

        <div className="travel-cards">
          {travel.map((row, i) => (
            <div className="travel-card" key={i}>
              <div className="travel-name">{row.familyMembers || row.departureFamilyMember || '—'}</div>

              {row.arrivalDate ? (
                <div className="travel-field">
                  <div className="travel-field-label">{t('arrival')}</div>
                  <div className="travel-field-value">
                    {row.arrivalDate}
                    {row.arrivalTime ? `, ${row.arrivalTime}` : ''}
                  </div>
                  {row.arrivalDetails ? <div className="travel-field-detail">{row.arrivalDetails}</div> : null}
                </div>
              ) : null}

              {row.departureDate ? (
                <div className="travel-field">
                  <div className="travel-field-label">{t('departure')}</div>
                  <div className="travel-field-value">{row.departureDate}</div>
                  {row.departureDetails ? <div className="travel-field-detail">{row.departureDetails}</div> : null}
                </div>
              ) : null}

              {row.pickUp ? (
                <div className="travel-field">
                  <div className="travel-field-label">{t('pickup')}</div>
                  <div className="travel-field-value">{row.pickUp}</div>
                </div>
              ) : null}

              {row.notes ? <div className="travel-note">{row.notes}</div> : null}
            </div>
          ))}
        </div>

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
