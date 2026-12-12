import { useEffect } from 'react';
import { getHero } from '../engine/game';
import { TEAM_LABEL } from '../ui/constants';
import duneSheet from '../assets/fx/dune.png';
import pitSheet from '../assets/fx/fosse.png';
import coralSheet from '../assets/fx/corail.png';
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
 * Fiche d'un obstacle posé par un héros (dune de Séí, totem de Kaliana, fosse d'Oktav) : son image, ses PV (1 / 1 ; la
 * fosse n'en a pas, elle est indestructible), qui l'a posé et ce qu'il fait. S'ouvre d'un clic sur sa case, pour que
 * l'adversaire sache ce qu'il a devant lui.
 */
export default function ObstacleCard({ game, obstacle: o, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const owner = o.owner ? getHero(game, o.owner) : null;
  const totem = o.totem, coral = !!o.coral, pit = !!o.pit && !coral;
  const armed = coral && o.born < game.tdj;
  const name = totem ? `Totem de ${totem}` : coral ? 'Corail' : pit ? 'Fosse' : 'Dune';
  const by = owner ? `${totem || coral ? 'Planté' : pit ? 'Creusée' : 'Dressée'} par ${owner.nom}` : null;
  const img = totem ? TOTEM_URLS[`../assets/tiles/totems/totem-${totem}.png`] : null;
  return (
    <div className="modal-back oc-back" onClick={onClose}>
      <div className={`oc-card team-${o.team}`} onClick={(e) => e.stopPropagation()} role="dialog" aria-label={name}>
        <button className="oc-close" onClick={onClose} aria-label="Fermer">×</button>
        <div className="oc-art">
          {totem
            ? img && <img src={img} alt="" draggable={false} />
            : coral ? <div className={`oc-coral ${armed ? 'armed' : ''}`} style={{ backgroundImage: `url("${coralSheet}")` }} />
            : <div className={pit ? 'oc-pit' : 'oc-dune'} style={{ backgroundImage: `url("${pit ? pitSheet : duneSheet}")` }} />}
        </div>
        <h3>{name}</h3>
        <p className="oc-by">{by}{by && ' · '}<span className={`oc-team team-${o.team}`}>{TEAM_LABEL[o.team]}</span></p>
        {coral && (
          <>
            <span className="oc-solid">{armed ? 'Armé : il éclate si un ennemi s\'approche' : 'Inerte jusqu\'au prochain tour de jeu'}</span>
            <ul className="oc-desc">
              <li>Bloque le passage, mais <b>pas la vue</b> ; on peut le <b>survoler</b>.</li>
              <li><b>{owner?.nom ?? 'Toa'} et ses alliés</b> le traversent à pied, sans s'y arrêter ; les ennemis non.</li>
              <li>Il reste <b>2 tours de jeu</b>. Au second, il <b>éclate</b> dès qu'un ennemi est sur une case voisine : <b>−1 PV</b> à chaque ennemi voisin, <b>+1 PV</b> à chaque allié voisin.</li>
              <li><b>5 coraux</b> en jeu au plus : au-delà, les plus anciens tombent.</li>
            </ul>
          </>
        )}
        {coral ? null : pit ? <span className="oc-solid">Indestructible</span> : (
          <span className="vbars oc-bars">
            <span className="vbar pv" role="meter" aria-label="Points de vie" aria-valuenow={1} aria-valuemin={0} aria-valuemax={1}>
              <i style={{ width: '100%' }} />
              <b>1<small>/1</small> <em>PV</em></b>
            </span>
          </span>
        )}
        {pit ? (
          <ul className="oc-desc">
            <li>Bloque le passage, mais <b>pas la vue</b> ; on peut la <b>survoler</b>.</li>
            <li><b>Oktav et ses alliés</b> la traversent à pied, sans s'y arrêter ; les ennemis non.</li>
            <li><b>Mise en terre</b> : un ennemi voisin d'une fosse peut y être précipité (<b>−4 PV</b> et <b>immobilisation</b>) ; la fosse est alors comblée.</li>
            <li><b>5 fosses</b> en jeu au plus : au-delà, les plus anciennes se comblent.</li>
          </ul>
        ) : (
          <ul className="oc-desc">
            {totem && <li>Ses alliés à <b>2 cases</b> ou moins gagnent <b>{TOTEM_EFFECT[totem]}</b>.</li>}
            <li>Bloque le passage, mais <b>pas la vue</b>.</li>
            <li>Une attaque adverse réussie (<b>un dé à 4+</b>) {totem ? 'l\'abat' : 'la détruit'}.</li>
            {!totem && <li>Une <b>Tempête de sable</b> de Séí la fait exploser : <b>−1 PV par dune</b> à chaque ennemi pris dans la tempête.</li>}
          </ul>
        )}
      </div>
    </div>
  );
}
