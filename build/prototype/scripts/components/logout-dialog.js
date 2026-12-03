// Logout confirmation dialog. Cancel, Escape and a click on the backdrop
// close it with the exit animation; focus returns to returnFocusTo.
const CLOSE_DURATION = 160;

export function createLogoutDialog(dialog, { returnFocusTo }) {
  const cancel = dialog.querySelector('[data-logout-cancel]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let closing = false;

  function close() {
    if (!dialog.open || closing) return;
    closing = true;
    dialog.classList.add('is-closing');
    setTimeout(() => {
      dialog.classList.remove('is-closing');
      dialog.close();
      document.body.classList.remove('is-scroll-locked');
      closing = false;
      if (returnFocusTo) returnFocusTo.focus();
    }, reduceMotion.matches ? 0 : CLOSE_DURATION);
  }

  cancel.addEventListener('click', close);

  // Escape: run the animated close instead of the instant native one.
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });

  // A click outside the panel lands on the <dialog> element itself.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });

  return {
    open() {
      document.body.classList.add('is-scroll-locked');
      dialog.showModal();
    },
  };
}
