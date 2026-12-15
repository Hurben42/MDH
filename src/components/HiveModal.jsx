/**
 * Annonce de l'éveil de la Ruche d'ambre : au début de chaque tour à partir du tour 2, l'un de ses deux événements,
 * au hasard. Coulée de miel (deux nappes de 3 × 3) ou Éclosion (un cocon libère une nuée de lucioles d'ambre qui
 * éclate dans son angle). Même mise en scène que l'Étreinte des Trépassés (HandsModal). À sa fermeture (clic, Entrée,
 * Échap ou au bout de SHOW_MS), l'événement se joue sur le plateau.
 * Images : src/assets/tiles/hexapoda/coulee-de-miel.png et eclosion.png (ou .webp) si elles existent, sinon un dessin.
 */
import { useCallback, useEffect, useState } from 'react';
import { HIVE_EVENTS, HATCH_DMG } from '../engine/game';
import './level.css';
import './hive.css';

const ART = import.meta.glob('../assets/tiles/hexapoda/{coulee-de-miel,eclosion}.{png,webp}', { eager: true, query: '?url', import: 'default' });
const artOf = (name) => Object.entries(ART).find(([k]) => k.includes(`/${name}.`))?.[1];

const SHOW_MS = 3200;
const FADE_MS = 400;

/** Trois coulées de miel qui tombent d'un rayon (en attendant l'illustration). */
const Honey = () => (
  <svg viewBox="-80 0 160 130" aria-hidden="true">
    <path className="hv-comb" d="M-70 6 H70 V26 C52 34 40 22 26 30 C12 38 -2 24 -18 32 C-34 40 -50 26 -70 34 Z" />
    {[[-40, 0.1, 70], [0, 0, 96], [38, 0.25, 62]].map(([x, d, len]) => (
      <g key={x} className="hv-drip" style={{ '--d': `${d}s` }}>
        <path d={`M${x - 7} 26 C${x - 7} ${26 + len * 0.6} ${x - 11} ${26 + len * 0.8} ${x} ${26 + len} C${x + 11} ${26 + len * 0.8} ${x + 7} ${26 + len * 0.6} ${x + 7} 26 Z`} />
        <path className="hv-shine" d={`M${x - 3} 34 V${26 + len * 0.55}`} />
      </g>
    ))}
    <path className="hv-pool" d="M-66 124 C-48 108 -20 118 2 110 C24 104 48 116 68 122 C40 132 -40 132 -66 124 Z" />
  </svg>
);

/** Un cocon fendu d'où s'échappent des lucioles (en attendant l'illustration). */
const Hatch = () => (
  <svg viewBox="-80 0 160 130" aria-hidden="true">
    <path className="hv-cocoon" d="M0 22 C30 24 40 62 30 96 C22 120 -22 120 -30 96 C-40 62 -30 24 0 22 Z" />
    <path className="hv-silk" d="M-26 58 C-8 50 10 52 28 62 M-30 82 C-8 72 12 74 31 86 M-22 40 C-6 34 8 34 22 42" />
    <path className="hv-crack" d="M-3 26 L4 44 L-5 58 L5 74 L-2 92 L3 108" />
    {Array.from({ length: 9 }, (_, i) => <circle key={i} className="hv-fly" r="3.2" cx="0" cy="62" style={{ '--i': i }} />)}
  </svg>
);

export default function HiveModal({ kind, tdj, onClose }) {
  const [leaving, setLeaving] = useState(false);
  const leave = useCallback(() => setLeaving(true), []);

  useEffect(() => {
    if (leaving) {
      const t = setTimeout(onClose, FADE_MS);
      return () => clearTimeout(t);
    }
    const t = setTimeout(leave, SHOW_MS);
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); leave(); }
    };
    window.addEventListener('keydown', onKey, true);
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey, true); };
  }, [leaving, leave, onClose]);

  const honey = kind === 'miel', art = artOf(honey ? 'coulee-de-miel' : 'eclosion');
  return (
    <div className={`lv-modal hive-modal ${honey ? 'miel' : 'eclosion'} ${leaving ? 'out' : ''}`} role="status" aria-labelledby="hv-title"
      style={{ '--fade': `${FADE_MS}ms` }} onClick={leave}>
      <div className="lv-stage">
        <span className="lv-rays" />
        <span className="lv-halo" />
        <span className="hv-art">{art ? <img src={art} alt="" /> : honey ? <Honey /> : <Hatch />}</span>
      </div>
      <div className="lv-text">
        <small>Tour de jeu {tdj} · Ruche d'ambre</small>
        <h2 id="hv-title">{HIVE_EVENTS[kind]?.nom}</h2>
        {honey
          ? <p>Les rayons débordent : deux nappes de miel de 3 × 3 se répandent au hasard sur l'arène.</p>
          : <p>Un des deux cocons se fend : une nuée de lucioles d'ambre éclate dans son angle, sur 5 × 5 cases.</p>}
        <div className="sn-effect malus hv-effect">
          {honey
            ? <><b>Dans le miel</b> immobilisé jusqu'à la fin du tour, et son camp perd 1 PE par héros pris</>
            : <><b>Dans l'angle du cocon</b> −{HATCH_DMG} PV et Poison</>}
        </div>
      </div>
    </div>
  );
}
