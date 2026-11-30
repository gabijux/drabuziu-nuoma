import { useEffect, useState } from 'react';

const STEPS = [
    'Peržiūrime jūsų nuotraukas…',
    'Vertiname aprašymą ir pageidavimus…',
    'Analizuojame sumodeliuotą įvaizdį…',
    'Atrenkame drabužius…',
    'Sudarome rinkinį…',
];

export default function StylistLoading() {
    const [step, setStep] = useState(0);
    useEffect(() => {
        const t = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 1200);
        return () => clearInterval(t);
    }, []);

    return (
        <div className="loading" role="status" aria-live="polite">
            <div className="loading-dots" aria-hidden="true"><i /><i /><i /></div>
            <h2>Ruošiame jūsų rinkinį</h2>

        </div>
    );
}