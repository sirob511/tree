(function () {
  'use strict';
  const explorer = document.querySelector('.nervous-explorer');
  const caption = document.getElementById('body-caption');
  function updateCaption() {
    const panel = explorer.querySelector('[data-panel="' + explorer.dataset.selected + '"]');
    if (panel) caption.textContent = panel.querySelector('h2').textContent + '. An illustration, not a measurement.';
  }
  explorer.querySelectorAll('[data-choice]').forEach(function (button) { button.addEventListener('click', updateCaption); });
  updateCaption();
}());
