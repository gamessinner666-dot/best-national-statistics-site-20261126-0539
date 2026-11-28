import { HEADLINE_KPIS, INDICATORS, MACRO_YEARS, PYRAMID_2025_2000 } from '../data/indicators.js';
import { attachLineHover, renderMultiLineChart, renderPopulationPyramid, renderSparkline } from '../js/charts.js';
import { escHtml } from '../js/format.js';

export async function render(root) {
  document.title = 'HELVETIK — Swiss National Statistical Atlas';

  const gdp = INDICATORS.find((i) => i.id === 'gdp_growth').series.map((d) => d.value);
  const cpi = INDICATORS.find((i) => i.id === 'cpi_annual').series.map((d) => d.value);
  const snb = INDICATORS.find((i) => i.id === 'snb_rate').series.map((d) => d.value);

  const state = {
    windowYears: 20,
    hidden: new Set(),
  };

  root.innerHTML = `
    <section class="hero-bar">
      <div>
        <div class="eyebrow">National Statistical Atlas · Switzerland</div>
        <h1>Switzerland, in official numbers.</h1>
        <p class="hero-sub">Macroeconomics, demographics, work, energy, and all 26 cantons — sourced from FSO, SNB, SECO, and SFOE.</p>
      </div>
      <div class="edition-box">
        <span><strong>54</strong> official series</span> ·
        <span><strong>26</strong> cantons</span> ·
        <span><strong>2025</strong> edition</span>
      </div>
    </section>

    <section class="kpi-grid" aria-label="Key national indicators">
      ${HEADLINE_KPIS.map((k) => `
        <a class="kpi-card" href="#/${k.domain}/${k.id}">
          <div>
            <div class="kpi-label">${escHtml(k.label)}</div>
            <div class="kpi-val">${escHtml(k.value)}</div>
            <div class="kpi-row">
              <span class="badge ${k.tone}">${escHtml(k.delta)}</span>
              ${renderSparkline(k.spark, k.color)}
            </div>
          </div>
          <div class="kpi-src">${escHtml(k.source)}</div>
        </a>
      `).join('')}
    </section>

    <section class="grid-2-macro">
      <article class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">Macroeconomic Pulse (2005–2025)</h2>
            <p class="card-sub">Annual real GDP growth, consumer inflation (LIK), and SNB policy rate (%).</p>
          </div>
          <div class="btn-group" id="macro-win" role="group" aria-label="Time window">
            <button type="button" data-win="20" class="active">20Y</button>
            <button type="button" data-win="10">10Y</button>
            <button type="button" data-win="5">5Y</button>
          </div>
        </div>
        <div class="legend-row" id="macro-legend">
          <button type="button" class="leg-btn" data-key="gdp"><span class="swatch" style="background:#0F5C6E"></span>Real GDP Growth</button>
          <button type="button" class="leg-btn" data-key="cpi"><span class="swatch" style="background:#B81D24"></span>CPI Inflation</button>
          <button type="button" class="leg-btn" data-key="snb"><span class="swatch" style="background:#A96B11"></span>SNB Policy Rate</button>
        </div>
        <div class="chart-box" id="macro-chart">
          <div id="macro-svg"></div>
          <div class="chart-readout">2025 · GDP: +1.4% | CPI: +0.4% | SNB: 0.25% (hover chart to inspect)</div>
        </div>
        <div class="src-line">
          <span>Sources: SECO qna_annual_ch · FSO LIK cc-e-05.02.08 · SNB snbrepo_ch</span>
          <a href="#/economy">Explore 14 economy series →</a>
        </div>
      </article>

      <article class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">Population Pyramid (2025 vs. 2000)</h2>
            <p class="card-sub">Permanent residents by 10-year age band and sex (% share of total).</p>
          </div>
          <span class="badge neu">9.05M total</span>
        </div>
        <div class="chart-box">${renderPopulationPyramid(PYRAMID_2025_2000)}</div>
        <div class="src-line">
          <span>Median age <strong>43.1 yrs</strong> · Aged 65+ <strong>19.5%</strong> · FSO STATPOP</span>
          <a href="#/population">Demographics →</a>
        </div>
      </article>
    </section>

    <section class="jump-grid" aria-label="Explore major sections">
      <a class="jump-card accent-red" href="#/cantons">
        <strong>26-Canton Map &amp; Scorecard <span>→</span></strong>
        <span>Compare Zürich, Geneva, Basel-Stadt, Zug, and all 26 cantons</span>
      </a>
      <a class="jump-card" href="#/tools">
        <strong>CHF Purchasing Power Tool <span>→</span></strong>
        <span>Convert 1970–2025 francs &amp; inspect COICOP basket shifts</span>
      </a>
      <a class="jump-card" href="#/energy">
        <strong>Clean Electricity &amp; Climate <span>→</span></strong>
        <span>97.9% low-carbon grid, hydro share, solar growth &amp; CO2</span>
      </a>
      <a class="jump-card" href="#/catalogue">
        <strong>54-Series Data Catalogue <span>→</span></strong>
        <span>Release calendar, official table codes &amp; CSV/JSON export</span>
      </a>
    </section>
  `;

  const svgHost = root.querySelector('#macro-svg');
  const chartBox = root.querySelector('#macro-chart');

  function drawMacro() {
    const startIdx = Math.max(0, MACRO_YEARS.length - 1 - state.windowYears);
    const years = MACRO_YEARS.slice(startIdx);
    const series = [
      { key: 'gdp', label: 'GDP', color: '#0F5C6E', decimals: 1, values: gdp.slice(startIdx), hidden: state.hidden.has('gdp') },
      { key: 'cpi', label: 'CPI', color: '#B81D24', decimals: 1, values: cpi.slice(startIdx), hidden: state.hidden.has('cpi') },
      { key: 'snb', label: 'SNB', color: '#A96B11', decimals: 2, values: snb.slice(startIdx), hidden: state.hidden.has('snb') },
    ];
    const opts = {
      years,
      series,
      bands: [
        { from: 2008, to: 2009, label: 'GFC' },
        { from: 2015, to: 2015, label: 'CHF Floor' },
        { from: 2020, to: 2020, label: 'COVID' },
      ],
      refLine: { value: 2.0, label: '2% ceiling' },
      unit: '%',
    };
    svgHost.innerHTML = renderMultiLineChart(opts);
    attachLineHover(chartBox, opts);
  }

  root.querySelector('#macro-win').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-win]');
    if (!btn) return;
    state.windowYears = Number(btn.dataset.win);
    for (const b of root.querySelectorAll('#macro-win button')) b.classList.toggle('active', b === btn);
    drawMacro();
  });

  root.querySelector('#macro-legend').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-key]');
    if (!btn) return;
    const key = btn.dataset.key;
    const activeCount = 3 - state.hidden.size;
    if (!state.hidden.has(key) && activeCount <= 1) return;
    if (state.hidden.has(key)) state.hidden.delete(key);
    else state.hidden.add(key);
    btn.classList.toggle('off', state.hidden.has(key));
    drawMacro();
  });

  drawMacro();
}
