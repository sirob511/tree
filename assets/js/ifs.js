(function () {
  'use strict';
  const experience = document.querySelector('[data-blending]');
  if (experience) {
    const art = experience.querySelector('.blend-art');
    const panels = Array.from(experience.querySelectorAll('[data-blend-step]'));
    const guides = Array.from(experience.querySelectorAll('[data-blend-guide]'));
    const navigation = experience.querySelector('[data-blend-navigation]');
    const previous = experience.querySelector('[data-blend-previous]');
    const next = experience.querySelector('[data-blend-next]');
    const position = experience.querySelector('[data-blend-position]');
    const announcement = experience.querySelector('[data-blend-announcement]');
    let currentStage = 0;

    function updateBlending(announce) {
      panels.forEach(function (panel, index) {
        panel.hidden = index !== currentStage;
        panel.setAttribute('aria-hidden', String(index !== currentStage));
        panel.classList.toggle('is-current', index === currentStage);
      });
      guides.forEach(function (guide, index) { guide.classList.toggle('is-current', index === currentStage); });
      const active = panels[currentStage];
      experience.dataset.blendCurrent = String(currentStage);
      art.style.setProperty('--separation', currentStage * 40);
      position.textContent = `${currentStage + 1} / ${panels.length}`;
      previous.disabled = currentStage === 0;
      next.disabled = currentStage === panels.length - 1;
      if (announce) announcement.textContent = `Stage ${currentStage + 1} of ${panels.length}: ${active.querySelector('h3').textContent}. ${Array.from(active.querySelectorAll('p'), paragraph => paragraph.textContent).join(' ')}`;
    }

    previous.addEventListener('click', function () {
      currentStage = Math.max(0, currentStage - 1);
      updateBlending(true);
    });
    next.addEventListener('click', function () {
      currentStage = Math.min(panels.length - 1, currentStage + 1);
      updateBlending(true);
    });
    experience.classList.add('blend-ready');
    navigation.hidden = false;
    updateBlending(false);
  }
  const storySelect = document.getElementById('story-select');
  if (storySelect) {
    function updateStory() {
      document.querySelectorAll('[data-story]').forEach(function (story) { story.hidden = story.id !== storySelect.value; });
    }
    storySelect.addEventListener('change', updateStory);
    updateStory();
  }
}());
