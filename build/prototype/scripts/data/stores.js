// Store data for the Overview.
//
// DUMMY DATA: the seeded demo stores, account and roster-bank counts below
// reproduce the prototype's demo set (workspace-app.jsx makeSeedStores,
// makeSeededStores, ACCOUNT_PROFILE, WASATCH_BANK_SEED, BAYSHORE_BANK_SEED).
// Replace with the real API when the backend lands. As in the prototype, the
// three stores without a fixed revenue get a random one on every page load.

const CREATED_STORES_KEY = 'ts_created_stores_v1';

// DUMMY DATA
export const ACCOUNT_PROFILE = {
  firstName: 'Hingle',
  lastName: 'McCringleberry',
};

// DUMMY DATA: league management is out of scope, so there are no leagues.
export const LEAGUES = [];

// DUMMY DATA: proposed players and captures waiting in each roster-profile
// bank (the prototype derives these from its bank seed lists).
export const ROSTER_BANK_SEED_COUNTS = {
  'teams-only': { proposed: 216, captures: 272 },
  unstructured: { proposed: 0, captures: 0 },
};

// DUMMY DATA
const SEED_STORES = [
  { name: 'Jazz Bantum Boys Basketball', color: '#7c1d2b', storeType: 'league' },
  { name: 'Rams', color: '#ec6c2a' },
  { name: 'Honey Badgers', color: '#f5b400' },
  { name: 'Wasatch Elite Lacrosse', color: '#1e3a6e', storeType: 'league', sport: 'Lacrosse', rosterProfile: 'teams-only', revenue: 18240.5 },
  { name: 'Bayshore Summer Classic', color: '#0f766e', storeType: 'league', sport: 'Volleyball', rosterProfile: 'unstructured', revenue: 46870.25 },
];

// DUMMY DATA: staggered ordering windows, by seed index (mod 4).
const SEED_OPEN_START = ['2026-05-20', '2026-05-01', '2026-04-10', '2026-05-25'];
const SEED_OPEN_END = ['2026-06-19', '2026-06-30', '2026-07-09', '2026-07-24'];

// DUMMY DATA: seed positions the prototype marks live (Jazz, Rams, Bayshore).
const LIVE_SEED_INDEXES = [0, 1, 4];

const randomRevenue = () => Math.round((Math.random() * 1800 + 200) * 100) / 100;

function makeSeededStores() {
  return SEED_STORES.map((seed, i) => {
    const storeType = seed.storeType || 'single';
    const live = LIVE_SEED_INDEXES.includes(i);
    return {
      id: `seed-${i}`,
      storeTitle: seed.name,
      teamName: seed.name,
      storeType,
      rosterProfile: seed.rosterProfile,
      teamColors: [seed.color, '#0e0e10', '#ffffff'],
      teamLogo: null,
      sport: seed.sport || (storeType === 'league' ? 'Basketball' : 'Football'),
      storeOpenStart: SEED_OPEN_START[i % 4],
      storeOpenEnd: SEED_OPEN_END[i % 4],
      revenue: seed.revenue != null ? seed.revenue : randomRevenue(),
      seeded: true,
      ...(live ? { live: true, status: 'active' } : {}),
    };
  });
}

// Stores the rep created in the create-store flow, kept in localStorage.
function loadCreatedStores() {
  try {
    const raw = JSON.parse(localStorage.getItem(CREATED_STORES_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch (error) {
    return [];
  }
}

// Every store that is not archived: the seeded set plus created stores.
export function loadActiveStores() {
  return [...makeSeededStores(), ...loadCreatedStores()].filter((store) => !store.archived);
}
