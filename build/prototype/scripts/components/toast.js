// Toast confirmation, announced through the page's status region and
// removed after 2.4 seconds.
import { cloneTemplate, refs } from '../lib/dom.js';

const TOAST_DURATION = 2400;
let timer = null;

export function showToast(message) {
  const region = document.querySelector('[data-toast-region]');
  const toast = cloneTemplate('tpl-toast');
  refs(toast).message.textContent = message;
  region.replaceChildren(toast);
  clearTimeout(timer);
  timer = setTimeout(() => region.replaceChildren(), TOAST_DURATION);
}
