// Row lists of the Active Ordering Windows and Roster Bank panels, each with
// its footnote and its empty message.
import { cloneTemplate, fillAvatar, refs } from '../lib/dom.js';
import { formatMoney, pluralize } from '../lib/format.js';
import { recordStoreVisit } from '../lib/visits.js';
import { storeUrl } from '../routes.js';

// Shows the rows in the list, or swaps the list for the empty message.
function createListSlot(list) {
  let current = list;
  const emptyList = list.cloneNode(false);
  return (rows, emptyMessage) => {
    let next;
    if (rows.length) {
      next = emptyList.cloneNode(false);
      next.append(...rows);
    } else {
      next = cloneTemplate('tpl-panel-empty');
      refs(next).message.textContent = emptyMessage;
    }
    current.replaceWith(next);
    current = next;
  };
}

function renderWindow(win) {
  const item = cloneTemplate('tpl-window-row');
  const r = refs(item);
  fillAvatar(r.avatar, win.mono, win.color);
  r.name.textContent = win.name;
  r.length.textContent = `${win.dayCount} day window`;
  r.raised.textContent = `${formatMoney(win.raised)} raised`;
  r.progress.value = win.pct;
  r.progress.setAttribute('aria-label', `${win.name} ordering window elapsed`);
  r.start.textContent = win.startLabel;
  r.end.textContent = win.endLabel;
  return item;
}

function renderRosterRow(row) {
  const item = cloneTemplate('tpl-roster-row');
  const r = refs(item);
  fillAvatar(r.avatar, row.mono, row.color);
  r.name.textContent = row.name;
  r.team.textContent = `${row.team} · ${pluralize(row.captures, 'capture')}`;
  r.proposed.textContent = `${row.proposed} proposed`;
  r.review.href = storeUrl(row.id, 'roster');
  r.review.addEventListener('click', () => recordStoreVisit(row.id));
  r['review-context'].textContent = ` ${row.name} roster`;
  return item;
}

export function createWindowList(section) {
  const show = createListSlot(section.querySelector('[data-windows-list]'));
  const count = section.querySelector('[data-windows-count]');
  return {
    update(windows) {
      show(windows.map(renderWindow), 'No open windows.');
      count.textContent = `${pluralize(windows.length, 'window')} open now`;
    },
  };
}

export function createRosterList(section) {
  const show = createListSlot(section.querySelector('[data-roster-list]'));
  const total = section.querySelector('[data-roster-total]');
  return {
    update(rows, proposedTotal) {
      show(rows.map(renderRosterRow), 'No captures waiting — team-gear orders with roster opt-in land here.');
      total.textContent = `${pluralize(proposedTotal, 'proposed player')} across ${pluralize(rows.length, 'store')} — commit them in My Teams`;
    },
  };
}
