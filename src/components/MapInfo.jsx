import { useEffect, useMemo } from 'react';
import { SEASONS } from '../engine/core.js';
import { arenaInfo } from '../ui/arenaInfo';
import { FACTIONS_INFO } from '../data/factionsInfo';
import SeasonIcon from './SeasonIcon';
import {
  plateauUrl, talentFrames, tileUrl, seasonalTile, portalArt, bannerArtUrl, orbCellUrl, iconUrl, factionBgUrl, arenaIconUrl, hasArenaArt,
} from './sprites';
import { arenaTheme } from '../ui/arenaThemes';
import { AugureScroll } from './AugureScroll';
import { OMENS } from '../engine/game';
import './mapinfo.css';

const seasonAt = (map, tdj) => (map.seasons && tdj > 0 ? SEASONS[(tdj - 1) % SEASONS.length] : null);
const factionKey = (nom) => Object.keys(FACTIONS_INFO).find((k) => FACTIONS_INFO[k].nom === nom);

/**
 * Bouton de la carte, en haut à gauche : le nom du lieu et, sur la Clairière, la saison du tour avec son effet.
 * Un clic ouvre la fiche de l'arène (MapInfoModal).
 */
export function MapBadge({ map, tdj, onOpen, children = null }) {
  const season = seasonAt(map, tdj);
  const fac = FACTIONS_INFO[factionKey(map.faction)];
  return (
    <button type="button" className="map-badge" onClick={onOpen} title="Fiche de l'arène : le lieu, ses particularités, ses bonus et malus">
      <span className="mb-ico" aria-hidden="true">{arenaIconUrl(map) ? <img src={arenaIconUrl(map)} alt="" /> : (fac?.icon ?? '🗺')}</span>
      <span className="mb-text">
        <small>Arène</small>
        <b>{map.nom}</b>
      </span>
      {children}
      {season && (
        <span className={`mb-season ${season.bonus ? 'bonus' : 'malus'}`}>
          <SeasonIcon season={season.id} size={20} />
          <span><b>{season.nom}</b><small>{season.effet}</small></span>
        </span>
      )}
    </button>
  );
}

/** Fiche de l'arène : le lieu, sa taille, et toutes ses particularités (bonus en vert, malus en rouge). */
/** Les particularités d'une arène en cartes (bandeau, illustration, texte) : la fiche en jeu et l'écran « Prêts au combat ? ». */
export function MapRules({ map, info, media = null }) {
  return (
    <ul className="mi-rules">
      {info.rules.map((r, i) => (
        <li key={i} className={`k-${r.kind}`}>
          {/* Comme une compétence : un bandeau (titre, bonus / malus), puis l'illustration et le texte. */}
          <b className="mi-band">{r.title}{r.kind !== 'regle' && <em>{r.kind === 'bonus' ? 'Bonus' : 'Malus'}</em>}</b>
          <div className="mi-body">
            <RuleArt map={map} rule={r} season={info.seasons?.find((se) => se.current)?.id} glyph={r.glyph} />
            <span>
              <small>{r.text}</small>
              {r.points && <ul className="mi-points">{r.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>}
            </span>
          </div>
          {media?.(r)}
        </li>
      ))}
    </ul>
  );
}

export function MapInfoModal({ map, tdj, augure = null, onClose }) {
  const info = useMemo(() => arenaInfo(map, tdj), [map, tdj]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  const fac = FACTIONS_INFO[factionKey(map.faction)];
  const frame = talentFrames({ faction: map.faction }).losange;
  return (
    <div className="jl-back" onClick={onClose}>
      <div className="map-info" role="dialog" aria-modal="true" aria-labelledby="mi-title" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="sheet-close" onClick={onClose} aria-label="Fermer">✕</button>
        <MapBanner map={map} seasons={info.seasons}>
          <span className={`mi-ico ${hasArenaArt(map) ? 'art' : ''}`} aria-hidden="true">{arenaIconUrl(map) ? <img src={arenaIconUrl(map)} alt="" /> : (fac?.icon ?? '🗺')}</span>
          <div>
            <h2 id="mi-title">{info.nom}</h2>
            <small>Arène de la faction {info.faction} · {info.size} cases</small>
          </div>
        </MapBanner>
        {info.place && <p className="mi-place">{info.place}</p>}
        {augure && (
          <section className="mi-augure">
            <h3>Rouleau des augures</h3>
            <AugureScroll augure={augure} tdj={tdj} inline />
            <ol className="mi-augure-how">
              <li><b>Activez un pylône</b> : un héros juste à côté d'une pierre levée, d'un <b>mât à l'aigle</b> ou de l'œuf du Grand nid le clique. C'est gratuit.</li>
              <li><b>Tirez ou poussez l'augure</b> d'un cran : un bonus vers votre camp, un malus vers l'adversaire. Plus il s'éloigne du centre, plus le présage est fort (cran 1 à 3).</li>
              <li><b>Le présage frappe</b> au début du tour suivant le camp où plane l'augure, puis l'augure revient au centre et un nouveau présage est à disputer. Chaque pylône sert une fois par tour. L'augure s'éveille au tour 2 : le premier présage frappe au début du tour 3.</li>
            </ol>
          </section>
        )}
        {info.seasons && (
          <section className="mi-seasons" style={frame ? { '--frame-losange': `url("${frame}")` } : undefined}>
            <h3>Une saison par tour <small>· le même effet pour les deux camps, puis le cycle reprend</small></h3>
            <ol className="mi-cycle">
              {info.seasons.map((se) => (
                <li key={se.id} className={`${se.bonus ? 'bonus' : 'malus'} ${se.current ? 'current' : ''}`}>
                  <span className="ms-gem"><SeasonIcon season={se.id} size={46} /></span>
                  <b>{se.nom}</b>
                  <em>{se.current ? 'Ce tour' : se.bonus ? 'Bonus' : 'Malus'}</em>
                  <span className="ms-effect">{se.effet}</span>
                </li>
              ))}
            </ol>
          </section>
        )}
        <h3>Particularités</h3>
        <MapRules map={map} info={info} />
      </div>
    </div>
  );
}

/**
 * Bandeau illustré de la fiche : le plateau peint de l'arène. Sur la Clairière, l'image est découpée en quatre bandes
 * obliques, une par saison (printemps → hiver, de gauche à droite), chacune tirée de son plateau peint.
 */
export function MapBanner({ map, seasons, children }) {
  const layers = seasons
    ? seasons.map((se, i) => ({ id: se.id, nom: se.nom, url: plateauUrl(map.id, se.id === 'printemps' ? null : se.id), i, n: seasons.length }))
    : [{ id: 'base', url: plateauUrl(map.id), i: 0, n: 1 }];
  if (!layers[0].url) return <header className="mi-head">{children}</header>;
  const SKEW = 6; // décalage des coupes, en % de la largeur, entre le haut et le bas du bandeau
  const band = ({ i, n }) => {
    if (n === 1) return undefined;
    const x0 = (i / n) * 100, x1 = ((i + 1) / n) * 100;
    const l0 = i === 0 ? -10 : x0, l1 = i === n - 1 ? 110 : x1;
    return `polygon(${l0 + SKEW}% 0, ${l1 + SKEW}% 0, ${l1 - SKEW}% 100%, ${l0 - SKEW}% 100%)`;
  };
  return (
    <header className={`mi-banner ${seasons ? 'seasons' : ''}`}>
      {layers.map((l) => (
        <div key={l.id} className="mib-layer" style={{ backgroundImage: `url("${l.url}")`, clipPath: band(l) }}>
          {l.nom && <span className="mib-label" style={{ left: `${((l.i + 0.5) / l.n) * 100 + SKEW * 0.6}%` }}>{l.nom}</span>}
        </div>
      ))}
      {seasons && (
        <svg className="mib-cuts" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {layers.slice(1).map((l) => {
            const x = (l.i / l.n) * 100;
            return <line key={l.id} x1={x + SKEW} y1="0" x2={x - SKEW} y2="100" />;
          })}
        </svg>
      )}
      {children && <div className="mib-title">{children}</div>}
    </header>
  );
}

/**
 * Vignette d'une particularité : l'image du jeu sur le décor de la faction (portail animé, bannière, socle d'orbe et
 * son orbe qui flotte, pics, décor bas), à la saison du tour s'il y a lieu. Sinon, son symbole.
 */
export function RuleArt({ map, rule, season, glyph }) {
  const bg = factionBgUrl({ faction: map.faction });
  const style = bg ? { '--mi-bg': `url("${bg}")` } : undefined;
  let art = null, full = false;
  if (rule.key === 'portals') {
    const p = portalArt(map.id, season);
    if (p) {
      art = (
        <span className="mia-portal" style={{
          backgroundImage: `url("${p.url}")`, backgroundSize: `${p.frames * 100}% 200%`, aspectRatio: `${p.w} / ${p.h}`,
          '--end': `${(p.frames / (p.frames - 1)) * 100}%`, '--steps': p.frames,
        }} />
      );
    }
  } else if (rule.key === 'bases') {
    const url = bannerArtUrl(map.id, map.faction);
    if (url) art = <img className="mia-img" src={url} alt="" />;
  } else if (rule.key === 'orbs') {
    const cell = orbCellUrl(map.id), orb = iconUrl('ui/orbe');
    if (cell) {
      art = (
        <span className="mia-orb">
          <span className="mia-orb-cell" style={{ backgroundImage: `url("${cell}")` }} />
          {orb && <img className="mia-orb-ball" src={orb} alt="" />}
        </span>
      );
    }
  } else if (rule.key === 'gate') {
    const url = tileUrl(map.id, 'pics');
    if (url) art = <img className="mia-img low" src={url} alt="" />;
  } else if (rule.iconKey && iconUrl(rule.iconKey)) {
    // Événement d'arène (bison, mains, vague, souffle) : son icône.
    // Événement d'arène (bison, mains, vague, souffle) : son icône occupe toute la case, sans décor derrière.
    art = <img className="mia-img" src={iconUrl(rule.iconKey)} alt="" />;
    full = true;
  } else if (rule.tile && tileUrl(map.id, rule.tile)) {
    // Événement peint pour son annonce (Coulée de miel, Éclosion) : sa peinture, sur toute la case.
    art = <img className="mia-img" src={tileUrl(map.id, rule.tile)} alt="" />;
    full = true;
  } else if (rule.key === 'murs') {
    // Barrières et colonnes (Marécage) : une des colonnades en L.
    const url = tileUrl(map.id, 'colonnade-haut');
    if (url) art = <img className="mia-img" src={url} alt="" />;
  } else if ((rule.key === 'migration' || rule.key === 'meteors') && hasArenaArt(map)) {
    // Événement sans icône à lui : l'illustration de son annonce, sur toute la case.
    art = <img className="mia-img" src={arenaIconUrl(map)} alt="" />;
    full = true;
  } else if (rule.key === 'low' || rule.key === 'high') {
    const theme = arenaTheme(map, season);
    const url = (rule.lowKinds ?? rule.highKinds ?? []).map((k) => theme.obstacles[k]?.tile).filter(Boolean)
      .map((t) => tileUrl(map.id, seasonalTile(map.id, t, season))).find(Boolean);
    if (url) art = <img className={`mia-img ${rule.key === 'low' ? 'low' : ''}`} src={url} alt="" />;
  }
  return (
    <span className={`mi-art ${art ? '' : 'glyph'} ${full ? 'full' : ''}`} style={full ? undefined : style} aria-hidden="true">
      {art ?? <span className="mia-glyph">{glyph}</span>}
    </span>
  );
}
