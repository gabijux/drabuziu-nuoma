// context/AccountContext.jsx
// Prototipo "backend" atmintyje (po perkrovimo duomenys grįžta į pradinius).
// Apgaubk programą: <CartProvider><AccountProvider> ... </AccountProvider></CartProvider>
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { getProduct, getCategory, rentalPrice } from '../data/products.js';
import { SLOT_OF_SHAPE } from '../components/Mannequin.jsx';

const AccountContext = createContext(null);
export const useAccount = () => useContext(AccountContext);

export const ANSWER_DELAY_MS = 5500; // kiek ilgai rodomas "ruošiamas rinkinys"
const DEMO_USER = { name: 'Vardenis Pavardenis', email: 'vardenis@pavyzdys.lt', city: 'Kaunas' };
const today = () => new Date().toISOString();
const swatch = (c) =>
    `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect width="120" height="120" fill="${c}"/></svg>`)}`;

// Produktas su forma
const pick = (id) => {
    const p = getProduct(id);
    return p ? { ...p, shape: getCategory(p.category).shape } : null;
};
const outfitOf = (ids) => {
    const o = {};
    ids.map(pick).filter(Boolean).forEach((p) => { o[SLOT_OF_SHAPE[p.shape] ?? 'top'] = p; });
    return o;
};
const collectionItems = (ids) =>
    ids.map(getProduct).filter(Boolean).map((p) => ({ productId: p.id, size: p.sizes?.[0] ?? 'M' }));
const line = (it, days) => {
    const p = getProduct(it.productId);
    return { productId: it.productId, size: it.size, days, price: rentalPrice(p, days) };
};

function seed() {
    const request = {
        id: 'r1',
        createdAt: '2026-10-12T10:00:00.000Z',
        status: 'answered',
        text: 'Vestuvės lapkritį, patinka žalia ir minimalizmas. Nenoriu aptemptų siluetų.',
        images: [swatch('#2f6b57'), swatch('#d8c9b0')],
        outfit: outfitOf(['smaragdo-suknele']),
    };
    const collection = {
        id: 'c1',
        requestId: 'r1',
        createdAt: '2026-10-13T09:00:00.000Z',
        title: 'Vestuvių svečio rinkinys',
        note: 'Paėmiau tavo žalią akcentą ir pridėjau neutralų paltą, kad suknelė derėtų prie lapkričio oro.',
        items: collectionItems(['smaragdo-suknele', 'kupranugario-paltas']),
        status: 'new',
    };
    // Praėjusi nuoma: drabužiai jau grąžinti
    const old = collectionItems(['balti-marskiniai', 'smelio-svarkas'])
        .map((i) => ({ ...line(i, 4), returnedAt: '2026-09-06T10:00:00.000Z' }));
    const purchase = {
        id: 'p1',
        createdAt: '2026-09-02T12:00:00.000Z',
        title: 'Darbo interviu',
        items: old,
        total: old.reduce((s, i) => s + i.price, 0),
    };
    // Aktyvi nuoma (demo): užsakyta prieš 1 dieną, 5 d. laikotarpiui
    const current = collectionItems(['juoda-kokteiline', 'velvetines-kelnes']).map((i) => line(i, 5));
    const active = {
        id: 'p2',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        title: 'Savaitgalio rinkinys',
        items: current,
        total: current.reduce((s, i) => s + i.price, 0),
    };
    return { requests: [request], collections: [collection], purchases: [active, purchase] };
}

export function AccountProvider({ children }) {
    const [state, setState] = useState(seed);

    // Nauja užklausa. Grąžina Promise, kuris išsipildo, kai rinkinys paruoštas.
    // DEMO: vėlavimą ir rinkinio turinį pakeisk tikru stilisto/DI atsakymu.
    const submitRequest = useCallback(({ images, text, outfit }) => {
        const requestId = `r${Date.now()}`;
        const collectionId = `c${Date.now()}`;
        const request = { id: requestId, createdAt: today(), status: 'pending', text: text.trim(), images: images.map((i) => i.url), outfit };
        setState((s) => ({ ...s, requests: [request, ...s.requests] }));

        return new Promise((resolve) => {
            setTimeout(() => {
                setState((s) => ({
                    ...s,
                    requests: s.requests.map((r) => (r.id === requestId ? { ...r, status: 'answered' } : r)),
                    collections: [
                        {
                            id: collectionId,
                            requestId,
                            createdAt: today(),
                            title: 'Tavo asmeninis rinkinys',
                            note: 'Spalvos ir tekstūros atitinka jūsų skonį.',
                            items: collectionItems(['tamsiai-melynas-kostiumas', 'bordo-vakarine']),
                            status: 'new',
                        },
                        ...s.collections,
                    ],
                }));
                resolve({ requestId, collectionId });
            }, ANSWER_DELAY_MS);
        });
    }, []);

    const orderCollection = useCallback((collectionId, days) => {
        setState((s) => {
            const c = s.collections.find((x) => x.id === collectionId);
            if (!c || c.status === 'ordered') return s;
            const items = c.items.map((i) => line(i, days));
            const purchase = {
                id: `p${Date.now()}`,
                createdAt: today(),
                title: c.title,
                items,
                total: items.reduce((sum, i) => sum + i.price, 0),
            };
            return {
                ...s,
                purchases: [purchase, ...s.purchases],
                collections: s.collections.map((x) => (x.id === collectionId ? { ...x, status: 'ordered' } : x)),
            };
        });
    }, []);

    const value = useMemo(
        () => ({
            user: DEMO_USER,
            ...state,
            newCount: state.collections.filter((c) => c.status === 'new').length,
            submitRequest,
            orderCollection,
        }),
        [state, submitRequest, orderCollection],
    );
    return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}
