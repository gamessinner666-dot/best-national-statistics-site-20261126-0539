import { escHtml } from './format.js';

let indexCache = null;

async function getSearchIndex() {
  if (indexCache) return indexCache;
  const [{ INDICATORS }, { CANTONS }] = await Promise.all([
    import('../data/indicators.js'),
    import('../data/cantons.js'),
  ]);
  indexCache = [
    ...INDICATORS.map((ind) => ({
      title: ind.name,
      meta: `${ind.domainLabel} · ${ind.latestText} · ${ind.source} (${ind.year})`,
      hash: `#/${ind.domain}/${ind.id}`,
      keywords: `${ind.name} ${ind.domainLabel} ${ind.source} ${ind.table}`.toLowerCase(),
    })),
    ...CANTONS.map((c) => ({
      title: `${c.name} (${c.code})`,
      meta: `Canton · Capital: ${c.capital} · ${c.lang}`,
      hash: `#/cantons/${c.code}`,
      keywords: `${c.name} ${c.code} ${c.capital} ${c.lang} canton`.toLowerCase(),
    })),
    { title: 'CHF Purchasing Power Calculator (1970–2025)', meta: 'Interactive Tool · FSO LIK', hash: '#/tools', keywords: 'cpi inflation calculator purchasing power chf franc' },
    { title: '26-Canton Choropleth Map & Comparator', meta: 'Regional Atlas · FSO / SECO', hash: '#/cantons', keywords: 'map choropleth regions cantons compare' },
  ];
  return indexCache;
}

export async function renderSearchMatches(query, popEl) {
  const q = query.trim().toLowerCase();
  if (!q) {
    popEl.hidden = true;
    popEl.innerHTML = '';
    return;
  }
  const index = await getSearchIndex();
  const hits = index.filter((item) => item.keywords.includes(q)).slice(0, 8);
  popEl.innerHTML = hits.length === 0
    ? '<div class="search-item"><span>No matching series or cantons</span></div>'
    : hits.map((h) => `<a class="search-item" href="${escHtml(h.hash)}" role="option"><span>${escHtml(h.title)}</span><small>${escHtml(h.meta)}</small></a>`).join('');
  popEl.hidden = false;
}
