(function () {
  'use strict';
  const search = document.getElementById('emotion-search');
  const words = Array.from(document.querySelectorAll('[data-emotion]'));
  const panels = Array.from(document.querySelectorAll('[data-emotion-detail]'));
  const familyButtons = Array.from(document.querySelectorAll('[data-family]'));
  let family = 'all';
  let selected = 'joy';
  function selectEmotion(identifier, announce) {
    selected = identifier;
    words.forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.emotion === identifier)); });
    panels.forEach(function (panel) { panel.hidden = panel.dataset.emotionDetail !== identifier; });
    const active = panels.find(function (panel) { return panel.dataset.emotionDetail === identifier; });
    const selectedWord = words.find(function (word) { return word.dataset.emotion === identifier; });
    const selectedFamily = selectedWord ? selectedWord.dataset.emotionFamily : '';
    familyButtons.filter(function (button) { return button.namespaceURI.includes('svg'); }).forEach(function (petal) {
      petal.setAttribute('aria-pressed', String(petal.dataset.family === selectedFamily));
    });
    document.querySelector('.emotion-visual').dataset.activeFamily = selectedFamily || 'none';
    const preview = document.querySelector('.emotion-visual figcaption');
    if (active && preview) preview.textContent = active.querySelector('h2').textContent + ': ' + active.querySelector('.emotion-meaning').textContent;
    else if (preview) preview.textContent = 'Select a petal to explore another emotional family.';
    if (announce && active) document.getElementById('emotion-announcement').textContent = active.querySelector('h2').textContent + '. ' + active.querySelector('.emotion-meaning').textContent;
  }
  function filterWords() {
    const query = search.value.trim().toLocaleLowerCase();
    const matching = words.filter(function (word) {
      const matches = (family === 'all' || word.dataset.emotionFamily === family) && word.dataset.search.toLocaleLowerCase().includes(query);
      word.hidden = !matches;
      return matches;
    });
    document.getElementById('emotion-results').textContent = matching.length + (matching.length === 1 ? ' word' : ' words') + (family === 'all' ? ' across all families.' : ' in the ' + family + ' family.');
    document.getElementById('emotion-empty').hidden = matching.length !== 0;
    if (!matching.some(function (word) { return word.dataset.emotion === selected; })) selectEmotion(matching.length ? matching[0].dataset.emotion : '', false);
    familyButtons.filter(function (button) { return !button.namespaceURI.includes('svg'); }).forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.family === family)); });
  }
  familyButtons.forEach(function (button) {
    function chooseFamily() { family = button.dataset.family; search.value = ''; selected = family === 'all' ? selected : family; filterWords(); selectEmotion(selected, true); }
    button.addEventListener('click', chooseFamily);
    if (button.namespaceURI.includes('svg')) button.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); chooseFamily(); }
    });
  });
  words.forEach(function (word) { word.addEventListener('click', function () { selectEmotion(word.dataset.emotion, true); }); });
  document.querySelectorAll('[data-emotion-link]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      search.value = '';
      family = 'all';
      selected = link.dataset.emotionLink;
      filterWords();
      selectEmotion(selected, true);
      const heading = document.getElementById('emotion-' + selected).querySelector('h2');
      heading.setAttribute('tabindex', '-1');
      heading.focus({preventScroll:true});
    });
  });
  search.addEventListener('input', function () { family = 'all'; filterWords(); });
  const deepLink = location.hash.replace('#emotion-', '');
  if (panels.some(function (panel) { return panel.dataset.emotionDetail === deepLink; })) selected = deepLink;
  filterWords();
  selectEmotion(selected, false);
}());
