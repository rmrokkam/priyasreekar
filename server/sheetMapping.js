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
//     time elsewhere) — pulls venue/address/notes through, never touches
//     displayTime
//
// Venue and notes sync from the sheet for every kind above, regardless —
// the static venue/note in weddingData.js is only the fallback shown
// before the first sync.
export const EVENT_DETAILS_MAP = {
  'thu-airport-pickups': { label: 'Airport Pickups', displayKind: 'verbatim' },
  // Breakfast has no set time in the sheet (the static "Morning" fallback
  // stays), but still date-disambiguated so a sheet-added time/venue would
  // sync correctly rather than grabbing some other day's Breakfast row.
  'thu-breakfast': { label: 'Breakfast', date: 'Thu, Nov 19', displayKind: 'verbatim' },
  'thu-lunch': { label: 'Lunch', date: 'Thu, Nov 19', displayKind: 'verbatim' },
  'thu-sangeet': { label: 'Be at the Hall', displayKind: 'range-fixed-end', fixedEndDisplay: '12:00 AM', fixedEnd24: '00:00' },
  'thu-dinner': { label: 'Dinner', date: 'Thu, Nov 19', displayKind: 'verbatim' },
  'fri-breakfast': { label: 'Breakfast', date: 'Fri, Nov 20', displayKind: 'verbatim' },
  'fri-photoshoot': { label: 'Photo Shoot', displayKind: 'onwards' },
  'fri-durga-gudi-trips': { label: 'Durga Gudi Trips', displayKind: 'onwards' },
  'fri-lunch': { label: 'Lunch', date: 'Fri, Nov 20', displayKind: 'verbatim' },
  'fri-dinner': { label: 'Dinner', date: 'Fri, Nov 20', displayKind: 'verbatim' },
  'sat-breakfast': { label: 'Breakfast', date: 'Sat, Nov 21', displayKind: 'verbatim' },
  'sat-haldi': { startLabel: 'Priya Ready for Haldi', endLabel: 'Haldi Completion', displayKind: 'range' },
  'sat-pellikuturu': { label: 'Pelli Koothuru', displayKind: 'onwards' },
  // "Lunch"/"Dinner" alone aren't unique — the sheet now has a generic
  // daily Breakfast/Lunch/Dinner row for every day — so every one of these
  // needs the date to find the right row.
  'sat-lunch': { label: 'Lunch', date: 'Sat, Nov 21', displayKind: 'verbatim' },
  'sat-mehendi': { label: 'Mehendi', displayKind: 'onwards' },
  'sat-dinner': { label: 'Dinner', date: 'Sat, Nov 21', displayKind: 'verbatim' },
  'sun-vratam': {
    label: 'Satyanarayana Swamy Vratham / Pooja with Priya',
    displayKind: 'range-fixed-end',
    fixedEndDisplay: '7:00 AM',
    fixedEnd24: '07:00',
  },
  'sun-leave-vinukonda': { label: 'Leave for Vinukonda', displayKind: 'exact' },
  // "Brunch" is this family's name for Sunday's late-morning meal — the
  // sheet still just calls it "Lunch" (there's no separate "Brunch" row).
  'sun-brunch': { label: 'Lunch', date: 'Sun, Nov 22', displayKind: 'verbatim' },
  'sun-groom-party-coordination': { label: 'Groom Party Coordination', displayKind: 'verbatim' },
  'sun-bring-groom-party': { label: 'Bring Groom Party to Vididhi Illu', displayKind: 'exact' },
  'sun-groom-party-lunch': { label: 'Arrange Groom Party Lunch', displayKind: 'verbatim' },
  'sun-wedding-event': { label: 'Marriage', displayKind: 'address-only' },
  'sun-muhurtham': { label: 'Marriage', displayKind: 'address-only' },
  'sun-dinner': { label: 'Dinner', date: 'Sun, Nov 22', displayKind: 'verbatim' },
};
