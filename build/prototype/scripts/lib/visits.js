// Frequently Visited ranking. Every store open is recorded in localStorage;
// the shelf ranks stores by visit count, most recent visit breaking ties.

const VISITS_KEY = 'prolook_store_visits_v1';

// DUMMY DATA: demo visit history so the shelf shows a rep mid-season on first
// load (by seeded store position). Real visits add to these counts.
const SEED_VISITS = [24, 19, 15, 9, 6, 4];
const SHELF_SIZE = 5;
const DAY_MS = 86400000;

export function readStoreVisits() {
  try {
    return JSON.parse(localStorage.getItem(VISITS_KEY) || '{}') || {};
  } catch (error) {
    return {};
  }
}

export function recordStoreVisit(id) {
  if (!id) return;
  try {
    const visits = readStoreVisits();
    const current = visits[id] || { n: 0, ts: 0 };
    visits[id] = { n: current.n + 1, ts: Date.now() };
    localStorage.setItem(VISITS_KEY, JSON.stringify(visits));
  } catch (error) {
    // Storage unavailable: the visit is simply not remembered.
  }
}

export function rankFrequentStores(stores, visits) {
  return stores
    .map((store, i) => {
      const record = visits[store.id];
      const seeded = store.seeded ? SEED_VISITS[i % SEED_VISITS.length] : 0;
      return { store, n: seeded + (record ? record.n : 0), ts: record ? record.ts : 0 };
    })
    .filter((entry) => entry.n > 0)
    .sort((a, b) => (b.n - a.n) || (b.ts - a.ts))
    .slice(0, SHELF_SIZE);
}

// "24 visits", or "25 visits · today / yesterday / Nov 3" once visited.
export function visitLabel(entry) {
  if (!entry.ts) return `${entry.n} visits`;
  const days = Math.floor((Date.now() - entry.ts) / DAY_MS);
  let when;
  if (days <= 0) when = 'today';
  else if (days === 1) when = 'yesterday';
  else when = new Date(entry.ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return `${entry.n} visits · ${when}`;
}
