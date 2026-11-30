// Marsrutas: <Route path="/asm-pasiulymas" element={<StylistRequest />} />
import { useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Garment from '../components/Garment.jsx';
import Mannequin, { SLOT_OF_SHAPE } from '../components/Mannequin.jsx';
import CollectionCard from '../components/CollectionCard.jsx';
import StylistLoading from '../components/StylistLoading.jsx';
import { useAccount } from '../context/AccountContext.jsx';
import { products, getCategory } from '../data/products.js';

const TABS = [
    { id: 'photos', label: 'Nuotraukos' },
    { id: 'text', label: 'Aprašymas' },
    { id: 'model', label: 'Modeliavimas' },
];

// Papildome kiekviena produkta forma, kad nereiketu kaskart kviesti getCategory
const items = products.map((p) => {
    const cat = getCategory(p.category);
    return {
        ...p,
        shape: cat.shape,
        catLabel: cat.name ?? cat.label ?? cat.title ?? p.category,
    };
});
const CATEGORIES = [...new Map(items.map((p) => [p.category, p.catLabel])).entries()];
const SIZES = ["XS", "S", "M", "L", "XL"];

export default function StylistRequest() {
    const [tab, setTab] = useState('photos');
    const [images, setImages] = useState([]);
    const [text, setText] = useState('');
    const [outfit, setOutfit] = useState({}); // slot -> product
    const [filter, setFilter] = useState('all');
    const [phase, setPhase] = useState('form'); // 'form' | 'loading' | 'result'
    const [result, setResult] = useState(null); // { requestId, collectionId }
    const [size, setSize] = useState('');
    const [added, setAdded] = useState(false);
    const tabRefs = useRef({});
    const { submitRequest, collections, requests } = useAccount();

    const addFiles = (e) => {
        const files = Array.from(e.target.files || []);
        setImages((prev) => [
            ...prev,
            ...files.map((f) => ({ id: crypto.randomUUID(), url: URL.createObjectURL(f), name: f.name })),
        ]);
        e.target.value = '';
    };
    const removeImage = (id) => {
        setImages((prev) => {
            const gone = prev.find((i) => i.id === id);
            if (gone) URL.revokeObjectURL(gone.url);
            return prev.filter((i) => i.id !== id);
        });
    };

    const toggle = (p) =>
        setOutfit((prev) => {
            const slot = SLOT_OF_SHAPE[p.shape] ?? 'top';
            const next = { ...prev };
            if (next[slot]?.id === p.id) { delete next[slot]; return next; }
            if (slot === 'dress') { delete next.top; delete next.bottom; }
            if (slot === 'top' || slot === 'bottom') delete next.dress;
            next[slot] = p;
            return next;
        });

    const worn = Object.values(outfit);
    const visible = filter === 'all' ? items : items.filter((p) => p.category === filter);
    const counts = { photos: images.length, text: text.trim() ? 1 : 0, model: worn.length };
    const hasInput = counts.photos + counts.text + counts.model > 0;
    const isOn = (p) => outfit[SLOT_OF_SHAPE[p.shape] ?? 'top']?.id === p.id;

    const onTabKey = (e) => {
        const i = TABS.findIndex((t) => t.id === tab);
        let n = null;
        if (e.key === 'ArrowRight') n = (i + 1) % TABS.length;
        if (e.key === 'ArrowLeft') n = (i - 1 + TABS.length) % TABS.length;
        if (n !== null) { setTab(TABS[n].id); tabRefs.current[TABS[n].id]?.focus(); }
    };

    const submit = async () => {
        setPhase('loading');
        const res = await submitRequest({ images, text, outfit }); // laukia, kol rinkinys paruostas
        setResult(res);
        setPhase('result');
    };

    const reset = () => {
        setImages([]); setText(''); setOutfit({}); setTab('photos'); setFilter('all');
        setResult(null); setPhase('form');
    };

    /* ---------- 1) Laukiame atsakymo ---------- */
    if (phase === 'loading') {
        return (
            <section className="section">
                <div className="container">
                    <StylistLoading />
                </div>
            </section>
        );
    }

    /* ---------- 2) Rodome gauta rinkini ---------- */
    if (phase === 'result' && result) {
        const collection = collections.find((c) => c.id === result.collectionId); // gyva versija is konteksto
        const request = requests.find((r) => r.id === result.requestId);
        return (
            <section className="section">
                <div className="container">
                    <div className="sr-result-head">
                        <h1>Jūsų rinkinys paruoštas</h1>
                        <div>
                            <Link to="/stilisto-pasiulymai" className="text-link">Visi pasiūlymai</Link>{' · '}
                            <button type="button" className="text-link sr-clear" onClick={reset}>Nauja užklausa</button>
                        </div>
                    </div>
                    {collection && <CollectionCard c={collection} request={request} />}
                </div>
            </section>
        );
    }

    /* ---------- 3) Forma ---------- */
    return (
        <section className="section">
            <div className="container">
                <h1>Asmeninis rinkinys</h1>
                <p className="sr-intro">
                    Savo stilių galite perteikti keliais būdais: įkelkite nuotraukas, kuriose atsispindi jūsų mados stilius ir skonis,
                    arba pateikite žodinį aprašymą, kokie drabužiai jums patinka, arba derinkite aprangas iš esamų pasirinkimų
                    modeliavimo aplinkoje.
                </p>

                <div className="sr-tabs" role="tablist" aria-label="Kaip norite parodyti stilių" onKeyDown={onTabKey}>
                    {TABS.map((t) => (
                        <button
                            key={t.id}
                            ref={(el) => (tabRefs.current[t.id] = el)}
                            role="tab"
                            id={`tab-${t.id}`}
                            aria-selected={tab === t.id}
                            aria-controls={`panel-${t.id}`}
                            tabIndex={tab === t.id ? 0 : -1}
                            className={`sr-tab ${tab === t.id ? 'is-active' : ''}`}
                            onClick={() => setTab(t.id)}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>

                <div className="sr-panel" role="tabpanel" id="panel-photos" aria-labelledby="tab-photos" hidden={tab !== 'photos'}>
                    <p>Įkelkite nuotraukas, kuriose matomi drabužiai, stilius, įvaizdžiai, kurie patinka jums.</p>
                    <div className="sr-thumbs">
                        {images.map((i) => (
                            <figure key={i.id} className="sr-thumb">
                                <img src={i.url} alt={i.name} />
                                <button type="button" onClick={() => removeImage(i.id)} aria-label={`Pašalinti ${i.name}`}>×</button>
                            </figure>
                        ))}
                        <label className="sr-add">
                            <input type="file" accept="image/*" multiple onChange={addFiles} />
                            <span>+ Pridėti nuotrauką</span>
                        </label>
                    </div>
                </div>

                <div className="sr-panel" role="tabpanel" id="panel-text" aria-labelledby="tab-text" hidden={tab !== 'text'}>
                    <p>
                        Aprašykite savo stilių: kokie drabužiai patinka, ko vengiate, kokios patinka spalvos. Jei ieškote drabužių
                        konkrečiai progai, paminėkite ją. Galite nurodyti ir norimą biudžetą.
                    </p>
                    <textarea
                        rows={8}
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Pvz.: mėgstu laisvus, patogius drabužius. Patinka tamsios spalvos"
                    />
                </div>

                <div className="sr-panel" role="tabpanel" id="panel-model" aria-labelledby="tab-model" hidden={tab !== 'model'}>
                    <div className="sr-model-wrap">
                        <div className="sr-stage-col">
                            <div className="sr-stage">
                                <Mannequin outfit={outfit} />
                                {worn.length === 0 && <p className="sr-empty">Spustelkite norimą drabužį iš sąrašo</p>}
                            </div>
                            {worn.length > 0 && (
                                <button type="button" className="text-link sr-clear" onClick={() => setOutfit({})}>Nuimti visus drabužius</button>
                            )}
                        </div>

                        <div>
                            <div className="sr-filters" role="group" aria-label="Drabužių kategorijos">
                                <button type="button" aria-pressed={filter === 'all'} className={filter === 'all' ? 'is-on' : ''} onClick={() => setFilter('all')}>
                                    Visi
                                </button>
                                {CATEGORIES.map(([id, label]) => (
                                    <button key={id} type="button" aria-pressed={filter === id} className={filter === id ? 'is-on' : ''} onClick={() => setFilter(id)}>
                                        {label}
                                    </button>
                                ))}
                            </div>

                            <ul className="sr-picker">
                                {visible.map((p) => (
                                    <li key={p.id}>
                                        <button type="button" className={isOn(p) ? 'is-on' : ''} aria-pressed={isOn(p)} onClick={() => toggle(p)}>
                                            <span className="sr-mini"><Garment shape={p.shape} color={p.hex} /></span>
                                            <span className="sr-name">{p.name ?? p.id}</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <br></br>
                <fieldset className="option-group">

                    <legend>Dydis</legend>
                    <div className="chips">
                        {SIZES.map((s) => {

                            return (
                                <button
                                    key={s}
                                    type="button"
                                    className={`chip ${size === s ? 'is-active' : ''}`}
                                    aria-pressed={size === s}
                                    onClick={() => { setSize(s); setAdded(false); }}
                                >
                                    {s}
                                </button>
                            );
                        })}
                    </div>
                </fieldset>

                <div className="sr-submit">
                    <button className="button button-primary" disabled={!hasInput} onClick={submit}>
                        Gauti pasiūlymą
                    </button>
                    {!hasInput && <span className="muted">Privalote pridėti informacijos bent vienoje dalyje</span>}
                </div>
            </div>
        </section>
    );
}
