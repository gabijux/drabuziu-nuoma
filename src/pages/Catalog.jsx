import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { products, CATEGORIES, OCCASIONS, SIZES } from '../data/products.js';

// Kaina pagal nuomos tipą: 'short' = už 3 d., 'long' = už mėnesį
const priceOf = (p, mode) => (mode === 'long' ? p.pricemonth : p.price3d);
const MAX = {
  short: Math.max(...products.map((p) => priceOf(p, 'short'))),
  long: Math.max(...products.map((p) => priceOf(p, 'long'))),
};

const MODES = [
  { id: 'short', label: 'Trumpalaikė nuoma', param: '' },
  { id: 'long', label: 'Ilgalaikė nuoma', param: 'ilgalaike' },
];

// Kokia tvarka rodomos kategorijos, kai pasirinkta „Rekomenduojami“
const CATEGORY_ORDER = {
  short: ['sukneles', 'kostiumai', 'marskiniai', 'svarkai', 'kelnes', 'paltai'], // progoms
  long: ['paltai', 'svarkai', 'kelnes', 'marskiniai', 'kostiumai', 'sukneles'],  // sezoniniai
};

const SORT_OPTIONS = [
  { value: 'populiarus', label: 'Rekomenduojami' },
  { value: 'pigiausi', label: 'Pigiausi' },
  { value: 'brangiausi', label: 'Brangiausi' },
  { value: 'pavadinimas', label: 'Pagal pavadinimą' },
];

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Filtrai ir nuomos tipas saugomi URL, todėl sąrašą galima bendrinti ar išsaugoti
  const mode = params.get('nuoma') === 'ilgalaike' ? 'long' : 'short';
  const query = params.get('q') ?? '';
  const categories = params.get('kategorija')?.split(',').filter(Boolean) ?? [];
  const sizes = params.get('dydis')?.split(',').filter(Boolean) ?? [];
  const occasion = params.get('proga') ?? '';
  const maxPrice = Number(params.get('kaina') ?? MAX[mode]);
  const sort = params.get('rikiuoti') ?? 'populiarus';

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value === '' || value == null || (Array.isArray(value) && value.length === 0)) next.delete(key);
    else next.set(key, Array.isArray(value) ? value.join(',') : value);
    setParams(next, { replace: true });
  };

  // Keičiant nuomos tipą, kainos filtras nunulinamas (skiriasi skalės)
  const setMode = (m) => {
    const next = new URLSearchParams(params);
    next.delete('kaina');
    if (m.param) next.set('nuoma', m.param);
    else next.delete('nuoma');
    setParams(next, { replace: true });
  };

  const toggle = (list, value) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = products.filter((p) => {
      if (q && !`${p.name} ${p.color} ${p.material}`.toLowerCase().includes(q)) return false;
      if (categories.length && !categories.includes(p.category)) return false;
      if (sizes.length && !sizes.some((s) => p.sizes.includes(s))) return false;
      if (occasion && p.occasion !== occasion) return false;
      if (priceOf(p, mode) > maxPrice) return false;
      return true;
    });
    const sorted = [...filtered];
    if (sort === 'populiarus') {
      const order = CATEGORY_ORDER[mode];
      sorted.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
    }
    if (sort === 'pigiausi') sorted.sort((a, b) => priceOf(a, mode) - priceOf(b, mode));
    if (sort === 'pigiausi') sorted.sort((a, b) => priceOf(a, mode) - priceOf(b, mode));
    if (sort === 'brangiausi') sorted.sort((a, b) => priceOf(b, mode) - priceOf(a, mode));
    if (sort === 'pavadinimas') sorted.sort((a, b) => a.name.localeCompare(b.name, 'lt'));
    return sorted;
  }, [mode, query, categories.join(), sizes.join(), occasion, maxPrice, sort]);

  const activeFilterCount = categories.length + sizes.length + (occasion ? 1 : 0) + (maxPrice < MAX[mode] ? 1 : 0);

  // Išvalo filtrus, bet palieka pasirinktą nuomos tipą
  const clearAll = () => setParams(mode === 'long' ? { nuoma: 'ilgalaike' } : {}, { replace: true });

  return (
    <div className="container catalog">
      <div className="catalog-head">
        <h1>Drabužiai nuomai</h1>

        <div className="sr-tabs" role="tablist" aria-label="Nuomos tipas">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={mode === m.id}
              className={`sr-tab ${mode === m.id ? 'is-active' : ''}`}
              onClick={() => setMode(m)}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="catalog-toolbar">
          <label className="search">
            <span className="visually-hidden">Ieškoti</span>
            <input
              type="search"
              placeholder="Ieškok, pvz., linas ar suknelė"
              value={query}
              onChange={(e) => update('q', e.target.value)}
            />
          </label>
          <label className="sort">
            <span className="visually-hidden">Rikiuoti</span>
            <select value={sort} onChange={(e) => update('rikiuoti', e.target.value === 'populiarus' ? '' : e.target.value)}>
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </label>
          <button type="button" className="button button-ghost filters-toggle" onClick={() => setFiltersOpen((v) => !v)} aria-expanded={filtersOpen}>
            Filtrai{activeFilterCount > 0 && ` (${activeFilterCount})`}
          </button>
        </div>
      </div>

      <div className="catalog-body">
        <aside className={`filters ${filtersOpen ? 'is-open' : ''}`} aria-label="Filtrai">
          <fieldset>
            <legend>Kategorija</legend>
            {CATEGORIES.map((c) => (
              <label key={c.id} className="check">
                <input type="checkbox" checked={categories.includes(c.id)} onChange={() => update('kategorija', toggle(categories, c.id))} />
                {c.label}
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend>Dydis</legend>
            <div className="chips">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`chip ${sizes.includes(s) ? 'is-active' : ''}`}
                  aria-pressed={sizes.includes(s)}
                  onClick={() => update('dydis', toggle(sizes, s))}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Proga</legend>
            <label className="check">
              <input type="radio" name="proga" checked={!occasion} onChange={() => update('proga', '')} />
              Visos
            </label>
            {OCCASIONS.map((o) => (
              <label key={o} className="check">
                <input type="radio" name="proga" checked={occasion === o} onChange={() => update('proga', o)} />
                {o}
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend>{mode === 'long' ? 'Kaina už mėnesį' : 'Kaina už 3 dienas'}</legend>
            <input
              type="range"
              min="2"
              max={MAX[mode]}
              step="1"
              value={maxPrice}
              onChange={(e) => update('kaina', Number(e.target.value) === MAX[mode] ? '' : e.target.value)}
            />
            <p className="muted">iki {maxPrice} €</p>
          </fieldset>

          {activeFilterCount > 0 && (
            <button type="button" className="text-link" onClick={clearAll}>Išvalyti filtrus</button>
          )}
        </aside>

        <section className="results" aria-live="polite">
          <p className="muted results-count">Rasta drabužių: {results.length}</p>
          {results.length > 0 ? (
            <div className="product-grid">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} mode={mode} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <h2>Pagal šiuos filtrus nieko neradome</h2>
              <p>Pabandyk kitą dydį ar kategoriją arba pradėk iš naujo.</p>
              <button type="button" className="button button-primary" onClick={clearAll}>Išvalyti filtrus</button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}