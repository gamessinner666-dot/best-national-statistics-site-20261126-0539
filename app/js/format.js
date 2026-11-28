export function escHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function fmtNum(value, decimals = 0) {
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtValue(value, unit, decimals = 1) {
  if (unit === 'CHF') return `CHF ${fmtNum(value, decimals)}`;
  if (unit === 'CHF B') return `CHF ${fmtNum(value, decimals)}B`;
  if (unit === 'M') return `${fmtNum(value, decimals)}M`;
  if (unit === '%') return `${fmtNum(value, decimals)}%`;
  if (unit === 'yrs') return `${fmtNum(value, decimals)} yrs`;
  if (unit === 'TWh') return `${fmtNum(value, decimals)} TWh`;
  if (unit === 't') return `${fmtNum(value, decimals)} t`;
  if (unit === 'idx') return fmtNum(value, decimals);
  return `${fmtNum(value, decimals)}${unit ? ' ' + unit : ''}`;
}
