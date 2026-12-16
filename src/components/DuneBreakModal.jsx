/**
 * Héros imposant à côté d'une dune ennemie (Séí) : il propose de la casser, pour 1 PE, une fois par tour de jeu.
 * Même fenêtre que le choix d'un pylône au Sanctuaire des augures (augure.css).
 */
import { useEffect } from 'react';
import './augure.css';

export default function DuneBreakModal({ hero, cost, onBreak, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onClose(); }
      if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); onBreak(); }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onBreak, onClose]);
  return (
    <div className="agp-panel bonus" role="dialog" aria-label="Casser la dune">
      <button type="button" className="sheet-close" onClick={onClose} aria-label="Annuler">✕</button>
      <div className="agp-head">
        <div className="agp-info">
          <span className="agp-kicker">Dune de sable · {cost} PE</span>
          <h3>Casser la dune</h3>
          <p>
            {hero?.nom} est assez imposant pour l'écraser de tout son poids : la dune disparaît et la case se libère.{' '}
            <b>Une fois par tour de jeu.</b>
          </p>
        </div>
      </div>
      <div className="agp-choices">
        <button type="button" className="agp-btn team-A" onClick={onBreak}>
          <span className="agp-txt"><b>Casser la dune</b><small>{cost} PE</small></span>
        </button>
        <button type="button" className="agp-btn team-B" onClick={onClose}>
          <span className="agp-txt"><b>Laisser la dune</b><small>Rien ne se passe</small></span>
        </button>
      </div>
    </div>
  );
}
