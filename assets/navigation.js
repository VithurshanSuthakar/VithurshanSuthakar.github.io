(() => {
  const menu = document.getElementById('contents');
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) || e.target.closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', e => {
    if (menu.open && e.key === 'Escape') {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  document.addEventListener('focusin', e => {
    if (!menu.contains(e.target)) menu.open = false;
  });

  // Leave the complete bibliography visible without JavaScript.
  const filters = document.querySelector('.pub-filter');
  const all = filters.querySelector('[data-filter="all"]');
  const list = document.getElementById('pub-list');
  const items = [...list.querySelectorAll('.pub-item')];
  const recent = items.filter(item => item.dataset.type === 'journal').slice(0, 3);
  const preview = document.createElement('button');
  preview.textContent = 'Recent articles';
  filters.prepend(preview);
  const expand = document.createElement('button');
  expand.className = 'expand-pubs';
  expand.textContent = 'Show all ' + items.length + ' entries';
  expand.setAttribute('aria-controls', list.id);
  list.after(expand);
  expand.addEventListener('click', () => {
    all.click();
    const next = items.find(item => !recent.includes(item));
    if (next) {
      next.tabIndex = -1;
      next.focus({preventScroll:true});
      next.scrollIntoView();
    }
  });
  filters.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button) return;
    const short = button === preview;
    expand.hidden = !short;
    preview.classList.toggle('active', short);
    preview.setAttribute('aria-pressed', String(short));
    if (short) {
      filters.querySelectorAll('[data-filter]').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed','false');
      });
      items.forEach(item => item.style.display = recent.includes(item) ? '' : 'none');
    }
  });
  preview.click();

  function revealTarget(hash) {
    const target = document.getElementById(hash.slice(1));
    const population = target?.closest('details#population');
    if (population && !population.open) {
      population.open = true;
      target.scrollIntoView();
    }
    const item = target?.closest('.pub-item');
    if (item && item.style.display === 'none') {
      filters.querySelector('[data-filter="' + item.dataset.type + '"]').click();
      target.scrollIntoView();
    }
  }
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (link) revealTarget(link.hash);
  });
  window.addEventListener('hashchange', () => revealTarget(location.hash));
  revealTarget(location.hash);
})();
