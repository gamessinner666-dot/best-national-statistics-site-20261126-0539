const rootEl = document.getElementById('app-root');
const navEl = document.getElementById('primary-nav');
const menuBtn = document.getElementById('menu-toggle');
const searchInput = document.getElementById('global-search');
const searchPop = document.getElementById('search-results');

function parseRoute() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const clean = raw.startsWith('/') ? raw : `/${raw}`;
  const parts = clean.split('/').filter(Boolean);
  const head = parts[0] || '';
  if (!head) return { view: 'overview', route: 'overview', param: '' };
  if (['economy', 'population', 'labour', 'energy'].includes(head)) {
    return { view: 'topic', route: head, param: parts[1] || '' };
  }
  if (head === 'indicator') return { view: 'topic', route: 'economy', param: parts[1] || '' };
  if (head === 'cantons') return { view: 'cantons', route: 'cantons', param: (parts[1] || '').toUpperCase() };
  if (head === 'tools') return { view: 'tools', route: 'tools', param: parts[1] || '' };
  if (head === 'catalogue') return { view: 'catalogue', route: 'catalogue', param: '' };
  return { view: 'overview', route: 'overview', param: '' };
}

function loadRouteModule(view) {
  switch (view) {
    case 'overview': return import('../views/overview.js');
    case 'cantons': return import('../views/cantons.js');
    case 'tools': return import('../views/tools.js');
    case 'catalogue': return import('../views/catalogue.js');
    case 'topic': return import('../views/topic.js');
    default: return import('../views/overview.js');
  }
}

async function renderCurrentRoute() {
  const parsed = parseRoute();
  for (const a of navEl.querySelectorAll('a[data-route]')) {
    a.classList.toggle('active', a.dataset.route === parsed.route);
  }
  navEl.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  const mod = await loadRouteModule(parsed.view);
  await mod.render(rootEl, parsed);
  window.scrollTo(0, 0);
}

async function handleSearch(q) {
  const { renderSearchMatches } = await import('./search.js');
  await renderSearchMatches(q, searchPop);
}

menuBtn.addEventListener('click', () => {
  const open = navEl.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
searchInput.addEventListener('focus', (e) => { if (e.target.value.trim()) handleSearch(e.target.value); });
searchPop.addEventListener('click', () => {
  searchPop.hidden = true;
  searchInput.value = '';
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-wrap')) searchPop.hidden = true;
});

document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== searchInput && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) {
    e.preventDefault();
    searchInput.focus();
  } else if (e.key === 'Escape') {
    searchPop.hidden = true;
    searchInput.blur();
  }
});

window.addEventListener('hashchange', renderCurrentRoute);
renderCurrentRoute();
