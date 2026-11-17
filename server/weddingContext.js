import { WEDDING, SCHEDULE } from '../src/wedding/weddingData.js';
import { getSheetData } from './sheetSync.js';
import { getEventEnrichment } from './sheetEnrichment.js';

// Renders the schedule into plain text for the assistant's system prompt.
// This is the same SCHEDULE the frontend renders, merged with the same
// live schedule-time/address overrides the frontend applies, so the
// agent's knowledge and the page's displayed schedule can never drift
// apart — including the live-synced "Event Details" time/location updates.
function formatEventTime(event) {
  if (event.timeKind === 'range') {
    return `${event.displayStart} - ${event.displayEnd}`;
  }
  if (event.timeKind === 'onwards') {
    return `${event.displayTime} onwards`;
  }
  return event.displayTime;
}

export function buildScheduleContext() {
  const { scheduleOverrides } = getEventEnrichment();
  const lines = [`Wedding dates: ${WEDDING.dateRangeDisplay}`, ''];

  for (const day of SCHEDULE) {
    lines.push(`${day.dayLabel}, ${day.dateDisplay}:`);
    for (const baseEvent of day.events) {
      const event = { ...baseEvent, ...(scheduleOverrides[baseEvent.id] || {}) };
      const venue = event.address ? `${event.venue} (${event.address})` : `${event.venue} (exact address not yet available)`;
      const note = event.note ? ` [Note: ${event.note}]` : '';
      lines.push(`  - ${formatEventTime(event)}: ${event.title} at ${venue}${note}`);
    }
    lines.push('');
  }

  return lines.join('\n').trim();
}

// Live data synced from the Google Sheet (see sheetSync.js) — rebuilt per
// request rather than cached, so a sheet edit reaches the agent on its
// next poll without needing a server restart.
export function buildSheetContext() {
  const { dressCodes, foodArrangements, rooms, checkInNotes, travel, lastSynced } = getSheetData();
  const lines = [];

  if (dressCodes.length) {
    lines.push('Dress code by event:');
    for (const row of dressCodes) {
      lines.push(`  - ${row.event}: Men - ${row.men || 'n/a'}; Women - ${row.women || 'n/a'}; Girls - ${row.girls || 'n/a'}; Boys - ${row.boys || 'n/a'}`);
    }
    lines.push('');
  }

  if (foodArrangements.length) {
    lines.push('Food arrangements by date (where each meal is sourced from):');
    for (const row of foodArrangements) {
      lines.push(`  - ${row.date}: Breakfast - ${row.breakfast || 'n/a'}; Lunch - ${row.lunch || 'n/a'}; Dinner - ${row.dinner || 'n/a'}`);
    }
    lines.push('');
  }

  if (rooms.length) {
    lines.push('Room assignments:');
    for (const row of rooms) {
      const dateRange = row.dates.length ? ` (staying: ${row.dates.join(', ')})` : '';
      const party = row.party ? ` [Party: ${row.party}]` : '';
      lines.push(`  - ${row.hotel}${row.roomType ? ` (${row.roomType})` : ''}: ${row.occupants.join(', ')}${party}${dateRange}`);
    }
    lines.push('');
  }

  if (checkInNotes.length) {
    lines.push(
      'Hotel check-in instructions (general, by Party — not tied to any specific room row above): to answer a check-in question, find the guest by name in Room assignments, read their [Party] value, then use the matching instruction below:',
    );
    for (const note of checkInNotes) {
      lines.push(`  - ${note}`);
    }
    lines.push('');
  }

  if (travel.length) {
    lines.push('Travel (arrivals / departures):');
    for (const row of travel) {
      const arrival = row.arrivalDate ? `Arrives ${row.arrivalDate}${row.arrivalTime ? ` at ${row.arrivalTime}` : ''}${row.arrivalDetails ? ` (${row.arrivalDetails})` : ''}` : null;
      const departure = row.departureDate ? `Departs ${row.departureDate}${row.departureDetails ? ` (${row.departureDetails})` : ''}` : null;
      const who = row.familyMembers || row.departureFamilyMember || 'Unspecified guest(s)';
      lines.push(`  - ${who}: ${[arrival, departure].filter(Boolean).join('; ') || 'details pending'}${row.pickUp ? `; pickup: ${row.pickUp}` : ''}${row.notes ? `; note: ${row.notes}` : ''}`);
    }
    lines.push('');
  }

  if (lastSynced) {
    lines.push(`(This information was last synced from the wedding planning sheet at ${lastSynced}.)`);
  }

  return lines.join('\n').trim();
}

// Facts not yet finalized — listed explicitly so the assistant says "not
// available yet" instead of guessing or refusing outright.
export const PENDING_INFO = ['Exact venue addresses are not available yet (only venue names are known so far).', 'Car assignments are still being finalized.'];
