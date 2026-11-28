import { INDICATORS } from '../data/indicators.js';
import { attachLineHover, renderMultiLineChart } from '../js/charts.js';
import { downloadTextFile, toCsv } from '../js/export.js';
import { escHtml, fmtValue } from '../js/format.js';

const DOMAIN_TITLES = {
  economy: { title: 'Economy, Prices & Trade', sub: 'National accounts, consumer prices, SNB policy rates, public debt, and merchandise trade.' },
  population: { title: 'Population, Society & Housing', sub: 'Resident demographics, life expectancy, fertility, education, healthcare, and housing.' },
  labour: { title: 'Labour Market & Wages', sub: 'Registered SECO and ILO unemployment, gross monthly wages, and cross-border commuters.' },
  energy: { title: 'Energy & Climate Transition', sub: 'Hydropower, nuclear, solar/wind electricity generation, CO2 intensity, and rail mobility.' },
};

export async function render(root, parsed) {
  const domain = DOMAIN_TITLES[parsed.route] ? parsed.route : 'economy';
  const list = INDICATORS.filter((i) => i.domain === domain);
  const selected = list.find((i) => i.id === parsed.param) || INDICATORS.find((i) => i.id === parsed.param) || list[0];
  const meta = DOMAIN_TITLES[selected.domain] || DOMAIN_TITLES.economy;

  document.title = `${selected.name} — HELVETIK`;

  const state = {
    windowYears: 20,
    mode: 'level',
    compareId: '',
  };

  root.innerHTML = `
    <section class="hero-bar">
      <div>
        <div class="eyebrow">${escHtml(selected.domainLabel)} Domain</div>
        <h1>${escHtml(meta.title)}</h1>
        <p class="hero-sub">${escHtml(meta.sub)}</p>
      </div>
      <div class="pill-row">
        <button type="button" class="btn primary" id="ind-csv">Export CSV</button>
        <button type="button" class="btn" id="ind-json">Export JSON</button>
      </div>
    </section>

    <section class="grid-topic">
      <aside class="side-list" aria-label="Series in domain">
        ${list.map((item) => `
          <button type="button" class="side-item ${item.id === selected.id ? 'active' : ''}" data-ind="${item.id}">
            <span>${escHtml(item.name)}</span>
            <small class="num">${escHtml(item.latestText)}</small>
          </button>
        `).join('')}
      </aside>

      <div style="display:flex;flex-direction:column;gap:12px;">
        <article class="card">
          <div class="card-head" style="flex-wrap:wrap;">
            <div>
              <h2 class="card-title" style="font-size:18px;">${escHtml(selected.name)}</h2>
              <p class="card-sub">${escHtml(selected.summary)}</p>
            </div>
            <div style="text-align:right;">
              <div class="kpi-val" style="margin:0;">${escHtml(selected.latestText)}</div>
              <span class="badge ${selected.deltaTone}">${escHtml(selected.deltaText)}</span>
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <div class="btn-group" id="t-win">
                <button type="button" data-win="20" class="active">20Y</button>
                <button type="button" data-win="10">10Y</button>
                <button type="button" data-win="5">5Y</button>
              </div>
              <div class="btn-group" id="t-mode">
                <button type="button" data-mode="level" class="active">Level</button>
                <button type="button" data-mode="yoy">YoY Δ</button>
                <button type="button" data-mode="idx">Index = 100</button>
              </div>
            </div>
            <label style="font-size:11.5px;color:var(--muted);">Compare:
              <select id="t-cmp" style="padding:3px 6px;border:1px solid var(--rule-strong);border-radius:3px;background:var(--bg);font-size:11.5px;">
                <option value="">None</option>
                ${INDICATORS.filter((x) => x.id !== selected.id).map((x) => `<option value="${x.id}">${escHtml(x.name)}</option>`).join('')}
              </select>
            </label>
          </div>

          <div class="chart-box" id="topic-chart">
            <div id="topic-svg"></div>
            <div class="chart-readout"></div>
          </div>
          <div class="src-line">
            <span>Source: <strong>${escHtml(selected.source)}</strong> · Table <code>${escHtml(selected.table)}</code> · Reference year ${escHtml(selected.year)}</span>
          </div>
        </article>

        <article class="card">
          <div class="card-head">
            <h3 class="card-title">Annual Observations (2005–2025)</h3>
          </div>
          <div class="tbl-wrap" style="max-height:240px;overflow-y:auto;">
            <table class="tbl">
              <thead><tr><th>Year</th><th class="num">Value</th><th class="num">YoY Change</th></tr></thead>
              <tbody>
                ${[...selected.series].reverse().map((pt, idx, arr) => {
                  const prev = arr[idx + 1];
                  const diff = prev ? pt.value - prev.value : null;
                  const diffTxt = diff === null ? '—' : `${diff >= 0 ? '+' : '−'}${Math.abs(diff).toFixed(selected.decimals)}`;
                  return `<tr><td><strong>${pt.year}</strong></td><td class="num">${escHtml(fmtValue(pt.value, selected.unit, selected.decimals))}</td><td class="num">${diffTxt}</td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </article>
      </div>
    </section>
  `;

  function transformValues(seriesArr) {
    if (state.mode === 'level') return seriesArr.map((p) => p.value);
    if (state.mode === 'yoy') {
      return seriesArr.map((p, i) => (i === 0 ? 0 : p.value - seriesArr[i - 1].value));
    }
    const base = seriesArr[0].value || 1;
    return seriesArr.map((p) => (p.value / Math.abs(base)) * 100);
  }

  function drawTopicChart() {
    const startIdx = Math.max(0, selected.series.length - 1 - state.windowYears);
    const sliced = selected.series.slice(startIdx);
    const years = sliced.map((p) => p.year);
    const unit = state.mode === 'idx' ? '' : selected.unit === '%' || state.mode === 'yoy' ? '%' : '';
    const series = [{
      key: selected.id,
      label: selected.name.slice(0, 18),
      color: '#B81D24',
      decimals: state.mode === 'idx' ? 1 : selected.decimals,
      values: transformValues(sliced),
    }];
    if (state.compareId) {
      const cmp = INDICATORS.find((x) => x.id === state.compareId);
      if (cmp) {
        const cSlice = cmp.series.slice(startIdx);
        series.push({
          key: cmp.id,
          label: cmp.name.slice(0, 18),
          color: '#0F5C6E',
          decimals: state.mode === 'idx' ? 1 : cmp.decimals,
          values: transformValues(cSlice),
        });
      }
    }
    const opts = { years, series, unit };
    root.querySelector('#topic-svg').innerHTML = renderMultiLineChart(opts);
    const readout = root.querySelector('.chart-readout');
    readout.textContent = `${years[years.length - 1]} · ${series.map((s) => `${s.label}: ${s.values[s.values.length - 1].toFixed(s.decimals)}${unit}`).join(' | ')}`;
    attachLineHover(root.querySelector('#topic-chart'), opts);
  }

  root.querySelector('.side-list').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-ind]');
    if (!btn) return;
    location.hash = `#/${selected.domain}/${btn.dataset.ind}`;
  });

  root.querySelector('#t-win').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-win]');
    if (!btn) return;
    state.windowYears = Number(btn.dataset.win);
    for (const b of root.querySelectorAll('#t-win button')) b.classList.toggle('active', b === btn);
    drawTopicChart();
  });

  root.querySelector('#t-mode').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-mode]');
    if (!btn) return;
    state.mode = btn.dataset.mode;
    for (const b of root.querySelectorAll('#t-mode button')) b.classList.toggle('active', b === btn);
    drawTopicChart();
  });

  root.querySelector('#t-cmp').addEventListener('change', (e) => {
    state.compareId = e.target.value;
    drawTopicChart();
  });

  root.querySelector('#ind-csv').addEventListener('click', () => {
    downloadTextFile(`${selected.id}.csv`, toCsv(['Year', 'Value', 'Unit', 'Source', 'Table'], selected.series.map((p) => [p.year, p.value, selected.unit, selected.source, selected.table])));
  });

  root.querySelector('#ind-json').addEventListener('click', () => {
    downloadTextFile(`${selected.id}.json`, JSON.stringify(selected, null, 2), 'application/json;charset=utf-8');
  });

  drawTopicChart();
}
