// Entry point of the workspace page (Overview screen): header behaviour,
// the Overview sections, the logout dialog.
import { createAccountMenu } from './components/account-menu.js';
import { createLogoutDialog } from './components/logout-dialog.js';
import { initOverview } from './pages/overview.js';

const overview = initOverview(document.querySelector('[data-overview]'));

const accountRoot = document.querySelector('[data-account-menu]');
const logoutDialog = createLogoutDialog(document.querySelector('[data-logout-dialog]'), {
  returnFocusTo: accountRoot.querySelector('[data-account-trigger]'),
});
createAccountMenu(accountRoot, { onLogout: logoutDialog.open });

// Brand link: back to a fresh Overview at the top of the page.
document.querySelector('[data-overview-home]').addEventListener('click', (event) => {
  event.preventDefault();
  overview.reset();
  window.scrollTo(0, 0);
});

// OVERVIEW tab: already here, nothing to load.
document.querySelector('[data-overview-tab]').addEventListener('click', (event) => {
  event.preventDefault();
});
