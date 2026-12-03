// Store-scope multi-select. No store checked means all stores. Every change
// is reported through onChange with the new set of store ids; the menu stays
// open while stores are toggled.
import { cloneTemplate, fillAvatar, refs } from '../lib/dom.js';
import { monogram, storeColor } from '../lib/format.js';

function scopeLabel(stores, scope) {
  if (scope.size === 0) return 'All Stores';
  if (scope.size === 1) {
    const store = stores.find((s) => scope.has(s.id));
    return (store && (store.teamName || store.storeTitle)) || '1 store';
  }
  return `${scope.size} stores`;
}

export function createStoreScope(root, { onChange }) {
  const trigger = root.querySelector('[data-scope-trigger]');
  const label = root.querySelector('[data-scope-label]');
  const menu = root.querySelector('[data-scope-menu]');
  const clear = root.querySelector('[data-scope-clear]');
  const options = root.querySelector('[data-scope-options]');
  let stores = [];
  let scope = new Set();

  function setOpen(open) {
    menu.classList.remove('store-scope__menu--start');
    menu.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    // Right-aligned to the button; left-aligned if that would leave the viewport.
    if (open && menu.getBoundingClientRect().left < 0) menu.classList.add('store-scope__menu--start');
  }

  function renderOptions() {
    const items = stores.map((store) => {
      const item = cloneTemplate('tpl-scope-option');
      const r = refs(item);
      const name = store.teamName || store.storeTitle || 'Store';
      const checked = scope.has(store.id);
      r.input.value = store.id;
      r.input.checked = checked;
      r.option.classList.toggle('is-selected', checked);
      fillAvatar(r.avatar, monogram(name), storeColor(store));
      r.name.textContent = name;
      return item;
    });
    options.replaceChildren(...items);
  }

  function renderTrigger() {
    label.textContent = scopeLabel(stores, scope);
    trigger.classList.toggle('is-filtered', scope.size > 0);
    clear.hidden = scope.size === 0;
  }

  function onDocumentPointerDown(event) {
    if (!menu.hidden && !root.contains(event.target)) setOpen(false);
  }

  trigger.addEventListener('click', () => setOpen(menu.hidden));

  options.addEventListener('change', (event) => {
    const { value } = event.target;
    const next = new Set(scope);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    onChange(next);
  });

  clear.addEventListener('click', () => {
    onChange(new Set());
    trigger.focus();
  });

  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      trigger.focus();
    }
  });

  document.addEventListener('mousedown', onDocumentPointerDown);

  return {
    update(nextStores, nextScope) {
      stores = nextStores;
      scope = nextScope;
      // Keep keyboard focus on the same checkbox across the re-render.
      const focusedId = options.contains(document.activeElement) ? document.activeElement.value : null;
      renderOptions();
      renderTrigger();
      if (focusedId) {
        const input = [...options.querySelectorAll('input')].find((el) => el.value === focusedId);
        if (input) input.focus();
      }
    },
    close() {
      setOpen(false);
    },
  };
}
