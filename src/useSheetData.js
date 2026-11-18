import { useEffect, useState } from 'react';

const EMPTY = {
  dressCodeByEventId: {},
  foodByEventId: {},
  scheduleOverrides: {},
  autoEvents: [],
  rooms: [],
  checkInNotes: [],
  travel: [],
  weddingDayPlan: [],
  lastSynced: null,
};
const REFRESH_MS = 5 * 60 * 1000; // matches the backend's own sheet poll cadence

// Fetches the data synced from the Google Sheet (see server/sheetSync.js).
// Polled on an interval rather than once, so an edit to the sheet reaches
// an already-open tab without the guest needing to reload.
export function useSheetData() {
  const [data, setData] = useState(EMPTY);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const res = await fetch('/api/wedding/data');
        if (!res.ok) return;
        const json = await res.json();
        if (!cancelled) setData(json);
      } catch {
        // keep showing the last-known data on a transient network error
      }
    };

    load();
    const interval = setInterval(load, REFRESH_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return data;
}
