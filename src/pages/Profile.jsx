// Maršrutas: /profilis
import { Link } from 'react-router-dom';
import Garment from '../components/Garment.jsx';
import { useAccount } from '../context/AccountContext.jsx';
import { getProduct, getCategory, formatPrice } from '../data/products.js';

const DAY = 86400000;
const fmt = (iso) => new Date(iso).toLocaleDateString('lt-LT');

// Nuomos būsena: grąžinta / vyksta (liko N d.) / vėluojama
function rentalStatus(order, item) {
    const start = new Date(order.createdAt);
    const end = new Date(start.getTime() + item.days * DAY);
    if (item.returnedAt) return { state: 'returned', start, end, label: `Grąžinta ${fmt(item.returnedAt)}` };
    const left = Math.ceil((end.getTime() - Date.now()) / DAY);
    if (left > 0) return { state: 'active', start, end, label: `Liko ${left} d.` };
    if (left === 0) return { state: 'active', start, end, label: 'Grąžinti šiandien' };
    return { state: 'overdue', start, end, label: `Vėluojama ${-left} d.` };
}

export default function Profile() {
    const { user, purchases } = useAccount();
    const initials = user.name.split(' ').map((s) => s[0]).join('').slice(0, 2);

    return (
        <section className="section">
            <div className="container">
                <div className="profile-head">
                    <span className="profile-avatar" aria-hidden="true">{initials}</span>
                    <div>
                        <h1>{user.name}</h1>
                        <p className="muted">{user.email} · {user.city}</p>
                    </div>
                </div>

                <div className="impact" aria-labelledby="impact-title">
                    <h2 id="impact-title">Pasirinkę nuomą vietoje naujo drabužio pirkimo, jau sutaupėte:</h2>
                    <ul className="impact-stats">
                        <li><strong>~ 10 000 l</strong><span>vandens</span></li>
                        <li><strong>~ 100 kWh</strong><span>energijos</span></li>
                    </ul>
                </div>

                <div className="section-head">
                    <h2>Užsakymų istorija</h2>
                </div>

                {purchases.length === 0 ? (
                    <p>Užsakymų dar nėra. <Link to="/drabuziai">Peržiūrėti drabužius</Link></p>
                ) : (
                    <ul className="orders">
                        {purchases.map((o) => (
                            <li key={o.id} className="order">
                                <div className="order-head">
                                    <div>
                                        <p className="muted">{fmt(o.createdAt)}</p>
                                    </div>
                                    <strong>{formatPrice(o.total)}</strong>
                                </div>

                                <ul className="order-items">
                                    {o.items.map((i) => {
                                        const p = getProduct(i.productId);
                                        if (!p) return null;
                                        const cat = getCategory(p.category);
                                        const st = rentalStatus(o, i);
                                        return (
                                            <li key={i.productId}>
                                                <details>
                                                    <summary>
                                                        <span>{p.name}</span>
                                                        <span className={`badge ${st.state === 'returned' ? 'badge-ok' : ''}`}>{st.label}</span>
                                                    </summary>

                                                    <div className="order-detail">
                                                        <span className="coll-thumb"><Garment shape={cat.shape} color={p.hex} label={p.name} /></span>
                                                        <dl className="specs">
                                                            <div><dt>Kategorija</dt><dd>{cat.label}</dd></div>
                                                            <div><dt>Dydis</dt><dd>{i.size}</dd></div>
                                                            <div><dt>Spalva</dt><dd>{p.color}</dd></div>
                                                            <div><dt>Medžiaga</dt><dd>{p.material}</dd></div>
                                                            <div><dt>Nuomos laikotarpis</dt><dd>{i.days} d. ({fmt(st.start)} – {fmt(st.end)})</dd></div>
                                                            <div><dt>Kaina</dt><dd>{formatPrice(i.price)}</dd></div>
                                                            <div>
                                                                <dt>Būsena</dt>
                                                                <dd>
                                                                    {st.state === 'returned' && st.label}
                                                                    {st.state === 'active' && `Nuomojama. ${st.label}. Grąžinti iki ${fmt(st.end)}`}
                                                                    {st.state === 'overdue' && `${st.label}. Grąžinimo terminas buvo ${fmt(st.end)}`}
                                                                </dd>
                                                            </div>
                                                        </dl>
                                                        <Link to={`/drabuziai/${p.id}`} className="text-link">Peržiūrėti drabužį</Link>
                                                    </div>
                                                </details>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}