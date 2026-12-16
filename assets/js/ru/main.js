(function () {
  'use strict';
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.getElementById('primary-nav');
  if (menu && navigation) {
    menu.hidden = false;
    document.documentElement.classList.add('js');
    function closeMenu() {
      menu.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
    }
    menu.addEventListener('click', function () {
      const opened = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(opened));
      navigation.classList.toggle('is-open', opened);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menu.focus();
      }
    });
    navigation.addEventListener('click', function (event) {
      const link = event.target.closest('a[href]');
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
      const destination = new URL(link.href);
      const current = new URL(window.location.href);
      const destinationPath = destination.pathname.replace(/\/index\.html$/, '/');
      const currentPath = current.pathname.replace(/\/index\.html$/, '/');
      if (destination.origin !== current.origin || destinationPath !== currentPath || destination.search !== current.search) return;
      if (!destination.hash) event.preventDefault();
      const wasOpen = menu.getAttribute('aria-expanded') === 'true';
      closeMenu();
      if (wasOpen) menu.focus({ preventScroll: true });
    });
    window.addEventListener('pageshow', function (event) {
      if (event.persisted) {
        const focusedInNavigation = navigation.contains(document.activeElement);
        closeMenu();
        if (focusedInNavigation) menu.focus({ preventScroll: true });
      }
    });
  }
  document.querySelectorAll('[data-choices]').forEach(function (group) {
    const buttons = Array.from(group.querySelectorAll('[data-choice]'));
    const panels = Array.from(group.querySelectorAll('[data-panel]'));
    if (!buttons.length || !panels.length) return;
    group.querySelectorAll('.home-marker, .garden-marker, .concept-marker').forEach(function (marker, index) {
      const halo = marker.cloneNode(false);
      halo.setAttribute('class', 'hotspot-halo');
      halo.setAttribute('aria-hidden', 'true');
      halo.style.setProperty('--pulse-delay', String(index * -.8) + 's');
      marker.before(halo);
      const center = marker.parentElement.querySelector('.marker-center');
      if (center) {
        const horizontal = Number(marker.getAttribute('cx'));
        const vertical = Number(marker.getAttribute('cy'));
        const plus = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        plus.setAttribute('d', 'M' + (horizontal - 7) + ' ' + vertical + 'h14m-7-7v14');
        plus.setAttribute('class', 'hotspot-plus');
        plus.setAttribute('aria-hidden', 'true');
        center.replaceWith(plus);
      }
    });
    const hitTargets = Array.from(group.querySelectorAll('.concept-hit-target')).map(function (target) {
      const control = target.closest('[data-choice]');
      const marker = control.querySelector('.concept-marker');
      const svg = target.ownerSVGElement;
      target.dataset.hotspotChoice = control.dataset.choice;
      // Paint touch targets above all specimens so adjacent artwork cannot intercept taps.
      svg.append(target);
      target.addEventListener('click', function () {
        group.classList.add('has-interacted');
        select(control.dataset.choice);
      });
      target.addEventListener('pointerenter', function () { control.classList.add('is-hotspot-hover'); });
      target.addEventListener('pointerleave', function () { control.classList.remove('is-hotspot-hover'); });
      return { target: target, marker: marker, svg: svg };
    });
    if (hitTargets.length) {
      function sizeHitTargets() {
        hitTargets.forEach(function (hit) {
          const matrix = hit.svg.getScreenCTM();
          const markerMatrix = hit.marker.getScreenCTM();
          if (!matrix || !markerMatrix) return;
          const scale = Math.hypot(matrix.a, matrix.b);
          if (!scale) return;
          const point = hit.svg.createSVGPoint();
          point.x = hit.marker.cx.baseVal.value;
          point.y = hit.marker.cy.baseVal.value;
          const center = point.matrixTransform(markerMatrix).matrixTransform(matrix.inverse());
          hit.target.setAttribute('cx', String(center.x));
          hit.target.setAttribute('cy', String(center.y));
          hit.target.setAttribute('r', String(22 / scale));
        });
      }
      sizeHitTargets();
      if ('ResizeObserver' in window) {
        const observer = new ResizeObserver(sizeHitTargets);
        new Set(hitTargets.map(function (hit) { return hit.svg; })).forEach(function (svg) { observer.observe(svg); });
      } else {
        window.addEventListener('resize', sizeHitTargets);
      }
    }
    function select(value) {
      buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.choice === value)); });
      group.querySelectorAll('[data-botanical-focus]').forEach(function (form) {
        form.classList.toggle('is-selected', form.dataset.botanicalFocus.split(' ').includes(value));
      });
      panels.forEach(function (panel) { panel.hidden = panel.dataset.panel !== value; });
      group.dataset.selected = value;
      const announcement = group.querySelector('[data-announcement]');
      const active = panels.find(function (panel) { return panel.dataset.panel === value; });
      if (announcement && active) announcement.textContent = active.textContent;
    }
    buttons.forEach(function (button) {
      function activate() {
        group.classList.add('has-interacted');
        select(button.dataset.choice);
      }
      button.addEventListener('click', activate);
      if (button.namespaceURI.includes('svg')) {
        button.setAttribute('tabindex', '0');
        button.setAttribute('role', 'button');
        button.addEventListener('keydown', function (event) {
          if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activate(); }
        });
      }
    });
    group.querySelectorAll('[data-botanical-focus]').forEach(function (form) {
      const available = form.dataset.botanicalFocus.split(' ').find(function (value) { return buttons.some(function (button) { return button.dataset.choice === value; }); });
      if (!available) { form.removeAttribute('data-botanical-focus'); return; }
      form.addEventListener('click', function () {
        group.classList.add('has-interacted');
        select(available);
      });
    });
    select(group.dataset.initialChoice === 'none' ? 'intro' : buttons[0].dataset.choice);
  });
  const profile = window.ROSE_TREE_PROFILE;
  if (profile && (profile.verified === true || profile.demo === true) && profile.fullName && profile.title && profile.credentials && profile.biography) {
    document.querySelectorAll('[data-profile]').forEach(function (element) {
      element.hidden = false;
      if (profile.demo === true) {
        const label = document.createElement('p');
        label.className = 'demo-label';
        label.textContent = 'Вымышленный специалист · Пример';
        element.prepend(label);
      }
    });
    document.querySelectorAll('[data-profile-fallback]').forEach(function (element) { element.hidden = true; });
    document.querySelectorAll('[data-profile-field]').forEach(function (element) {
      const value = profile[element.dataset.profileField];
      if (value) element.textContent = value;
      else element.hidden = true;
    });
    document.querySelectorAll('[data-profile-email]').forEach(function (element) {
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
        if (profile.demo !== true) element.href = 'mailto:' + profile.email;
        element.textContent = profile.email + (profile.demo === true ? ' (пример, сообщения не принимаются)' : '');
        element.hidden = false;
      }
    });
    document.querySelectorAll('[data-profile-website]').forEach(function (element) {
      if (/^https:\/\//.test(profile.website)) { element.href = profile.website; element.hidden = false; }
    });
    document.querySelectorAll('[data-profile-portrait]').forEach(function (element) {
      if (/^assets\/images\/[a-zA-Z0-9/_ .-]+$/.test(profile.portrait) && profile.portraitAlt) {
        element.src = document.body.dataset.root + profile.portrait;
        element.alt = profile.portraitAlt;
        element.hidden = false;
      }
    });
  }
}());
