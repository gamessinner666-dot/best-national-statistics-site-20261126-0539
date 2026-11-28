import { RELEASE_CALENDAR } from '../data/cpi-basket.js';
import { INDICATORS } from '../data/indicators.js';
import { downloadTextFile, toCsv } from '../js/export.js';
import { escHtml } from '../js/format.js';

export async function render(root) {
  document.title = 'Sources & Release Calendar — HELVETIK';

  root.innerHTML = `
    <section class="hero-bar">
      <div>
        <div class="eyebrow">Catalogue &amp; Methodology</div>
        <h1>Official Sources, Release Calendar &amp; Series Registry</h1>
        <p class="hero-sub">Every series carries its compiling federal office, table identifier, and reference year. Offline edition compiled November 2025.</p>
      </div>
      <button type="button" class="btn primary" id="cat-export">Export Full Registry CSV</button>
    </section>

    <section class="grid-2-even">
      <article class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">Statistical Release Calendar</h2>
            <p class="card-sub">Recent benchmark releases and scheduled publications.</p>
          </div>
        </div>
        <table class="tbl">
          <thead><tr><th>Date</th><th>Agency</th><th>Release</th><th>Status</th></tr></thead>
          <tbody>
            ${RELEASE_CALENDAR.map((r) => `
              <tr>
                <td class="num">${escHtml(r.date)}</td>
                <td><strong>${escHtml(r.agency)}</strong></td>
                <td>${escHtml(r.title)}</td>
                <td><span class="badge ${r.status === 'Published' ? 'pos' : 'neu'}">${escHtml(r.status)}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </article>

      <article class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">Compiling Swiss Public Authorities</h2>
            <p class="card-sub">Primary official providers represented across HELVETIK.</p>
          </div>
        </div>
        <table class="tbl">
          <thead><tr><th>Code</th><th>Institution</th><th>Core Datasets</th></tr></thead>
          <tbody>
            <tr><td><strong>FSO</strong></td><td>Federal Statistical Office (BFS)</td><td>STATPOP, LIK CPI, LSE wages, education, housing</td></tr>
            <tr><td><strong>SECO</strong></td><td>State Secretariat for Economic Affairs</td><td>Quarterly &amp; annual GDP, AMSTAT unemployment</td></tr>
            <tr><td><strong>SNB</strong></td><td>Swiss National Bank</td><td>Policy rate, SARON, EUR/CHF exchange rates</td></tr>
            <tr><td><strong>SFOE</strong></td><td>Swiss Federal Office of Energy (BFE)</td><td>Electricity balance, hydro, nuclear, solar &amp; wind</td></tr>
            <tr><td><strong>FOCBS</strong></td><td>Federal Office for Customs &amp; Border Security</td><td>Swiss Impex merchandise exports &amp; imports</td></tr>
            <tr><td><strong>EFV / FOEN</strong></td><td>Federal Finance &amp; Environment Offices</td><td>Maastricht government debt &amp; territorial CO2</td></tr>
          </tbody>
        </table>
      </article>
    </section>

    <section class="card">
      <div class="card-head">
        <div>
          <h2 class="card-title">Complete 54-Series Registry</h2>
          <p class="card-sub">Click any series title to inspect its full 20-year chart and annual data table.</p>
        </div>
      </div>
      <div class="tbl-wrap">
        <table class="tbl">
          <thead><tr><th>Series</th><th>Category</th><th class="num">Latest</th><th>Source</th><th>Table Code</th><th class="num">Year</th></tr></thead>
          <tbody>
            ${INDICATORS.map((ind) => `
              <tr>
                <td><a href="#/${ind.domain}/${ind.id}"><strong>${escHtml(ind.name)}</strong></a></td>
                <td>${escHtml(ind.category)}</td>
                <td class="num"><strong>${escHtml(ind.latestText)}</strong></td>
                <td>${escHtml(ind.source)}</td>
                <td><code>${escHtml(ind.table)}</code></td>
                <td class="num">${escHtml(ind.year)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;

  root.querySelector('#cat-export').addEventListener('click', () => {
    downloadTextFile(
      'helvetik-sources-registry.csv',
      toCsv(['ID', 'Name', 'Category', 'Latest', 'Source', 'Table', 'Year'], INDICATORS.map((i) => [i.id, i.name, i.category, i.latestText, i.source, i.table, i.year])),
    );
  });
}
