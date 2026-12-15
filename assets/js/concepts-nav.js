(function () {
  'use strict';

  const navigation = document.getElementById('concept-navigation');
  const toggle = document.querySelector('.concept-nav-toggle');
  const close = document.querySelector('.concept-nav-close');
  const backdrop = document.querySelector('.concept-nav-backdrop');
  if (!navigation || !toggle || !close || !backdrop) return;

  const desktop = window.matchMedia('(min-width: 1180px)');
  const floating = toggle.cloneNode(true);
  floating.className = 'concept-nav-floating';
  floating.removeAttribute('id');
  backdrop.insertAdjacentElement('afterend', floating);
  const triggers = [toggle, floating];
  const background = Array.from(document.querySelectorAll('.ifs-content, .site-header, .site-footer, .breadcrumbs, .skip-link'));
  background.push(floating);
  const previousInert = new Map();
  let open = false;
  let previousFocus = null;

  function focusableElements() {
    return Array.from(navigation.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(element => element.getClientRects().length > 0 && !element.closest('[hidden], [inert]'));
  }

  function showCurrentLink() {
    const currentLink = navigation.querySelector('[aria-current="page"]');
    if (!currentLink) return;
    const heading = navigation.querySelector('.concept-nav-heading');
    const navigationBounds = navigation.getBoundingClientRect();
    const currentBounds = currentLink.getBoundingClientRect();
    const visibleTop = heading && getComputedStyle(heading).position === 'sticky' ? heading.getBoundingClientRect().bottom + 8 : navigationBounds.top + navigation.clientTop + 8;
    const visibleBottom = navigationBounds.top + navigation.clientTop + navigation.clientHeight - 8;
    if (currentBounds.bottom > visibleBottom) navigation.scrollTop += currentBounds.bottom - visibleBottom;
    else if (currentBounds.top < visibleTop) navigation.scrollTop -= visibleTop - currentBounds.top;
  }

  function updateFloatingNavigation() {
    const toggleBounds = toggle.getBoundingClientRect();
    floating.hidden = desktop.matches || toggleBounds.top >= 0 || toggleBounds.bottom > 0;
  }

  function closeNavigation(restoreFocus) {
    if (!open) return;
    open = false;
    document.body.classList.remove('concept-nav-open');
    triggers.forEach(trigger => trigger.setAttribute('aria-expanded', 'false'));
    navigation.removeAttribute('role');
    navigation.removeAttribute('aria-modal');
    backdrop.hidden = true;
    previousInert.forEach((wasInert, element) => { element.inert = wasInert; });
    previousInert.clear();
    navigation.hidden = !desktop.matches;
    if (restoreFocus && previousFocus && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
  }

  function openNavigation(trigger) {
    if (desktop.matches || open) return;
    previousFocus = trigger || document.activeElement;
    open = true;
    navigation.hidden = false;
    navigation.setAttribute('role', 'dialog');
    navigation.setAttribute('aria-modal', 'true');
    backdrop.hidden = false;
    triggers.forEach(button => button.setAttribute('aria-expanded', 'true'));
    document.body.classList.add('concept-nav-open');
    background.forEach(element => {
      previousInert.set(element, element.inert);
      element.inert = true;
    });
    const currentLink = navigation.querySelector('[aria-current="page"]');
    (currentLink || close).focus({ preventScroll: true });
    showCurrentLink();
  }

  function syncViewport() {
    const wasOpen = open;
    const focusedInNavigation = navigation.contains(document.activeElement);
    closeNavigation(false);
    navigation.hidden = !desktop.matches;
    toggle.hidden = desktop.matches;
    close.hidden = desktop.matches;
    updateFloatingNavigation();
    if (desktop.matches) showCurrentLink();
    if ((wasOpen || focusedInNavigation) && desktop.matches) {
      const currentLink = navigation.querySelector('[aria-current="page"]');
      if (currentLink) currentLink.focus({ preventScroll: true });
    } else if (focusedInNavigation) {
      (floating.hidden ? toggle : floating).focus({ preventScroll: true });
    }
  }

  triggers.forEach(trigger => trigger.addEventListener('click', () => { if (open) closeNavigation(true); else openNavigation(trigger); }));
  close.addEventListener('click', () => closeNavigation(true));
  backdrop.addEventListener('click', () => closeNavigation(true));
  navigation.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const destination = new URL(link.href);
    const current = new URL(window.location.href);
    const destinationPath = destination.pathname.replace(/\/index\.html$/, '/');
    const currentPath = current.pathname.replace(/\/index\.html$/, '/');
    if (destination.origin !== current.origin || destinationPath !== currentPath || destination.search !== current.search) return;
    if (!destination.hash) event.preventDefault();
    closeNavigation(true);
  });
  document.addEventListener('keydown', event => {
    if (!open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeNavigation(true);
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
    if (!open || navigation.contains(event.target)) return;
    const focusable = focusableElements();
    if (focusable[0]) focusable[0].focus({ preventScroll: true });
  });
  desktop.addEventListener('change', syncViewport);
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      closeNavigation(true);
      updateFloatingNavigation();
    }
  });
  if ('IntersectionObserver' in window) new IntersectionObserver(updateFloatingNavigation).observe(toggle);
  else window.addEventListener('scroll', updateFloatingNavigation, { passive: true });
  syncViewport();
})();
