// Merges the static, curated SCHEDULE (weddingData.js) with sheet-synced
// time/address overrides AND auto-generated events (new Event Details rows
// that don't match anything in EVENT_DETAILS_MAP yet) into one final,
// ordered schedule. Shared between the Schedule page and the AI's context
// builder (server/weddingContext.js) so both always show the same thing —
// plain JS, importable from both the frontend and the Node server, same as
// WEDDING/SCHEDULE themselves already are.

function addHours(hhmm, hours) {
  const [h, m] = hhmm.split(':').map(Number);
  const total = (((h * 60 + m + hours * 60) % (24 * 60)) + 24 * 60) % (24 * 60);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

function slug(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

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

// Builds one auto-generated event per not-yet-mapped Event Details row.
// Title/venue/notes stay in English until a translation is added for them
// (same safe fallback every other sheet-sourced translation already uses)
// — this is meant to get a brand-new event onto the site immediately, not
// to replace a human adding a proper translation/placement later.
export function buildAutoEvents(eventDetails, unmappedLabels) {
  const events = [];
  for (const row of eventDetails) {
    if (!unmappedLabels.has(row.label) || !row.dateKey) continue;
    if (!row.venue && !row.time && !row.address && !row.notes) continue; // nothing useful to show

    const clock = parseClockTime(row.time);
    events.push({
      id: `auto-${row.dateKey}-${slug(row.label)}`,
      dateKey: row.dateKey,
      title: row.label,
      timeKind: 'exact',
      displayTime: clock ? clock.display : row.time || 'Time TBD',
      venue: row.venue || null,
      address: row.address || null,
      note: row.notes || null,
      start: clock ? clock.start24 : null,
      end: clock ? addHours(clock.start24, 1) : null,
    });
  }
  return events;
}

function sortKeyMinutes(event) {
  if (!event.start) return null;
  const [h, m] = event.start.split(':').map(Number);
  return h * 60 + m;
}

// Auto events are inserted by time among the day's existing (curated)
// events rather than just appended, so a new event lands in roughly the
// right chronological spot instead of always trailing the day. One with no
// parseable time falls back to the end of the day, rather than guessing.
export function buildMergedSchedule(SCHEDULE, scheduleOverrides, autoEvents) {
  return SCHEDULE.map((day) => {
    const curated = day.events.map((event) => ({ ...event, ...(scheduleOverrides[event.id] || {}) }));
    const autoForDay = (autoEvents || []).filter((e) => e.dateKey === day.date);
    const merged = [...curated];
    for (const auto of autoForDay) {
      const autoKey = sortKeyMinutes(auto);
      if (autoKey == null) {
        merged.push(auto);
        continue;
      }
      let insertAt = merged.length;
      for (let i = 0; i < merged.length; i++) {
        const key = sortKeyMinutes(merged[i]);
        if (key != null && key > autoKey) {
          insertAt = i;
          break;
        }
      }
      merged.splice(insertAt, 0, auto);
    }
    return { ...day, events: merged };
  });
}
