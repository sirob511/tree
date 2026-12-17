(function () {
  'use strict';

  // Count visits only on the public domain, excluding Vercel aliases and previews.
  if (!/^https?:$/.test(window.location.protocol) ||
      window.location.hostname !== 'rosetreepsychology.com') return;

  window.va = window.va || function () {
    (window.vaq = window.vaq || []).push(arguments);
  };

  const script = document.createElement('script');
  script.src = '/_vercel/insights/script.js';
  script.async = true;
  document.head.appendChild(script);
}());
