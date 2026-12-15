import { useEffect } from 'react';
import { getHero, spikeTurnsLeft, CRATE_NAME } from '../engine/game';
import { TEAM_LABEL } from '../ui/constants';
import duneSheet from '../assets/fx/dune.png';
import pitSheet from '../assets/fx/fosse.png';
import coralSheet from '../assets/fx/corail.png';
import './obstaclecard.css';

const TOTEM_URLS = import.meta.glob('../assets/tiles/totems/totem-*.png', { eager: true, query: '?url', import: 'default' });
/** Les trois caisses peintes de Zefyn (la caisse de munitions est la première, `caisse-larguee`). */
const CRATE_URLS = import.meta.glob('../assets/tiles/gnome/caisse-{larguee,melee,tir}.png', { eager: true, query: '?url', import: 'default' });
/** Les trois stalagmites peintes d'Ymir, alternées d'une case à l'autre comme sur le plateau. */
const SPIKE_URLS = import.meta.glob('../assets/fx/devian/stalagmite-*.png', { eager: true, query: '?url', import: 'default' });
const CRATE_FILE = { melee: 'caisse-melee', tir: 'caisse-tir', degats: 'caisse-larguee' };

/** Effet de chaque totem de Kaliana, sur ses alliés à 2 cases ou moins. */
const CRATE_EFFECT = { melee: '+1 dé au corps à corps', tir: '+1 dé au tir', degats: '+1 dégât si l\'attaque passe' };
const TOTEM_EFFECT = {
  feu: '+1 ATT',
  eau: '+1 SORT',
  foudre: '+1 dégât par critique',
  terre: '+1 DEF',
};

/** Pictogrammes des fiches d'obstacle (traits simples, à la couleur du ton de la ligne). */
const FACT_ICONS = {
  pass: <><circle cx="12" cy="12" r="8.5" /><path d="M6 18 18 6" /></>,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z" /><circle cx="12" cy="12" r="2.800" /></>,
  time: <><path d="M7 3.500h10M7 20.500h10M8 3.500c0 5 8 5.500 8 8.500s-8 3.500-8 8.500M16 3.500c0 5-8 5.500-8 8.500s8 3.500 8 8.500" /></>,
  burst: <><path d="m12 2.500 2 5.500 5.500-2-2 5.500 4 2.500-5 2 1 5.500-5.500-3-5.500 3 1-5.500-5-2 4-2.500-2-5.500L10 8z" /></>,
  stack: <><path d="m12 4 9 4.500-9 4.500-9-4.500z" /><path d="m3 13 9 4.500 9-4.500M3 16.500 12 21l9-4.500" /></>,
  die: <><rect x="4" y="4" width="16" height="16" rx="3" /><circle cx="8.500" cy="8.500" r="1" /><circle cx="15.500" cy="8.500" r="1" /><circle cx="8.500" cy="15.500" r="1" /><circle cx="15.500" cy="15.500" r="1" /></>,
  aura: <><circle cx="12" cy="12" r="2.500" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="9.500" strokeDasharray="2.500 3" /></>,
};
function Fact({ icon, tone = 'info', title, text }) {
  return (
    <li className={`oc-fact ${tone}`}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{FACT_ICONS[icon]}</svg>
      <span><b>{title}</b><small>{text}</small></span>
    </li>
  );
}

/**
 * Fiche d'un obstacle posé par un héros (dune de Séí, totem de Kaliana, corail de Toa, fosse d'Oktav) : son image, ses
 * PV (1 / 1 ; la fosse n'en a pas, elle est indestructible), qui l'a posé et ce qu'il fait. S'ouvre d'un clic sur sa case, pour que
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
  const spike = o.kind === 'stalagmite', crate = !!o.crate;
  const name = totem ? `Totem de ${totem}` : coral ? 'Corail' : pit ? 'Fosse' : spike ? 'Stalagmite' : crate ? CRATE_NAME[o.crate] ?? 'Caisse' : 'Dune';
  const by = owner ? `${totem || coral ? 'Planté' : pit ? 'Creusée' : crate ? 'Larguée' : 'Dressée'} par ${owner.nom}` : null;
  const img = totem ? TOTEM_URLS[`../assets/tiles/totems/totem-${totem}.png`]
    : crate ? CRATE_URLS[`../assets/tiles/gnome/${CRATE_FILE[o.crate] ?? 'caisse-larguee'}.png`]
    : spike ? Object.keys(SPIKE_URLS).sort().map((k) => SPIKE_URLS[k])[(o.x + 2 * o.y) % Math.max(1, Object.keys(SPIKE_URLS).length)] : null;
  const left = spike ? spikeTurnsLeft(game, o) : 0;
  return (
    <div className="modal-back oc-back" onClick={onClose}>
      <div className={`oc-card team-${o.team}`} onClick={(e) => e.stopPropagation()} role="dialog" aria-label={name}>
        <button className="oc-close" onClick={onClose} aria-label="Fermer">×</button>
        <div className="oc-art">
          {totem || crate || spike
            ? img && <img src={img} alt="" draggable={false} />
            : coral ? <div className={`oc-coral ${armed ? 'armed' : ''}`} style={{ backgroundImage: `url("${coralSheet}")` }} />
            : <div className={pit ? 'oc-pit' : 'oc-dune'} style={{ backgroundImage: `url("${pit ? pitSheet : duneSheet}")` }} />}
        </div>
        <h3>{name}</h3>
        <p className="oc-by">{by}{by && ' · '}<span className={`oc-team team-${o.team}`}>{TEAM_LABEL[o.team]}</span></p>
        {coral && <span className="oc-solid">{armed ? 'Armé : éclate si un ennemi s\'approche' : 'Inerte jusqu\'au prochain tour'}</span>}
        {pit && <span className="oc-solid">Indestructible</span>}
        {spike && <span className="oc-solid">{left > 1 ? `Fond dans ${left} tours de jeu` : 'Fond à la fin de ce tour de jeu'}</span>}
        {!pit && (
          <span className="vbars oc-bars">
            <span className="vbar pv" role="meter" aria-label="Points de vie" aria-valuenow={1} aria-valuemin={0} aria-valuemax={1}>
              <i style={{ width: '100%' }} />
              <b>1<small>/1</small> <em>PV</em></b>
            </span>
          </span>
        )}
        {/* L'essentiel en pictogrammes : un mot fort et une précision courte par ligne, plutôt que des phrases. */}
        <ul className="oc-facts">
          {totem && <Fact icon="aura" tone="good" title={TOTEM_EFFECT[totem]} text="alliés à 2 cases ou moins" />}
          <Fact icon="pass" tone="bad" title="Passage bloqué"
            text={coral || pit ? `sauf ${owner?.nom ?? (coral ? 'Toa' : 'Oktav')} et ses alliés` : spike ? `sauf ${owner?.nom ?? 'Ymir'}` : 'pour tout le monde'} />
          <Fact icon="eye" tone="good" title="Vue libre" text={coral || pit ? 'on tire et on vole par-dessus' : 'on tire par-dessus'} />
          {crate && <Fact icon="aura" tone="good" title={CRATE_EFFECT[o.crate]} text="alliés à 2 cases ou moins d'elle" />}
          {crate && <Fact icon="burst" tone="bad" title="Explose si on la brise" text={<><b className="bad">−1 PV</b> à tout héros sur les 8 cases autour</>} />}
          {crate && <Fact icon="time" title="Reste jusqu'à ce qu'on la brise" text={`ou que ${owner?.nom ?? 'Zefyn'} la fasse sauter`} />}
          {coral && <Fact icon="time" title="2 tours de jeu" text="inerte, puis armé" />}
          {spike && <Fact icon="time" title="2 tours de jeu" text={left > 1 ? 'celui de la pose et le suivant, puis elle fond' : 'dernier tour : elle fond à la fin du tour'} />}
          {spike && <Fact icon="aura" tone="good" title="Muraille" text={`au contact d'${owner?.nom ?? 'Ymir'} : tirs et magie qui le visent à la moitié de leurs dés`} />}
          {coral && <Fact icon="burst" tone="bad" title="Éclate près d'un ennemi" text={<><b className="bad">−1 PV</b> ennemis voisins · <b className="good">+1 PV</b> alliés voisins</>} />}
          {pit && <Fact icon="burst" tone="bad" title="Mise en terre" text={<>ennemi voisin précipité : <b className="bad">−4 PV</b>, immobilisé ; la fosse se comble</>} />}
          {(coral || pit) && <Fact icon="stack" title="5 en jeu au plus" text={coral ? 'les plus anciens tombent' : 'les plus anciennes se comblent'} />}
          {!pit && <Fact icon="die" tone="bad" title="1 PV : détruit sur 4+" text={crate ? 'attaque adverse au corps à corps, ou dégâts de zone' : 'attaque adverse réussie ou dégâts de zone'} />}
          {!coral && !pit && !totem && !spike && !crate && <Fact icon="burst" tone="bad" title="Tempête de sable" text={<>Séí la fait exploser : <b className="bad">−1 PV</b> par dune</>} />}
        </ul>
      </div>
    </div>
  );
}
