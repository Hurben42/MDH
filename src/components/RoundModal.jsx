/**
 * Fenêtre de début de tour de jeu : « Tour de jeu N », bilan du tour précédent par équipe,
 * et statistiques détaillées par héros (tour précédent ou toute la partie).
 *
 * Elle se ferme seule au bout de AUTO_CLOSE_MS. Si le joueur ouvre les statistiques détaillées, un nouveau décompte
 * de DETAILS_SECONDS repart, affiché en secondes ; « OK » ou la croix la ferment plus tôt. Le chrono du tour, lui,
 * ne tourne pas tant que la fenêtre est ouverte (Arena).
 */
import { useEffect, useState } from 'react';
import { LAST_TDJ, roundSummary } from '../engine/game';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { TEAM_LABEL } from '../ui/constants';
import { factionBgUrl, factionEmblemUrl, heroImageUrl } from './sprites';
import StatIcon from './StatIcon';
import './round.css';
import GameIcon from './GameIcon';
import ScoreBoard from './ScoreBoard';

const AUTO_CLOSE_MS = 7000;
/** Temps laissé pour lire les statistiques détaillées. */
const DETAILS_SECONDS = 20;

/** Colonnes du tableau : clé du compteur, en-tête (icône), libellé complet. */
const COLUMNS = [
  ['dealt', <StatIcon stat="att" size={18} />, 'Dégâts infligés (PV retirés aux ennemis)'],
  ['taken', <StatIcon stat="pv" size={18} />, 'Dégâts subis (PV perdus)'],
  ['healed', <GameIcon name="ui/soin" size={18} fallback="✚" />, 'Soins prodigués (PV rendus)'],
  ['kills', <GameIcon name="ui/ko" size={18} fallback="☠" />, 'Ennemis mis hors de combat'],
  ['pe', <StatIcon stat="pe" size={18} />, 'PE dépensés'],
  ['skills', <StatIcon stat="sort" size={18} />, 'Compétences lancées'],
  ['xp', <StatIcon stat="xp" size={18} />, 'Expérience gagnée'],
];

export function Emblem({ faction, size = 34 }) {
  const url = factionEmblemUrl(faction);
  return url ? <img className="rm-emblem" src={url} alt="" style={{ width: size, height: size }} /> : null;
}

/** Bilan court d'une équipe (toujours visible). */
function TeamRecap({ team, faction, totals }) {
  const bg = factionBgUrl({ faction });
  return (
    <div className={`rm-recap team-${team} ${bg ? 'has-bg' : ''}`} style={bg ? { '--faction-bg': `url("${bg}")` } : undefined}>
      <Emblem faction={faction} size={42} />
      <div>
        <b>{TEAM_LABEL[team]} · {FACTIONS_INFO[faction]?.nom ?? faction}</b>
        <span>
          <em>{totals.dealt}</em> dégâts · <em>{totals.kills}</em> K.O. · <em>{totals.healed}</em> soins · <em>{totals.pe}</em> PE
        </span>
      </div>
    </div>
  );
}

/** Héros du tour (ou de la partie) : portrait en pied qui dépasse du cadre, sur le décor de sa faction, et ses chiffres. */
export function BestHero({ hero, stats, ribbon = '★ Héros du tour ★', children }) {
  const bg = factionBgUrl(hero);
  const url = heroImageUrl(hero);
  const chips = [
    ['att', stats.dealt, 'dégâts'],
    ['kills', stats.kills, 'K.O.'],
    ['heal', stats.healed, 'soins'],
    ['xp', stats.xp, 'XP'],
  ].filter(([, n]) => n > 0);
  return (
    <div className={`rm-mvp team-${hero.team} ${bg ? 'has-bg' : ''}`} style={bg ? { '--faction-bg': `url("${bg}")` } : undefined}>
      {url && <img className="rm-mvp-art" src={url} alt="" draggable={false} />}
      <div className="rm-mvp-body">
        <span className="rm-mvp-ribbon">{ribbon}</span>
        <b className="rm-mvp-name">{hero.nom}</b>
        <small>{hero.role} · {FACTIONS_INFO[hero.faction]?.nom ?? hero.faction} · {TEAM_LABEL[hero.team]}</small>
        <div className="rm-mvp-stats">
          {chips.map(([k, n, label]) => (
            <span key={k} className={`rm-mvp-chip ${k}`}>
              {k === 'att' && <StatIcon stat="att" size={18} />}
              {k === 'xp' && <StatIcon stat="xp" size={18} />}
              {k === 'kills' && <GameIcon name="ui/ko" size={18} fallback="☠" />}
              {k === 'heal' && <GameIcon name="ui/soin" size={18} fallback="✚" />}
              <b>{n}</b> {label}
            </span>
          ))}
        </div>
        {children}
      </div>
    </div>
  );
}

/** Tableau des statistiques par héros, équipe par équipe (totaux en tête). `summary` : roundSummary(). */
export function StatsTable({ game, summary: shown }) {
  const factionOf = (team) => game.heroes.find((h) => h.team === team)?.faction;
  return (
    <table className="rm-table">
      <thead>
        <tr>
          <th />
          {COLUMNS.map(([k, icon, title]) => <th key={k} title={title}>{icon}</th>)}
        </tr>
      </thead>
      {['A', 'B'].map((team) => (
        <tbody key={team} className={`team-${team}`}>
          <tr className="rm-total">
            <th scope="row"><Emblem faction={factionOf(team)} size={22} />{FACTIONS_INFO[factionOf(team)]?.nom ?? factionOf(team)}</th>
            {COLUMNS.map(([k]) => <td key={k}>{shown.teams[team][k]}</td>)}
          </tr>
          {shown.heroes.filter(({ hero }) => hero.team === team).map(({ hero, stats }) => (
            <tr key={hero.id} className={hero.alive ? '' : 'ko'}>
              <th scope="row">
                {heroImageUrl(hero) && <img className="rm-face" src={heroImageUrl(hero)} alt="" />}
                {hero.nom}
                {!hero.alive && <span className="rm-ko">K.O.</span>}
              </th>
              {COLUMNS.map(([k]) => (
                <td key={k} className={stats[k] ? '' : 'zero'}
                  title={k === 'dealt' && stats.armor ? `+ ${stats.armor} armure détruite` : undefined}>
                  {stats[k]}{k === 'dealt' && stats.armor > 0 && <small> +{stats.armor}🛡</small>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      ))}
    </table>
  );
}

/** Un champion par camp, tiré au sort une fois (héros vivant, pas un leurre). */
function pickChampions(game) {
  return Object.fromEntries(['A', 'B'].map((team) => {
    const list = game.heroes.filter((h) => h.team === team && h.alive && !h.decoy && !h.minion);
    return [team, list[Math.floor(Math.random() * list.length)] ?? null];
  }));
}

/** Un camp de l'ouverture : décor de la faction et champion en pied qui entre par son côté (aucun texte). */
function EpicSide({ team, hero }) {
  if (!hero) return <div className={`rm-epic-side team-${team}`} />;
  const bg = factionBgUrl(hero);
  const url = heroImageUrl(hero);
  return (
    <div className={`rm-epic-side team-${team}`} style={bg ? { '--faction-bg': `url("${bg}")` } : undefined}>
      <div className="rm-epic-bg" />
      {url && <img className="rm-epic-hero" src={url} alt="" draggable={false} />}
    </div>
  );
}

/** Ouverture du combat (tour de jeu 1) : les deux camps face à face, un champion de chaque côté. */
function EpicOpening({ game, tdj, onClose }) {
  const [champions] = useState(() => pickChampions(game));
  return (
    <div className="rm-back rm-epic-back" onClick={onClose}>
      <div className="rm-epic" role="dialog" aria-modal="true" aria-labelledby="rm-title" onClick={(e) => e.stopPropagation()}>
        <div className="rm-epic-flash" />
        <EpicSide team="A" hero={champions.A} />
        <EpicSide team="B" hero={champions.B} />
        <div className="rm-epic-center">
          <div className="rm-epic-rays" />
          <span className="rm-epic-vs">VS</span>
          <small className="rm-epic-kicker">Que le combat commence !</small>
          <h2 id="rm-title" className="rm-epic-title">Tour de jeu {tdj}</h2>
          <button type="button" className="btn primary rm-ok rm-epic-ok" onClick={onClose} autoFocus>Au combat !</button>
        </div>
        <button type="button" className="sheet-close" onClick={onClose} aria-label="Fermer">✕</button>
        <div className="rm-progress" style={{ '--ms': `${AUTO_CLOSE_MS}ms` }}><i /></div>
      </div>
    </div>
  );
}

export default function RoundModal({ game, tdj, onClose }) {
  const [details, setDetails] = useState(false);
  const [scope, setScope] = useState('round'); // 'round' (tour précédent) | 'game' (toute la partie)
  const prev = tdj > 1 ? tdj - 1 : null;

  // Fermeture automatique ; les statistiques détaillées relancent un décompte plus long, compté en secondes.
  const [left, setLeft] = useState(DETAILS_SECONDS);
  useEffect(() => {
    if (details) return undefined;
    const t = setTimeout(onClose, AUTO_CLOSE_MS);
    return () => clearTimeout(t);
  }, [details, onClose]);
  useEffect(() => {
    if (!details) return undefined;
    const end = Date.now() + DETAILS_SECONDS * 1000;
    const id = setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(s);
      if (s <= 0) { clearInterval(id); onClose(); }
    }, 250);
    return () => clearInterval(id);
  }, [details, onClose]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); onClose(); }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  if (!prev) return <EpicOpening game={game} tdj={tdj} onClose={onClose} />;
  const recap = roundSummary(game, prev);
  const shown = details ? roundSummary(game, scope === 'round' ? prev : null) : null;
  const factionOf = (team) => game.heroes.find((h) => h.team === team)?.faction;
  // Meilleur héros du tour : le plus de dégâts, puis de K.O., puis de soins.
  const best = recap?.heroes
    .filter(({ stats }) => stats.dealt + stats.kills + stats.healed > 0)
    .sort((a, b) => b.stats.dealt - a.stats.dealt || b.stats.kills - a.stats.kills || b.stats.healed - a.stats.healed)[0];

  return (
    <div className="rm-back" onClick={onClose}>
      <div className={`round-modal ${details ? 'with-details' : ''}`} role="dialog" aria-modal="true"
        aria-labelledby="rm-title" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="sheet-close" onClick={onClose} aria-label="Fermer">✕</button>
        <header className="rm-head">
          <small>{prev ? `Fin du tour ${prev}` : 'Que le combat commence !'}</small>
          <h2 id="rm-title">Tour de jeu {tdj}</h2>
          {tdj === LAST_TDJ - 1 && <p className="rm-alert">Avant-dernier tour : décompte des points à la fin du tour {LAST_TDJ}</p>}
          {tdj === LAST_TDJ && <p className="rm-alert last">Dernier tour : les points sont comptés à la fin de ce tour</p>}
        </header>

        {/* Seul le contenu défile (s'il le faut) : l'en-tête et les boutons restent en place. */}
        <div className="rm-scroll">
        {recap && (
          <>
            {/* Le score d'abord (colonne principale) ; le héros du tour à côté, sur toute la hauteur. */}
            <div className={`rm-body ${best ? 'with-mvp' : ''}`}>
              <div className="rm-main">
                <div className="rm-recaps">
                  <TeamRecap team="A" faction={factionOf('A')} totals={recap.teams.A} />
                  <TeamRecap team="B" faction={factionOf('B')} totals={recap.teams.B} />
                </div>
                <ScoreBoard game={game} />
              </div>
              {best && <aside className="rm-side"><BestHero hero={best.hero} stats={best.stats} /></aside>}
            </div>
          </>
        )}

        {details && shown && (
          <div className="rm-details">
            <div className="rm-tabs" role="tablist">
              <button type="button" role="tab" aria-selected={scope === 'round'} className={scope === 'round' ? 'on' : ''}
                onClick={() => setScope('round')}>Tour {prev}</button>
              <button type="button" role="tab" aria-selected={scope === 'game'} className={scope === 'game' ? 'on' : ''}
                onClick={() => setScope('game')}>Toute la partie</button>
            </div>
            <StatsTable game={game} summary={shown} />
          </div>
        )}

        </div>

        <footer className="rm-foot">
          {prev && !details && (
            <button type="button" className="btn rm-more" onClick={() => setDetails(true)}><GameIcon name="ui/stats" size={20} fallback="📊" /> Statistiques détaillées</button>
          )}
          <button type="button" className="btn primary rm-ok" onClick={onClose} autoFocus>OK</button>
          {details && <span className={`rm-left ${left <= 5 ? 'low' : ''}`} role="timer" aria-label={`Fermeture dans ${left} secondes`}><b>{left}</b> s</span>}
        </footer>
        <div key={details ? 'details' : 'auto'} className="rm-progress" style={{ '--ms': `${details ? DETAILS_SECONDS * 1000 : AUTO_CLOSE_MS}ms` }}><i /></div>
      </div>
    </div>
  );
}
