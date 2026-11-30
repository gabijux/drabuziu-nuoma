export const IMPACT_BY_SHAPE = {
    top: { energy: 8.5, water: 2700 },
    dress: { energy: 19.2, water: 4500 },
    jacket: { energy: 49.5, water: 9300 },
    coat: { energy: 49.5, water: 9300 },
    pants: { energy: 29.8, water: 5700 },
};

export function getImpact(shape, retailValue, rentalTotal) {
    const base = IMPACT_BY_SHAPE[shape] ?? IMPACT_BY_SHAPE.top;
    return {
        energy: base.energy,                                   // kWh
        water: base.water,                               // litrai
        saved: Math.max(0, (retailValue ?? 0) - (rentalTotal ?? 0)), // eurai
    };
}
