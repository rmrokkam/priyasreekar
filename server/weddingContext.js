import { WEDDING, SCHEDULE } from '../src/wedding/weddingData.js';

// Renders the schedule into plain text for the assistant's system prompt.
// This is the same SCHEDULE the frontend renders, so the agent's knowledge
// and the page's displayed schedule can never drift apart.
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
  const lines = [`Wedding dates: ${WEDDING.dateRangeDisplay}`, ''];

  for (const day of SCHEDULE) {
    lines.push(`${day.dayLabel}, ${day.dateDisplay}:`);
    for (const event of day.events) {
      const venue = event.address ? `${event.venue} (${event.address})` : `${event.venue} (exact address not yet available)`;
      lines.push(`  - ${formatEventTime(event)}: ${event.title} at ${venue}`);
    }
    lines.push('');
  }

  return lines.join('\n').trim();
}

// Facts not yet finalized — listed explicitly so the assistant says "not
// available yet" instead of guessing or refusing outright.
export const PENDING_INFO = [
  'Dress code / attire for each event is not finalized yet.',
  'Hotel and travel/stay assignments are not available yet.',
  'Exact venue addresses are not available yet (only venue names are known so far).',
];
