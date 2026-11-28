import { escHtml, fmtNum } from './format.js';

const SHORT_CANTON = {
  'Basel-Stadt': 'Basel-Stadt',
  'Basel-Landschaft': 'Basel-Land',
  'Appenzell Ausserrhoden': 'Appenzell AR',
  'Appenzell Innerrhoden': 'Appenzell IR',
  'Schaffhausen': 'Schaffhausen',
  'Neuchâtel': 'Neuchâtel',
  'Graubünden': 'Graubünden',
  'Nidwalden': 'Nidwalden',
  'Solothurn': 'Solothurn',
};

export function renderSparkline(values, color = '#0F5C6E') {
  const w = 88;
  const h = 23;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x = (i / Math.max(1, values.length - 1)) * (w - 4) + 2;
    const y = h - 3 - ((v - min) / span) * (h - 6);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const area = `2,${h - 1} ${pts.join(' ')} ${w - 2},${h - 1}`;
  const last = pts[pts.length - 1].split(',');
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">
    <polygon points="${area}" fill="${color}" fill-opacity="0.11"/>
    <polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${last[0]}" cy="${last[1]}" r="2.2" fill="${color}"/>
  </svg>`;
}

export function renderMultiLineChart(opts) {
  const { years, series, width = 660, height = 248, bands = [], refLine = null, unit = '%' } = opts;
  const pad = { l: 42, r: 58, t: 18, b: 25 };
  const pw = width - pad.l - pad.r;
  const ph = height - pad.t - pad.b;

  const active = series.filter((s) => !s.hidden);
  const allVals = active.flatMap((s) => s.values);
  if (refLine) allVals.push(refLine.value);
  let yMin = Math.min(...allVals, 0);
  let yMax = Math.max(...allVals, 1);
  const padY = (yMax - yMin) * 0.12 || 1;
  yMin = Math.floor((yMin - padY * 0.3) * 2) / 2;
  yMax = Math.ceil((yMax + padY * 0.4) * 2) / 2;
  const ySpan = yMax - yMin || 1;

  const xOf = (idx) => pad.l + (idx / Math.max(1, years.length - 1)) * pw;
  const yOf = (val) => pad.t + ph - ((val - yMin) / ySpan) * ph;

  const ticks = 4;
  let gridSvg = '';
  for (let i = 0; i <= ticks; i++) {
    const val = yMin + (i / ticks) * ySpan;
    const y = yOf(val);
    gridSvg += `<line x1="${pad.l}" y1="${y.toFixed(1)}" x2="${pad.l + pw}" y2="${y.toFixed(1)}" stroke="#E6E2D8" stroke-width="1"/>`;
    gridSvg += `<text x="${pad.l - 6}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-size="10.5" fill="#52606D">${val.toFixed(1)}</text>`;
  }

  if (yMin < 0 && yMax > 0) {
    const y0 = yOf(0);
    gridSvg += `<line x1="${pad.l}" y1="${y0.toFixed(1)}" x2="${pad.l + pw}" y2="${y0.toFixed(1)}" stroke="#9AA5B1" stroke-width="1"/>`;
  }

  let bandSvg = '';
  for (const b of bands) {
    const i0 = years.indexOf(b.from);
    const i1 = years.indexOf(b.to);
    if (i0 === -1 || i1 === -1) continue;
    const x0 = xOf(i0) - 6;
    const x1 = xOf(i1) + 6;
    bandSvg += `<rect x="${x0.toFixed(1)}" y="${pad.t}" width="${Math.max(8, x1 - x0).toFixed(1)}" height="${ph}" fill="#B81D24" fill-opacity="0.07"/>`;
    bandSvg += `<text x="${((x0 + x1) / 2).toFixed(1)}" y="${pad.t + 11}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#B81D24">${escHtml(b.label)}</text>`;
  }

  let refSvg = '';
  if (refLine && refLine.value >= yMin && refLine.value <= yMax) {
    const yr = yOf(refLine.value);
    const rx = pad.l + pw - 2;
    refSvg = `<line x1="${pad.l}" y1="${yr.toFixed(1)}" x2="${pad.l + pw}" y2="${yr.toFixed(1)}" stroke="#A96B11" stroke-width="1.2" stroke-dasharray="4 3"/>
      <rect x="${(rx - 64).toFixed(1)}" y="${(yr - 14).toFixed(1)}" width="64" height="13" rx="2" fill="#FFFFFF" fill-opacity="0.94"/>
      <text x="${rx.toFixed(1)}" y="${(yr - 4).toFixed(1)}" text-anchor="end" font-size="9.8" font-weight="700" fill="#A96B11">${escHtml(refLine.label)}</text>`;
  }

  let xSvg = '';
  const step = years.length > 14 ? 4 : years.length > 8 ? 2 : 1;
  years.forEach((yr, idx) => {
    if (idx % step === 0 || idx === years.length - 1) {
      xSvg += `<text x="${xOf(idx).toFixed(1)}" y="${height - 6}" text-anchor="middle" font-size="10.5" fill="#52606D">${yr}</text>`;
    }
  });

  const endLabels = [];
  let linesSvg = '';
  for (const s of active) {
    const pts = s.values.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`);
    linesSvg += `<polyline points="${pts.join(' ')}" fill="none" stroke="${s.color}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"/>`;
    s.values.forEach((v, i) => {
      linesSvg += `<circle cx="${xOf(i).toFixed(1)}" cy="${yOf(v).toFixed(1)}" r="2.3" fill="${s.color}"/>`;
    });
    const lastV = s.values[s.values.length - 1];
    endLabels.push({ y: yOf(lastV), val: lastV, color: s.color, label: `${lastV.toFixed(s.decimals ?? 1)}${unit}` });
  }

  endLabels.sort((a, b) => a.y - b.y);
  for (let i = 1; i < endLabels.length; i++) {
    if (endLabels[i].y - endLabels[i - 1].y < 16) {
      endLabels[i].y = endLabels[i - 1].y + 16;
    }
  }
  let pillSvg = '';
  for (const p of endLabels) {
    const py = Math.max(pad.t + 8, Math.min(pad.t + ph - 6, p.y));
    pillSvg += `<rect x="${pad.l + pw + 5}" y="${(py - 8).toFixed(1)}" width="48" height="16" rx="2" fill="${p.color}"/>
      <text x="${pad.l + pw + 29}" y="${(py + 3.5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">${escHtml(p.label)}</text>`;
  }

  return `<svg viewBox="0 0 ${width} ${height}" class="line-svg" role="img" aria-label="Time series chart">
    ${bandSvg}${gridSvg}${refSvg}${xSvg}${linesSvg}${pillSvg}
    <line class="hover-guide" x1="0" y1="${pad.t}" x2="0" y2="${pad.t + ph}" stroke="#141B24" stroke-width="1" stroke-dasharray="3 2" opacity="0"/>
    <rect class="hover-zone" x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="transparent" style="cursor:crosshair"/>
  </svg>`;
}

export function attachLineHover(container, opts) {
  const svg = container.querySelector('.line-svg');
  const zone = container.querySelector('.hover-zone');
  const guide = container.querySelector('.hover-guide');
  const readout = container.querySelector('.chart-readout');
  if (!svg || !zone || !guide || !readout) return;

  const { years, series, width = 660, unit = '%' } = opts;
  const padL = 42;
  const pw = width - 42 - 58;
  const active = series.filter((s) => !s.hidden);

  const showAt = (clientX) => {
    const rect = svg.getBoundingClientRect();
    const xSvg = ((clientX - rect.left) / rect.width) * width;
    const ratio = Math.max(0, Math.min(1, (xSvg - padL) / pw));
    const idx = Math.round(ratio * (years.length - 1));
    const xPos = padL + (idx / Math.max(1, years.length - 1)) * pw;
    guide.setAttribute('x1', xPos.toFixed(1));
    guide.setAttribute('x2', xPos.toFixed(1));
    guide.setAttribute('opacity', '0.6');
    const parts = active.map((s) => `${s.label}: ${s.values[idx].toFixed(s.decimals ?? 1)}${unit}`);
    readout.textContent = `${years[idx]} · ${parts.join('  |  ')}`;
  };

  zone.addEventListener('mousemove', (e) => showAt(e.clientX));
  zone.addEventListener('mouseleave', () => {
    guide.setAttribute('opacity', '0');
    const lastIdx = years.length - 1;
    const parts = active.map((s) => `${s.label}: ${s.values[lastIdx].toFixed(s.decimals ?? 1)}${unit}`);
    readout.textContent = `${years[lastIdx]} · ${parts.join('  |  ')} (hover chart to inspect)`;
  });
}

export function renderPopulationPyramid(bands, width = 430, height = 278) {
  const cx = width / 2;
  const gap = 22;
  const barArea = cx - gap - 18;
  const maxPct = 8.5;
  const top = 19;
  const rowH = 20;

  let rows = '';
  bands.forEach((b, i) => {
    const y = top + i * rowH;
    const h = 14;
    const wM25 = (b.m25 / maxPct) * barArea;
    const wF25 = (b.f25 / maxPct) * barArea;
    const wM00 = (b.m00 / maxPct) * barArea;
    const wF00 = (b.f00 / maxPct) * barArea;

    rows += `
      <rect x="${(cx - gap - wM25).toFixed(1)}" y="${y}" width="${wM25.toFixed(1)}" height="${h}" fill="#1E3A5F" rx="1"/>
      <rect x="${(cx + gap).toFixed(1)}" y="${y}" width="${wF25.toFixed(1)}" height="${h}" fill="#B81D24" rx="1"/>
      <rect x="${(cx - gap - wM00).toFixed(1)}" y="${y + 1}" width="${wM00.toFixed(1)}" height="${h - 2}" fill="none" stroke="#141B24" stroke-width="1" stroke-dasharray="2.5 2"/>
      <rect x="${(cx + gap).toFixed(1)}" y="${y + 1}" width="${wF00.toFixed(1)}" height="${h - 2}" fill="none" stroke="#141B24" stroke-width="1" stroke-dasharray="2.5 2"/>
      <text x="${cx}" y="${y + 11}" text-anchor="middle" font-size="10" font-weight="700" fill="#141B24">${escHtml(b.band)}</text>
    `;
  });

  const axisY = top + bands.length * rowH + 14;
  const ticks = [0, 4, 8];
  let axisSvg = '';
  for (const t of ticks) {
    const dx = (t / maxPct) * barArea;
    axisSvg += `<text x="${(cx - gap - dx).toFixed(1)}" y="${axisY}" text-anchor="middle" font-size="9.5" fill="#52606D">${t}%</text>`;
    if (t > 0) axisSvg += `<text x="${(cx + gap + dx).toFixed(1)}" y="${axisY}" text-anchor="middle" font-size="9.5" fill="#52606D">${t}%</text>`;
  }

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Swiss population pyramid 2025 vs 2000">
    <text x="${cx - gap}" y="12" text-anchor="end" font-size="10.5" font-weight="700" fill="#1E3A5F">◀ Male (%)</text>
    <text x="${cx + gap}" y="12" text-anchor="start" font-size="10.5" font-weight="700" fill="#B81D24">Female (%) ▶</text>
    ${rows}
    ${axisSvg}
    <g transform="translate(52, ${height - 10})">
      <rect x="0" y="-8" width="12" height="8" fill="#1E3A5F"/><text x="16" y="-1" font-size="10" fill="#52606D">2025 Male</text>
      <rect x="86" y="-8" width="12" height="8" fill="#B81D24"/><text x="102" y="-1" font-size="10" fill="#52606D">2025 Female</text>
      <rect x="186" y="-8" width="14" height="8" fill="none" stroke="#141B24" stroke-dasharray="2.5 2"/><text x="204" y="-1" font-size="10" fill="#52606D">2000 benchmark</text>
    </g>
  </svg>`;
}

export function renderStackedAreaChart(mix, width = 520, height = 196) {
  const pad = { l: 38, r: 82, t: 14, b: 22 };
  const pw = width - pad.l - pad.r;
  const ph = height - pad.t - pad.b;
  const { years, hydro, nuclear, solarWind, thermal } = mix;
  const totals = years.map((_, i) => hydro[i] + nuclear[i] + solarWind[i] + thermal[i]);
  const yMax = 80;

  const xOf = (i) => pad.l + (i / (years.length - 1)) * pw;
  const yOf = (v) => pad.t + ph - (v / yMax) * ph;

  const layers = [
    { name: 'Hydro', color: '#0F5C6E', top: hydro, bot: years.map(() => 0) },
    { name: 'Nuclear', color: '#334E68', top: years.map((_, i) => hydro[i] + nuclear[i]), bot: hydro },
    { name: 'Solar/Wind', color: '#D9822B', top: years.map((_, i) => hydro[i] + nuclear[i] + solarWind[i]), bot: years.map((_, i) => hydro[i] + nuclear[i]) },
    { name: 'Thermal', color: '#9AA5B1', top: totals, bot: years.map((_, i) => hydro[i] + nuclear[i] + solarWind[i]) },
  ];

  let grid = '';
  for (const t of [0, 20, 40, 60, 80]) {
    const y = yOf(t);
    grid += `<line x1="${pad.l}" y1="${y.toFixed(1)}" x2="${pad.l + pw}" y2="${y.toFixed(1)}" stroke="#E6E2D8"/>
      <text x="${pad.l - 5}" y="${(y + 3).toFixed(1)}" text-anchor="end" font-size="10" fill="#52606D">${t}</text>`;
  }

  let areas = '';
  for (const lay of layers) {
    const fwd = lay.top.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');
    const rev = lay.bot.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).reverse().join(' ');
    areas += `<polygon points="${fwd} ${rev}" fill="${lay.color}" fill-opacity="0.88" stroke="#FFFFFF" stroke-width="0.8"/>`;
  }

  let labels = '';
  const nLast = years.length - 1;
  const labelEntries = [
    { name: 'Hydro 61.8%', y: yOf(hydro[nLast] * 0.52), color: '#0F5C6E' },
    { name: 'Nuclear 28.9%', y: yOf(hydro[nLast] + nuclear[nLast] * 0.5), color: '#334E68' },
    { name: 'Solar 7.2%', y: yOf(hydro[nLast] + nuclear[nLast] + solarWind[nLast] * 0.6), color: '#A96B11' },
    { name: 'Thermal 2.1%', y: yOf(totals[nLast]) - 2, color: '#52606D' },
  ].sort((a, b) => a.y - b.y);
  for (let i = 1; i < labelEntries.length; i++) {
    if (labelEntries[i].y - labelEntries[i - 1].y < 14) labelEntries[i].y = labelEntries[i - 1].y + 14;
  }
  for (const le of labelEntries) {
    labels += `<text x="${pad.l + pw + 6}" y="${(le.y + 3).toFixed(1)}" font-size="10" font-weight="700" fill="${le.color}">${le.name}</text>`;
  }

  let xAxis = '';
  [0, 2, 4, 6, 9, 11].forEach((idx) => {
    xAxis += `<text x="${xOf(idx).toFixed(1)}" y="${height - 5}" text-anchor="middle" font-size="10" fill="#52606D">${years[idx]}</text>`;
  });

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Swiss electricity generation mix 1990 to 2025">
    ${grid}${areas}${labels}${xAxis}
    <text x="${pad.l}" y="10" font-size="9.5" fill="#52606D">TWh generated</text>
  </svg>`;
}

export function renderRankedBars(items, opts) {
  const { key, unit, decimals, nationalAvg, codeA, codeB, width = 335 } = opts;
  const rowH = 20;
  const top = 16;
  const height = top + items.length * rowH + 10;
  const padL = 104;
  const padR = 54;
  const bw = width - padL - padR;
  const maxVal = Math.max(...items.map((d) => d[key]), nationalAvg) * 1.06;

  let rows = '';
  items.forEach((c, i) => {
    const y = top + i * rowH;
    const w = Math.max(2, (c[key] / maxVal) * bw);
    const fill = c.code === codeA ? '#B81D24' : c.code === codeB ? '#0F5C6E' : '#8BA4B4';
    const fw = c.code === codeA || c.code === codeB ? '700' : '500';
    const shortName = SHORT_CANTON[c.name] || c.name;
    const valStr = unit === 'CHF' ? fmtNum(c[key], 0) : unit === '%' ? `${c[key].toFixed(1)}%` : fmtNum(c[key], decimals);
    rows += `
      <text x="${padL - 6}" y="${y + 12}" text-anchor="end" font-size="10" font-weight="${fw}" fill="#141B24">${escHtml(c.code)} · ${escHtml(shortName)}</text>
      <rect x="${padL}" y="${y + 3}" width="${w.toFixed(1)}" height="11.5" rx="1.5" fill="${fill}"/>
      <text x="${(padL + w + 5).toFixed(1)}" y="${y + 12}" font-size="10" font-weight="${fw}" fill="#141B24">${valStr}</text>
    `;
  });

  const avgX = padL + (nationalAvg / maxVal) * bw;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Ranked cantons bar chart">
    <line x1="${avgX.toFixed(1)}" y1="${top}" x2="${avgX.toFixed(1)}" y2="${top + items.length * rowH}" stroke="#A96B11" stroke-width="1.2" stroke-dasharray="3 2"/>
    <text x="${avgX.toFixed(1)}" y="10" text-anchor="middle" font-size="9.5" font-weight="700" fill="#A96B11">CH avg</text>
    ${rows}
  </svg>`;
}

export function renderBasketBars(categories, scaleRatio, width = 520) {
  const rowH = 19;
  const top = 8;
  const height = top + categories.length * rowH + 6;
  const padL = 148;
  const padR = 54;
  const plotW = width - padL - padR;

  const scaled = categories.map((c) => ({
    ...c,
    pct: c.change2000to2025 * scaleRatio,
  }));
  const maxAbs = Math.max(15, ...scaled.map((s) => Math.abs(s.pct)));
  const zeroX = padL + plotW * 0.38;
  const leftRoom = zeroX - padL;
  const rightRoom = padL + plotW - zeroX;

  let rows = `<line x1="${zeroX.toFixed(1)}" y1="${top}" x2="${zeroX.toFixed(1)}" y2="${height - 4}" stroke="#9AA5B1" stroke-width="1"/>`;
  scaled.forEach((item, i) => {
    const y = top + i * rowH;
    const pos = item.pct >= 0;
    const barW = pos
      ? Math.min(rightRoom, (item.pct / maxAbs) * rightRoom)
      : Math.min(leftRoom, (Math.abs(item.pct) / maxAbs) * leftRoom);
    const x = pos ? zeroX : zeroX - barW;
    const fill = pos ? '#B81D24' : '#0F5C6E';
    const sign = item.pct > 0 ? '+' : item.pct < 0 ? '−' : '';
    const txt = `${sign}${Math.abs(item.pct).toFixed(1)}%`;
    rows += `
      <text x="${padL - 8}" y="${y + 12}" text-anchor="end" font-size="10.2" fill="#141B24">${escHtml(item.name)}</text>
      <rect x="${padL}" y="${y + 3}" width="${plotW}" height="10.5" fill="#F3F1EC" rx="1"/>
      <rect x="${x.toFixed(1)}" y="${y + 3}" width="${Math.max(1.5, barW).toFixed(1)}" height="10.5" fill="${fill}" rx="1"/>
      <text x="${padL + plotW + 6}" y="${y + 12}" font-size="10.2" font-weight="700" fill="${fill}">${txt}</text>
    `;
  });

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="CPI basket price changes by category">
    ${rows}
  </svg>`;
}
