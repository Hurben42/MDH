/**
 * Annonce du changement de niveau d'une arène à deux niveaux (Nalga) : à chaque tour de jeu, le combat descend dans les
 * profondeurs du marécage ou remonte à la surface. Petite fenêtre au centre (le plateau reste visible autour) : halo de
 * rayons qui tourne, flèche animée vers le bas ou le haut, titre.
 * Elle reste SHOW_MS, puis s'efface en FADE_MS (un clic, Entrée ou Échap l'efface aussitôt) ; le plateau bascule ensuite.
 */
import { useCallback, useEffect, useState } from 'react';
import './level.css';

const SHOW_MS = 2000;
const FADE_MS = 400;

const TEXTS = {
  1: { kicker: 'Les eaux se referment', title: 'Les Profondeurs', line: 'Sous la vase et les racines noyées, les Nalga sont chez eux.' },
  0: { kicker: 'La surface se déchire', title: 'Retour à la surface', line: 'L\'air, la lumière du marais… et le fracas des armes.' },
};

export default function LevelModal({ level, tdj, onClose }) {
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

  const text = TEXTS[level ? 1 : 0];
  return (
    <div className={`lv-modal ${level ? 'deep' : 'surface'} ${leaving ? 'out' : ''}`} role="status" aria-labelledby="lv-title"
      style={{ '--fade': `${FADE_MS}ms` }} onClick={leave}>
      {/* Halo de rayons qui tourne, sans visuel par-dessus. */}
      <div className="lv-stage">
        <span className="lv-rays" />
        <span className="lv-halo" />
        {level ? <span className="lv-bubbles" /> : <span className="lv-motes" />}
      </div>
      <div className="lv-text">
        <small>Tour de jeu {tdj} · {text.kicker}</small>
        <div className="lv-title-row">
          {/* Flèche animée : elle plonge vers le bas (profondeurs) ou remonte (surface). */}
          <div className={`lv-arrow ${level ? 'down' : 'up'}`} aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <svg key={i} viewBox="0 0 64 28" style={{ '--i': i }}><path d="M4 4 L32 24 L60 4" /></svg>
            ))}
          </div>
          <h2 id="lv-title">{text.title}</h2>
        </div>
        <p>{text.line}</p>
      </div>
    </div>
  );
}
