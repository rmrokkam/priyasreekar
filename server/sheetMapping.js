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

// Live-syncs time + address for events sourced from the "Event Details"
// tab, matched by its exact "Event / Task" label text (same reasoning as
// DRESS_CODE_EVENT_MAP — fixed mapping, not auto-discovery, so a brand new
// row in the sheet doesn't silently appear as a guest-facing event without
// a deliberate review). Deliberately excludes "General Notes" — those stay
// editorial/manual (see weddingData.js), not overwritten by the sheet.
//
// displayKind:
//   - 'onwards'/'exact': a single clock time parsed from the sheet
//   - 'range': two labels (startLabel/endLabel), both parsed from the sheet
//   - 'range-fixed-end': one label gives the start; the end stays whatever
//     is hardcoded here, since the sheet doesn't state it
//   - 'verbatim': shows the sheet's raw text if it isn't a parseable clock
//     time (e.g. "Before Noon") — same fallback as the static data already
//     used for these
//   - 'address-only': the sheet's own date/time text is too vague to show
//     (e.g. "Nov 22 Evening" for an event that's already pinned to an exact
//     time elsewhere) — only pulls the address through, never touches
//     displayTime
export const EVENT_DETAILS_MAP = {
  'thu-airport-pickups': { label: 'Airport Pickups', displayKind: 'verbatim' },
  'thu-sangeet': { label: 'Be at the Hall', displayKind: 'range-fixed-end', fixedEndDisplay: '12:00 AM', fixedEnd24: '00:00' },
  'fri-photoshoot': { label: 'Photo Shoot', displayKind: 'onwards' },
  'sat-haldi': { startLabel: 'Priya Ready for Haldi', endLabel: 'Haldi Completion', displayKind: 'range' },
  'sat-pellikuturu': { label: 'Pelli Koothuru', displayKind: 'onwards' },
  'sat-lunch': { label: 'Lunch', displayKind: 'verbatim' },
  'sat-mehendi': { label: 'Mehendi', displayKind: 'onwards' },
  'sun-vratam': {
    label: 'Satyanarayana Swamy Vratham / Pooja with Priya',
    displayKind: 'range-fixed-end',
    fixedEndDisplay: '7:00 AM',
    fixedEnd24: '07:00',
  },
  'sun-leave-vinukonda': { label: 'Leave for Vinukonda', displayKind: 'exact' },
  'sun-groom-party-coordination': { label: 'Groom Party Coordination', displayKind: 'verbatim' },
  'sun-bring-groom-party': { label: 'Bring Groom Party to Vididhi Illu', displayKind: 'exact' },
  'sun-groom-party-lunch': { label: 'Arrange Groom Party Lunch', displayKind: 'verbatim' },
  'sun-wedding-event': { label: 'Marriage', displayKind: 'address-only' },
  'sun-muhurtham': { label: 'Marriage', displayKind: 'address-only' },
};
