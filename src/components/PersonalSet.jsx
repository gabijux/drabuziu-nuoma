
import Garment from './Garment.jsx';
import { products, getCategory } from '../data/products.js';

const SAMPLE_IDS = ['smaragdo-suknele', 'smelio-svarkas', 'kupranugario-paltas'];

export default function PersonalSetSection() {
    const sample = SAMPLE_IDS.map((id) => products.find((p) => p.id === id)).filter(Boolean);

    return (
        <div className="ps">
            <p className="ps-lead">
                Nežinai, ką rinktis? Parodyk, kas tau patinka, o DI stilistas pateiks asmeninį pasiūlymą.
            </p>

            <ol className="ps-flow">
                <li className="ps-step">
                    <h3>Parodyk savo stilių</h3>
                    <div className="ps-bubbles">
                        <span className="ps-bubble ps-b3">
                            <div>Kelk</div>
                            <div>nuotraukas</div>
                        </span>
                        <span className="ps-bubble ps-b3">
                            <div>Aprašyk</div>
                            <div>žodžiais</div>
                        </span>
                        <span className="ps-bubble ps-b3">
                            <div>Derink</div>
                            <div>modeliavimo</div>
                            <div>aplinkoje</div>
                        </span>
                    </div>
                </li>

                <li className="ps-step">
                    <h3>DI stilistas įvertina</h3>
                    <div className="ps-stylist">
                        <img src="/thinking.png" alt="DI stilistas apgalvoja tavo stilių" width="512" height="512" loading="lazy" />
                    </div>
                </li>

                <li className="ps-step">
                    <h3>Gauni sudarytą rinkinį</h3>
                    <div className="ps-collection" aria-hidden="true">
                        {sample.map((p) => (
                            <div key={p.id} className="ps-piece">
                                <Garment shape={getCategory(p.category).shape} color={p.hex} />
                            </div>
                        ))}
                    </div>
                </li>

                <li className="ps-step">
                    <h3>Įvertini ir nuomoji, kas patiko</h3>
                    <div className="ps-stylist">
                        <img src="/like.png" alt="Patinka arba nepatinka" width="512" height="512" loading="lazy" />
                    </div>
                </li>
            </ol>
        </div>
    );
}
