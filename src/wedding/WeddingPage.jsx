import React, { useState } from 'react';
import { WEDDING, SCHEDULE } from './weddingData';
import { buildMergedSchedule } from './scheduleMerge';
import { buildEventIcs, buildFullScheduleIcs, downloadIcs } from './ics';
import { DEFAULT_LANGUAGE, UI_TEXT, DAY_LABELS, EVENT_TITLES, WEDDING_TITLE, DISPLAY_TIME_TRANSLATIONS } from './translations';
import { translateVenue, translateNote } from './sheetTranslations';
import { useLanguage } from '../LanguageContext';
import { useSheetData } from '../useSheetData';
import '../ReadableCard.css';
import './WeddingPage.css';

function slug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function formatDressCode(code, t) {
  if (!code) return null;
  const parts = [
    ['men', code.men],
    ['women', code.women],
    ['girls', code.girls],
    ['boys', code.boys],
  ]
    .filter(([, value]) => value && value !== '—')
    .map(([key, value]) => `${t(key)}: ${value}`);
  return parts.length ? parts.join(' · ') : null;
}

export default function WeddingPage() {
  const { language } = useLanguage();
  const { dressCodeByEventId, foodByEventId, scheduleOverrides, autoEvents } = useSheetData();
  const [dressCodeModal, setDressCodeModal] = useState(null);

  const t = (key) => UI_TEXT[language][key] ?? UI_TEXT[DEFAULT_LANGUAGE][key];
  const translateDay = (dayLabel) => DAY_LABELS[dayLabel]?.[language] ?? dayLabel;
  const translateEventTitle = (eventId, fallbackTitle) => EVENT_TITLES[eventId]?.[language] ?? fallbackTitle;
  // Only vague/relative phrases (e.g. "Before Noon") are in this map — a
  // real clock time like "8:15 AM" simply isn't a key in it, so it passes
  // through unchanged.
  const translateDisplayTime = (text) => DISPLAY_TIME_TRANSLATIONS[text]?.[language] ?? text;

  // Merges live-synced time/address updates AND auto-generated events (new
  // Event Details rows with no EVENT_DETAILS_MAP entry yet) onto the
  // static schedule — shared with the AI's context builder so both always
  // show the same thing. See scheduleMerge.js.
  const schedule = buildMergedSchedule(SCHEDULE, scheduleOverrides, autoEvents);

  const formatEventTime = (event) => {
    if (event.timeKind === 'range') {
      // The end of a range can depend entirely on a second sheet row (e.g.
      // Haldi's "Haldi Completion") — show just the start if that row's
      // time isn't available yet, rather than a literal "– null".
      return event.displayEnd ? `${event.displayStart} – ${event.displayEnd}` : event.displayStart;
    }
    if (event.timeKind === 'onwards') {
      return `${translateDisplayTime(event.displayTime)} ${t('onwards')}`;
    }
    return translateDisplayTime(event.displayTime);
  };

  const handleAddEvent = (day, event) => {
    const ics = buildEventIcs(day.date, event);
    downloadIcs(`${slug(event.title)}.ics`, ics);
  };

  const handleAddFullSchedule = () => {
    const ics = buildFullScheduleIcs(schedule);
    downloadIcs('rokkam-wedding-schedule.ics', ics);
  };

  return (
    <div className="rw-page">
      <header className="rw-hero">
        <p className="rw-hero-eyebrow">{t('eyebrow')}</p>
        <h1 className="rw-hero-title">{WEDDING_TITLE[language] ?? WEDDING_TITLE[DEFAULT_LANGUAGE]}</h1>
        <p className="rw-hero-subtitle">{t('subtitle')}</p>
        <p className="rw-hero-dates">{WEDDING.dateRangeDisplay}</p>
        <button type="button" className="rw-btn rw-btn-primary" onClick={handleAddFullSchedule}>
          {t('addFullCalendar')}
        </button>
      </header>

      <main className="rw-schedule">
        {schedule.map((day) => (
          <section key={day.date}>
            <h2 className="rc-day-heading">
              {translateDay(day.dayLabel)} <span className="rc-day-heading-date">{day.dateDisplay}</span>
            </h2>
            <div className="rc-cards">
              {day.events.map((event) => {
                const dressCode = formatDressCode(dressCodeByEventId[event.id], t);
                const food = foodByEventId[event.id];
                return (
                  <div className="rc-card" key={event.id}>
                    <div className="rc-card-title">{translateEventTitle(event.id, event.title)}</div>

                    <div className="rc-field">
                      <div className="rc-field-label">{t('timeLabel')}</div>
                      <div className="rc-field-value">{formatEventTime(event)}</div>
                      {dressCode ? (
                        <button
                          type="button"
                          className="rw-dresscode-btn"
                          onClick={() =>
                            setDressCodeModal({
                              title: translateEventTitle(event.id, event.title),
                              code: dressCodeByEventId[event.id],
                            })
                          }
                        >
                          {t('dressCode')}
                        </button>
                      ) : null}
                    </div>

                    {event.venue ? (
                      <div className="rc-field">
                        <div className="rc-field-label">{t('venueLabel')}</div>
                        <div className="rc-field-value">{translateVenue(event.venue, language)}</div>
                      </div>
                    ) : null}

                    {food ? (
                      <div className="rc-field">
                        <div className="rc-field-label">{t('food')}</div>
                        <div className="rc-field-value">{food}</div>
                      </div>
                    ) : null}

                    {event.note ? <div className="rc-note">{translateNote(event.note, language)}</div> : null}

                    {event.start || event.address ? (
                      <div className="rc-card-actions">
                        {event.start ? (
                          <button type="button" className="rw-btn rw-btn-ghost" onClick={() => handleAddEvent(day, event)}>
                            {t('addCalendar')}
                          </button>
                        ) : null}
                        {event.address ? (
                          <a
                            className="rw-btn rw-btn-ghost"
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.address)}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {t('getDirections')}
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </main>

      {dressCodeModal ? (
        <div className="rw-modal-backdrop" onClick={() => setDressCodeModal(null)}>
          <div className="rw-modal" onClick={(e) => e.stopPropagation()}>
            <div className="rw-modal-header">
              <span>
                {t('dressCode')} — {dressCodeModal.title}
              </span>
              <button
                type="button"
                className="rw-modal-close"
                onClick={() => setDressCodeModal(null)}
                aria-label={t('chatClose')}
              >
                ×
              </button>
            </div>
            <dl className="rw-modal-dresscode">
              {[
                ['men', dressCodeModal.code.men],
                ['women', dressCodeModal.code.women],
                ['girls', dressCodeModal.code.girls],
                ['boys', dressCodeModal.code.boys],
              ]
                .filter(([, value]) => value && value !== '—')
                .map(([key, value]) => (
                  <div className="rw-modal-dresscode-row" key={key}>
                    <dt>{t(key)}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
            </dl>
          </div>
        </div>
      ) : null}
    </div>
  );
}
