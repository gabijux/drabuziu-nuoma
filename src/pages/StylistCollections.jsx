// Maršrutas: /stilisto-pasiulymai
import { useState } from 'react';
import { Link } from 'react-router-dom';
import CollectionCard from '../components/CollectionCard.jsx';
import RequestView from '../components/RequestView.jsx';
import { useAccount } from '../context/AccountContext.jsx';

const fmt = (iso) => new Date(iso).toLocaleDateString('lt-LT');

function PendingRequest({ request }) {
    const [open, setOpen] = useState(false);
    return (
        <article className="coll coll-pending">
            <header className="coll-head">
                <div>
                    <h2>Rinkinys ruošiamas</h2>
                    <p className="muted">Užklausa išsiųsta {fmt(request.createdAt)}.</p>
                </div>
                <span className="badge">Laukiama</span>
            </header>
            <div className="coll-actions">
                <button type="button" className="button button-ghost" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
                    {open ? 'Slėpti užklausą' : 'Peržiūrėti užklausą'}
                </button>
            </div>
            {open && <RequestView request={request} />}
        </article>
    );
}

export default function StylistCollections() {
    const { collections, requests } = useAccount();
    const pending = requests.filter((r) => r.status === 'pending');
    const byId = Object.fromEntries(requests.map((r) => [r.id, r]));

    return (
        <section className="section">
            <div className="container">
                <div className="section-head">
                    <h1>Ankstesni pasiūlymai</h1>
                    <Link to="/asm-pasiulymas" className="text-link">Nauja užklausa</Link>
                </div>

                {collections.length === 0 && pending.length === 0 && (
                    <p>Dar neturite pasiūlymų. <Link to="/asm-pasiulymas">Pateikite užklausą</Link>.</p>
                )}

                <div className="coll-list">
                    {pending.map((r) => <PendingRequest key={r.id} request={r} />)}
                    {collections.map((c) => <CollectionCard key={c.id} c={c} request={byId[c.requestId]} />)}
                </div>
            </div>
        </section>
    );
}

