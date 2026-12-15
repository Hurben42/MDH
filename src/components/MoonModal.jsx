/**
 * Annonce de la lune (Pouvoir lunaire des Kosmo) : à chaque tour de jeu, la phase change. Même mise en scène que
 * l'annonce des saisons (SeasonModal) : petite fenêtre au centre, halo de rayons qui tourne, l'icône de la phase,
 * son nom et son effet. Elle reste SHOW_MS, puis s'efface en FADE_MS (un clic, Entrée ou Échap l'efface aussitôt).
 */
import { useCallback, useEffect, useState } from 'react';
import { MOON, moonParts } from '../engine/game';
import { iconUrl } from './sprites';
import './level.css';
import './season.css';

const SHOW_MS = 2600;
const FADE_MS = 400;
const ICON = { nouvelle: 'kosmo/lune-nouvelle', croissante: 'kosmo/lune-croissante', pleine: 'kosmo/lune-pleine', decroissante: 'kosmo/lune-decroissante' };

export default function MoonModal({ moon, tdj, onClose }) {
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

  const def = MOON.find((x) => x.id === moon);
  if (!def) return null;
  const url = iconUrl(ICON[moon]);
  return (
    <div className={`lv-modal season-modal moon-modal ${leaving ? 'out' : ''}`} role="status" aria-labelledby="mn-title"
      style={{ '--fade': `${FADE_MS}ms` }} onClick={leave}>
      <div className="lv-stage">
        <span className="lv-rays" />
        <span className="lv-halo" />
        <span className="sn-ico">{url && <img className="mn-ico" src={url} alt="" draggable={false} />}</span>
      </div>
      <div className="lv-text">
        <small>Tour de jeu {tdj} · Pouvoir lunaire des Kosmo</small>
        <h2 id="mn-title">{def.nom}</h2>
        <div className="sn-effect bonus">
          <b>Bonus</b> {moonParts(def)[0]}<strong>{moonParts(def)[1]}</strong>{moonParts(def)[2]}.
        </div>
      </div>
    </div>
  );
}
