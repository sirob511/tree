(function () {
  'use strict';

  const navigation = document.getElementById('concept-navigation');
  const toggle = document.querySelector('.concept-nav-toggle');
  const close = document.querySelector('.concept-nav-close');
  const backdrop = document.querySelector('.concept-nav-backdrop');
  const content = document.querySelector('.ifs-content');
  const introduction = content && content.querySelector('.page-intro');
  if (!navigation || !toggle || !close || !backdrop || !introduction) return;

  const desktop = window.matchMedia('(min-width: 1180px)');
  const bar = document.createElement('div');
  bar.className = 'concept-nav-bar';
  introduction.before(bar);
  bar.append(toggle);
  const currentLink = navigation.querySelector('[aria-current="page"]');
  const currentNumber = currentLink && currentLink.querySelector('.concept-number');
  const chapterNumber = currentNumber ? Number(currentNumber.textContent) : 1;
  const chapterCount = navigation.querySelectorAll('.concept-nav-group a').length;
  toggle.querySelector('span').textContent = 'Chapters';
  toggle.querySelector('small').textContent = chapterNumber + ' of ' + chapterCount;
  toggle.setAttribute('aria-haspopup', 'dialog');
  close.setAttribute('aria-label', 'Close chapters');

  const background = Array.from(document.querySelectorAll('.ifs-content, .site-header, .site-footer, .breadcrumbs, .skip-link'));
  const previousInert = new Map();
  const historyKey = 'roseTreeConceptNavigation';
  let open = false;
  let previousFocus = null;
  let lastFocusedElement = document.activeElement;
  let previousScroll = null;
  let historyToken = null;
  let pendingHistoryAction = null;

  function sheetHistory() {
    const entry = window.history.state && window.history.state[historyKey];
    return entry && entry.page === window.location.pathname + window.location.search ? entry : null;
  }

  function restoreScroll(afterRestore) {
    const position = previousScroll;
    window.requestAnimationFrame(() => {
      if (position) window.scrollTo({ left: position.left, top: position.top, behavior: 'instant' });
      if (afterRestore) afterRestore();
    });
  }

  function focusableElements() {
    return Array.from(navigation.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(element => element.getClientRects().length > 0 && !element.closest('[hidden], [inert]'));
  }

  function showCurrentLink() {
    if (!currentLink) return;
    const heading = navigation.querySelector('.concept-nav-heading');
    const navigationBounds = navigation.getBoundingClientRect();
    const currentBounds = currentLink.getBoundingClientRect();
    const visibleTop = heading && getComputedStyle(heading).position === 'sticky' ? heading.getBoundingClientRect().bottom + 8 : navigationBounds.top + navigation.clientTop + 8;
    const visibleBottom = navigationBounds.top + navigation.clientTop + navigation.clientHeight - 8;
    if (currentBounds.bottom > visibleBottom) navigation.scrollTop += currentBounds.bottom - visibleBottom;
    else if (currentBounds.top < visibleTop) navigation.scrollTop -= visibleTop - currentBounds.top;
  }

  function closeNavigation(restoreFocus) {
    if (!open) return;
    open = false;
    document.body.classList.remove('concept-nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    navigation.removeAttribute('role');
    navigation.removeAttribute('aria-modal');
    backdrop.hidden = true;
    previousInert.forEach((wasInert, element) => { element.inert = wasInert; });
    previousInert.clear();
    navigation.hidden = !desktop.matches;
    if (restoreFocus && previousFocus && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
  }

  function dismissNavigation(restoreFocus, afterClose, keepVisible) {
    if (!keepVisible) closeNavigation(restoreFocus);
    if (pendingHistoryAction) return;
    const entry = sheetHistory();
    if (entry && entry.token === historyToken) {
      pendingHistoryAction = () => restoreScroll(afterClose);
      historyToken = null;
      window.history.back();
    } else if (afterClose) {
      afterClose();
    }
  }

  function openNavigation(recordHistory) {
    if (desktop.matches || open || pendingHistoryAction) return;
    previousFocus = toggle;
    if (recordHistory) {
      previousScroll = { left: window.scrollX, top: window.scrollY };
      historyToken = Date.now() + '-' + Math.random();
      try {
        window.history.pushState({ [historyKey]: { page: window.location.pathname + window.location.search, token: historyToken, scroll: previousScroll } }, '');
      } catch (error) {
        historyToken = null;
      }
    }
    open = true;
    navigation.hidden = false;
    navigation.setAttribute('role', 'dialog');
    navigation.setAttribute('aria-modal', 'true');
    backdrop.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('concept-nav-open');
    background.forEach(element => {
      previousInert.set(element, element.inert);
      element.inert = true;
    });
    (currentLink || close).focus({ preventScroll: true });
    showCurrentLink();
  }

  function syncViewport() {
    const wasOpen = open;
    const focusedInNavigation = navigation.contains(document.activeElement) || (document.activeElement === document.body && navigation.contains(lastFocusedElement));
    const focusedOnToggle = document.activeElement === toggle;
    if (open) dismissNavigation(false);
    navigation.hidden = !desktop.matches;
    bar.hidden = desktop.matches;
    toggle.hidden = desktop.matches;
    close.hidden = desktop.matches;
    if (desktop.matches) showCurrentLink();
    if ((wasOpen || focusedInNavigation || focusedOnToggle) && desktop.matches) {
      if (currentLink) currentLink.focus({ preventScroll: true });
    } else if (focusedInNavigation) {
      toggle.focus({ preventScroll: true });
    }
  }

  toggle.addEventListener('click', () => { if (open) dismissNavigation(true); else openNavigation(true); });
  close.addEventListener('click', () => dismissNavigation(true));
  backdrop.addEventListener('click', () => dismissNavigation(true));
  navigation.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const destination = new URL(link.href);
    const current = new URL(window.location.href);
    const destinationPath = destination.pathname.replace(/\/index\.html$/, '/');
    const currentPath = current.pathname.replace(/\/index\.html$/, '/');
    const samePage = destination.origin === current.origin && destinationPath === currentPath && destination.search === current.search;
    if (open) {
      event.preventDefault();
      dismissNavigation(samePage && !destination.hash, samePage && !destination.hash ? null : () => window.location.assign(destination.href), !samePage);
    } else if (samePage && !destination.hash) {
      event.preventDefault();
    }
  });
  document.addEventListener('keydown', event => {
    if (!open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      dismissNavigation(true);
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = focusableElements();
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first) {
      event.preventDefault();
      return;
    }
    if (event.shiftKey && (document.activeElement === first || !navigation.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !navigation.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  });
  document.addEventListener('focusin', event => {
    lastFocusedElement = event.target;
    if (!open || navigation.contains(event.target)) return;
    const focusable = focusableElements();
    if (focusable[0]) focusable[0].focus({ preventScroll: true });
  });
  window.addEventListener('popstate', () => {
    if (pendingHistoryAction) {
      const action = pendingHistoryAction;
      pendingHistoryAction = null;
      action();
      return;
    }
    const entry = sheetHistory();
    if (entry) {
      historyToken = entry.token;
      previousScroll = entry.scroll;
      if (desktop.matches) dismissNavigation(false);
      else openNavigation(false);
    } else {
      const wasOpen = open;
      closeNavigation(true);
      if (wasOpen) restoreScroll();
    }
  });
  desktop.addEventListener('change', syncViewport);
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      closeNavigation(false);
      pendingHistoryAction = null;
      syncViewport();
      const entry = sheetHistory();
      if (entry) {
        historyToken = entry.token;
        previousScroll = entry.scroll;
        if (desktop.matches) dismissNavigation(false);
        else openNavigation(false);
      }
    }
  });
  syncViewport();
  const restoredEntry = sheetHistory();
  if (restoredEntry) {
    historyToken = restoredEntry.token;
    previousScroll = restoredEntry.scroll;
    if (desktop.matches) dismissNavigation(false);
    else openNavigation(false);
  }
})();
