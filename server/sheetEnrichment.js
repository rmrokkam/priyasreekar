import { getSheetData } from './sheetSync.js';
import { DRESS_CODE_EVENT_MAP, FOOD_EVENT_MAP } from './sheetMapping.js';

// Attaches sheet rows onto our fixed schedule event ids, for the frontend
// to merge onto the matching event card. See sheetMapping.js for why this
// is a fixed lookup rather than auto-matched by date.
export function getEventEnrichment() {
  const { dressCodes, foodArrangements, rooms, travel, lastSynced } = getSheetData();

  const dressCodeByEventId = {};
  for (const [eventId, eventLabel] of Object.entries(DRESS_CODE_EVENT_MAP)) {
    const row = dressCodes.find((r) => r.event?.trim().toLowerCase() === eventLabel.toLowerCase());
    if (row) {
      dressCodeByEventId[eventId] = { men: row.men, women: row.women, girls: row.girls, boys: row.boys };
    }
  }

  const foodByEventId = {};
  for (const [eventId, { date, meal }] of Object.entries(FOOD_EVENT_MAP)) {
    const row = foodArrangements.find((r) => r.date === date);
    if (row?.[meal]) {
      foodByEventId[eventId] = row[meal];
    }
  }

  return { dressCodeByEventId, foodByEventId, rooms, travel, lastSynced };
}
