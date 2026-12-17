/**
 * Hangar à vapeur : ouvrir une caisse de matériel (héros actif au contact, 1 PE, une fois par tour), puis le
 * contenu révélé. Même fenêtre que le choix d'un pylône des augures (augure.css).
 */
import { useEffect } from 'react';
import { FAMILLE } from '../engine/game';
import { iconUrl, tileUrl } from './sprites';
import './augure.css';
import './crate.css';

const useKeys = (onYes, onNo) => useEffect(() => {
  const onKey = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onNo(); }
    if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); onYes(); }
  };
  window.addEventListener('keydown', onKey, true);
  return () => window.removeEventListener('keydown', onKey, true);
}, [onYes, onNo]);

export function CrateOpenModal({ hero, cost, onOpen, onClose }) {
  useKeys(onOpen, onClose);
  const art = iconUrl('hangar/caisse');
  return (
    <div className="agp-panel bonus" role="dialog" aria-label="Ouvrir la caisse">
      <button type="button" className="sheet-close" onClick={onClose} aria-label="Annuler">✕</button>
      <div className="agp-head">
        {art && <img className="crate-ico" src={art} alt="" />}
        <div className="agp-info">
          <span className="agp-kicker">Caisse de matériel · {cost} PE</span>
          <h3>Ouvrir la caisse</h3>
          <p>
            {hero?.nom} force le couvercle : il en tire un objet au hasard, un bonus, une arme ou une zone, à usage unique.
            {' '}<b>Une caisse par tour de jeu, un objet porté à la fois.</b>
          </p>
        </div>
      </div>
      <div className="agp-choices">
        <button type="button" className="agp-btn team-A" onClick={onOpen}>
          <span className="agp-txt"><b>Ouvrir</b><small>{cost} PE</small></span>
        </button>
        <button type="button" className="agp-btn team-B" onClick={onClose}>
          <span className="agp-txt"><b>Laisser la caisse</b><small>Rien ne se passe</small></span>
        </button>
      </div>
    </div>
  );
}

/** Le contenu de la caisse : l'objet, sa famille et son effet ; il se joue ensuite comme une compétence gratuite. */
export function CrateRevealModal({ hero, item, onClose }) {
  useKeys(onClose, onClose);
  const bg = tileUrl('hangar', 'caisse-revelation'), ico = iconUrl(`hangar/${item.id}`);
  return (
    <div className="crate-reveal" role="dialog" aria-label={`Caisse ouverte : ${item.nom}`} onClick={onClose}>
      <div className="crate-card" style={bg ? { backgroundImage: `url(${bg})` } : undefined}>
        <span className="crate-rays" aria-hidden="true" />
        {ico ? <img className="crate-item" src={ico} alt="" /> : <span className="crate-item crate-glyph">⚙</span>}
        <small className={`crate-fam fam-${item.famille}`}>{FAMILLE[item.famille]}</small>
        {/* Le texte sur un cartouche sombre : l'illustration de la caisse est trop claire pour le porter. */}
        <div className="crate-text">
          <h3>{item.nom}</h3>
          <p>{item.effet}</p>
          <p className="crate-hint">{hero?.nom} le porte : il apparaît parmi ses compétences, gratuit, à jouer une seule fois.</p>
        </div>
        <button type="button" className="btn primary" onClick={onClose}>Compris</button>
      </div>
    </div>
  );
}
