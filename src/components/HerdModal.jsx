/**
 * Annonce de la grande migration (Savane du grand acacia, Zamba) : au début de chaque tour à partir du tour 2, après
 * la fenêtre de fin de tour. Même mise en scène que la Charge du Bison-Esprit (BisonModal) : rayons, halo, la peinture
 * du troupeau, poussière, titre et effet. À sa fermeture (clic, Entrée, Échap ou au bout de SHOW_MS), le troupeau
 * traverse le plateau ; la bande ne se découvre qu'à ce moment-là.
 * Image : src/assets/tiles/zamba/migration-annonce.webp.
 */
import { useCallback, useEffect, useState } from 'react';
import { HERD_DAMAGE, HERD_MOUV, HERD_NAME, HERD_WIDTH } from '../engine/game';
import './level.css';
import './bison.css';
import './herd.css';

const ART = Object.values(import.meta.glob('../assets/tiles/zamba/migration-annonce.{png,webp}', { eager: true, query: '?url', import: 'default' }))[0];

const SHOW_MS = 3200;
const FADE_MS = 400;

export default function HerdModal({ tdj, arena, onClose }) {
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
    <div className={`lv-modal bison-modal herd-modal ${leaving ? 'out' : ''}`} role="status" aria-labelledby="hd-title"
      style={{ '--fade': `${FADE_MS}ms` }} onClick={leave}>
      <div className="lv-stage">
        <span className="lv-rays" />
        <span className="lv-halo" />
        {ART && <span className="hd-art"><img src={ART} alt="" /></span>}
        <span className="bs-dust" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ '--i': i }} />)}
        </span>
      </div>
      <div className="lv-text">
        <small>Tour de jeu {tdj} · {arena}</small>
        <h2 id="hd-title">{HERD_NAME}</h2>
        <p>La terre tremble : un troupeau de zébus traverse la savane au galop, du camp bleu vers le camp rouge.</p>
        <div className="sn-effect malus bs-effect">
          <b>Sur {HERD_WIDTH} rangées, au hasard</b> −{HERD_DAMAGE} PV et −{HERD_MOUV} MOUV jusqu'à la fin du tour
        </div>
      </div>
    </div>
  );
}
