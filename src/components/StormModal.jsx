/**
 * Annonce de l'Tempête des glaces (Lac givré) : au début de chaque tour à partir du tour 2, après la fenêtre de fin
 * de tour. Même mise en scène que la Charge du Bison-Esprit (BisonModal) : rayons, halo, des mains de morts-vivants qui
 * sortent de terre, poussière de tombe, titre et effet. À sa fermeture (clic, Entrée, Échap ou au bout de SHOW_MS), les
 * mains sortent sur le plateau.
 * Image : src/assets/tiles/devian/tempete.png (ou .webp) si elle existe, sinon des mains dessinées.
 */
import { useCallback, useEffect, useState } from 'react';
import { STORM_NAME } from '../engine/game';
import './level.css';
import './storm.css';

/** Illustration de la tempête, une fois générée (src/assets/tiles/devian/tempete.png ou .webp). */
const ART = Object.values(import.meta.glob('../assets/tiles/devian/tempete.{png,webp}', { eager: true, query: '?url', import: 'default' }))[0];

const SHOW_MS = 3200;
const FADE_MS = 400;

/** Un pic de glace qui tombe (en attendant l'illustration). */
function Shard({ x, h, delay }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="st-shard" style={{ '--d': `${delay}s` }}>
        <path d={`M-7 ${120 - h} L7 ${120 - h} L0 120 Z`} />
        <path className="st-shine" d={`M-2 ${124 - h} L1 ${124 - h} L0 ${112} Z`} />
      </g>
    </g>
  );
}

export default function StormModal({ tdj, onClose }) {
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
    <div className={`lv-modal storm-modal ${leaving ? 'out' : ''}`} role="status" aria-labelledby="st-title"
      style={{ '--fade': `${FADE_MS}ms` }} onClick={leave}>
      <div className="lv-stage">
        <span className="lv-rays" />
        <span className="lv-halo" />
        <span className="st-art">
          {ART ? <img src={ART} alt="" /> : (
            <svg viewBox="-80 0 160 130" aria-hidden="true">
              {[[-55, 70, 0.2], [-28, 95, 0], [0, 80, 0.35], [26, 100, 0.12], [52, 72, 0.45]].map(([x, h, d]) => <Shard key={x} x={x} h={h} delay={d} />)}
              <path className="st-ground" d="M-80 122 C-50 116 -20 126 10 118 C40 112 60 124 80 118 L80 130 L-80 130 Z" />
            </svg>
          )}
        </span>
        <span className="st-snow" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ '--i': i }} />)}
        </span>
      </div>
      <div className="lv-text">
        <small>Tour de jeu {tdj} · Lac givré</small>
        <h2 id="st-title">{STORM_NAME}</h2>
        <p>Le ciel se fend : des pics de glace s'abattent sur deux zones du lac, au hasard.</p>
        <div className="sn-effect malus st-effect">
          <b>Sous les pics</b> −1 PV et −1 mouvement jusqu'à la fin du tour
        </div>
      </div>
    </div>
  );
}
