// Structural skeleton for the wedding schedule — which days exist, which
// events happen on each, in what order, and what to call each one. This is
// deliberately NOT where venue/address/note live anymore: every event here
// has a matching entry in server/sheetMapping.js's EVENT_DETAILS_MAP, which
// pulls venue/address/note straight from the "Event Details" sheet tab on
// every sync (server/sheetEnrichment.js) — the sheet is the single source
// of truth for that content, so it's never duplicated here where it could
// drift out of sync (which is exactly what happened before this file was
// cleaned up: a few venues here had gone stale against the sheet).
//
// `timeKind` drives how the time is displayed (so the "onwards"/"से"/"నుండి"
// qualifier can be translated instead of baked into a fixed English string):
//   - 'onwards': shown as "<displayTime> <onwards-word>" (e.g. "12:30 PM onwards")
//   - 'range':    shown as "<displayStart> – <displayEnd>" (no qualifier word)
//   - 'exact':    shown as just "<displayTime>" verbatim (a precise moment,
//                 or vague/relative text like "Before Noon" — either way, just
//                 printed as-is)
//
// `displayTime`/`displayStart`/`displayEnd`/`start`/`end` below ARE still
// real fallback values, not stale duplicates — they're only ever shown
// for the handful of events whose sheet row has no time value at all
// (e.g. Breakfast), or in the first second or two after a fresh server
// start before the first sheet sync completes. Every event with a real
// sheet time gets it overridden immediately regardless.
//
// `venue`/`address`/`note` are deliberately omitted below (not even null)
// — they come from the sheet alone; see EVENT_DETAILS_MAP.

export const WEDDING = {
  dateRangeDisplay: 'November 19 – 22, 2026',
};

export const SCHEDULE = [
  {
    dayLabel: 'Thursday',
    date: '2026-11-19',
    dateDisplay: 'Nov 19, 2026',
    events: [
      {
        id: 'thu-airport-pickups',
        title: 'Airport Pickups',
        timeKind: 'exact',
        displayTime: 'All Day',
      },
      {
        id: 'thu-breakfast',
        title: 'Breakfast',
        timeKind: 'exact',
        displayTime: 'Morning',
      },
      {
        id: 'thu-lunch',
        title: 'Lunch',
        timeKind: 'onwards',
        displayTime: '12:30 PM',
        start: '12:30',
        end: '14:30',
      },
      {
        id: 'thu-sangeet',
        title: 'Sangeet',
        timeKind: 'range',
        displayStart: '7:30 PM',
        displayEnd: '12:00 AM',
        start: '19:30',
        end: '00:00',
        endDate: '2026-11-20',
      },
      {
        id: 'thu-dinner',
        title: 'Dinner',
        timeKind: 'exact',
        displayTime: 'Evening',
      },
    ],
  },
  {
    dayLabel: 'Friday',
    date: '2026-11-20',
    dateDisplay: 'Nov 20, 2026',
    events: [
      {
        id: 'fri-breakfast',
        title: 'Breakfast',
        timeKind: 'exact',
        displayTime: 'Morning',
      },
      {
        id: 'fri-photoshoot',
        title: 'Family Photoshoot',
        timeKind: 'onwards',
        displayTime: '11:00 AM',
        start: '11:00',
        end: '13:00',
      },
      {
        id: 'fri-lunch',
        title: 'Lunch',
        timeKind: 'onwards',
        displayTime: '12:30 PM',
        start: '12:30',
        end: '14:30',
      },
      {
        id: 'fri-durga-gudi-trips',
        title: 'Durga Gudi Trips',
        timeKind: 'onwards',
        displayTime: '3:00 PM',
        start: '15:00',
        end: '17:00',
      },
      {
        id: 'fri-dinner',
        title: 'Dinner',
        timeKind: 'onwards',
        displayTime: '7:30 PM',
        start: '19:30',
        end: '21:30',
      },
    ],
  },
  {
    dayLabel: 'Saturday',
    date: '2026-11-21',
    dateDisplay: 'Nov 21, 2026',
    events: [
      {
        id: 'sat-breakfast',
        title: 'Breakfast',
        timeKind: 'exact',
        displayTime: 'Morning',
      },
      {
        id: 'sat-haldi',
        title: 'Haldi (Muhurtham)',
        timeKind: 'range',
        displayStart: '8:15 AM',
        displayEnd: '9:30 AM',
        start: '08:15',
        end: '09:30',
      },
      {
        id: 'sat-pellikuturu',
        title: 'Pellikuturu',
        timeKind: 'onwards',
        displayTime: '11:00 AM',
        start: '11:00',
        end: '13:00',
      },
      {
        id: 'sat-lunch',
        title: 'Lunch',
        timeKind: 'exact',
        displayTime: 'Following Pelli Koothuru Ceremony',
      },
      {
        id: 'sat-mehendi',
        title: 'Mehendi',
        timeKind: 'onwards',
        displayTime: '3:00 PM',
        start: '15:00',
        end: '17:00',
      },
      {
        id: 'sat-dinner',
        title: 'Dinner',
        timeKind: 'onwards',
        displayTime: '7:30 PM',
        start: '19:30',
        end: '21:30',
      },
    ],
  },
  {
    dayLabel: 'Sunday',
    date: '2026-11-22',
    dateDisplay: 'Nov 22, 2026',
    events: [
      {
        id: 'sun-vratam',
        title: 'Vratam',
        timeKind: 'range',
        displayStart: '4:00 AM',
        displayEnd: '7:00 AM',
        start: '04:00',
        end: '07:00',
      },
      {
        id: 'sun-leave-vinukonda',
        title: 'Leave for Vinukonda',
        timeKind: 'exact',
        displayTime: '6:00 AM',
        start: '06:00',
        end: '07:00',
      },
      {
        id: 'sun-brunch',
        title: 'Brunch',
        timeKind: 'onwards',
        displayTime: '10:30 AM',
        start: '10:30',
        end: '12:30',
      },
      {
        id: 'sun-groom-party-coordination',
        title: 'Groom Party Coordination',
        timeKind: 'exact',
        displayTime: 'Before Noon',
      },
      {
        id: 'sun-bring-groom-party',
        title: 'Bring Groom Party to Vididhi Illu',
        timeKind: 'exact',
        displayTime: '12:00 PM',
        start: '12:00',
        end: '13:00',
      },
      {
        id: 'sun-groom-party-lunch',
        title: 'Arrange Groom Party Lunch',
        timeKind: 'exact',
        displayTime: 'Lunch',
      },
      {
        id: 'sun-wedding-event',
        title: 'Wedding Event (Programme Begins)',
        timeKind: 'onwards',
        displayTime: '3:00 PM',
        start: '15:00',
        end: '17:00',
      },
      {
        id: 'sun-muhurtham',
        title: 'Muhurtham',
        timeKind: 'exact',
        displayTime: '8:53 PM',
        start: '20:53',
        end: '21:53',
      },
      {
        id: 'sun-dinner',
        title: 'Dinner',
        timeKind: 'exact',
        displayTime: 'Evening',
      },
    ],
  },
];
