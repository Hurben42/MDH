import { useEffect } from 'react';
import { getHero } from '../engine/game';
import { TEAM_LABEL } from '../ui/constants';
import duneSheet from '../assets/fx/dune.png';
import './obstaclecard.css';

const TOTEM_URLS = import.meta.glob('../assets/tiles/totems/totem-*.png', { eager: true, query: '?url', import: 'default' });

/** Effet de chaque totem de Kaliana, sur ses alliés à 2 cases ou moins. */
const TOTEM_EFFECT = {
  feu: '+1 ATT',
  eau: '+1 SORT',
  foudre: '+1 dégât par critique',
  terre: '+1 DEF',
};

/**
 * Fiche d'un obstacle destructible posé par un héros (dune de Séí, totem de Kaliana) : son image, ses PV (1 / 1), qui
 * l'a posé et ce qu'il fait. S'ouvre d'un clic sur sa case, pour que l'adversaire sache ce qu'il a devant lui.
 */
export default function ObstacleCard({ game, obstacle: o, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const owner = o.owner ? getHero(game, o.owner) : null;
  const totem = o.totem;
  const name = totem ? `Totem de ${totem}` : 'Dune';
  const by = owner ? `${totem ? 'Planté' : 'Dressée'} par ${owner.nom}` : null;
  const img = totem ? TOTEM_URLS[`../assets/tiles/totems/totem-${totem}.png`] : null;
  return (
    <div className="modal-back oc-back" onClick={onClose}>
      <div className={`oc-card team-${o.team}`} onClick={(e) => e.stopPropagation()} role="dialog" aria-label={name}>
        <button className="oc-close" onClick={onClose} aria-label="Fermer">×</button>
        <div className="oc-art">
          {totem
            ? img && <img src={img} alt="" draggable={false} />
            : <div className="oc-dune" style={{ backgroundImage: `url("${duneSheet}")` }} />}
        </div>
        <h3>{name}</h3>
        <p className="oc-by">{by}{by && ' · '}<span className={`oc-team team-${o.team}`}>{TEAM_LABEL[o.team]}</span></p>
        <span className="vbars oc-bars">
          <span className="vbar pv" role="meter" aria-label="Points de vie" aria-valuenow={1} aria-valuemin={0} aria-valuemax={1}>
            <i style={{ width: '100%' }} />
            <b>1<small>/1</small> <em>PV</em></b>
          </span>
        </span>
        <ul className="oc-desc">
          {totem && <li>Ses alliés à <b>2 cases</b> ou moins gagnent <b>{TOTEM_EFFECT[totem]}</b>.</li>}
          <li>Bloque le passage, mais <b>pas la vue</b>.</li>
          <li>Une attaque adverse réussie (<b>un dé à 4+</b>) {totem ? 'l\'abat' : 'la détruit'}.</li>
          {!totem && <li>Une <b>Tempête de sable</b> de Séí la fait exploser : <b>−1 PV par dune</b> à chaque ennemi pris dans la tempête.</li>}
        </ul>
      </div>
    </div>
  );
}
