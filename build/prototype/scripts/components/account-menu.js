// Header account menu. One menu, two ways in: a click toggles it and hovering
// opens it. It closes on a click outside, Escape, focus leaving, or (after
// a short delay) the pointer leaving. Arrow keys move between items.
import { ACCOUNT_PROFILE } from '../data/stores.js';
import { showToast } from './toast.js';

const HOVER_CLOSE_DELAY = 120;
const FADE_DURATION = 150;

function initialsOf(name) {
  return String(name || 'MA').split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join('').toUpperCase();
}

export function createAccountMenu(root, { onLogout }) {
  const trigger = root.querySelector('[data-account-trigger]');
  const list = root.querySelector('[data-account-list]');
  const items = [...list.querySelectorAll('[role="menuitem"]')];
  const glyph = root.querySelector('[data-customizer-glyph]');
  let timer = null;

  const name = `${ACCOUNT_PROFILE.firstName} ${ACCOUNT_PROFILE.lastName}`;
  root.querySelector('[data-account-initials]').textContent = initialsOf(name);
  root.querySelector('[data-account-label]').textContent = `Account menu for ${name}`;

  const isOpen = () => !list.hidden;
  const isVisible = () => list.classList.contains('is-visible');

  function open(focusFirst = false) {
    clearTimeout(timer);
    list.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      list.classList.add('is-visible');
      trigger.setAttribute('aria-expanded', 'true');
      if (focusFirst) items[0].focus();
    }));
  }

  function hide() {
    list.classList.remove('is-visible');
    trigger.setAttribute('aria-expanded', 'false');
    timer = setTimeout(() => { list.hidden = true; }, FADE_DURATION);
  }

  function close() {
    clearTimeout(timer);
    hide();
  }

  function focusItem(index) {
    items[(index + items.length) % items.length].focus();
  }

  root.addEventListener('mouseenter', () => open());
  root.addEventListener('mouseleave', () => {
    clearTimeout(timer);
    timer = setTimeout(hide, HOVER_CLOSE_DELAY);
  });
  root.addEventListener('focusout', (event) => {
    if (isOpen() && !root.contains(event.relatedTarget)) close();
  });

  // event.detail is 0 when the click comes from the keyboard.
  trigger.addEventListener('click', (event) => {
    if (isOpen() && isVisible()) close();
    else open(event.detail === 0);
  });

  trigger.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      open(true);
    }
  });

  list.addEventListener('keydown', (event) => {
    const index = items.indexOf(document.activeElement);
    if (event.key === 'ArrowDown') { event.preventDefault(); focusItem(index + 1); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); focusItem(index - 1); }
    else if (event.key === 'Home') { event.preventDefault(); focusItem(0); }
    else if (event.key === 'End') { event.preventDefault(); focusItem(items.length - 1); }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      close();
      trigger.focus();
    }
  });

  document.addEventListener('mousedown', (event) => {
    if (isOpen() && !root.contains(event.target)) close();
  });

  items.forEach((item) => {
    item.addEventListener('click', () => {
      close();
      if (item.hasAttribute('data-customizer-link')) showToast('Opening the PROLOOK Customizer in a new tab…');
      if (item.hasAttribute('data-logout-open')) onLogout();
    });
  });

  // No logo: show the neutral "C" tile in its place.
  function useGlyphFallback() {
    const fallback = document.createElement('span');
    fallback.className = 'account-menu__glyph-fallback';
    fallback.textContent = 'C';
    glyph.replaceWith(fallback);
  }
  if (glyph.complete && glyph.naturalWidth === 0) useGlyphFallback();
  else glyph.addEventListener('error', useGlyphFallback);
}
