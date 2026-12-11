/**
 * Annonce de la Charge du Bison-Esprit (Arène du bison, Kawap) : au début de chaque tour à partir du tour 2, après la
 * fenêtre de fin de tour. Même mise en scène que l'annonce des saisons (LevelModal, SeasonModal) : rayons qui tournent,
 * halo, le bison esprit qui galope sur place, poussière de sable, titre et effet. À sa fermeture (clic, Entrée, Échap
 * ou au bout de SHOW_MS), le bison charge sur le plateau.
 * Image : src/assets/tiles/kawap/bison-esprit.png si elle existe, sinon une silhouette dessinée.
 */
import { useCallback, useEffect, useState } from 'react';
import { BISON_DAMAGE, BISON_NAME } from '../engine/game';
import './level.css';
import './bison.css';

/** Image du bison esprit, une fois générée (src/assets/tiles/kawap/bison-esprit.png ou .webp). */
const ART = Object.values(import.meta.glob('../assets/tiles/kawap/bison-esprit.{png,webp}', { eager: true, query: '?url', import: 'default' }))[0];

const SHOW_MS = 3200;
const FADE_MS = 400;

/** Silhouette du bison esprit (en attendant son image) : bosse, cornes, barbe, pattes en pleine course. */
function SpiritBison() {
  return (
    <svg viewBox="0 0 200 130" className="bs-svg" aria-hidden="true">
      <defs>
        <radialGradient id="bs-glow" cx="45%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#f0fffd" />
          <stop offset="55%" stopColor="#5eead4" />
          <stop offset="100%" stopColor="#0d9488" stopOpacity="0.2" />
        </radialGradient>
      </defs>
      <path className="bs-trail" d="M8 60 C30 52 40 70 62 62 M4 78 C26 72 38 88 60 80 M14 44 C34 38 44 54 64 46" />
      <path className="bs-body" fill="url(#bs-glow)" d="M60 66 C58 44 74 30 96 30 C108 18 132 14 148 26 C160 30 168 40 170 52
        C176 54 182 60 180 68 C178 76 170 80 162 80 L160 96 L152 98 L150 82 C140 86 124 86 112 84 L108 100 L100 102
        L100 84 C88 84 78 82 70 78 L62 98 L54 98 L58 76 C56 74 60 70 60 66 Z" />
      <path className="bs-horn" d="M158 40 C166 30 174 30 178 36 M150 36 C150 26 158 20 166 22" />
      <circle className="bs-eye" cx="166" cy="56" r="3" />
      <path className="bs-mark" d="M100 50 C104 44 112 44 114 50 C116 56 108 58 106 54 M124 46 l4 0 M130 52 l4 0 M86 56 l3 3" />
    </svg>
  );
}

export default function BisonModal({ tdj, onClose }) {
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
    <div className={`lv-modal bison-modal ${leaving ? 'out' : ''}`} role="status" aria-labelledby="bs-title"
      style={{ '--fade': `${FADE_MS}ms` }} onClick={leave}>
      <div className="lv-stage">
        <span className="lv-rays" />
        <span className="lv-halo" />
        <span className="bs-run">{ART ? <img src={ART} alt="" /> : <SpiritBison />}</span>
        <span className="bs-dust" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ '--i': i }} />)}
        </span>
      </div>
      <div className="lv-text">
        <small>Tour de jeu {tdj} · Arène du bison</small>
        <h2 id="bs-title">{BISON_NAME}</h2>
        <p>Les portes du toril s'ouvrent : l'esprit du bison sacré traverse l'arène de part en part. Rien ne l'arrête.</p>
        <div className="sn-effect malus bs-effect">
          <b>Sur son passage</b> −{BISON_DAMAGE} PV et mouvement divisé par 2 jusqu'à la fin du tour
        </div>
      </div>
    </div>
  );
}
