import React, { useState, useMemo } from 'react';
import Card from './Card';
import capabilities, { findRecordsByRange } from '../../utils/parseOtofix';

const symbolMap = {
  '●': 'Soporta OBD (todos)',
  '○': 'Soporta OBD (algunos modelos)',
  '■': 'Soporta on-bench/boot (todos)',
  '◻': 'Soporta on-bench/boot (algunos modelos)',
  '△': 'No soportado',
  '▲': 'No requerido',
};

function decodeSymbols(val) {
  if (!val || typeof val !== 'string') return val || '';
  // collect known symbols present in the string
  const parts = [];
  for (const sym of Object.keys(symbolMap)) {
    if (val.includes(sym) && !parts.includes(symbolMap[sym])) parts.push(symbolMap[sym]);
  }
  if (parts.length > 0) return parts.join(' / ');
  return val;
}

const KeyChecker = () => {
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [yearRange, setYearRange] = useState('');
  const [result, setResult] = useState(null);
  const [resultRecords, setResultRecords] = useState([]);

  const brands = useMemo(() => Object.keys(capabilities).sort((a,b)=>a.localeCompare(b)), []);
  const models = useMemo(() => (brand ? Object.keys(capabilities[brand] || {}).sort((a,b)=>a.localeCompare(b)) : []), [brand]);
  const ranges = useMemo(() => {
    if (!brand || !model) return [];
    const m = capabilities[brand] && capabilities[brand][model];
    if (!m || !m.ranges) return [];
    // keep unique labels and sort by min
    return m.ranges.slice().sort((x,y)=>x.min - y.min).map(r=>r.label || `${r.min}-${r.max}`);
  }, [brand, model]);
  // modelsWithAll includes 'ALL' option displayed as 'Todas'
  const modelsWithAll = useMemo(() => ['ALL', ...models], [models]);
  // rangesWithAll: if model === 'ALL' only show ALL, otherwise include ALL + model ranges
  const rangesWithAll = useMemo(() => {
    if (!brand) return ['ALL'];
    if (!model || model === 'ALL') return ['ALL'];
    return ['ALL', ...ranges];
  }, [brand, model, ranges]);

  const handleCheck = () => {
    if (!brand || !model || !yearRange) {
      setResult({ ok: false, message: 'Selecciona marca, modelo y rango de años.' });
      setResultRecords([]);
      return;
    }
    const brandCaps = capabilities[brand] || {};
    const targetModels = model === 'ALL' ? Object.keys(brandCaps) : [model];
    const matches = [];
    for (const m of targetModels) {
      const modelCaps = brandCaps[m];
      if (!modelCaps) continue;
      const modelRanges = modelCaps.ranges || [];
      if (yearRange === 'ALL') {
        for (const rg of modelRanges) {
          const label = rg.label || `${rg.min}-${rg.max}`;
          const found = findRecordsByRange(brand, m, label);
          matches.push(...found);
        }
      } else {
        const found = findRecordsByRange(brand, m, yearRange);
        matches.push(...found);
      }
    }
    // dedupe
    const uniq = [];
    const seen = new Set();
    for (const r of matches) {
      const k = JSON.stringify(r);
      if (!seen.has(k)) { seen.add(k); uniq.push(r); }
    }
    setResultRecords(uniq);
    if (uniq.length > 0) {
      const modelLabel = model === 'ALL' ? 'varios modelos' : model;
      const rangeLabel = yearRange === 'ALL' ? 'varios años' : yearRange;
      setResult({ ok: true, message: `Se encontraron ${uniq.length} registro(s) para ${brand} ${modelLabel} (${rangeLabel}).` });
    } else {
      setResult({ ok: false, message: `No se encontraron registros para la selección.` });
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
      <h3 className="text-xl font-bold mb-4">Comprobar compatibilidad de llaves</h3>
      {/* Leyenda sustituida por decodificación inline en cada registro */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <select
          className="w-full border border-zinc-200 rounded px-3 py-2 bg-white dark:bg-zinc-800"
          value={brand}
          onChange={(e) => { setBrand(e.target.value); setModel(''); setYearRange(''); setResult(null); }}
        >
          <option value="">Selecciona marca</option>
          {brands.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>

        <select
          className="w-full border border-zinc-200 rounded px-3 py-2 bg-white dark:bg-zinc-800"
          value={model}
          onChange={(e) => { setModel(e.target.value); setYearRange(''); setResult(null); }}
          disabled={!brand}
        >
          <option value="">Selecciona modelo</option>
          {modelsWithAll.map((m) => (
            <option key={m} value={m}>{m === 'ALL' ? 'Todas' : m}</option>
          ))}
        </select>

        <select
          className="w-full border border-zinc-200 rounded px-3 py-2 bg-white dark:bg-zinc-800"
          value={yearRange}
          onChange={(e) => { setYearRange(e.target.value); setResult(null); }}
          disabled={!model}
        >
          <option value="">Selecciona rango</option>
          {rangesWithAll.map((r) => (
            <option key={r} value={r}>{r === 'ALL' ? 'Todas' : r}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-3 mb-4">
        <button onClick={handleCheck} className="bg-primary text-white px-4 py-2 rounded font-bold">Comprobar</button>
        <button onClick={() => { setBrand(''); setModel(''); setYearRange(''); setResult(null); setResultRecords([]); }} className="border border-zinc-200 px-4 py-2 rounded">Limpiar</button>
      </div>

      {result && (
        <div className={`p-4 rounded ${result.ok ? 'bg-green-50 border border-green-200 text-green-800' : 'bg-red-50 border border-red-200 text-red-800'}`}>
          {result.message}
        </div>
      )}

      {resultRecords && resultRecords.length > 0 && (
        <div className="mt-4">
          <h4 className="font-semibold mb-2">Registros encontrados ({resultRecords.length})</h4>
          <div className="space-y-3">
            {resultRecords.map((rec, idx) => {
              const raw = (rec.raw) || {};
              const brandVal = rec.carSeries || raw.carSeries || '';
              const modelVal = rec.car || raw.car || '';
              const yearVal = rec.carYear || raw.carYear || '';
              const system = rec.system || raw.system || '';
              const chassis = decodeSymbols(rec.chassis || raw.chassis || '');
              const chassisCode = decodeSymbols(raw.chassisCode || rec.chassisCode || '');
              const engine = decodeSymbols(rec.engine || raw.engine || '');
              const engineL = decodeSymbols(rec.engineL || raw.engineL || '');
              const func = decodeSymbols(rec.function || raw.function || '');
              const funcOther = rec.functionOtherName || raw.functionOtherName || '';
              const funcSub = decodeSymbols(rec.functionSub || raw.functionSub || '');
              return (
                <div key={idx} className="p-4 rounded bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-border-dark">
                  <div className="flex flex-wrap gap-4">
                    <div className="w-full md:w-1/3"><strong>Marca:</strong> {brandVal}</div>
                    <div className="w-full md:w-1/3"><strong>Modelo:</strong> {modelVal}</div>
                    <div className="w-full md:w-1/3"><strong>Año:</strong> {yearVal}</div>
                    <div className="w-full md:w-1/3"><strong>Inmo:</strong> {system}</div>
                    <div className="w-full md:w-1/3"><strong>Lectura PIN:</strong> {chassis}</div>
                    <div className="w-full md:w-1/3"><strong>Añadir Llave:</strong> {engine}</div>
                    <div className="w-full md:w-1/3"><strong>Llaves Perdidas:</strong> {engineL}</div>
                    <div className="w-full md:w-2/3"><strong>Adaptaciones:</strong> {func}</div>
                    <div className="w-full md:w-1/3"><strong>Aprendizaje mando:</strong> {funcSub}</div>
                    
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </Card>
  );
};

export default KeyChecker;
