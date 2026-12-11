/**
 * Annonce de l'Étreinte des Trépassés (Nécropole) : au début de chaque tour à partir du tour 2, après la fenêtre de fin
 * de tour. Même mise en scène que la Charge du Bison-Esprit (BisonModal) : rayons, halo, des mains de morts-vivants qui
 * sortent de terre, poussière de tombe, titre et effet. À sa fermeture (clic, Entrée, Échap ou au bout de SHOW_MS), les
 * mains sortent sur le plateau.
 * Image : src/assets/tiles/necro/mains-mortes.png (ou .webp) si elle existe, sinon des mains dessinées.
 */
import { useCallback, useEffect, useState } from 'react';
import { HANDS_NAME } from '../engine/game';
import './level.css';
import './hands.css';

/** Illustration des mains, une fois générée (src/assets/tiles/necro/mains-mortes.png ou .webp). */
const ART = Object.values(import.meta.glob('../assets/tiles/necro/mains-mortes.{png,webp}', { eager: true, query: '?url', import: 'default' }))[0];

const SHOW_MS = 3200;
const FADE_MS = 400;

/** Une main décharnée qui sort de terre (en attendant l'illustration). */
function Hand({ x, tilt, delay }) {
  return (
    // Le placement (attribut) sur un groupe, l'animation (transform CSS, qui remplacerait l'attribut) sur l'autre.
    <g transform={`translate(${x} 0) rotate(${tilt} 0 120)`}>
    <g className="hm-hand" style={{ '--d': `${delay}s` }}>
      <path d="M-9 130 L-8 78 C-10 70 -18 58 -20 44 C-21 38 -14 37 -12 43 L-6 60 L-8 30 C-8 23 0 23 0 30 L1 58 L3 24
        C3 17 11 17 11 24 L10 58 L14 32 C15 25 22 26 21 33 L17 64 L22 54 C26 48 32 52 28 58 L16 82 L14 130 Z" />
      <path className="hm-bone" d="M-4 36 L-3 56 M6 30 L5 56 M16 38 L13 62" />
    </g>
    </g>
  );
}

export default function HandsModal({ tdj, onClose }) {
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

  return (
    <div className={`lv-modal hands-modal ${leaving ? 'out' : ''}`} role="status" aria-labelledby="hm-title"
      style={{ '--fade': `${FADE_MS}ms` }} onClick={leave}>
      <div className="lv-stage">
        <span className="lv-rays" />
        <span className="lv-halo" />
        <span className="hm-art">
          {ART ? <img src={ART} alt="" /> : (
            <svg viewBox="-80 0 160 130" aria-hidden="true">
              <Hand x={-42} tilt={-14} delay={0.15} />
              <Hand x={0} tilt={2} delay={0} />
              <Hand x={40} tilt={16} delay={0.3} />
              <path className="hm-ground" d="M-80 122 C-50 112 -20 126 10 116 C40 108 60 124 80 116 L80 130 L-80 130 Z" />
            </svg>
          )}
        </span>
        <span className="hm-dust" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ '--i': i }} />)}
        </span>
      </div>
      <div className="lv-text">
        <small>Tour de jeu {tdj} · Nécropole</small>
        <h2 id="hm-title">{HANDS_NAME}</h2>
        <p>La terre gronde : dans deux des quatre zones maudites, les morts tendent les mains vers les vivants.</p>
        <div className="sn-effect malus hm-effect">
          <b>Dans les zones éveillées</b> immobilisé jusqu'à la fin du tour
        </div>
      </div>
    </div>
  );
}
