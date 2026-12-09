/**
 * Annonce de la saison (Clairière des saisons, arène elfe) : à chaque tour de jeu, la clairière change de saison.
 * Même mise en scène que l'annonce de niveau des Nalga (LevelModal) : petite fenêtre au centre, halo de rayons qui
 * tourne, particules de la saison (pétales, poussière de soleil, feuilles, flocons), titre, et l'effet du tour
 * (bonus en vert, malus en rouge) avec son icône.
 * Elle reste SHOW_MS, puis s'efface en FADE_MS (un clic, Entrée ou Échap l'efface aussitôt).
 */
import { useCallback, useEffect, useState } from 'react';
import { SEASONS } from '../engine/core.js';
import SeasonIcon from './SeasonIcon';
import { SEASON_TEXTS } from '../ui/seasons';
import './level.css';
import './season.css';

const SHOW_MS = 2600;
const FADE_MS = 400;

export default function SeasonModal({ season, tdj, onClose }) {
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

  const def = SEASONS.find((x) => x.id === season);
  const text = SEASON_TEXTS[season];
  if (!def || !text) return null;
  return (
    <div className={`lv-modal season-modal s-${season} ${leaving ? 'out' : ''}`} role="status" aria-labelledby="sn-title"
      style={{ '--fade': `${FADE_MS}ms` }} onClick={leave}>
      <div className="lv-stage">
        <span className="lv-rays" />
        <span className="lv-halo" />
        <span className="sn-ico"><SeasonIcon season={season} size={64} /></span>
        <span className="sn-particles" aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => <i key={i} style={{ '--i': i }} />)}
        </span>
      </div>
      <div className="lv-text">
        <small>Tour de jeu {tdj} · {text.kicker}</small>
        <h2 id="sn-title">{text.title}</h2>
        <p>{text.line}</p>
        <div className={`sn-effect ${def.bonus ? 'bonus' : 'malus'}`}>
          <b>{def.bonus ? 'Bonus' : 'Malus'}</b> {def.effet}
        </div>
      </div>
    </div>
  );
}
