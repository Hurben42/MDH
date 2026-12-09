import { useEffect } from 'react';
import StatIcon from './StatIcon';
import './totempicker.css';

// Totems de Kaliana : leur image en jeu (src/assets/tiles/totems/totem-<type>.png) et, si elle existe, leur
// illustration de carte (src/assets/ui/totems/carte-<type>.webp, docs/prompts-totems.md), qui la remplace ici.
const SPRITES = import.meta.glob('../assets/tiles/totems/totem-*.png', { eager: true, query: '?url', import: 'default' });
const CARDS = import.meta.glob('../assets/ui/totems/carte-*.{webp,png}', { eager: true, query: '?url', import: 'default' });
const cardUrl = (t) => CARDS[`../assets/ui/totems/carte-${t}.webp`] ?? CARDS[`../assets/ui/totems/carte-${t}.png`];

/** Bonus de chaque totem, en grand sur sa carte : icône de statistique, valeur, et ce qu'il fait. */
const BONUS = {
  feu: { stat: 'att', value: '+1 ATT', text: 'un dé d\'attaque de plus' },
  eau: { stat: 'sort', value: '+1 SORT', text: 'un dé d\'attaque magique de plus' },
  foudre: { stat: 'att', value: '+1 DÉG', text: 'par coup critique' },
  terre: { stat: 'def', value: '+1 DEF', text: 'un dé de défense de plus' },
};

/**
 * Planté totémique (Kaliana) : fenêtre de choix du totem, qu'on ne ferme qu'en choisissant ou en annulant le sort
 * (bouton Annuler ou Échap) : un clic à côté ne fait rien. `disabled(variante)` : raison d'indisponibilité, ou null.
 */
export default function TotemPicker({ def, onPick, onCancel, disabled = () => null }) {
  // Touches 1 à 4 : le totem correspondant (avant les raccourcis de la barre d'action, qui ne doivent pas s'y ajouter).
  useEffect(() => {
    const onKey = (e) => {
      const i = Number(e.key) - 1;
      if (!(i >= 0 && i < def.variants.length)) return;
      e.preventDefault(); e.stopImmediatePropagation();
      if (!disabled(def.variants[i])) onPick(i);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [def, onPick, disabled]);
  return (
    <div className="modal-back tk-back" role="dialog" aria-modal="true" aria-label={`${def.comp.nom} : choisissez un totem`}>
      <div className="tk-box">
        <h2>{def.comp.nom}</h2>
        <p className="tk-sub">Choisissez le totem à planter. Ses alliés à <b>2 cases</b> ou moins (Kaliana comprise) gagnent son bonus.</p>
        <div className="tk-cards">
          {def.variants.map((v, i) => {
            const why = disabled(v);
            const b = BONUS[v.totem] ?? { value: v.label, text: v.detail };
            const card = cardUrl(v.totem), sprite = SPRITES[`../assets/tiles/totems/totem-${v.totem}.png`];
            return (
              <button key={v.totem ?? i} type="button" className={`tk-card t-${v.totem} ${card ? 'has-card' : ''}`} disabled={!!why}
                onClick={() => onPick(i)} title={why ?? v.detail}>
                <span className="tk-key">{i + 1}</span>
                <span className="tk-art">
                  {card ? <img className="tk-illu" src={card} alt="" draggable={false} />
                    : sprite && <img className="tk-sprite" src={sprite} alt="" draggable={false} />}
                </span>
                <b className="tk-name">{v.label}</b>
                <span className="tk-bonus">{b.stat && <StatIcon stat={b.stat} size={22} />}{b.value}</span>
                <small className="tk-text">{b.text}</small>
                {why && <span className="tk-why">{why}</span>}
              </button>
            );
          })}
        </div>
        <button type="button" className="tk-cancel" onClick={onCancel}>✕ Annuler le sort <kbd>Échap</kbd></button>
      </div>
    </div>
  );
}
