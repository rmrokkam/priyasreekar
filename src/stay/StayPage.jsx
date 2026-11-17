import React from 'react';
import { useLanguage } from '../LanguageContext';
import { useSheetData } from '../useSheetData';
import { UI_TEXT, DEFAULT_LANGUAGE, WEDDING_TITLE } from '../wedding/translations';
import '../wedding/WeddingPage.css';
import '../ReadableCard.css';

function formatDateKey(dateKey) {
  const [, month, day] = dateKey.split('-').map(Number);
  const date = new Date(Date.UTC(2026, month - 1, day));
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
}

export default function StayPage() {
  const { language } = useLanguage();
  const { rooms, checkInNotes, lastSynced } = useSheetData();
  const t = (key) => UI_TEXT[language][key] ?? UI_TEXT[DEFAULT_LANGUAGE][key];

  return (
    <div className="rw-page">
      <header className="rw-hero">
        <p className="rw-hero-eyebrow">{t('navStay')}</p>
        <h1 className="rw-hero-title">{WEDDING_TITLE[language] ?? WEDDING_TITLE[DEFAULT_LANGUAGE]}</h1>
      </header>

      <main className="rw-schedule">
        {checkInNotes.length ? (
          <div className="rc-card">
            <div className="rc-card-title">{t('checkInHeading')}</div>
            {checkInNotes.map((note, i) => (
              <div className="rc-field-value rc-checkin-note" key={i}>
                {note}
              </div>
            ))}
          </div>
        ) : null}

        <h2 className="rc-heading">{t('roomsHeading')}</h2>

        <div className="rc-cards">
          {rooms.map((room, i) => (
            <div className="rc-card" key={i}>
              <div className="rc-card-title">{room.occupants.join(', ')}</div>

              <div className="rc-field">
                <div className="rc-field-label">{t('roomLabel')}</div>
                <div className="rc-field-value">
                  {room.hotel}
                  {room.roomType ? ` — ${room.roomType}` : ''}
                </div>
              </div>

              {room.party ? (
                <div className="rc-field">
                  <div className="rc-field-label">{t('sideLabel')}</div>
                  <div className="rc-field-value">{room.party}</div>
                </div>
              ) : null}

              {room.dates.length ? (
                <div className="rc-field">
                  <div className="rc-field-label">{t('stayDates')}</div>
                  <div className="rc-field-value">{room.dates.map(formatDateKey).join(', ')}</div>
                </div>
              ) : null}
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
