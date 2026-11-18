import ExcelJS from 'exceljs';
import cron from 'node-cron';

const SHEET_EXPORT_URL = 'https://docs.google.com/spreadsheets/d/1aaHnT-cGMTpkHugr1u47luTtRI2RGf3K/export?format=xlsx';

// Defensive safety net — the Travel tab's "Family Members" cells have had
// phone numbers manually scrubbed, but this removes anything that still
// looks like one (sequences of digits, loosely allowing spaces/dashes,
// long enough to be a phone number) so a missed one doesn't reach the
// public site or the AI chatbot. Removes the whole number — plus a
// trailing "(Name)" echo, if present — rather than leaving a visible
// "[redacted]" marker, since that name is always already listed earlier
// in the same cell and the marker itself added no useful information.
function redactPhoneNumbers(value) {
  if (typeof value !== 'string') return value;
  return value
    .replace(/\+?\d[\d\s-]{8,}\d\s*(\([^)]*\))?/g, '')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

// Excel stores a time-only cell (e.g. "2:00 PM" with no date entered) as a
// fractional day against the epoch 1899-12-30 — ExcelJS hands that back as
// a real Date object, which would otherwise serialize as a nonsense
// 1899 timestamp. Detect that case and format as a plain time instead.
function formatDateCell(date) {
  const isTimeOnly = date.getUTCFullYear() < 1900;
  if (isTimeOnly) {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' });
  }
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

// The sheet's own authors use a lone dash to mean "nothing here" (seen in
// Travel, Dress Codes, etc.) — treat that as empty everywhere rather than
// showing a stray "—" as if it were real content (e.g. "2:00 PM — —").
function isPlaceholderDash(text) {
  return text === '—' || text === '–' || text === '-';
}

// The sheet's own phrasing ("...for Check in at Hotel") reads like a cross-
// reference rather than an instruction — reword it to tell the guest where
// to actually go.
function clarifyCheckInNote(text) {
  return text.replace(/\s*for\s+check[\s-]?in\s+at\s+hotel\.?$/i, ' at the check-in counter at the hotel.');
}

function cellText(cell) {
  const value = cell?.value;
  if (value == null) return null;
  if (typeof value === 'object' && value.richText) {
    const text = redactPhoneNumbers(value.richText.map((t) => t.text).join(''));
    return isPlaceholderDash(text) ? null : text;
  }
  if (value instanceof Date) return formatDateCell(value);
  const text = redactPhoneNumbers(String(value).trim()) || null;
  return text && isPlaceholderDash(text) ? null : text;
}

function toDateKey(value) {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }
  return null;
}

function parseDressCodes(workbook) {
  const ws = workbook.getWorksheet('Dress Codes');
  if (!ws) return [];
  const rows = [];
  ws.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return; // header
    const event = cellText(row.getCell(2));
    if (!event || /^note:?$/i.test(event)) return;
    rows.push({
      date: cellText(row.getCell(1)),
      event,
      men: cellText(row.getCell(3)),
      women: cellText(row.getCell(4)),
      girls: cellText(row.getCell(5)),
      boys: cellText(row.getCell(6)),
    });
  });
  return rows;
}

const MONTH_ABBR_INDEX = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };

// Parses a short date like "Thu, Nov 19" (as used in both Food Arrangements
// and Event Details now) into a 'YYYY-MM-DD' key, for matching against
// FOOD_EVENT_MAP's fixed {date, meal} entries.
function parseShortDateToKey(text) {
  if (!text) return null;
  const match = text.match(/([A-Za-z]{3})[a-z]*\s+(\d{1,2})/);
  if (!match) return null;
  const monthIndex = MONTH_ABBR_INDEX[match[1].toLowerCase()];
  if (monthIndex == null) return null;
  return `2026-${String(monthIndex + 1).padStart(2, '0')}-${String(parseInt(match[2], 10)).padStart(2, '0')}`;
}

// Columns: Date(1) Breakfast Venue(2) Breakfast Ordered From(3)
// Lunch Venue(4) Lunch Ordered From(5) Dinner Venue(6) Dinner Ordered
// From(7). Only the Venue columns feed the site/AI — "Ordered From" (which
// caterer/vendor) is internal coordination detail, not something a guest
// needs to know. Header row position located by content rather than a
// fixed row number, same reasoning as Event Details below.
function parseFoodArrangements(workbook) {
  const ws = workbook.getWorksheet('Food Arrangements');
  if (!ws) return [];
  const rows = [];
  let headerSeen = false;
  ws.eachRow((row) => {
    const c1 = cellText(row.getCell(1));
    if (!headerSeen) {
      if (c1 === 'Date') headerSeen = true;
      return;
    }
    const dateKey = parseShortDateToKey(c1);
    if (!dateKey) return;
    rows.push({
      date: dateKey,
      breakfast: cellText(row.getCell(2)),
      lunch: cellText(row.getCell(4)),
      dinner: cellText(row.getCell(6)),
    });
  });
  return rows;
}

// Columns: Hotel(1) Room(2) Party(3) Name(4) [name](5) [name](6)
// date-columns(7-11) Room No(12) blank(13) Check In(14). The "Check In" text
// isn't filled in on every row — it's really a per-Party note (e.g. "Bride
// Party refer to 'Rokkam Party Bride'") stated once wherever it happens to
// be, so it's collected separately as general instructions rather than
// attached to the one row it's physically sitting in. Column 12 ("Room No")
// falls out of the date-column scan below automatically, since its header
// text isn't a Date value.
function parseRooms(workbook) {
  const ws = workbook.getWorksheet('Rooms');
  if (!ws) return { rows: [], checkInNotes: [] };
  let dateColumns = []; // [{ col, dateKey }]
  const rows = [];
  const checkInNotes = [];
  ws.eachRow((row, rowNumber) => {
    if (rowNumber === 1) {
      dateColumns = [7, 8, 9, 10, 11, 12]
        .map((col) => ({ col, dateKey: toDateKey(row.getCell(col).value) }))
        .filter((d) => d.dateKey);
      return;
    }
    const hotel = cellText(row.getCell(1));
    if (!hotel) return;
    const occupants = [4, 5, 6].map((col) => cellText(row.getCell(col))).filter(Boolean);
    if (occupants.length === 0) return;
    const dates = dateColumns
      .filter(({ col }) => cellText(row.getCell(col)))
      .map(({ dateKey }) => dateKey);
    const checkIn = cellText(row.getCell(14));
    const clarifiedCheckIn = checkIn ? clarifyCheckInNote(checkIn) : checkIn;
    if (clarifiedCheckIn && !checkInNotes.includes(clarifiedCheckIn)) checkInNotes.push(clarifiedCheckIn);
    rows.push({
      hotel,
      roomType: cellText(row.getCell(2)),
      party: cellText(row.getCell(3)),
      occupants,
      dates,
      roomNumber: cellText(row.getCell(12)),
    });
  });
  return { rows, checkInNotes };
}

function parseTravel(workbook) {
  const ws = workbook.getWorksheet('Travel');
  if (!ws) return [];
  const rows = [];
  ws.eachRow((row, rowNumber) => {
    if (rowNumber <= 2) return; // two header rows
    const arrivalDate = cellText(row.getCell(1));
    const departureDate = cellText(row.getCell(6));
    const familyMembers = cellText(row.getCell(4));
    const departureFamilyMember = cellText(row.getCell(8));
    if (!arrivalDate && !departureDate && !familyMembers) return;
    rows.push({
      arrivalDate,
      arrivalTime: cellText(row.getCell(2)),
      arrivalDetails: cellText(row.getCell(3)),
      familyMembers,
      pickUp: cellText(row.getCell(5)),
      departureDate,
      departureDetails: cellText(row.getCell(7)),
      departureFamilyMember,
      notes: cellText(row.getCell(9)),
    });
  });
  return rows;
}

const MONTH_NAMES_FULL = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const MONTH_NAME_DAY_RE = new RegExp(`^(${MONTH_NAMES_FULL.join('|')})\\s+(\\d{1,2})\\b`, 'i');

// The "Wedding Day Plan" tab isn't a clean grid like the other tabs — it's
// a free-form, hand-authored run-of-show: a day divider, then a mix of
// sub-section labels/notes (a lone line in column A) and small tables (a
// "Time/Event/Details" or "Person/Responsibility" header row followed by
// data rows), repeated for each day. Rather than guess at a fixed layout
// (which broke badly for the Rooms tab when a column got inserted), this
// walks the rows and classifies each one by shape, so it stays correct
// even as rows are added/removed on either side of it.
function parseWeddingDayPlan(workbook) {
  const ws = workbook.getWorksheet('Wedding Day Plan');
  if (!ws) return [];

  const days = [];
  let currentDay = null;
  let tableMode = null; // null | 'time' | 'person'

  // dateKey (YYYY-MM-DD) lets the frontend format the heading natively per
  // language via Intl, instead of needing a manual day-heading translation
  // that would break the moment the date wording changes.
  const startDay = (heading, dateKey) => {
    currentDay = { heading, dateKey: dateKey ?? null, blocks: [] };
    days.push(currentDay);
    tableMode = null;
  };

  ws.eachRow((row) => {
    const c1 = cellText(row.getCell(1));
    const c2 = cellText(row.getCell(2));
    const c3 = cellText(row.getCell(3));
    if (!c1 && !c2 && !c3) return; // blank separator row

    // A lone cell that's either a real date or reads like "November 21
    // (Saturday)" marks the start of a new day.
    if (c1 && !c2 && !c3) {
      const rawValue = row.getCell(1).value;
      const isFullDate = rawValue instanceof Date && rawValue.getUTCFullYear() >= 1900;
      if (isFullDate) {
        // Match the sheet's own "Month Day (Weekday)" style rather than
        // cellText's plain "Mon D, YYYY" (which drops the weekday).
        const weekday = rawValue.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
        startDay(`${c1} (${weekday})`, toDateKey(rawValue));
        return;
      }
      const monthDayMatch = c1.match(MONTH_NAME_DAY_RE);
      if (monthDayMatch) {
        const monthIndex = MONTH_NAMES_FULL.findIndex((m) => m.toLowerCase() === monthDayMatch[1].toLowerCase());
        const dateKey = `2026-${String(monthIndex + 1).padStart(2, '0')}-${String(parseInt(monthDayMatch[2], 10)).padStart(2, '0')}`;
        startDay(c1, dateKey);
        return;
      }
    }

    if (!currentDay) startDay('Wedding Day');

    // Table header rows switch what kind of data rows follow.
    if (c1 === 'Time' && c2) {
      tableMode = 'time';
      return;
    }
    if (c1 === 'Person' && c2) {
      tableMode = 'person';
      return;
    }

    // A lone line that isn't a day marker or table header is a sub-section
    // label or standalone note — render in sequence, same as the sheet.
    if (c1 && !c2 && !c3) {
      tableMode = null;
      currentDay.blocks.push({ type: 'note', text: c1 });
      return;
    }

    if (tableMode === 'time' && c1 && c2) {
      currentDay.blocks.push({ type: 'event', time: c1, event: c2, details: c3 });
      return;
    }
    if (tableMode === 'person' && c1 && c2) {
      currentDay.blocks.push({ type: 'person', person: c1, responsibility: c2 });
    }
  });

  return days;
}

// Columns: Date(1) Time(2) Event/Task(3) Venue(4) Owner of Task(5)
// General Notes(6) Venue Address(7). Date and Time are separate columns
// (e.g. "Thu, Nov 19" / a real time-of-day value or free text like "Before
// Noon") rather than one combined string — Time already comes back from
// cellText() as a clean clock string ("7:30 PM") when it's a real time, so
// no regex date/time extraction is needed here at all. The header row
// position has moved before (title rows + a blank-row count that isn't
// fixed), so this locates it by content ("Event / Task" in column 3)
// instead of a hardcoded row number.
function parseEventDetails(workbook) {
  const ws = workbook.getWorksheet('Event Details');
  if (!ws) return [];
  const rows = [];
  let headerSeen = false;
  ws.eachRow((row) => {
    const label = cellText(row.getCell(3));
    if (!headerSeen) {
      if (label === 'Event / Task') headerSeen = true;
      return;
    }
    if (!label) return;
    const date = cellText(row.getCell(1));
    rows.push({
      date,
      dateKey: parseShortDateToKey(date),
      time: cellText(row.getCell(2)),
      label,
      venue: cellText(row.getCell(4)),
      owner: cellText(row.getCell(5)),
      notes: cellText(row.getCell(6)),
      address: cellText(row.getCell(7)),
    });
  });
  return rows;
}

let cached = {
  dressCodes: [],
  foodArrangements: [],
  rooms: [],
  checkInNotes: [],
  travel: [],
  eventDetails: [],
  weddingDayPlan: [],
  lastSynced: null,
};

export function getSheetData() {
  return cached;
}

export async function syncSheetData() {
  const res = await fetch(SHEET_EXPORT_URL);
  if (!res.ok) {
    throw new Error(`Sheet export fetch failed: ${res.status}`);
  }
  const buffer = await res.arrayBuffer();
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(buffer);

  const { rows: rooms, checkInNotes } = parseRooms(workbook);

  cached = {
    dressCodes: parseDressCodes(workbook),
    foodArrangements: parseFoodArrangements(workbook),
    rooms,
    checkInNotes,
    travel: parseTravel(workbook),
    eventDetails: parseEventDetails(workbook),
    weddingDayPlan: parseWeddingDayPlan(workbook),
    lastSynced: new Date().toISOString(),
  };
  return cached;
}

export function startSheetSync({ intervalCron = '*/5 * * * *' } = {}) {
  syncSheetData().catch((err) => console.error('Initial sheet sync failed:', err));
  cron.schedule(intervalCron, () => {
    syncSheetData().catch((err) => console.error('Sheet sync failed:', err));
  });
}
