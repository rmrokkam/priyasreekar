import React from 'react';
import { useLanguage } from '../LanguageContext';
import { useSheetData } from '../useSheetData';
import { UI_TEXT, DEFAULT_LANGUAGE, WEDDING_TITLE } from '../wedding/translations';
import ChatWidget from '../wedding/ChatWidget';
import '../wedding/WeddingPage.css';
import './StayPage.css';

function formatDateKey(dateKey) {
  const [, month, day] = dateKey.split('-').map(Number);
  const date = new Date(Date.UTC(2026, month - 1, day));
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
}

export default function StayPage() {
  const { language } = useLanguage();
  const { rooms, lastSynced } = useSheetData();
  const t = (key) => UI_TEXT[language][key] ?? UI_TEXT[DEFAULT_LANGUAGE][key];

  return (
    <div className="rw-page">
      <header className="rw-hero">
        <p className="rw-hero-eyebrow">{t('navStay')}</p>
        <h1 className="rw-hero-title">{WEDDING_TITLE[language] ?? WEDDING_TITLE[DEFAULT_LANGUAGE]}</h1>
      </header>

      <main className="rw-schedule">
        <section className="rw-day-card">
          <div className="rw-day-header">
            <span className="rw-day-label">{t('roomsHeading')}</span>
          </div>
          <ul className="stay-list">
            {rooms.map((room, i) => (
              <li className="stay-row" key={i}>
                <div className="stay-row-main">
                  <div className="stay-hotel">
                    {room.hotel}
                    {room.roomType ? ` — ${room.roomType}` : ''}
                  </div>
                  <div className="stay-occupants">{room.occupants.join(', ')}</div>
                </div>
                {room.dates.length ? <div className="stay-dates">{room.dates.map(formatDateKey).join(', ')}</div> : null}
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
