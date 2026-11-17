import { getSheetData } from './sheetSync.js';
import { DRESS_CODE_EVENT_MAP, FOOD_EVENT_MAP, EVENT_DETAILS_MAP } from './sheetMapping.js';

function findByLabel(rows, label) {
  if (!label) return null;
  const target = label.trim().toLowerCase();
  return rows.find((r) => r.label?.trim().toLowerCase() === target) || null;
}

function addHours(hhmm, hours) {
  const [h, m] = hhmm.split(':').map(Number);
  const total = (((h * 60 + m + hours * 60) % (24 * 60)) + 24 * 60) % (24 * 60);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

// The "Date & Time" column is free text like "Nov 21 (Sat) – 8:15 AM" or
// "Nov 22 – Before Noon". Pulls out the date and, if present, a real clock
// time; anything that isn't a recognizable clock time (vague/relative
// phrasing) comes back as plain text instead, rather than guessed at.
function parseEventDetailsDateTime(raw) {
  if (!raw) return null;
  const dayMatch = raw.match(/Nov\s+(\d{1,2})/i);
  if (!dayMatch) return null;
  const dateKey = `2026-11-${String(parseInt(dayMatch[1], 10)).padStart(2, '0')}`;

  const remainder = raw
    .replace(/Nov\s+\d{1,2}\s*(\([^)]*\))?/i, '')
    .replace(/^[\s–—-]+/, '')
    .trim();

  if (!remainder) return { dateKey, clockTime: null, text: null };

  const timeMatch = remainder.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)\b/i);
  if (!timeMatch) return { dateKey, clockTime: null, text: remainder };

  let hour = parseInt(timeMatch[1], 10);
  const minute = timeMatch[2] ? parseInt(timeMatch[2], 10) : 0;
  const period = timeMatch[3].toUpperCase();
  if (period === 'PM' && hour !== 12) hour += 12;
  if (period === 'AM' && hour === 12) hour = 0;
  const start24 = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
  const display = `${(hour % 12) || 12}:${String(minute).padStart(2, '0')} ${period}`;
  return { dateKey, clockTime: { start24, display }, text: null };
}

// Builds per-event time/address overrides from the "Event Details" tab,
// per EVENT_DETAILS_MAP. Deliberately does NOT touch `note` — see
// sheetMapping.js for why notes stay manually curated.
function buildScheduleOverrides(eventDetails) {
  const overrides = {};

  for (const [eventId, config] of Object.entries(EVENT_DETAILS_MAP)) {
    if (config.displayKind === 'range') {
      const startRow = findByLabel(eventDetails, config.startLabel);
      const endRow = findByLabel(eventDetails, config.endLabel);
      const start = startRow ? parseEventDetailsDateTime(startRow.dateTimeRaw) : null;
      const end = endRow ? parseEventDetailsDateTime(endRow.dateTimeRaw) : null;
      if (!start?.clockTime) continue;
      overrides[eventId] = {
        timeKind: 'range',
        displayStart: start.clockTime.display,
        displayEnd: end?.clockTime?.display ?? null,
        start: start.clockTime.start24,
        end: end?.clockTime?.start24 ?? null,
        ...(startRow.address ? { address: startRow.address } : {}),
      };
      continue;
    }

    const row = findByLabel(eventDetails, config.label);
    if (!row) continue;
    const parsed = parseEventDetailsDateTime(row.dateTimeRaw);
    if (!parsed) continue;

    const addressPatch = row.address ? { address: row.address } : {};

    if (config.displayKind === 'range-fixed-end') {
      if (!parsed.clockTime) continue;
      overrides[eventId] = {
        timeKind: 'range',
        displayStart: parsed.clockTime.display,
        displayEnd: config.fixedEndDisplay,
        start: parsed.clockTime.start24,
        end: config.fixedEnd24,
        ...addressPatch,
      };
    } else if (config.displayKind === 'onwards') {
      if (!parsed.clockTime) continue;
      overrides[eventId] = {
        timeKind: 'onwards',
        displayTime: parsed.clockTime.display,
        start: parsed.clockTime.start24,
        end: addHours(parsed.clockTime.start24, 2),
        ...addressPatch,
      };
    } else if (config.displayKind === 'exact') {
      if (!parsed.clockTime) continue;
      overrides[eventId] = {
        timeKind: 'exact',
        displayTime: parsed.clockTime.display,
        start: parsed.clockTime.start24,
        end: addHours(parsed.clockTime.start24, 1),
        ...addressPatch,
      };
    } else if (config.displayKind === 'address-only') {
      if (Object.keys(addressPatch).length) {
        overrides[eventId] = addressPatch;
      }
    } else if (config.displayKind === 'verbatim') {
      if (parsed.clockTime) {
        overrides[eventId] = {
          timeKind: 'exact',
          displayTime: parsed.clockTime.display,
          start: parsed.clockTime.start24,
          end: addHours(parsed.clockTime.start24, 1),
          ...addressPatch,
        };
      } else if (parsed.text) {
        // No real clock time given, but there IS descriptive text (e.g.
        // "Before Noon") — show it verbatim, no calendar entry.
        overrides[eventId] = { timeKind: 'exact', displayTime: parsed.text, ...addressPatch };
      } else if (Object.keys(addressPatch).length) {
        // Neither a time nor text (e.g. the row just says "Nov 19 (Thu)")
        // — don't touch displayTime, just let a new address through if
        // the sheet has one.
        overrides[eventId] = addressPatch;
      }
    }
  }

  return overrides;
}

// The fixed-mapping design (see sheetMapping.js) is deliberately safe
// rather than clever: a new sheet row that doesn't match any known label
// is silently ignored instead of risking attachment to the wrong event.
// That's the right default, but "silently" is the problem — a guest-facing
// detail (an address, a dress code) can go missing for days before anyone
// notices. This flags any such row the moment a sync picks it up, so it
// surfaces immediately instead of waiting for someone to spot a missing
// "Get Directions" button.
function findUnmappedRows(eventDetails, dressCodes) {
  const warnings = [];

  const mappedEventDetailLabels = new Set();
  for (const cfg of Object.values(EVENT_DETAILS_MAP)) {
    if (cfg.label) mappedEventDetailLabels.add(cfg.label);
    if (cfg.startLabel) mappedEventDetailLabels.add(cfg.startLabel);
    if (cfg.endLabel) mappedEventDetailLabels.add(cfg.endLabel);
  }
  for (const row of eventDetails) {
    if (row.label && row.label !== 'Event / Task' && !mappedEventDetailLabels.has(row.label)) {
      warnings.push(`"Event Details" row "${row.label}" has no entry in EVENT_DETAILS_MAP (server/sheetMapping.js) — its time/address will not reach the website or AI assistant.`);
    }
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

  const warnings = findUnmappedRows(eventDetails, dressCodes);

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

  return { dressCodeByEventId, foodByEventId, scheduleOverrides, rooms, checkInNotes, travel, weddingDayPlan, warnings, lastSynced };
}
