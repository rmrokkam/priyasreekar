// Fixed lookups bridging the Google Sheet's rows to our existing schedule
// event ids (see src/wedding/weddingData.js). Deliberately NOT fuzzy-matched
// by date alone — the sheet has multiple dress-code rows on the same day
// (e.g. Pellikuthuru/Haldi and Mehendi are both on Nov 21), so matching by
// the sheet's own "Event" label is the only reliable way to attach the
// right row to the right card. If the sheet's Event column text changes,
// this mapping silently stops matching (falls back to "no dress code
// found") rather than risk attaching the wrong attire to the wrong event.
export const DRESS_CODE_EVENT_MAP = {
  'thu-sangeet': 'Sangeet',
  'fri-photoshoot': 'Family Photo Shoot',
  'sat-haldi': 'Pellikuthuru / Haldi',
  'sat-pellikuturu': 'Pellikuthuru / Haldi',
  'sat-mehendi': 'Mehendi',
  'sun-vratam': 'Satyanarayana Vratam',
  'sun-wedding-event': 'Wedding',
  'sun-muhurtham': 'Wedding',
};

// Maps schedule event ids to a date + which Food Arrangements column
// applies. Only meal-named events get a note — Sangeet already shows its
// own venue, so we don't duplicate that from the Dinner column.
export const FOOD_EVENT_MAP = {
  'thu-lunch': { date: '2026-11-19', meal: 'lunch' },
  'fri-lunch': { date: '2026-11-20', meal: 'lunch' },
  'fri-dinner': { date: '2026-11-20', meal: 'dinner' },
  'sat-lunch': { date: '2026-11-21', meal: 'lunch' },
  'sat-dinner': { date: '2026-11-21', meal: 'dinner' },
  'sun-brunch': { date: '2026-11-22', meal: 'lunch' },
};
