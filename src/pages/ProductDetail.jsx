import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import Garment from '../components/Garment.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { useCart } from '../context/CartContext.jsx';
import {
  products, getProduct, getCategory, RENTAL_PERIODS, RENTAL_PERIODS_M, SIZES,
  rentalPrice, rentalPriceM, formatPrice
} from '../data/products.js';
import { getImpact } from '../data/impact.js';
import NotFound from './NotFound.jsx';

const MIN_DAYS = 1;
const MAX_DAYS = 30;

const toISO = (d) => {
  const x = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return x.toISOString().slice(0, 10);
};
const addDays = (iso, n) => {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + n);
  return toISO(d);
};
const diffDays = (from, to) =>
  Math.round((new Date(`${to}T00:00:00`) - new Date(`${from}T00:00:00`)) / 86400000) + 1; // imtinai


export default function ProductDetail() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const product = getProduct(id);
  const { addItem } = useCart();

  const [mode, setMode] = useState(params.get('nuoma') === 'ilgalaike' ? 'long' : 'short');
  const [size, setSize] = useState('');
  const [days, setDays] = useState(RENTAL_PERIODS[0].days);
  const [months, setMonths] = useState(RENTAL_PERIODS_M[0].months);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [added, setAdded] = useState(false);

  const today = useMemo(() => toISO(new Date()), []);

  if (!product) return <NotFound />;

  const long = mode === 'long';
  const isCustom = !long && days === 'custom';
  const customDays = from && to ? diffDays(from, to) : 0;
  const customValid = isCustom && customDays >= MIN_DAYS && customDays <= MAX_DAYS;
  const customError =
    isCustom && from && to && !customValid
      ? customDays < MIN_DAYS ? `Mažiausias laikotarpis – ${MIN_DAYS} d.` : `Didžiausias pasirinktas laikotarpis – ${MAX_DAYS} d.`
      : '';

  const category = getCategory(product.category);
  const total = long
    ? rentalPriceM(product, months)
    : isCustom
      ? (customValid ? rentalPrice(product, customDays) : 0)
      : rentalPrice(product, days);
  const canAdd = !!size && (long || !isCustom || customValid);
  const impact = getImpact(category.shape, product.value, total);
  const similar = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  const switchMode = (m) => { setMode(m); setAdded(false); };
  const pickDays = (v) => { setDays(v); setAdded(false); };

  const handleAdd = () => {
    addItem(
      long
        ? { productId: product.id, size, months, days: months * 30, price: total }
        : { productId: product.id, size, days: isCustom ? customDays : days, price: total, ...(isCustom ? { from, to } : {}) },
    );
    setAdded(true);
  };

  return (
    <div className="container">
      <nav className="breadcrumbs" aria-label="Kelias">
        <Link to="/drabuziai">Drabužiai</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/drabuziai?kategorija=${category.id}`}>{category.label}</Link>
      </nav>

      <div className="product">
        <div className="product-image">
          <Garment shape={category.shape} color={product.hex} label={product.name} />
        </div>

        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="product-price">
            {formatPrice(long ? product.pricemonth : product.price3d)}{' '}
            <span className="muted">{long ? 'per mėnesį' : 'už 3 dienas'}</span>
          </p>
          <p>{product.description}</p>

          <dl className="specs">
            <div><dt>Spalva</dt><dd>{product.color}</dd></div>
            <div><dt>Medžiaga</dt><dd>{product.material}</dd></div>
            <div><dt>Proga</dt><dd>{product.occasion}</dd></div>
            <div><dt>Parduotuvėje kainuotų apie</dt><dd>{formatPrice(product.value)}</dd></div>
          </dl>

          {product.measurements && (
            <details className="product-measurements">
              <summary>Matmenys (cm)</summary>
              <table className="table measurements-table">
                <thead>
                  <tr>
                    <th></th>
                    {product.measurements.sizes.map((s) => <th key={s}>{s}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {product.measurements.rows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      {row.values.map((v, i) => <td key={i}>{v}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          )}

          <div className="sr-tabs" role="tablist" aria-label="Nuomos tipas">
            {[
              { id: 'short', label: 'Trumpalaikė nuoma' },
              { id: 'long', label: 'Ilgalaikė nuoma' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={mode === m.id}
                className={`sr-tab ${mode === m.id ? 'is-active' : ''}`}
                onClick={() => switchMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>

          <fieldset className="option-group">
            <legend>Dydis</legend>
            <div className="chips">
              {SIZES.map((s) => {
                const available = product.sizes.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    className={`chip ${size === s ? 'is-active' : ''}`}
                    aria-pressed={size === s}
                    disabled={!available}
                    onClick={() => { setSize(s); setAdded(false); }}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="option-group">
            <legend>Nuomos laikotarpis</legend>

            <div className="periods">
              {long
                ? RENTAL_PERIODS_M.map((p) => (
                  <button
                    key={p.months}
                    type="button"
                    className={`period ${months === p.months ? 'is-active' : ''}`}
                    aria-pressed={months === p.months}
                    onClick={() => { setMonths(p.months); setAdded(false); }}
                  >
                    <strong>{p.months} mėn.</strong>
                    <span>{formatPrice(rentalPriceM(product, p.months))}</span>

                  </button>
                ))
                : (
                  <>
                    {RENTAL_PERIODS.map((p) => (
                      <button
                        key={p.days}
                        type="button"
                        className={`period ${days === p.days ? 'is-active' : ''}`}
                        aria-pressed={days === p.days}
                        onClick={() => pickDays(p.days)}
                      >
                        <strong>{p.days} d.</strong>
                        <span>{formatPrice(rentalPrice(product, p.days))}</span>
                      </button>
                    ))}
                    <button type="button" className={`period ${isCustom ? 'is-active' : ''}`} aria-pressed={isCustom} onClick={() => pickDays('custom')}>
                      <strong>Kita</strong>
                      <span>{customValid ? formatPrice(total) : 'Pasirink datas'}</span>
                    </button>
                  </>
                )}
            </div>

            {isCustom && (
              <div className="date-range">
                <label>
                  Nuo
                  <input
                    type="date"
                    value={from}
                    min={today}
                    onChange={(e) => { setFrom(e.target.value); setTo(''); setAdded(false); }}
                  />
                </label>
                <label>
                  Iki
                  <input
                    type="date"
                    value={to}
                    min={from ? addDays(from, MIN_DAYS - 1) : today}
                    max={from ? addDays(from, MAX_DAYS - 1) : undefined}
                    disabled={!from}
                    onChange={(e) => { setTo(e.target.value); setAdded(false); }}
                  />
                </label>
                <p className={`date-hint ${customError ? 'is-error' : 'muted'}`} role={customError ? 'alert' : undefined}>
                  {customError || (customValid ? `${customDays} d. nuomos laikotarpis` : `Nuo ${MIN_DAYS} iki ${MAX_DAYS} dienų.`)}
                </p>
              </div>
            )}
          </fieldset>

          <div className="impact" aria-labelledby="impact-title">
            <h2 id="impact-title">Pasirinkdami nuomotis šį drabužį, o ne pirkti naują,
              sutaupote:
            </h2>
            <ul className="impact-stats">
              <li>
                <strong>~ {impact.water.toLocaleString('lt-LT')} l</strong>
                <span>vandens</span>
              </li>
              <li>
                <strong>~ {impact.energy} kWh</strong>
                <span>energijos</span>
              </li>
            </ul>
            <p className="impact-note muted">
              Apytikslis vienos naujos panašios prekės pagaminimo poveikis.
            </p>
          </div>

          <div className="product-cta">
            <p className="product-total">
              Iš viso: <strong>{total ? formatPrice(total) : '–'}</strong>
            </p>
            <button type="button" className="button button-primary" disabled={!canAdd} onClick={handleAdd}>
              Pridėti į krepšelį
            </button>
            {!size && <p className="muted">Pirmiausia pasirink dydį.</p>}
            {size && isCustom && !customValid && <p className="muted">Pasirink nuomos datas.</p>}
            {added && (
              <p className="notice" role="status">
                Pridėta į krepšelį. <Link to="/krepselis">Peržiūrėti krepšelį</Link>
              </p>
            )}
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="section">
          <h2>Panašūs drabužiai</h2>
          <div className="product-grid">
            {similar.map((p) => (
              <ProductCard key={p.id} product={p} mode={mode} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


