import { COICOP_BASKET, CPI_CONTINUOUS } from '../data/cpi-basket.js';
import { ELECTRICITY_MIX, INDICATORS } from '../data/indicators.js';
import { renderBasketBars, renderSparkline, renderStackedAreaChart } from '../js/charts.js';
import { downloadTextFile, toCsv } from '../js/export.js';
import { escHtml, fmtNum } from '../js/format.js';

export async function render(root) {
  document.title = 'Interactive Tools & Data Explorer — HELVETIK';

  const state = {
    amount: 10000,
    fromYear: 2000,
    toYear: 2025,
    domainFilter: 'All',
    query: '',
  };

  root.innerHTML = `
    <section class="hero-bar">
      <div>
        <div class="eyebrow">Interactive Tools &amp; Explorer</div>
        <h1>CHF Purchasing Power, Energy Mix &amp; 54-Series Explorer</h1>
        <p class="hero-sub">Convert Swiss francs across 1970–2025 consumer prices, inspect grid decarbonisation, and filter or export every series.</p>
      </div>
    </section>

    <section class="grid-2-even">
      <article class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">Swiss Franc Purchasing-Power Calculator (1970–2025)</h2>
            <p class="card-sub">Compare equivalent purchasing power and COICOP category price changes.</p>
          </div>
          <span class="badge neu">FSO · LIK</span>
        </div>
        <div class="calc-banner" id="calc-banner"></div>
        <div class="calc-inputs">
          <div>
            <label for="calc-amt">Amount (CHF)</label>
            <input id="calc-amt" type="number" min="1" max="100000000" value="10000">
          </div>
          <div>
            <label for="calc-from">From year: <strong id="lbl-from">2000</strong></label>
            <input id="calc-from" type="range" min="1970" max="2025" value="2000">
          </div>
          <div>
            <label for="calc-to">To year: <strong id="lbl-to">2025</strong></label>
            <input id="calc-to" type="range" min="1970" max="2025" value="2025">
          </div>
        </div>
        <div class="chart-box" id="basket-host"></div>
        <div class="src-line"><span>Source: FSO Swiss Consumer Price Index (LIK Table cc-e-05.02.08, 1970–2025)</span></div>
      </article>

      <article class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">Electricity Generation Mix (1990–2025)</h2>
            <p class="card-sub">97.9% low-carbon domestic generation: 61.8% hydro, 28.9% nuclear, 7.2% solar/wind.</p>
          </div>
          <span class="badge pos">71.2 TWh</span>
        </div>
        <div class="chart-box">${renderStackedAreaChart(ELECTRICITY_MIX)}</div>
        <div class="kpi-grid" style="grid-template-columns:repeat(3,1fr);margin:6px 0 0;gap:7px;">
          <div style="background:var(--bg);padding:5px 8px;border:1px solid var(--rule);border-radius:2px;">
            <div class="kpi-label">Hydropower</div>
            <div class="num" style="font-size:14.5px;font-weight:800;">44.0 TWh</div>
          </div>
          <div style="background:var(--bg);padding:5px 8px;border:1px solid var(--rule);border-radius:2px;">
            <div class="kpi-label">Nuclear</div>
            <div class="num" style="font-size:14.5px;font-weight:800;">20.6 TWh</div>
          </div>
          <div style="background:var(--bg);padding:5px 8px;border:1px solid var(--rule);border-radius:2px;">
            <div class="kpi-label">Solar &amp; Wind</div>
            <div class="num" style="font-size:14.5px;font-weight:800;">5.1 TWh</div>
          </div>
        </div>
        <div class="src-line"><span>Source: Swiss Federal Office of Energy (SFOE) · Table bfe_el_mix_ch · 2025</span><a href="#/energy">Energy view →</a></div>
      </article>
    </section>

    <section class="card">
      <div class="card-head" style="flex-wrap:wrap;">
        <div>
          <h2 class="card-title">Indicator Data Explorer (54 Official Series)</h2>
          <p class="card-sub">Filter by statistical domain, search by agency or topic, and export CSV or JSON offline.</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <input id="exp-search" type="search" placeholder="Filter table…" style="height:28px;padding:0 8px;border:1px solid var(--rule-strong);border-radius:3px;font-size:12px;">
          <button type="button" class="btn primary" id="exp-csv">Export CSV</button>
          <button type="button" class="btn" id="exp-json">Export JSON</button>
        </div>
      </div>
      <div class="pill-row" id="exp-domains" style="margin-bottom:7px;">
        ${['All', 'Economy', 'Population', 'Labour', 'Energy', 'Society'].map((d) => `<button type="button" class="pill ${d === 'All' ? 'active' : ''}" data-dom="${d}">${d === 'All' ? 'All 54' : d}</button>`).join('')}
      </div>
      <div class="tbl-wrap" style="max-height:260px;overflow-y:auto;" id="exp-table"></div>
    </section>
  `;

  function updateCalculator() {
    const idxFrom = CPI_CONTINUOUS[state.fromYear];
    const idxTo = CPI_CONTINUOUS[state.toYear];
    const equiv = state.amount * (idxTo / idxFrom);
    const pct = ((idxTo / idxFrom) - 1) * 100;
    const sign = pct > 0 ? '+' : pct < 0 ? '−' : '';

    root.querySelector('#lbl-from').textContent = String(state.fromYear);
    root.querySelector('#lbl-to').textContent = String(state.toYear);
    root.querySelector('#calc-banner').innerHTML = `
      <div>
        <div style="font-size:11px;color:var(--muted);font-weight:600;">CHF ${fmtNum(state.amount, 0)} in ${state.fromYear} equals</div>
        <div class="calc-big">CHF ${fmtNum(equiv, 0)} <span style="font-size:13px;font-weight:600;color:var(--muted);">in ${state.toYear}</span></div>
      </div>
      <div style="text-align:right;">
        <span class="badge ${pct >= 0 ? 'neg' : 'pos'}">${sign}${Math.abs(pct).toFixed(1)}% cumulative CPI</span>
        <div style="font-size:11px;color:var(--muted);margin-top:2px;">LIK Index: ${idxFrom.toFixed(1)} → ${idxTo.toFixed(1)}</div>
      </div>
    `;

    const base2000to2025 = (CPI_CONTINUOUS[2025] / CPI_CONTINUOUS[2000] - 1) * 100;
    const ratio = base2000to2025 !== 0 ? pct / base2000to2025 : 0;
    root.querySelector('#basket-host').innerHTML = renderBasketBars(COICOP_BASKET, ratio);
  }

  function filteredSeries() {
    const q = state.query.trim().toLowerCase();
    return INDICATORS.filter((ind) => {
      if (state.domainFilter !== 'All' && ind.category !== state.domainFilter) return false;
      if (!q) return true;
      return `${ind.name} ${ind.category} ${ind.source} ${ind.table}`.toLowerCase().includes(q);
    });
  }

  function updateTable() {
    const rows = filteredSeries();
    root.querySelector('#exp-table').innerHTML = `
      <table class="tbl">
        <thead>
          <tr>
            <th>Indicator</th>
            <th>Domain</th>
            <th class="num">Latest</th>
            <th class="num">Change</th>
            <th>20Y Trend</th>
            <th>Source · Table</th>
            <th class="num">Year</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((ind) => `
            <tr>
              <td><a href="#/${ind.domain}/${ind.id}"><strong>${escHtml(ind.name)}</strong></a></td>
              <td>${escHtml(ind.category)}</td>
              <td class="num"><strong>${escHtml(ind.latestText)}</strong></td>
              <td class="num"><span class="badge ${ind.deltaTone}">${escHtml(ind.deltaText)}</span></td>
              <td>${renderSparkline(ind.series.slice(-10).map((p) => p.value), '#0F5C6E')}</td>
              <td>${escHtml(ind.source)} · <code>${escHtml(ind.table)}</code></td>
              <td class="num">${escHtml(ind.year)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  root.querySelector('#calc-amt').addEventListener('input', (e) => {
    const v = Number(e.target.value);
    state.amount = Number.isFinite(v) && v > 0 ? v : 1;
    updateCalculator();
  });
  root.querySelector('#calc-from').addEventListener('input', (e) => { state.fromYear = Number(e.target.value); updateCalculator(); });
  root.querySelector('#calc-to').addEventListener('input', (e) => { state.toYear = Number(e.target.value); updateCalculator(); });

  root.querySelector('#exp-domains').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-dom]');
    if (!btn) return;
    state.domainFilter = btn.dataset.dom;
    for (const b of root.querySelectorAll('#exp-domains button')) b.classList.toggle('active', b === btn);
    updateTable();
  });

  root.querySelector('#exp-search').addEventListener('input', (e) => {
    state.query = e.target.value;
    updateTable();
  });

  root.querySelector('#exp-csv').addEventListener('click', () => {
    const rows = filteredSeries();
    const headers = ['ID', 'Indicator', 'Category', 'Latest', 'Change', 'Year', 'Source', 'Table'];
    downloadTextFile('helvetik-swiss-indicators.csv', toCsv(headers, rows.map((r) => [r.id, r.name, r.category, r.latestText, r.deltaText, r.year, r.source, r.table])));
  });

  root.querySelector('#exp-json').addEventListener('click', () => {
    downloadTextFile('helvetik-swiss-indicators.json', JSON.stringify(filteredSeries(), null, 2), 'application/json;charset=utf-8');
  });

  updateCalculator();
  updateTable();
}
