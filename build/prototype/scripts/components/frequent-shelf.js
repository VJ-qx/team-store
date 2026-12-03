// Frequently Visited shelf: condensed store cards ranked by visits, or the
// empty box when nothing has been opened yet. Re-ranks when the window
// regains focus (visits may have been recorded in another tab).
import { cloneTemplate, fillAvatar, refs } from '../lib/dom.js';
import { monogram, storeColor } from '../lib/format.js';
import { rankFrequentStores, readStoreVisits, recordStoreVisit, visitLabel } from '../lib/visits.js';
import { storeUrl } from '../routes.js';

function statusTag(store) {
  if (store.archived) return { label: 'Archived', modifier: 'archived' };
  if (!store.live) return { label: 'Draft', modifier: 'draft' };
  if ((store.status || 'active') === 'hold') return { label: 'On Hold', modifier: 'hold' };
  return { label: 'Open', modifier: 'open' };
}

function renderCard(entry) {
  const { store } = entry;
  const item = cloneTemplate('tpl-store-card');
  const r = refs(item);
  const title = store.storeTitle || store.teamName || 'Team Store';
  const tag = statusTag(store);
  const color = (store.teamLogo && store.teamLogo.color) || storeColor(store);

  r.link.href = storeUrl(store.id);
  r.link.dataset.storeId = store.id;
  r.link.title = `Open ${store.storeTitle || store.teamName || 'store'}`;
  r.link.addEventListener('click', () => recordStoreVisit(store.id));

  r.tag.textContent = tag.label;
  r.tag.classList.add(`status-tag--${tag.modifier}`);
  if (store.teamLogo && store.teamLogo.url) {
    const logo = document.createElement('img');
    logo.className = 'store-card__logo';
    logo.src = store.teamLogo.url;
    logo.alt = '';
    r.avatar.replaceWith(logo);
  } else {
    fillAvatar(r.avatar, (store.teamLogo && store.teamLogo.mono) || monogram(store.teamName || store.storeTitle), color);
    if ((storeColor(store) || '').toLowerCase() === '#ffffff') r.avatar.classList.add('avatar--light');
  }

  r.name.textContent = title;
  r.type.textContent = `${store.storeType === 'league' ? 'League Store' : 'Team Store'} · ${store.sport || 'Sport'}`;
  r.context.textContent = visitLabel(entry);
  return item;
}

export function createFrequentShelf(section) {
  const allLink = section.querySelector('[data-shelf-all]');
  let body = section.querySelector('[data-shelf-list]');
  const emptyList = body.cloneNode(false);
  let stores = [];
  let shown = null;

  function render() {
    const ranked = rankFrequentStores(stores, readStoreVisits());
    // Nothing to redraw when the same stores show the same visit labels
    // (window focus fires often); this also keeps keyboard focus in place.
    const signature = ranked.map((entry) => `${entry.store.id}|${visitLabel(entry)}`).join(';');
    if (signature === shown) return;
    shown = signature;
    allLink.hidden = ranked.length === 0;

    // When a card has focus, the same store's card gets it back after the swap.
    const focused = body.contains(document.activeElement) ? document.activeElement.dataset.storeId : null;
    let next;
    if (ranked.length) {
      next = emptyList.cloneNode(false);
      next.append(...ranked.map(renderCard));
    } else {
      next = cloneTemplate('tpl-shelf-empty');
    }
    body.replaceWith(next);
    body = next;
    if (focused) {
      const card = [...body.querySelectorAll('[data-store-id]')].find((link) => link.dataset.storeId === focused);
      if (card) card.focus();
    }
  }

  window.addEventListener('focus', render);

  return {
    update(nextStores) {
      stores = nextStores;
      shown = null;
      render();
    },
  };
}
