// Source of truth for the wedding schedule.
// Manually transcribed from the Google Sheet's "Event Details" tab (free-text
// dates/times there aren't safely auto-parseable — see server/sheetSync.js
// for the tabs that ARE live-synced). Re-sync this file by hand if that tab
// is edited again.
//
// `timeKind` drives how the time is displayed (so the "onwards"/"से"/"నుండి"
// qualifier can be translated instead of baked into a fixed English string):
//   - 'onwards': shown as "<displayTime> <onwards-word>" (e.g. "12:30 PM onwards")
//   - 'range':    shown as "<displayStart> – <displayEnd>" (no qualifier word)
//   - 'exact':    shown as just "<displayTime>" verbatim (a precise moment,
//                 or vague/relative text like "Before Noon" — either way, just
//                 printed as-is)
//
// `start`/`end` (24h) are only used to generate .ics reminders. An event
// with no `start` simply gets no "+ Calendar" button (there's no real clock
// time to add — e.g. "Following Pelli Koothuru Ceremony").
//
// `address` is intentionally null until a real address is known — the UI
// only renders a "Get Directions" link once one is filled in.
//
// `note` is optional extra context shown under the venue (and included in
// the AI's context) — carried over from the sheet's "General Notes" column.

export const WEDDING = {
  dateRangeDisplay: 'November 19 – 22, 2026',
};

const MEHER_HOME_ADDRESS = '26-20-5, Swamy St, beside G3 (Raj, Beside Raj Yuvaraj Theatre, Gandhi Nagar, Vijayawada, Andhra Pradesh 520003';
const VIDIDHI_ILLU_ADDRESS = 'Valluru Purnachandra Rao Rd, Chandra Mouli Puram, Sriram Nagar, Vijayawada, Andhra Pradesh 520010';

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
        venue: 'Airport',
        address: null,
      },
      {
        id: 'thu-lunch',
        title: 'Lunch',
        timeKind: 'onwards',
        displayTime: '12:30 PM',
        venue: 'Meher Home',
        address: null,
        start: '12:30',
        end: '14:30',
      },
      {
        id: 'thu-sangeet',
        title: 'Sangeet',
        timeKind: 'range',
        displayStart: '7:30 PM',
        displayEnd: '12:00 AM',
        venue: '24K Convention Center',
        address: null,
        note: 'Everyone required should be at the hall by 7:30 PM.',
        start: '19:30',
        end: '00:00',
        endDate: '2026-11-20',
      },
    ],
  },
  {
    dayLabel: 'Friday',
    date: '2026-11-20',
    dateDisplay: 'Nov 20, 2026',
    events: [
      {
        id: 'fri-photoshoot',
        title: 'Family Photoshoot',
        timeKind: 'onwards',
        displayTime: '11:00 AM',
        venue: 'Madhuram (Goutham Sridevi Residence)',
        address: null,
        start: '11:00',
        end: '13:00',
      },
      {
        id: 'fri-lunch',
        title: 'Lunch',
        timeKind: 'onwards',
        displayTime: '12:30 PM',
        venue: 'Madhuram (Goutham Sridevi Residence)',
        address: null,
        start: '12:30',
        end: '14:30',
      },
      {
        id: 'fri-dinner',
        title: 'Dinner',
        timeKind: 'onwards',
        displayTime: '7:30 PM',
        venue: 'Hotel Ilapuram',
        address: null,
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
        id: 'sat-haldi',
        title: 'Haldi (Muhurtham)',
        timeKind: 'range',
        displayStart: '8:15 AM',
        displayEnd: '9:30 AM',
        venue: 'Meher Home',
        address: MEHER_HOME_ADDRESS,
        start: '08:15',
        end: '09:30',
      },
      {
        id: 'sat-pellikuturu',
        title: 'Pellikuturu',
        timeKind: 'onwards',
        displayTime: '11:00 AM',
        venue: 'Meher Home',
        address: MEHER_HOME_ADDRESS,
        start: '11:00',
        end: '13:00',
      },
      {
        id: 'sat-lunch',
        title: 'Lunch',
        timeKind: 'exact',
        displayTime: 'Following Pelli Koothuru Ceremony',
        venue: 'Meher Home',
        address: MEHER_HOME_ADDRESS,
      },
      {
        id: 'sat-mehendi',
        title: 'Mehendi',
        timeKind: 'onwards',
        displayTime: '3:00 PM',
        venue: 'Meher Home',
        address: MEHER_HOME_ADDRESS,
        start: '15:00',
        end: '17:00',
      },
      {
        id: 'sat-dinner',
        title: 'Dinner',
        timeKind: 'onwards',
        displayTime: '7:30 PM',
        venue: 'Meher Home',
        address: MEHER_HOME_ADDRESS,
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
        venue: 'Meher Home',
        address: MEHER_HOME_ADDRESS,
        note: 'Prasanna and Rajani to participate; Rajani will coordinate with Poojari Garu.',
        start: '04:00',
        end: '07:00',
      },
      {
        id: 'sun-leave-vinukonda',
        title: 'Leave for Vinukonda',
        timeKind: 'exact',
        displayTime: '6:00 AM',
        venue: 'Meher Home',
        address: MEHER_HOME_ADDRESS,
        note: 'Praveen & Mani — car required; vehicle arrangement owner TBD.',
        start: '06:00',
        end: '07:00',
      },
      {
        id: 'sun-brunch',
        title: 'Brunch',
        timeKind: 'onwards',
        displayTime: '10:30 AM',
        venue: 'Meher Home',
        address: MEHER_HOME_ADDRESS,
        start: '10:30',
        end: '12:30',
      },
      {
        id: 'sun-groom-party-coordination',
        title: 'Groom Party Coordination',
        timeKind: 'exact',
        displayTime: 'Before Noon',
        venue: 'Vinukonda / Vididhi Illu',
        address: null,
        note: "Rajani to check details with Groom's Father and obtain groom party information.",
      },
      {
        id: 'sun-bring-groom-party',
        title: 'Bring Groom Party to Vididhi Illu',
        timeKind: 'exact',
        displayTime: '12:00 PM',
        venue: 'Vididhi Illu',
        address: VIDIDHI_ILLU_ADDRESS,
        note: 'Praveen & Mani — bringing groom party from Vinukonda, aiming for noon arrival.',
        start: '12:00',
        end: '13:00',
      },
      {
        id: 'sun-groom-party-lunch',
        title: 'Arrange Groom Party Lunch',
        timeKind: 'exact',
        displayTime: 'Lunch',
        venue: 'Vididhi Illu',
        address: VIDIDHI_ILLU_ADDRESS,
        note: 'Siddhu — coordinating lunch arrangements for the groom party.',
      },
      {
        id: 'sun-wedding-event',
        title: 'Wedding Event (Programme Begins)',
        timeKind: 'onwards',
        displayTime: '3:00 PM',
        venue: 'A Convention Centre',
        address: null,
        start: '15:00',
        end: '17:00',
      },
      {
        id: 'sun-muhurtham',
        title: 'Muhurtham',
        timeKind: 'exact',
        displayTime: '8:53 PM',
        venue: 'A Convention Centre',
        address: null,
        start: '20:53',
        end: '21:53',
      },
    ],
  },
];
