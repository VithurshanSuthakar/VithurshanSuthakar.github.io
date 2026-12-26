(() => {
  const menu = document.getElementById('contents');
  if (menu) {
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
  }

  const filters = document.querySelector('.pub-filter');
  const list = document.getElementById('pub-list');
  const items = [...list.querySelectorAll('.pub-item')];
  const recent = items.filter(item => item.dataset.type === 'journal').slice(0, 3);
  const preview = document.createElement('button');
  preview.type = 'button';
  preview.dataset.filter = 'recent';
  preview.textContent = 'Recent articles';
  filters.prepend(preview);
  const buttons = [...filters.querySelectorAll('button')];
  const valid = new Set(buttons.map(b => b.dataset.filter));
  const mobile = document.createElement('label');
  mobile.className = 'mobile-filter';
  mobile.textContent = 'Publication type';
  const select = document.createElement('select');
  select.setAttribute('aria-controls',list.id);
  buttons.forEach(b=>select.add(new Option(b.textContent,b.dataset.filter)));
  mobile.append(select);
  filters.append(mobile);
  buttons.forEach(b => {
    b.type = 'button';
    b.setAttribute('aria-controls',list.id);
  });
  const expand = document.createElement('button');
  expand.className = 'expand-pubs';
  expand.type = 'button';
  expand.textContent = 'Show all ' + items.length + ' entries';
  expand.setAttribute('aria-controls',list.id);
  list.after(expand);
  let current = 'recent';

  function apply(filter, store = false) {
    current = valid.has(filter) ? filter : 'recent';
    buttons.forEach(b => {
      const active = b.dataset.filter === current;
      b.classList.toggle('active',active);
      b.setAttribute('aria-pressed',String(active));
    });
    items.forEach(item => {
      item.hidden = !(current === 'all' || (current === 'recent' ? recent.includes(item) : item.dataset.type === current));
    });
    expand.hidden = current !== 'recent';
    select.value = current;
    if (store) {
      const url = new URL(location.href);
      if (current === 'recent') url.searchParams.delete('publications');
      else url.searchParams.set('publications',current);
      url.hash = 'publications';
      if (url.href !== location.href) history.pushState(null,'',url);
    }
  }
  const read = () => apply(new URLSearchParams(location.search).get('publications') || 'recent');
  filters.addEventListener('click', e => {
    const b = e.target.closest('button[data-filter]');
    if (b) apply(b.dataset.filter,true);
  });
  select.addEventListener('change',()=>apply(select.value,true));
  expand.addEventListener('click', () => {
    apply('all',true);
    const next = items.find(item => !recent.includes(item));
    if(next) {
      next.tabIndex = -1;
      next.focus({preventScroll:true});
      next.scrollIntoView({block:'nearest'});
    }
  });
  read();
  window.addEventListener('popstate',read);

  function revealTarget(hash) {
    if (!hash || hash==='#') return;
    let id;
    try { id=decodeURIComponent(hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (!target) return;
    const item = target.closest('.pub-item');
    if (item?.hidden) apply(item.dataset.type,true);
    let detail = target.closest('details');
    while (detail) {
      detail.open = true;
      detail = detail.parentElement.closest('details');
    }
  }
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (link) revealTarget(link.hash);
  });
  window.addEventListener('hashchange', () => revealTarget(location.hash));
  revealTarget(location.hash);

  // Keep the DUST player out of view until the disclosure is opened.
  const videoDetail = document.getElementById('selected-video');
  const video = document.getElementById('dust-demo');
  if (videoDetail && video) {
    videoDetail.addEventListener('toggle', () => {
      if (!videoDetail.open) video.pause();
    });
  }

  // Rows opt into a primary link for unused whitespace, without intercepting
  // actual links, controls, modifier clicks or a text selection.
  document.querySelectorAll('.pub-item,.press-item').forEach(row => {
    const link = row.querySelector('h3 a') || (row.matches('.press-item') ? row.querySelector('a') : null);
    if (!link) return;
    row.classList.add('linked-row');
    row.addEventListener('click',e=>{
      if (e.defaultPrevented || e.button!==0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey ||
        e.target.closest('a,button,input,select,summary,video') || window.getSelection()?.toString()) return;
      link.click();
    });
  });
})();
