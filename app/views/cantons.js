import { CANTON_METRICS, CANTONS, NATIONAL_CANTON_BENCHMARK } from '../data/cantons.js';
import { renderRankedBars } from '../js/charts.js';
import { downloadTextFile, toCsv } from '../js/export.js';
import { escHtml, fmtNum } from '../js/format.js';
import { renderSwissChoropleth } from '../js/map-renderer.js';

export async function render(root, parsed) {
  document.title = '26 Cantons Atlas — HELVETIK';

  const initialA = CANTONS.some((c) => c.code === parsed.param) ? parsed.param : 'ZH';
  const initialB = initialA === 'GE' ? 'ZH' : 'GE';

  const state = {
    metric: 'gdpPerCapita',
    lang: 'All',
    codeA: initialA,
    codeB: initialB,
    pickTarget: 'A',
    sortKey: 'pop',
    sortDir: -1,
  };

  root.innerHTML = `
    <section class="hero-bar">
      <div>
        <div class="eyebrow">Regional Atlas · 26 Cantons</div>
        <h1>Cantons on the map &amp; scorecard</h1>
        <p class="hero-sub">Click any canton to inspect its profile, compare two cantons against the Swiss benchmark, or filter by language region.</p>
      </div>
      <button type="button" class="btn" id="export-cantons-csv">Export 26 Cantons CSV</button>
    </section>

    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
      <div class="pill-row" id="metric-pills" role="group" aria-label="Map metric">
        ${CANTON_METRICS.map((m) => `<button type="button" class="pill ${m.key === state.metric ? 'active' : ''}" data-metric="${m.key}">${escHtml(m.label)}</button>`).join('')}
      </div>
      <div class="pill-row" id="lang-pills" role="group" aria-label="Language filter">
        ${['All', 'German', 'French', 'Italian', 'Bilingual'].map((lg) => `<button type="button" class="pill petrol ${lg === state.lang ? 'active' : ''}" data-lang="${lg}">${lg === 'All' ? 'All 26' : lg}</button>`).join('')}
      </div>
    </div>

    <section class="grid-3-cantons">
      <article class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title" id="map-title">GDP / Capita by Canton</h2>
            <p class="card-sub" id="map-sub">Click a canton on the map to update Primary (red) or Compare (dark).</p>
          </div>
          <div class="btn-group" id="pick-mode">
            <button type="button" data-pick="A" class="active">Set A</button>
            <button type="button" data-pick="B">Set B</button>
          </div>
        </div>
        <div id="map-host"></div>
        <div class="cmp-box" id="extremes-box" style="margin-top:8px;margin-bottom:0;font-size:11.5px;"></div>
        <div class="src-line" id="map-src"></div>
      </article>

      <article class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">Canton Scorecard</h2>
            <p class="card-sub">Side-by-side comparison vs. national Swiss baseline.</p>
          </div>
        </div>
        <div class="score-selects">
          <div>
            <label for="sel-a" style="color:#B81D24">Canton A (Primary)</label>
            <select id="sel-a">${CANTONS.map((c) => `<option value="${c.code}">${escHtml(c.name)} (${c.code})</option>`).join('')}</select>
          </div>
          <div>
            <label for="sel-b" style="color:#0F5C6E">Canton B (Compare)</label>
            <select id="sel-b">${CANTONS.map((c) => `<option value="${c.code}">${escHtml(c.name)} (${c.code})</option>`).join('')}</select>
          </div>
        </div>
        <div id="scorecard-host"></div>
      </article>

      <article class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title" id="rank-title">Top Cantons Ranked</h2>
            <p class="card-sub" id="rank-sub">Highlighted A &amp; B against Swiss average.</p>
          </div>
        </div>
        <div id="rank-host"></div>
        <div class="src-line"><span>Sorted by active metric</span><a href="#canton-full-table" id="jump-tbl">All 26 in table ↓</a></div>
      </article>
    </section>

    <section class="card" id="canton-full-table">
      <div class="card-head">
        <div>
          <h2 class="card-title">All 26 Swiss Cantons — Complete Statistical Register</h2>
          <p class="card-sub">Click any column header to sort; click a canton row to load it into Canton A.</p>
        </div>
      </div>
      <div class="tbl-wrap" id="canton-table-host"></div>
    </section>
  `;

  const selA = root.querySelector('#sel-a');
  const selB = root.querySelector('#sel-b');

  function updateAll() {
    const m = CANTON_METRICS.find((x) => x.key === state.metric);
    const filtered = state.lang === 'All' ? CANTONS : CANTONS.filter((c) => c.lang === state.lang);
    const a = CANTONS.find((c) => c.code === state.codeA);
    const b = CANTONS.find((c) => c.code === state.codeB);

    selA.value = state.codeA;
    selB.value = state.codeB;

    root.querySelector('#map-title').textContent = `${m.label} across 26 Cantons`;
    root.querySelector('#map-src').innerHTML = `<span>Source: ${escHtml(m.table)}</span><span>${filtered.length} cantons in filter</span>`;

    const mapHost = root.querySelector('#map-host');
    mapHost.innerHTML = renderSwissChoropleth({
      cantons: CANTONS,
      metricKey: m.key,
      unit: m.unit,
      decimals: m.decimals,
      codeA: state.codeA,
      codeB: state.codeB,
      langFilter: state.lang,
    });

    const formatVal = (val, metric = m) => (metric.unit === 'CHF' ? `CHF ${fmtNum(val, 0)}` : metric.unit === '%' ? `${val.toFixed(1)}%` : fmtNum(val, metric.decimals));
    const sortedMetric = [...filtered].sort((x, y) => y[m.key] - x[m.key]);
    const hi = sortedMetric[0];
    const lo = sortedMetric[sortedMetric.length - 1];
    root.querySelector('#extremes-box').innerHTML = `
      <strong>National extremes:</strong> Highest <strong>${escHtml(hi.name)} (${hi.code})</strong> ${formatVal(hi[m.key])} ·
      Lowest <strong>${escHtml(lo.name)} (${lo.code})</strong> ${formatVal(lo[m.key])} ·
      Swiss avg <strong>${formatVal(NATIONAL_CANTON_BENCHMARK[m.key])}</strong>
    `;

    const maxMetric = Math.max(a[m.key], b[m.key], NATIONAL_CANTON_BENCHMARK[m.key]);
    const rowsMeta = [
      { label: 'Population', key: 'pop', unit: '', dec: 0 },
      { label: 'GDP / Capita', key: 'gdpPerCapita', unit: 'CHF', dec: 0 },
      { label: 'Median Wage', key: 'medianWage', unit: 'CHF', dec: 0 },
      { label: 'Unemployment', key: 'unemployment', unit: '%', dec: 1 },
      { label: 'Aged 65+', key: 'age65', unit: '%', dec: 1 },
      { label: 'Foreign Share', key: 'foreignShare', unit: '%', dec: 1 },
    ];

    root.querySelector('#scorecard-host').innerHTML = `
      <div class="cmp-box">
        <div class="cmp-row">
          <div class="cmp-head"><span>${escHtml(a.name)} (${a.code})</span><span class="num">${formatVal(a[m.key])}</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${((a[m.key] / maxMetric) * 100).toFixed(1)}%;background:#B81D24"></div></div>
        </div>
        <div class="cmp-row">
          <div class="cmp-head"><span>${escHtml(b.name)} (${b.code})</span><span class="num">${formatVal(b[m.key])}</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${((b[m.key] / maxMetric) * 100).toFixed(1)}%;background:#0F5C6E"></div></div>
        </div>
        <div class="cmp-row">
          <div class="cmp-head"><span>Switzerland (CH avg)</span><span class="num">${formatVal(NATIONAL_CANTON_BENCHMARK[m.key])}</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${((NATIONAL_CANTON_BENCHMARK[m.key] / maxMetric) * 100).toFixed(1)}%;background:#52606D"></div></div>
        </div>
      </div>
      <table class="tbl">
        <thead><tr><th>Measure</th><th class="num">${a.code}</th><th class="num">${b.code}</th><th class="num">CH</th></tr></thead>
        <tbody>
          ${rowsMeta.map((rm) => {
            const f = (v) => (rm.unit === 'CHF' ? fmtNum(v, 0) : rm.unit === '%' ? `${v.toFixed(1)}%` : fmtNum(v, 0));
            return `<tr><td>${rm.label}</td><td class="num">${f(a[rm.key])}</td><td class="num">${f(b[rm.key])}</td><td class="num">${f(NATIONAL_CANTON_BENCHMARK[rm.key])}</td></tr>`;
          }).join('')}
        </tbody>
      </table>
      <p class="card-sub" style="margin-top:8px;"><strong>${escHtml(a.name)}:</strong> ${escHtml(a.note)}</p>
    `;

    const topSlice = sortedMetric.slice(0, 15);
    for (const sel of [a, b]) {
      if (filtered.includes(sel) && !topSlice.includes(sel)) {
        topSlice.pop();
        topSlice.push(sel);
      }
    }
    topSlice.sort((x, y) => y[m.key] - x[m.key]);
    root.querySelector('#rank-title').textContent = `${m.label} Ranking`;
    root.querySelector('#rank-host').innerHTML = renderRankedBars(topSlice, {
      key: m.key,
      unit: m.unit,
      decimals: m.decimals,
      nationalAvg: NATIONAL_CANTON_BENCHMARK[m.key],
      codeA: state.codeA,
      codeB: state.codeB,
    });

    const sortedTable = [...filtered].sort((x, y) => {
      const av = x[state.sortKey];
      const bv = y[state.sortKey];
      return typeof av === 'string' ? av.localeCompare(bv) * state.sortDir : (av - bv) * state.sortDir;
    });

    root.querySelector('#canton-table-host').innerHTML = `
      <table class="tbl">
        <thead>
          <tr>
            <th><button class="sort-btn" data-sort="name">Canton</button></th>
            <th><button class="sort-btn" data-sort="lang">Language</button></th>
            <th class="num"><button class="sort-btn" data-sort="pop">Population</button></th>
            <th class="num"><button class="sort-btn" data-sort="gdpPerCapita">GDP / Cap (CHF)</button></th>
            <th class="num"><button class="sort-btn" data-sort="medianWage">Wage (CHF)</button></th>
            <th class="num"><button class="sort-btn" data-sort="unemployment">Unemp.</button></th>
            <th class="num"><button class="sort-btn" data-sort="age65">65+ Share</button></th>
            <th class="num"><button class="sort-btn" data-sort="density">Density / km²</button></th>
          </tr>
        </thead>
        <tbody>
          ${sortedTable.map((c) => `
            <tr data-row-code="${c.code}" style="cursor:pointer;${c.code === state.codeA ? 'background:#FBEAEA;' : c.code === state.codeB ? 'background:#E8F3F6;' : ''}">
              <td><strong>${escHtml(c.code)}</strong> · ${escHtml(c.name)}</td>
              <td>${escHtml(c.lang)}</td>
              <td class="num">${fmtNum(c.pop, 0)}</td>
              <td class="num">${fmtNum(c.gdpPerCapita, 0)}</td>
              <td class="num">${fmtNum(c.medianWage, 0)}</td>
              <td class="num">${c.unemployment.toFixed(1)}%</td>
              <td class="num">${c.age65.toFixed(1)}%</td>
              <td class="num">${fmtNum(c.density, 0)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  root.querySelector('#metric-pills').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-metric]');
    if (!btn) return;
    state.metric = btn.dataset.metric;
    for (const b of root.querySelectorAll('#metric-pills button')) b.classList.toggle('active', b === btn);
    updateAll();
  });

  root.querySelector('#lang-pills').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-lang]');
    if (!btn) return;
    state.lang = btn.dataset.lang;
    for (const b of root.querySelectorAll('#lang-pills button')) b.classList.toggle('active', b === btn);
    updateAll();
  });

  root.querySelector('#pick-mode').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-pick]');
    if (!btn) return;
    state.pickTarget = btn.dataset.pick;
    for (const b of root.querySelectorAll('#pick-mode button')) b.classList.toggle('active', b === btn);
  });

  root.querySelector('#map-host').addEventListener('click', (e) => {
    const el = e.target.closest('[data-code]');
    if (!el) return;
    if (state.pickTarget === 'A') state.codeA = el.dataset.code;
    else state.codeB = el.dataset.code;
    updateAll();
  });

  selA.addEventListener('change', () => { state.codeA = selA.value; updateAll(); });
  selB.addEventListener('change', () => { state.codeB = selB.value; updateAll(); });

  root.querySelector('#canton-table-host').addEventListener('click', (e) => {
    const sortBtn = e.target.closest('button[data-sort]');
    if (sortBtn) {
      const k = sortBtn.dataset.sort;
      state.sortDir = state.sortKey === k ? -state.sortDir : -1;
      state.sortKey = k;
      updateAll();
      return;
    }
    const row = e.target.closest('tr[data-row-code]');
    if (row) {
      state.codeA = row.dataset.rowCode;
      updateAll();
    }
  });

  root.querySelector('#jump-tbl').addEventListener('click', (e) => {
    e.preventDefault();
    root.querySelector('#canton-full-table').scrollIntoView({ behavior: 'smooth' });
  });

  root.querySelector('#export-cantons-csv').addEventListener('click', () => {
    const headers = ['Code', 'Canton', 'Capital', 'Language', 'Population', 'GDP_per_Capita_CHF', 'Median_Wage_CHF', 'Unemployment_Pct', 'Aged_65_Pct', 'Foreign_Share_Pct', 'Density_km2'];
    const rows = CANTONS.map((c) => [c.code, c.name, c.capital, c.lang, c.pop, c.gdpPerCapita, c.medianWage, c.unemployment, c.age65, c.foreignShare, c.density]);
    downloadTextFile('switzerland-26-cantons-2025.csv', toCsv(headers, rows));
  });

  updateAll();
}
