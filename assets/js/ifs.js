(function () {
  'use strict';
  const range = document.getElementById('blend-range');
  if (range) {
    const experience = range.closest('[data-blending]');
    const art = experience.querySelector('.blend-art');
    const panels = Array.from(experience.querySelectorAll('[data-blend-step]'));
    const phases = Array.from(experience.querySelectorAll('[data-blend-phase]'));
    const guides = Array.from(experience.querySelectorAll('[data-blend-guide]'));
    const playback = experience.querySelector('[data-blend-playback]');
    const playbackControl = experience.querySelector('.blend-playback-control');
    const playbackStatus = experience.querySelector('[data-blend-status]');
    const announcement = experience.querySelector('[data-blend-announcement]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cycleDuration = 7600;
    let timer = null;
    let inView = false;
    let userPaused = false;
    let playRequested = !reducedMotion.matches;

    function updateBlending(announce) {
      const value = Math.max(0, Math.min(panels.length - 1, Number(range.value)));
      panels.forEach(function (panel, index) {
        panel.hidden = index !== value;
        panel.setAttribute('aria-hidden', String(index !== value));
        panel.classList.toggle('is-current', index === value);
      });
      phases.forEach(function (phase, index) { phase.setAttribute('aria-pressed', String(index === value)); });
      guides.forEach(function (guide, index) { guide.classList.toggle('is-current', index === value); });
      const active = panels[value];
      art.style.setProperty('--separation', value * 40);
      range.style.setProperty('--phase-progress', `${value / (panels.length - 1) * 100}%`);
      range.setAttribute('aria-valuetext', `Phase ${value + 1} of ${panels.length}: ${active.querySelector('h3').textContent}`);
      if (announce) announcement.textContent = `${active.querySelector('h3').textContent}. ${Array.from(active.querySelectorAll('p'), paragraph => paragraph.textContent).join(' ')}`;
    }

    function syncPlayback() {
      window.clearTimeout(timer);
      timer = null;
      playback.setAttribute('aria-label', playRequested ? 'Pause automatic exploration' : 'Play automatic exploration');
      playback.setAttribute('aria-pressed', String(playRequested));
      playback.dataset.playing = String(playRequested);
      playbackStatus.textContent = playRequested ? 'Playing' : 'Paused';
      if (!playRequested || document.hidden || !inView) return;
      timer = window.setTimeout(function () {
        range.value = String((Number(range.value) + 1) % panels.length);
        updateBlending(false);
        syncPlayback();
      }, cycleDuration);
    }

    function pauseForInteraction() {
      userPaused = true;
      playRequested = false;
      syncPlayback();
    }

    range.addEventListener('pointerdown', pauseForInteraction);
    range.addEventListener('keydown', function (event) {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'].includes(event.key)) pauseForInteraction();
    });
    range.addEventListener('input', function () {
      pauseForInteraction();
      updateBlending(true);
    });
    phases.forEach(function (phase) {
      phase.addEventListener('click', function () {
        pauseForInteraction();
        range.value = phase.dataset.blendPhase;
        updateBlending(true);
      });
    });
    playback.addEventListener('click', function () {
      playRequested = !playRequested;
      userPaused = !playRequested;
      syncPlayback();
    });
    reducedMotion.addEventListener('change', function () {
      if (reducedMotion.matches) playRequested = false;
      else if (!userPaused) playRequested = true;
      syncPlayback();
    });
    document.addEventListener('visibilitychange', syncPlayback);
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting && entries[0].intersectionRatio >= .35;
        syncPlayback();
      }, { threshold: [0, .35] });
      observer.observe(experience.querySelector('.blend-stage'));
    } else {
      inView = true;
    }
    experience.classList.add('blend-ready');
    experience.querySelector('.blend-phase-controls').hidden = false;
    playbackControl.hidden = false;
    updateBlending(false);
    syncPlayback();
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
