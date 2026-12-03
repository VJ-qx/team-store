// Derives every Overview figure from the stores in scope: KPIs, ordering
// windows, roster bank rows and the top-stores leaderboard. Pure functions.
import { ROSTER_BANK_SEED_COUNTS } from '../data/stores.js';
import { formatDate, monogram, pluralize, storeColor, storeName } from './format.js';

const DAY_MS = 86400000;
const FALLBACK_REVENUE = 18420;
const LIVE_CAPTURES_KEY = 'prolook_bank_captures_v1';

// The prototype's fixed "today" for ordering windows.
const WINDOWS_TODAY = new Date('2026-06-04');
// DUMMY DATA: window fallbacks for stores without dates (by position mod 4).
const SEED_WINDOW_START = ['2026-05-20', '2026-05-01', '2026-04-10', '2026-05-25'];
const SEED_WINDOW_SPAN = [30, 60, 90, 60];
// DUMMY DATA: leaderboard figures by rank.
const SEED_CREATED = ['2026-01-14', '2026-02-03', '2026-02-27', '2026-03-19', '2026-04-08'];
const SEED_ROSTER_SIZE = [58, 55, 62, 48, 40];
const SEED_ORDERED_PCT = [92, 85, 78, 71, 64];
const SEED_TREND = [12.4, 8.1, -3.2, 5.6, 2.1];

function readLiveCaptures() {
  try {
    return (JSON.parse(localStorage.getItem(LIVE_CAPTURES_KEY) || '[]') || []).length;
  } catch (error) {
    return 0;
  }
}

function orderingWindows(scoped) {
  return scoped
    .map((store, i) => {
      const startIso = store.storeOpenStart || SEED_WINDOW_START[i % 4];
      const start = new Date(startIso);
      const end = store.storeOpenEnd
        ? new Date(store.storeOpenEnd)
        : new Date(new Date(startIso).getTime() + SEED_WINDOW_SPAN[i % 4] * DAY_MS);
      const total = Math.max((end - start) / DAY_MS, 1);
      const elapsed = Math.min(Math.max((WINDOWS_TODAY - start) / DAY_MS, 0), total);
      const name = storeName(store);
      return {
        id: store.id,
        name,
        color: storeColor(store),
        mono: monogram(name),
        pct: Math.round((elapsed / total) * 100),
        daysLeft: Math.max(Math.round((end - WINDOWS_TODAY) / DAY_MS), 0),
        dayCount: Math.max(Math.round((end - start) / DAY_MS), 1),
        raised: store.revenue || 0,
        startLabel: formatDate(start),
        endLabel: formatDate(end),
      };
    })
    .sort((a, b) => a.daysLeft - b.daysLeft)
    .slice(0, 4);
}

function rosterBankRows(scoped) {
  const liveCaptures = readLiveCaptures();
  return scoped
    .map((store) => {
      const name = storeName(store);
      const sport = store.sport || '—';
      let team;
      let counts;
      if (store.rosterProfile === 'teams-only') {
        counts = ROSTER_BANK_SEED_COUNTS['teams-only'];
        team = `18 teams mapped · no rosters yet · ${sport}`;
      } else if (store.rosterProfile === 'unstructured') {
        counts = ROSTER_BANK_SEED_COUNTS.unstructured;
        team = 'No teams set up · team gear locked';
      } else {
        counts = { proposed: 4 + liveCaptures, captures: 6 + liveCaptures };
        const rosterName = (store.storeType || 'league') === 'league' ? 'Lone Peak 8U' : (store.teamName || 'Team Roster');
        team = `${rosterName} · ${sport}`;
      }
      return {
        id: store.id,
        name,
        color: storeColor(store),
        mono: monogram(name),
        team,
        proposed: counts.proposed,
        captures: counts.captures,
      };
    })
    .sort((a, b) => b.proposed - a.proposed)
    .slice(0, 4);
}

function topStores(scoped, totalRevenue) {
  return [...scoped]
    .sort((a, b) => (b.revenue || 0) - (a.revenue || 0))
    .slice(0, 5)
    .map((store, i) => {
      const revenue = store.revenue || 0;
      const orders = Math.round(revenue / 44) + 6;
      const rosterSize = SEED_ROSTER_SIZE[i] ?? 50;
      const ordered = SEED_ORDERED_PCT[i] ?? 60;
      const createdIso = store.createdDate || store.storeOpenStart || SEED_CREATED[i % 5];
      const name = storeName(store);
      return {
        id: store.id,
        name,
        color: storeColor(store),
        mono: monogram(name),
        sport: store.sport || '—',
        created: formatDate(createdIso),
        createdTs: new Date(createdIso).getTime(),
        orders,
        revenue,
        aov: orders ? revenue / orders : 0,
        pctOfTotal: totalRevenue ? (revenue / totalRevenue) * 100 : 0,
        rosterSize,
        rosterOrdered: Math.round((ordered / 100) * rosterSize),
        completion: ordered,
        trend: SEED_TREND[i] ?? 1.0,
      };
    });
}

export function buildOverviewModel(stores, leagues, scope) {
  const scoped = scope.size ? stores.filter((store) => scope.has(store.id)) : stores;
  const totalRevenue = scoped.reduce((sum, store) => sum + (store.revenue || 0), 0) || FALLBACK_REVENUE;
  const liveCount = scoped.filter((store) => store.live || store.status === 'active').length || scoped.length;
  const orders = Math.max(Math.round(totalRevenue / 46), scoped.length * 8);
  const aov = orders ? totalRevenue / orders : 0;

  let summary;
  if (scope.size) {
    summary = `Performance across ${pluralize(scope.size, 'selected store')}`;
  } else {
    const leagueText = leagues.length ? ` and ${pluralize(leagues.length, 'league')}` : '';
    summary = `Performance across ${stores.length} stores${leagueText}`;
  }

  const bankRows = rosterBankRows(scoped);
  return {
    totalRevenue,
    liveCount,
    orders,
    aov,
    totalStores: stores.length,
    summary,
    windows: orderingWindows(scoped),
    bankRows,
    bankTotal: bankRows.reduce((sum, row) => sum + row.proposed, 0),
    top: topStores(scoped, totalRevenue),
  };
}

// Leaderboard order: name alphabetically, created by date, others numerically.
export function sortTopStores(rows, sort) {
  const direction = sort.dir === 'asc' ? 1 : -1;
  return [...rows].sort((a, b) => {
    if (sort.key === 'name') return a.name.localeCompare(b.name) * direction;
    const keyA = sort.key === 'created' ? a.createdTs : a[sort.key];
    const keyB = sort.key === 'created' ? b.createdTs : b[sort.key];
    return ((keyA || 0) - (keyB || 0)) * direction;
  });
}
