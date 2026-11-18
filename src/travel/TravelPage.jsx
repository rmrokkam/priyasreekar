import React from 'react';
import { useLanguage } from '../LanguageContext';
import { useSheetData } from '../useSheetData';
import { UI_TEXT, DEFAULT_LANGUAGE, WEDDING_TITLE, DISPLAY_TIME_TRANSLATIONS } from '../wedding/translations';
import { translateNameList, translatePickup, translateTravelDate } from '../wedding/sheetTranslations';
import '../wedding/WeddingPage.css';
import '../ReadableCard.css';

export default function TravelPage() {
  const { language } = useLanguage();
  const { travel, lastSynced } = useSheetData();
  const t = (key) => UI_TEXT[language][key] ?? UI_TEXT[DEFAULT_LANGUAGE][key];
  const translateTimePhrase = (text) => DISPLAY_TIME_TRANSLATIONS[text]?.[language] ?? text;

  return (
    <div className="rw-page">
      <header className="rw-hero">
        <p className="rw-hero-eyebrow">{t('navTravel')}</p>
        <h1 className="rw-hero-title">{WEDDING_TITLE[language] ?? WEDDING_TITLE[DEFAULT_LANGUAGE]}</h1>
      </header>

      <main className="rw-schedule">
        <h2 className="rc-heading">{t('travelHeading')}</h2>

        <div className="rc-cards">
          {travel.map((row, i) => (
            <div className="rc-card" key={i}>
              <div className="rc-card-title">
                {translateNameList(row.familyMembers || row.departureFamilyMember || '—', language)}
              </div>

              {row.arrivalDate ? (
                <div className="rc-field">
                  <div className="rc-field-label">{t('arrival')}</div>
                  <div className="rc-field-value">
                    {translateTravelDate(row.arrivalDate, language, translateTimePhrase)}
                    {row.arrivalTime ? `, ${translateTimePhrase(row.arrivalTime)}` : ''}
                  </div>
                  {row.arrivalDetails ? <div className="rc-field-detail">{row.arrivalDetails}</div> : null}
                </div>
              ) : null}

              {row.departureDate ? (
                <div className="rc-field">
                  <div className="rc-field-label">{t('departure')}</div>
                  <div className="rc-field-value">{translateTravelDate(row.departureDate, language, translateTimePhrase)}</div>
                  {row.departureDetails ? <div className="rc-field-detail">{row.departureDetails}</div> : null}
                </div>
              ) : null}

              {row.pickUp ? (
                <div className="rc-field">
                  <div className="rc-field-label">{t('pickup')}</div>
                  <div className="rc-field-value">{translatePickup(row.pickUp, language)}</div>
                </div>
              ) : null}

              {row.notes ? <div className="rc-note">{row.notes}</div> : null}
            </div>
          ))}
        </div>

        {lastSynced ? (
          <p className="rc-last-synced">
            {t('lastUpdated')}: {new Date(lastSynced).toLocaleString()}
          </p>
        ) : null}
      </main>
    </div>
  );
}
