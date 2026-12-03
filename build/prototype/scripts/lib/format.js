// Number, date and label formatting shared by the Overview components.

// "$46,870": whole dollars with en-US separators.
export function formatMoney(value) {
  return `$${Math.round(value).toLocaleString('en-US')}`;
}

// "May 20, 2026"
export function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// "1 store" / "3 stores"
export function pluralize(count, word) {
  return `${count} ${word}${count === 1 ? '' : 's'}`;
}

// Display name of a store: team name, then store title.
export function storeName(store) {
  return store.teamName || store.storeTitle;
}

// Two-letter monogram from a store name.
export function monogram(name) {
  return (name || 'T').slice(0, 2).toUpperCase();
}

// First team color, or null (the avatar then uses its default color token).
export function storeColor(store) {
  return (store.teamColors && store.teamColors[0]) || null;
}
