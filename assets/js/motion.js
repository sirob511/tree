(function () {
  'use strict';

  function settlePage() {
    document.documentElement.classList.add('page-settled');
  }
  document.addEventListener('focusin', settlePage, { once: true });
  document.addEventListener('animationend', function (event) {
    if (event.animationName === 'page-arrival') settlePage();
  });
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) settlePage();
  });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

  const selectors = [
    '.section-heading',
    '.editorial-item',
    '.ifs-pathway',
    '.foundation-copy > *',
    '.ifs-learning-grid > section',
    '.directory-row',
    '.ifs-introduction .split > *',
    '.quote-section',
    '.about-strip',
    '.concept-background > h2',
    '.prose > h2',
    '.prose > h3',
    '.prose > p',
    '.prose > ul:not(.resource-list)',
    '.prose > ol',
    '.article-section',
    '.faq > section',
    '.mapping-context',
    '.nervous-story-notes > h2',
    '.nervous-story',
    '.theory-note',
    '.resource-list > li',
    '.chapter-nav > a'
  ];
  const excluded = '.hero, .page-intro, .interaction, .garden-explorer, .emotion-layout, .nervous-explorer, .garden-arranger, .arranger-controls, .mapping-start, .arranger-actions, [data-story], .concept-navigation, .site-header, .site-footer, .reading-aside';
  const candidates = Array.from(document.querySelectorAll(selectors.join(', '))).filter(function (element) {
    return !element.closest(excluded) && element.getClientRects().length > 0;
  });
  const candidateSet = new Set(candidates);
  const pending = new Set(candidates.filter(function (element) {
    let ancestor = element.parentElement;
    while (ancestor) {
      if (candidateSet.has(ancestor)) return false;
      ancestor = ancestor.parentElement;
    }
    return element.getBoundingClientRect().top >= window.innerHeight;
  }));
  if (!pending.size) return;

  const active = new Map();
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      observer.unobserve(element);
      pending.delete(element);
      if (reducedMotion.matches || document.hidden || element.contains(document.activeElement)) return;
      const animation = element.animate([
        { opacity: .76, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], {
        duration: 560,
        easing: 'cubic-bezier(.22,.61,.36,1)'
      });
      active.set(element, animation);
      animation.addEventListener('finish', function () { active.delete(element); }, { once: true });
      animation.addEventListener('cancel', function () { active.delete(element); }, { once: true });
    });
  }, { rootMargin: '0px 0px 32px 0px', threshold: 0 });

  function clearReveals() {
    active.forEach(function (animation) { animation.cancel(); });
    active.clear();
  }

  function stopReveals() {
    observer.disconnect();
    pending.clear();
    clearReveals();
  }

  function revealFocusedContent(target) {
    if (!(target instanceof Element)) return;
    pending.forEach(function (element) {
      if (element === target || element.contains(target)) {
        observer.unobserve(element);
        pending.delete(element);
      }
    });
    active.forEach(function (animation, element) {
      if (element === target || element.contains(target)) {
        animation.cancel();
        active.delete(element);
      }
    });
  }

  pending.forEach(function (element) { observer.observe(element); });
  document.addEventListener('focusin', function (event) { revealFocusedContent(event.target); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) clearReveals(); });
  reducedMotion.addEventListener('change', function () { if (reducedMotion.matches) stopReveals(); });
  window.addEventListener('beforeprint', stopReveals);
  window.addEventListener('pageswap', stopReveals);
  window.addEventListener('pagehide', stopReveals);
  window.addEventListener('pageshow', function (event) { if (event.persisted) stopReveals(); });
  window.addEventListener('hashchange', function () {
    try {
      revealFocusedContent(document.getElementById(decodeURIComponent(window.location.hash.slice(1))));
    } catch (error) {
      clearReveals();
    }
  });
}());
