/**
 * Annonce du changement de niveau d'une arène à deux niveaux (Nalga) : à chaque tour de jeu, le combat descend dans les
 * profondeurs du marécage ou remonte à la surface. Petite fenêtre au centre (le plateau reste visible autour) : halo de
 * rayons qui tourne, flèche animée vers le bas ou le haut, titre.
 * Elle reste SHOW_MS, puis s'efface en FADE_MS (un clic, Entrée ou Échap l'efface aussitôt) ; le plateau bascule ensuite.
 */
import { useCallback, useEffect, useState } from 'react';
import { TIDE } from '../engine/game';
import './level.css';

/** Marécage : illustration de la vague ou du souffle, une fois générée (src/assets/tiles/nalga/vague.png, souffle.png). */
const TIDE_ART = Object.fromEntries(Object.entries(import.meta.glob('../assets/tiles/nalga/{vague,souffle}.{png,webp}', { eager: true, query: '?url', import: 'default' }))
  .map(([path, url]) => [path.split('/').pop().split('.')[0], url]));

const SHOW_MS = 2000;
const FADE_MS = 400;

const TEXTS = {
  1: { kicker: 'Les eaux se referment', title: 'Les Profondeurs', line: 'Sous la vase et les racines noyées, les Nalga sont chez eux.' },
  0: { kicker: 'La surface se déchire', title: 'Retour à la surface', line: 'L\'air, la lumière du marais… et le fracas des armes.' },
};

/** Atelier à vapeur : le monte-charge change d'étage (l'arène grandit en montant, rétrécit en descendant). */
const LIFT_TEXTS = {
  0: { title: 'Étage 0 · Les Chaudières', line: 'La plate-forme seule au-dessus des foyers : on se bat de près, les grilles soufflent.' },
  1: { title: 'Étage 1 · L\'Atelier', line: 'Deux paliers s\'ouvrent de part et d\'autre, entre les établis et les engrenages.' },
  2: { title: 'Étage 2 · L\'Entrepôt', line: 'Quatre passerelles se déploient sous les arcs de fer.' },
  3: { title: 'Étage 3 · Le Toit', line: 'Tout le sommet de la tour, sous le ciel : les coins sont ouverts.' },
};

/**
 * `lift` (Atelier) : { floor, from } ; sinon `level` (Nalga) : 0 surface, 1 profondeurs. `tide` (Marécage) : 'vague' ou
 * 'souffle', qui balaie le plateau à la fermeture : son nom et son effet sont annoncés.
 */
export default function LevelModal({ level, lift = null, tide = null, tdj, onClose }) {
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

  const down = lift ? lift.floor < lift.from : !!level;
  const text = lift
    ? { ...LIFT_TEXTS[lift.floor], kicker: down ? 'Le monte-charge descend' : 'Le monte-charge monte' }
    : TEXTS[level ? 1 : 0];
  return (
    <div className={`lv-modal ${lift ? 'lift' : level ? 'deep' : 'surface'} ${leaving ? 'out' : ''}`} role="status" aria-labelledby="lv-title"
      style={{ '--fade': `${FADE_MS}ms` }} onClick={leave}>
      {/* Halo de rayons qui tourne, sans visuel par-dessus. */}
      <div className="lv-stage">
        <span className="lv-rays" />
        <span className="lv-halo" />
        {tide && TIDE_ART[tide] ? <img className="lv-art" src={TIDE_ART[tide]} alt="" />
          : level && !lift ? <span className="lv-bubbles" /> : <span className="lv-motes" />}
      </div>
      <div className="lv-text">
        <small>Tour de jeu {tdj} · {text.kicker}</small>
        <div className="lv-title-row">
          {/* Flèche animée : elle plonge vers le bas (profondeurs) ou remonte (surface). */}
          <div className={`lv-arrow ${down ? 'down' : 'up'}`} aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <svg key={i} viewBox="0 0 64 28" style={{ '--i': i }}><path d="M4 4 L32 24 L60 4" /></svg>
            ))}
          </div>
          <h2 id="lv-title">{text.title}</h2>
        </div>
        <p>{text.line}</p>
        {tide && (
          <div className="sn-effect bonus lv-tide">
            <b>{TIDE[tide].nom}</b> {TIDE[tide].effet}
          </div>
        )}
      </div>
    </div>
  );
}
