// Overview screen controller. Holds the screen state (store scope, chart
// scale, leaderboard sort, search text) and redraws every section when it
// changes. reset() returns the screen to its initial state, as the header
// brand link does in the prototype.
import { LEAGUES, loadActiveStores } from '../data/stores.js';
import { formatMoney } from '../lib/format.js';
import { buildOverviewModel, sortTopStores } from '../lib/overview-model.js';
import { createFrequentShelf } from '../components/frequent-shelf.js';
import { createLeaderboard } from '../components/leaderboard.js';
import { createRevenueChart } from '../components/revenue-chart.js';
import { createRosterList, createWindowList } from '../components/panel-lists.js';
import { createStoreScope } from '../components/store-scope.js';

const DEFAULT_SORT = { key: 'revenue', dir: 'desc' };

// The empty state the prototype shows from its Tweaks panel; here it is
// reached with ?state=empty.
function wantsEmptyState() {
  return new URLSearchParams(window.location.search).get('state') === 'empty';
}

function renderEmptyState(main) {
  main.classList.add('page-content--full', 'overview--empty');
  main.replaceChildren(document.getElementById('tpl-overview-empty').content.cloneNode(true));
}

export function initOverview(main) {
  if (wantsEmptyState()) {
    renderEmptyState(main);
    return { reset() {} };
  }

  const stores = loadActiveStores();
  const state = { scope: new Set(), scale: 'month', sort: { ...DEFAULT_SORT } };

  const kpi = (key) => main.querySelector(`[data-kpi="${key}"]`);
  const summaryNote = main.querySelector('[data-summary-note]');
  const search = main.querySelector('[data-overview-search]');
  const scaleButtons = [...main.querySelectorAll('[data-scale]')];

  const shelf = createFrequentShelf(main.querySelector('[data-frequent-shelf]'));
  const chart = createRevenueChart(main.querySelector('[data-revenue-chart]'));
  const windows = createWindowList(main.querySelector('[data-windows-panel]'));
  const roster = createRosterList(main.querySelector('[data-roster-panel]'));
  let render;
  const scopeSelect = createStoreScope(main.querySelector('[data-store-scope]'), {
    onChange(scope) {
      state.scope = scope;
      render();
    },
  });
  const leaderboard = createLeaderboard(main.querySelector('[data-leaderboard]'), {
    onSort(key) {
      state.sort = state.sort.key === key
        ? { key, dir: state.sort.dir === 'desc' ? 'asc' : 'desc' }
        : { key, dir: 'desc' };
      render();
    },
  });

  // A plain text field in the prototype: Escape keeps what was typed
  // (a search input would clear it).
  search.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') event.preventDefault();
  });

  scaleButtons.forEach((button) => {
    button.addEventListener('click', () => {
      state.scale = button.dataset.scale;
      render();
    });
  });

  render = () => {
    const model = buildOverviewModel(stores, LEAGUES, state.scope);

    scopeSelect.update(stores, state.scope);
    summaryNote.textContent = model.summary;
    kpi('revenue').textContent = formatMoney(model.totalRevenue);
    kpi('orders').textContent = model.orders.toLocaleString();
    kpi('active').textContent = String(model.liveCount);
    kpi('total').textContent = `${model.totalStores} total`;
    kpi('aov').textContent = formatMoney(model.aov);

    scaleButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.scale === state.scale));
    });
    chart.update(model.totalRevenue, state.scale);
    leaderboard.update(sortTopStores(model.top, state.sort), state.sort);
    windows.update(model.windows);
    roster.update(model.bankRows, model.bankTotal);
  };

  shelf.update(stores);
  render();

  return {
    reset() {
      state.scope = new Set();
      state.scale = 'month';
      state.sort = { ...DEFAULT_SORT };
      search.value = '';
      scopeSelect.close();
      shelf.update(stores);
      render();
    },
  };
}
