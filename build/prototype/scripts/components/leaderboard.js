// Top Performing Stores table: sortable headers and one row per store. The
// store link in each row covers the whole row (see _leaderboard.scss).
import { cloneTemplate, fillAvatar, refs } from '../lib/dom.js';
import { formatMoney } from '../lib/format.js';
import { recordStoreVisit } from '../lib/visits.js';
import { storeUrl } from '../routes.js';

const ICONS = 'assets/icons.svg';

function renderRow(row) {
  const tr = cloneTemplate('tpl-leaderboard-row');
  const r = refs(tr);
  const up = row.trend >= 0;

  r.link.href = storeUrl(row.id);
  r.link.addEventListener('click', () => recordStoreVisit(row.id));
  fillAvatar(r.avatar, row.mono, row.color);
  r.name.textContent = row.name;
  r.sport.textContent = row.sport;
  r.created.textContent = row.created;
  r.orders.textContent = row.orders;
  r.revenue.textContent = formatMoney(row.revenue);
  r.aov.textContent = formatMoney(row.aov);

  r.pct.textContent = `${row.pctOfTotal.toFixed(1)}%`;
  r['pct-bar'].style.setProperty('--meter-value', `${Math.min(row.pctOfTotal, 100)}%`);

  r.completion.textContent = `${row.completion}%`;
  r.roster.textContent = `· ${row.rosterOrdered}/${row.rosterSize}`;
  r['completion-bar'].style.setProperty('--meter-value', `${Math.min(row.completion, 100)}%`);
  r['completion-bar'].classList.add(row.completion >= 80 ? 'meter__fill--positive' : 'meter__fill--warning');

  r.trend.classList.add(up ? 'trend--up' : 'trend--down');
  r['trend-icon'].setAttribute('href', `${ICONS}#${up ? 'trend-up' : 'trend-down'}`);
  r['trend-direction'].textContent = up ? 'Up ' : 'Down ';
  r['trend-value'].textContent = `${Math.abs(row.trend)}%`;
  return tr;
}

export function createLeaderboard(table, { onSort }) {
  const body = table.querySelector('[data-leaderboard-body]');
  const buttons = [...table.querySelectorAll('[data-sort]')];

  buttons.forEach((button) => {
    button.addEventListener('click', () => onSort(button.dataset.sort));
  });

  function renderHead(sort) {
    buttons.forEach((button) => {
      const active = button.dataset.sort === sort.key;
      const label = button.querySelector('.sort-button__label').textContent;
      const cell = button.closest('th');
      const descending = sort.dir === 'desc';
      button.classList.toggle('is-active', active);
      button.title = active ? `Sorted ${descending ? 'descending' : 'ascending'}` : `Sort by ${label}`;
      button.querySelector('use').setAttribute('href', `${ICONS}#${active ? (descending ? 'sort-desc' : 'sort-asc') : 'sort-none'}`);
      if (active) cell.setAttribute('aria-sort', descending ? 'descending' : 'ascending');
      else cell.removeAttribute('aria-sort');
    });
  }

  return {
    update(rows, sort) {
      renderHead(sort);
      body.replaceChildren(...(rows.length ? rows.map(renderRow) : [cloneTemplate('tpl-leaderboard-empty')]));
    },
  };
}
