import { getSheetData } from './sheetSync.js';
import { DRESS_CODE_EVENT_MAP, FOOD_EVENT_MAP, EVENT_DETAILS_MAP } from './sheetMapping.js';
import { buildAutoEvents } from '../src/wedding/scheduleMerge.js';

// `date` disambiguates when the label alone isn't unique (e.g. "Lunch" now
// appears once per day, since the sheet added a generic daily
// Breakfast/Lunch/Dinner row alongside the specific named events).
function findByLabel(rows, label, date) {
  if (!label) return null;
  const target = label.trim().toLowerCase();
  const matches = rows.filter((r) => r.label?.trim().toLowerCase() === target);
  if (!date) return matches[0] || null;
  return matches.find((r) => r.date?.trim().toLowerCase() === date.trim().toLowerCase()) || matches[0] || null;
}

function addHours(hhmm, hours) {
  const [h, m] = hhmm.split(':').map(Number);
  const total = (((h * 60 + m + hours * 60) % (24 * 60)) + 24 * 60) % (24 * 60);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

// The "Time" column is already a clean clock string ("7:30 PM", via
// cellText()'s Excel-time formatting) when the sheet author entered a real
// time, or free text (e.g. "Before Noon") when they didn't — nothing left
// to extract from a combined date+time string anymore now that Date and
// Time are separate columns.
function parseClockTime(timeText) {
  if (!timeText) return null;
  const match = timeText.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;
  let hour = parseInt(match[1], 10);
  const minute = parseInt(match[2], 10);
  const period = match[3].toUpperCase();
  if (period === 'PM' && hour !== 12) hour += 12;
  if (period === 'AM' && hour === 12) hour = 0;
  const start24 = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
  const display = `${(hour % 12) || 12}:${String(minute).padStart(2, '0')} ${period}`;
  return { start24, display };
}

// The sheet is the source of truth for everything, not just time/address —
// venue and notes sync too now, for every mapped event, regardless of
// displayKind. A static venue/note in weddingData.js is only ever the
// fallback shown before the first sync (or if that row/column disappears).
function detailPatchFor(row) {
  return {
    ...(row.venue ? { venue: row.venue } : {}),
    ...(row.address ? { address: row.address } : {}),
    ...(row.notes ? { note: row.notes } : {}),
  };
}

// Builds per-event time/venue/address/note overrides from the "Event
// Details" tab, per EVENT_DETAILS_MAP.
function buildScheduleOverrides(eventDetails) {
  const overrides = {};

  for (const [eventId, config] of Object.entries(EVENT_DETAILS_MAP)) {
    if (config.displayKind === 'range') {
      const startRow = findByLabel(eventDetails, config.startLabel);
      const endRow = findByLabel(eventDetails, config.endLabel);
      const start = startRow ? parseClockTime(startRow.time) : null;
      const end = endRow ? parseClockTime(endRow.time) : null;
      if (!start) continue;
      overrides[eventId] = {
        timeKind: 'range',
        displayStart: start.display,
        displayEnd: end?.display ?? null,
        start: start.start24,
        end: end?.start24 ?? null,
        ...detailPatchFor(startRow),
      };
      continue;
    }

    const row = findByLabel(eventDetails, config.label, config.date);
    if (!row) continue;
    const clock = parseClockTime(row.time);
    const detailPatch = detailPatchFor(row);

    if (config.displayKind === 'range-fixed-end') {
      if (!clock) continue;
      overrides[eventId] = {
        timeKind: 'range',
        displayStart: clock.display,
        displayEnd: config.fixedEndDisplay,
        start: clock.start24,
        end: config.fixedEnd24,
        ...detailPatch,
      };
    } else if (config.displayKind === 'onwards') {
      if (!clock) continue;
      overrides[eventId] = {
        timeKind: 'onwards',
        displayTime: clock.display,
        start: clock.start24,
        end: addHours(clock.start24, 2),
        ...detailPatch,
      };
    } else if (config.displayKind === 'exact') {
      if (!clock) continue;
      overrides[eventId] = {
        timeKind: 'exact',
        displayTime: clock.display,
        start: clock.start24,
        end: addHours(clock.start24, 1),
        ...detailPatch,
      };
    } else if (config.displayKind === 'address-only') {
      if (Object.keys(detailPatch).length) {
        overrides[eventId] = detailPatch;
      }
    } else if (config.displayKind === 'verbatim') {
      if (clock) {
        overrides[eventId] = {
          timeKind: 'exact',
          displayTime: clock.display,
          start: clock.start24,
          end: addHours(clock.start24, 1),
          ...detailPatch,
        };
      } else if (row.time) {
        // No real clock time given, but there IS descriptive text (e.g.
        // "Before Noon") — show it verbatim, no calendar entry.
        overrides[eventId] = { timeKind: 'exact', displayTime: row.time, ...detailPatch };
      } else if (Object.keys(detailPatch).length) {
        // Neither a time nor text — don't touch displayTime, just let a
        // new venue/address/note through if the sheet has one.
        overrides[eventId] = detailPatch;
      }
    }
  }

  return overrides;
}

function getMappedEventDetailLabels() {
  const labels = new Set();
  for (const cfg of Object.values(EVENT_DETAILS_MAP)) {
    if (cfg.label) labels.add(cfg.label);
    if (cfg.startLabel) labels.add(cfg.startLabel);
    if (cfg.endLabel) labels.add(cfg.endLabel);
  }
  return labels;
}

// "Breakfast"/"Lunch"/"Dinner" rows exist on every day and are prone to
// being redundant with an event that's already on the schedule at the same
// time/venue (e.g. Thursday's "Dinner" row is really just the Sangeet's
// dinner) — that judgment call needs a human each time, so these stay out
// of auto-generation entirely and are curated by hand in EVENT_DETAILS_MAP
// / weddingData.js instead (see there for which day's meals already have a
// dedicated card).
const EVENT_DETAILS_AUTO_EXCLUDED = new Set(['Breakfast', 'Lunch', 'Dinner']);

// Any other row that doesn't match EVENT_DETAILS_MAP is a genuinely new,
// distinctly-named event (the "Durga Gudi Trips" situation) — rather than
// just warning and waiting for a manual fix, this builds a real schedule
// card for it immediately (see scheduleMerge.js). It shows in English only
// until a translation is added, same safe fallback every other
// sheet-sourced translation already uses.
function getUnmappedEventDetailLabels(eventDetails) {
  const mapped = getMappedEventDetailLabels();
  const unmapped = new Set();
  for (const row of eventDetails) {
    if (row.label && row.label !== 'Event / Task' && !mapped.has(row.label) && !EVENT_DETAILS_AUTO_EXCLUDED.has(row.label)) {
      unmapped.add(row.label);
    }
  }
  return unmapped;
}

function findUnmappedRows(unmappedLabels, dressCodes) {
  const warnings = [];

  for (const label of unmappedLabels) {
    warnings.push(`"Event Details" row "${label}" was auto-added to the Schedule page (English only) — ask for a proper translation/placement when you have a moment.`);
  }

  const mappedDressCodeLabels = new Set(Object.values(DRESS_CODE_EVENT_MAP));
  for (const row of dressCodes) {
    if (row.event && !mappedDressCodeLabels.has(row.event)) {
      warnings.push(`"Dress Codes" row "${row.event}" has no entry in DRESS_CODE_EVENT_MAP (server/sheetMapping.js) — its dress code will not reach the website or AI assistant.`);
    }
  }

  return warnings;
}

// Attaches sheet rows onto our fixed schedule event ids, for the frontend
// to merge onto the matching event card. See sheetMapping.js for why this
// is a fixed lookup rather than auto-matched by date.
export function getEventEnrichment() {
  const { dressCodes, foodArrangements, rooms, checkInNotes, travel, eventDetails, weddingDayPlan, lastSynced } = getSheetData();

  const unmappedEventDetailLabels = getUnmappedEventDetailLabels(eventDetails);
  const warnings = findUnmappedRows(unmappedEventDetailLabels, dressCodes);
  const autoEvents = buildAutoEvents(eventDetails, unmappedEventDetailLabels);

  const dressCodeByEventId = {};
  for (const [eventId, eventLabel] of Object.entries(DRESS_CODE_EVENT_MAP)) {
    const row = dressCodes.find((r) => r.event?.trim().toLowerCase() === eventLabel.toLowerCase());
    if (row) {
      dressCodeByEventId[eventId] = { men: row.men, women: row.women, girls: row.girls, boys: row.boys };
    }
  }

  const foodByEventId = {};
  for (const [eventId, { date, meal }] of Object.entries(FOOD_EVENT_MAP)) {
    const row = foodArrangements.find((r) => r.date === date);
    if (row?.[meal]) {
      foodByEventId[eventId] = row[meal];
    }
  }

  const scheduleOverrides = buildScheduleOverrides(eventDetails);

  return { dressCodeByEventId, foodByEventId, scheduleOverrides, autoEvents, rooms, checkInNotes, travel, weddingDayPlan, warnings, lastSynced };
}
