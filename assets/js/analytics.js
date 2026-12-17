(function () {
  'use strict';

  // Keep direct-file use and local previews offline and out of visit counts.
  const hostname = window.location.hostname;
  if (!/^https?:$/.test(window.location.protocol) ||
      hostname === 'localhost' || hostname.endsWith('.localhost') ||
      /^127\./.test(hostname) || hostname === '[::1]') return;

  window.va = window.va || function () {
    (window.vaq = window.vaq || []).push(arguments);
  };

  const script = document.createElement('script');
  script.src = '/_vercel/insights/script.js';
  script.async = true;
  document.head.appendChild(script);
}());
