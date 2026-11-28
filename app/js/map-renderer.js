import { CANTON_POLYGONS, LAKES } from '../data/canton-map.js';
import { escHtml, fmtNum } from './format.js';

const PALETTE = ['#DCE7EC', '#A3C5D1', '#5D98AA', '#206C80', '#0C4150'];

export function renderSwissChoropleth(opts) {
  const { cantons, metricKey, unit, decimals, codeA, codeB, langFilter } = opts;
  const byCode = new Map(cantons.map((c) => [c.code, c]));
  const vals = cantons.map((c) => c[metricKey]).sort((a, b) => a - b);
  const minV = vals[0];
  const maxV = vals[vals.length - 1];
  const span = maxV - minV || 1;

  const colorOf = (val) => {
    const idx = Math.min(4, Math.floor(((val - minV) / span) * 4.99));
    return PALETTE[idx];
  };

  let polys = '';
  let labels = '';
  for (const p of CANTON_POLYGONS) {
    const c = byCode.get(p.code);
    if (!c) continue;
    const dim = langFilter !== 'All' && c.lang !== langFilter;
    const isA = p.code === codeA;
    const isB = p.code === codeB;
    const stroke = isA ? '#B81D24' : isB ? '#141B24' : '#FFFFFF';
    const sw = isA || isB ? '2.6' : '1.15';
    const op = dim ? '0.28' : '1';
    const fill = colorOf(c[metricKey]);
    polys += `<path class="canton-shape" data-code="${p.code}" d="${p.d}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"><title>${escHtml(c.name)} (${p.code}): ${fmtNum(c[metricKey], decimals)}</title></path>`;
    if (!['BS', 'NW', 'OW', 'AI', 'AR', 'ZG'].includes(p.code)) {
      const darkBg = ((c[metricKey] - minV) / span) > 0.55 && !dim;
      labels += `<text x="${p.cx}" y="${p.cy + 3}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${darkBg ? '#FFFFFF' : '#141B24'}" pointer-events="none">${p.code}</text>`;
    }
  }

  const lakeSvg = LAKES.map((l) => `<path d="${l.d}" fill="#D6ECF3" stroke="#A6CCD9" stroke-width="0.7" pointer-events="none"/>`).join('');

  const fmtLegend = (v) => (unit === 'CHF' ? fmtNum(v, 0) : unit === '%' ? `${v.toFixed(1)}%` : fmtNum(v, decimals));

  return `
    <svg viewBox="0 0 640 405" class="swiss-map" role="img" aria-label="Map of 26 Swiss cantons">
      <rect width="640" height="405" fill="#FAF9F6" rx="2"/>
      ${polys}
      ${lakeSvg}
      ${labels}
    </svg>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px;flex-wrap:wrap;">
      <div style="display:flex;align-items:center;gap:4px;font-size:10.5px;color:#52606D;">
        <span>${fmtLegend(minV)}</span>
        ${PALETTE.map((c) => `<span style="width:18px;height:8px;background:${c};display:inline-block;border:1px solid #C5BFB3"></span>`).join('')}
        <span>${fmtLegend(maxV)}</span>
      </div>
      <div class="map-chips">
        <span>Quick pick:</span>
        ${['ZH', 'GE', 'BS', 'ZG', 'VD', 'TI'].map((code) => {
          const cls = code === codeA ? 'sel-a' : code === codeB ? 'sel-b' : '';
          return `<button type="button" class="map-chip ${cls}" data-code="${code}">${code}</button>`;
        }).join('')}
      </div>
    </div>
  `;
}
