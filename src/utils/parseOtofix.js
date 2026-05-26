import raw from '../assets/otofix-immo2.json';

function normalizeBrand(series) {
  if (!series) return '';
  const b = series.replace(/\(.*\)/, '').trim();
  // common fixups
  if (b === 'VolksWagen') return 'Volkswagen';
  return b;
}

function parseYearRange(carYear) {
  if (!carYear || typeof carYear !== 'string') return { min: 1900, max: 2099 };
  const matches = carYear.match(/(\d{4})/g);
  if (!matches) return { min: 1900, max: 2099 };
  if (matches.length === 1) {
    const y = parseInt(matches[0], 10);
    return { min: y, max: y };
  }
  const min = parseInt(matches[0], 10);
  const max = parseInt(matches[1] || matches[0], 10);
  return { min, max };
}

export function buildCapabilities() {
  const caps = {};
  const records = (raw && raw.records) || [];
  for (const r of records) {
    const series = r.carSeries || (r.raw && r.raw.carSeries) || '';
    const brand = normalizeBrand(series);
    if (!brand) continue;
    const model = (r.car || (r.raw && r.raw.car) || '').trim();
    if (!model) continue;
    const { min, max } = parseYearRange(r.carYear || (r.raw && r.raw.carYear) || '');
    caps[brand] = caps[brand] || {};
    caps[brand][model] = caps[brand][model] || { ranges: [] };
    const label = (r.carYear || (r.raw && r.raw.carYear) || '').toString().trim();
    // avoid duplicate ranges with same min/max
    const exists = caps[brand][model].ranges.some((rg) => rg.min === min && rg.max === max && rg.label === label);
    if (!exists) {
      caps[brand][model].ranges.push({ label: label || `${min}-${max}`, min, max });
    }
  }
  return caps;
}

const capabilities = buildCapabilities();
export default capabilities;

export function findRecords(brand, model, year) {
  const records = (raw && raw.records) || [];
  const matches = [];
  for (const r of records) {
    const series = r.carSeries || (r.raw && r.raw.carSeries) || '';
    const b = normalizeBrand(series);
    if (b !== brand) continue;
    const m = (r.car || (r.raw && r.raw.car) || '').trim();
    if (m !== model) continue;
    const { min, max } = parseYearRange(r.carYear || (r.raw && r.raw.carYear) || '');
    if (typeof year === 'number' && year >= min && year <= max) {
      matches.push(r);
    }
  }
  return matches;
}

export function findRecordsByRange(brand, model, rangeLabel) {
  const records = (raw && raw.records) || [];
  const matches = [];
  for (const r of records) {
    const series = r.carSeries || (r.raw && r.raw.carSeries) || '';
    const b = normalizeBrand(series);
    if (b !== brand) continue;
    const m = (r.car || (r.raw && r.raw.car) || '').trim();
    if (m !== model) continue;
    const label = (r.carYear || (r.raw && r.raw.carYear) || '').toString().trim();
    if (label === rangeLabel) {
      matches.push(r);
      continue;
    }
    // fallback: compare parsed ranges
    const { min, max } = parseYearRange(label);
    const rl = parseYearRange(rangeLabel);
    if (rl.min === min && rl.max === max) matches.push(r);
  }
  return matches;
}
