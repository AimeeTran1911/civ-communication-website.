(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
      menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        menuButton.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        menuButton.setAttribute('aria-label', 'Open navigation');
      }
    });
  }

  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  const filters = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-category]');
  filters.forEach(button => button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    cards.forEach(card => {
      card.classList.toggle('is-hidden', selected !== 'all' && card.dataset.category !== selected);
    });
  }));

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
