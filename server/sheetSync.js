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

function parseFoodArrangements(workbook) {
  const ws = workbook.getWorksheet('Food Arrangements');
  if (!ws) return [];
  const rows = [];
  ws.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return; // header
    const dateValue = row.getCell(2).value;
    const dateKey = toDateKey(dateValue);
    if (!dateKey) return;
    rows.push({
      date: dateKey,
      breakfast: cellText(row.getCell(3)),
      lunch: cellText(row.getCell(4)),
      dinner: cellText(row.getCell(5)),
    });
  });
  return rows;
}

// Columns: Hotel(1) Room(2) Party(3) Name(4) [name](5) [name](6)
// date-columns(7-12) blank(13) Check In(14). The "Check In" text isn't
// filled in on every row — it's really a per-Party note (e.g. "Bride
// Party refer to 'Rokkam Party Bride'") stated once wherever it happens to
// be, so it's collected separately as general instructions rather than
// attached to the one row it's physically sitting in.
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

function parseEventDetails(workbook) {
  const ws = workbook.getWorksheet('Event Details');
  if (!ws) return [];
  const rows = [];
  ws.eachRow((row, rowNumber) => {
    if (rowNumber <= 2) return; // title row + header row
    const label = cellText(row.getCell(2));
    if (!label) return;
    rows.push({
      dateTimeRaw: cellText(row.getCell(1)),
      label,
      venue: cellText(row.getCell(3)),
      address: cellText(row.getCell(6)),
    });
  });
  return rows;
}

let cached = { dressCodes: [], foodArrangements: [], rooms: [], checkInNotes: [], travel: [], eventDetails: [], lastSynced: null };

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
