(() => {
  const cursor = document.getElementById('cursorPill');
  if (!cursor || !window.matchMedia('(pointer: fine)').matches) return;

  const interactiveSelector = [
    'a',
    'button',
    '[role="tab"]',
    '[role="button"]',
    '[data-cursor]',
    '[data-filter]',
    '.work-card',
    '.project-tile',
    '.index-row',
    '.cap-card',
    '.pill-btn',
    '.circle-link',
    '.arrow-link',
    '.mode-tab',
    '.copy-mail-btn'
  ].join(',');

  window.addEventListener('mousemove', (e) => {
    cursor.classList.add('is-visible');
    cursor.style.transform = `translate3d(${e.clientX + 14}px, ${e.clientY + 14}px, 0)`;

    const el = e.target instanceof Element ? e.target : e.target && e.target.parentElement;
    const isFormField = el ? Boolean(el.closest('input, textarea, select')) : false;
    const isInteractive = el ? Boolean(el.closest(interactiveSelector)) : false;

    if (isInteractive && !isFormField) {
      cursor.classList.add('is-active');
      if (cursor.textContent !== 'VIEW') {
        cursor.textContent = 'VIEW';
      }
    } else {
      cursor.classList.remove('is-active');
      if (cursor.textContent !== '') {
        cursor.textContent = '';
      }
    }
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-visible', 'is-active');
    cursor.textContent = '';
  });
})();

  const cursor = document.getElementById('cursorPill');
  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    const interactiveSelector = [
      'a[href]',
      'button',
      '[role="tab"]',
      '[data-cursor]',
      '[data-filter]',
      '.work-card',
      '.project-tile',
      '.index-row',
      '.cap-card'
    ].join(',');

    window.addEventListener('mousemove', e => {
      cursor.classList.add('is-visible');
      cursor.style.transform = `translate3d(${e.clientX + 14}px, ${e.clientY + 14}px, 0)`;

      const target = e.target.closest(interactiveSelector);
      const isFormField = e.target.closest('input, textarea, select');

      if (target && !isFormField) {
        cursor.classList.add('is-active');
        cursor.textContent = 'VIEW';
      } else {
        cursor.classList.remove('is-active');
        cursor.textContent = '';
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-visible', 'is-active');
      cursor.textContent = '';
    });
  }
})();
