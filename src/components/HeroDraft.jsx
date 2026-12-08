/**
 * Sélection des héros, après le choix des factions. Une équipe = trois héros de la faction, capitaine ou non.
 * Les joueurs choisissent chacun leur tour, un héros à la fois : Joueur 1, Joueur 2, Joueur 1, Joueur 2.
 * À gauche, les portraits de la faction du joueur dont c'est le tour ; au centre, le héros regardé en grand ;
 * à droite, ses compétences. Un clic sur un portrait le montre, « Confirmer » le prend dans l'équipe.
 * Une faction de trois héros n'a rien à choisir : son équipe est complète d'office et son tour est sauté.
 */
import { useEffect, useMemo, useState } from 'react';
import herosData from '../data/HerosData.json';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { HEROS_LORE } from '../data/herosLore';
import { roleIcon } from '../ui/constants';
import { makeHero } from '../engine/game';
import { useHeroStage } from './heroStage';
import { factionBgUrl, factionEmblemUrl, heroSelectionAnim, heroImageUrl, talentFrames } from './sprites';
import SkillIcon from './SkillIcon';
import GameIcon, { RoleIcon } from './GameIcon';
import { HeroSheet } from './TeamPanel';
import roueUrl from '../assets/ui/selection/roue.webp';
import TalentTree from './TalentTree';
import './draft.css';

const HEROES = herosData.HerosData;
const TEAM_SIZE = 3;
const TEAMS = ['A', 'B'];
const PLAYER = { A: 'Joueur 1', B: 'Joueur 2' };
const isCaptain = (h) => h.stats.PE === 5;
/** Tous les héros de la faction, capitaine en premier. */
const teamOf = (faction) => HEROES.filter((h) => h.faction === faction).sort((a, b) => isCaptain(b) - isCaptain(a));

/** Caractéristiques montrées sous le héros : [clé, libellé, icône, secours, explication]. Celles à 0 sont masquées. */
// Caractéristiques montrées en médaillons : clé, libellé, icône, symbole de secours, aide, couleur du médaillon.
const STATS = [
  ['PV', 'PV', 'stats/pv', '❤', 'Points de vie', '#e0453a'],
  ['ARMURE', 'Armure', 'stats/armure', '🛡', 'Points d\'armure : ils absorbent les dégâts avant les PV', '#9aa6b5'],
  ['DEF', 'Défense', 'stats/def', '◈', 'Dés de défense', '#3f8fe0'],
  ['MOUV', 'Mouv.', 'stats/mouv', '👣', 'Cases de déplacement par activation', '#4fbf6a'],
  ['ATT', 'Attaque', 'stats/att', '⚔', 'Dés d\'attaque au corps à corps', '#e08a2e'],
  ['TIR', 'Tir', 'actions/ranged', '🏹', 'Dés d\'attaque à distance', '#b9824a'],
  ['SORT', 'Sort', 'stats/sort', '✨', 'Dés de sort', '#35c6d6'],
  ['CAC', 'Allonge', 'stats/cac', '↔', 'Allonge au corps à corps, en cases', '#d6b043'],
  ['DIST', 'Portée', 'stats/dist', '🎯', 'Portée des tirs, sorts et compétences, en cases', '#a36ee0'],
];
const shownStats = (hero) => STATS.filter(([k]) => parseInt(hero.stats[k], 10) > 0);


/** Meilleure valeur du jeu pour chaque caractéristique : le bord de la roue. */
const STAT_MAX = Object.fromEntries(STATS.map(([k]) => [k, Math.max(1, ...HEROES.map((h) => parseInt(h.stats?.[k], 10) || 0))]));

/**
 * Roue des caractéristiques : la toile du héros au centre (un axe par caractéristique, comparée au meilleur héros du
 * jeu), et le médaillon de chaque caractéristique au bout de son axe.
 */
function StatWheel({ hero }) {
  const list = shownStats(hero);
  // Anneau de la faction (src/assets/ui/talents, ouverture à 58 % de l'image) : il encadre la toile, comme un hublot,
  // et les médaillons tournent autour, dehors, sur fond sombre. Sans lui (Kawap), l'anneau doré passe sous eux.
  const ringUrl = talentFrames(hero).roue;
  const S = 300, C = S / 2, M = ringUrl ? 130 : 122;
  const at = (i, r) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / list.length;
    return [C + Math.cos(a) * r, C + Math.sin(a) * r];
  };
  // La toile remplit l'ouverture de l'anneau (rayon 0,58 × 88 ≈ 51).
  const R = ringUrl ? 49 : 84;
  const ringR = ringUrl ? 88 : M / 0.87;
  const ring = (k) => list.map((_, i) => at(i, R * k).join(',')).join(' ');
  const vals = list.map(([k]) => Math.min(1, (parseInt(hero.stats[k], 10) || 0) / STAT_MAX[k]));
  const shape = vals.map((v, i) => at(i, R * Math.max(0.08, v)).join(',')).join(' ');
  return (
    <div className={`dr-wheel ${ringUrl ? 'big-ring' : ''}`}>
      <svg viewBox={`0 0 ${S} ${S}`} aria-hidden="true">
        {/* L'anneau : autour de la toile (faction, le tout un peu abaissé) ou sous les médaillons (doré). */}
        <g transform={ringUrl ? 'translate(0 12)' : undefined}>
          <image href={ringUrl ?? roueUrl} x={C - ringR} y={C - ringR} width={2 * ringR} height={2 * ringR} className="dr-wheel-ring" />
          <circle cx={C} cy={C} r={ringUrl ? 51 : R + 10} className="dr-wheel-halo" />
          {[1, 0.75, 0.5, 0.25].map((k) => <polygon key={k} points={ring(k)} className="dr-radar-ring" />)}
          {list.map((_, i) => { const [x, y] = at(i, ringUrl ? R : M - 24); return <line key={i} x1={C} y1={C} x2={x} y2={y} className="dr-radar-axis" />; })}
          <polygon key={hero.nom} points={shape} className="dr-radar-shape" style={{ transformOrigin: `${C}px ${C}px` }} />
          {vals.map((v, i) => { const [x, y] = at(i, R * Math.max(0.08, v)); return <circle key={i} cx={x} cy={y} r="3.4" fill={list[i][5]} className="dr-radar-dot" />; })}
        </g>
      </svg>
      <ul className="dr-stats">
        {list.map(([k, label, icon, fallback, help, color], i) => {
          const [x, y] = at(i, M);
          return (
            <li key={k} title={`${label} : ${help}`} style={{ '--c': color, left: `${(x / S) * 100}%`, top: `${(y / S) * 100}%` }}>
              <span className="dr-medal"><GameIcon name={icon} size={26} fallback={fallback} /></span>
              <b>{hero.stats[k]}</b>
              <span className="dr-stat-name">{label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Portrait({ hero, size }) {
  const url = heroImageUrl(hero);
  return url
    ? <img src={url} alt="" draggable={false} style={size ? { width: size, height: size } : undefined} />
    : <span className="dr-emoji">{roleIcon(hero.role)}</span>;
}

/**
 * Le héros en grand sur sa scène. S'il a une animation de sélection, elle se joue à son arrivée puis de temps en
 * temps (toutes les 7 à 12 s) ; entre deux, il garde la première image, sa pose de repos.
 */
function HeroFigure({ hero }) {
  const anim = heroSelectionAnim(hero);
  const [ratio, setRatio] = useState(null);
  const [take, setTake] = useState(0);
  useEffect(() => {
    if (!anim) return undefined;
    const t = setTimeout(() => setTake((n) => n + 1), 7000 + Math.random() * 5000);
    return () => clearTimeout(t);
  }, [anim, take]);
  if (!anim) return <Portrait hero={hero} />;
  return (
    <>
      {!ratio && <Portrait hero={hero} />}
      <img src={anim.url} alt="" hidden onLoad={(e) => setRatio(e.currentTarget.naturalWidth / anim.frames / e.currentTarget.naturalHeight)} />
      {ratio && <div key={take} className="dr-anim" style={{ aspectRatio: ratio, '--n': anim.frames, '--ms': `${anim.ms}ms`, backgroundImage: `url("${anim.url}")` }} />}
    </>
  );
}

/** Le héros sur le socle de sa faction, à sa taille (heroStage.js). */
function HeroStage({ hero }) {
  const { socle, style } = useHeroStage(hero);
  return (
    <div className="dr-figure" style={style}>
      {socle ? <img className="dr-socle" src={socle.url} alt="" draggable={false} /> : <span className="dr-socle disc" />}
      <HeroFigure hero={hero} />
    </div>
  );
}

/** Les deux équipes choisies, face à face, sur le décor de leur faction ; « Lancer le combat » en dessous. */
function TeamsReady({ factions, teams, canUndo, onUndo, onBack, onStart }) {
  const [sheet, setSheet] = useState(null); // { team, hero }
  const sheetHero = useMemo(() => (sheet ? makeHero(sheet.hero, sheet.team) : null), [sheet]);
  // Capitaine au centre de son équipe.
  const lineup = (list) => {
    const cap = list.find(isCaptain);
    if (!cap) return list;
    const others = list.filter((h) => h !== cap);
    return [others[0], cap, ...others.slice(1)].filter(Boolean);
  };
  return (
    <div className="draft-ready">
      <button type="button" className="sel-back" onClick={onBack}>‹ Factions</button>
      <header className="dr-header">
        <h1>Les équipes sont prêtes</h1>
        <p className="dr-turn done">Vérifiez vos héros, puis lancez le combat.</p>
      </header>
      <div className="drr-versus">
        {TEAMS.map((team) => {
          const info = FACTIONS_INFO[factions[team]];
          const bg = factionBgUrl({ faction: factions[team] });
          return (
            <section key={team} className={`drr-side team-${team}`}
              style={{ '--fc': info?.color ?? '#a77a3e', '--side-bg': bg ? `url("${bg}")` : 'none' }}>
              <div className="drr-head">
                {factionEmblemUrl(factions[team]) && <img className="dr-emblem" src={factionEmblemUrl(factions[team])} alt="" draggable={false} />}
                <div><b>{PLAYER[team]}</b><span>{info?.nom ?? factions[team]}</span></div>
              </div>
              <div className="drr-heroes">
                {lineup(teams[team]).map((h) => (
                  <button key={h.nom} type="button" className={`drr-hero ${isCaptain(h) ? 'cap' : ''}`}
                    onClick={() => setSheet({ team, hero: h })} title={`Voir la fiche de ${h.nom}`}>
                    <span className="drr-art"><Portrait hero={h} /></span>
                    <span className="drr-name">
                      {isCaptain(h) && <GameIcon name="ui/capitaine" size={16} fallback="★" />}{h.nom}
                    </span>
                    <span className="drr-role"><RoleIcon role={h.role} size={14} />{h.role}</span>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
        <div className="drr-vs" aria-hidden="true"><span>VS</span></div>
      </div>
      <footer className="drr-footer">
        <span className="drr-glow">
          <button type="button" className="drr-start" onClick={onStart}>
            <span className="drr-sword l" aria-hidden="true">⚔</span>Lancer le combat<span className="drr-sword r" aria-hidden="true">⚔</span>
          </button>
        </span>
        {canUndo && <button type="button" className="dr-undo" onClick={onUndo}>↶ Annuler le dernier choix</button>}
      </footer>
      {sheetHero && <HeroSheet hero={sheetHero} preview onClose={() => { setSheet(null); document.activeElement?.blur(); }} />}
    </div>
  );
}

export default function HeroDraft({ factions, onBack, onStart }) {
  const pools = useMemo(() => ({ A: teamOf(factions.A), B: teamOf(factions.B) }), [factions.A, factions.B]);
  // Choix faits, dans l'ordre : { team, nom }. Le capitaine se choisit comme les autres : il n'est pas imposé.
  const [picks, setPicks] = useState([]);
  /** Héros qu'un camp doit encore choisir lui-même (0 pour une faction de trois héros). */
  const toPick = (team) => (pools[team].length > TEAM_SIZE ? TEAM_SIZE : 0);
  const roster = (team) => {
    if (!toPick(team)) return pools[team];
    return picks.filter((p) => p.team === team).map((p) => pools[team].find((h) => h.nom === p.nom));
  };
  // Ordre des tours : J1, J2, J1, J2, J1, J2, sans les camps qui n'ont rien à choisir.
  const order = Array.from({ length: TEAM_SIZE }, (_, i) => i).flatMap((round) => TEAMS.filter((t) => toPick(t) > round));
  const turn = order[picks.length] ?? null;
  const done = turn === null;

  // Héros regardé (au centre) : celui cliqué, sinon le premier encore libre du joueur dont c'est le tour.
  const [looked, setLooked] = useState(null); // { team, nom }
  const viewTeam = turn ?? looked?.team ?? 'A';
  const free = (team) => pools[team].filter((h) => !roster(team).includes(h));
  const shown = (looked && looked.team === viewTeam && pools[viewTeam].find((h) => h.nom === looked.nom))
    || free(viewTeam)[0] || pools[viewTeam][0];
  const shownTaken = roster(viewTeam).includes(shown);

  const confirm = () => {
    if (done || shownTaken) return;
    setPicks((p) => [...p, { team: turn, nom: shown.nom }]);
    setLooked(null);
  };
  const undo = () => { setPicks((p) => p.slice(0, -1)); setLooked(null); };
  const nth = turn ? picks.filter((p) => p.team === turn).length + 1 : 0;
  const info = FACTIONS_INFO[factions[viewTeam]];
  const bg = factionBgUrl({ faction: factions[viewTeam] });

  // Les deux équipes sont complètes : on quitte le choix pour un écran à part, les deux équipes face à face
  // et le bouton pour lancer le combat en dessous.
  if (done) return <TeamsReady factions={factions} teams={{ A: roster('A'), B: roster('B') }} canUndo={picks.length > 0}
    onUndo={undo} onBack={onBack} onStart={() => onStart(roster('A'), roster('B'))} />;

  return (
    <div className={`draft team-${viewTeam}`} style={{ '--fc': info?.color ?? '#a77a3e', '--draft-bg': bg ? `url("${bg}")` : 'none' }}>
      <button type="button" className="sel-back" onClick={onBack}>‹ Factions</button>

      <header className="dr-header">
        <h1>Sélection des héros</h1>
        <p className={`dr-turn ${done ? 'done' : ''}`}>
          {done ? 'Les deux équipes sont complètes.' : <><b>{PLAYER[turn]}</b> choisit son {nth === 1 ? '1er' : `${nth}e`} héros</>}
        </p>
      </header>

      {/* Les deux équipes : trois places à remplir tour à tour. */}
      <div className="dr-teams">
        {TEAMS.map((team) => {
          const r = roster(team);
          const teamBg = factionBgUrl({ faction: factions[team] });
          return (
            <section key={team} className={`dr-team team-${team} ${turn === team ? 'current' : ''}`}
              style={{ '--team-bg': teamBg ? `url("${teamBg}")` : 'none' }}>
              <div className="dr-team-head">
                {factionEmblemUrl(factions[team]) && <img className="dr-emblem" src={factionEmblemUrl(factions[team])} alt="" draggable={false} />}
                <div><b>{PLAYER[team]}</b><span>{FACTIONS_INFO[factions[team]]?.nom ?? factions[team]}</span></div>
              </div>
              <div className="dr-slots">
                {Array.from({ length: TEAM_SIZE }, (_, i) => {
                  const h = r[i];
                  const next = turn === team && i === r.length;
                  return h ? (
                    <button key={i} type="button" className={`dr-slot filled ${isCaptain(h) ? 'cap' : ''}`} onClick={() => setLooked({ team, nom: h.nom })}
                      disabled={!done && turn !== team} title={`${h.nom}${isCaptain(h) ? ' · Capitaine' : ''}`}>
                      <Portrait hero={h} />
                      {isCaptain(h) && <span className="dr-crown"><GameIcon name="ui/capitaine" size={13} fallback="★" /></span>}
                      <small>{h.nom}</small>
                    </button>
                  ) : (
                    <div key={i} className={`dr-slot empty ${next ? 'next' : ''}`}><span>?</span><small>{next ? 'À choisir' : 'Libre'}</small></div>
                  );
                })}
              </div>
            </section>
          );
        })}
        <div className="dr-vs" aria-hidden="true">VS</div>
      </div>

      <main className="dr-main">
        {/* Portraits de la faction du joueur dont c'est le tour. */}
        <section className="dr-grid" aria-label={`Héros de ${info?.nom ?? factions[viewTeam]}`}>
          <h2>{info?.nom ?? factions[viewTeam]}</h2>
          <div className="dr-cards">
            {pools[viewTeam].map((h) => {
              const taken = roster(viewTeam).includes(h);
              return (
                <button key={h.nom} type="button" aria-pressed={h === shown}
                  className={`dr-card ${h === shown ? 'on' : ''} ${taken ? 'taken' : ''} ${isCaptain(h) ? 'cap' : ''}`}
                  onClick={() => setLooked({ team: viewTeam, nom: h.nom })}
                  title={taken ? `${h.nom} : déjà dans l'équipe` : `Voir ${h.nom}`}>
                  <span className="dc-art"><Portrait hero={h} /></span>
                  <span className="dc-text">
                    <span className="dc-name">{h.nom}</span>
                    <span className="dc-role"><RoleIcon role={h.role} size={16} />{h.role}</span>
                  </span>
                  {taken && <span className="dc-mark">✓</span>}
                </button>
              );
            })}
          </div>
          <p className="dr-hint">Cliquez un portrait pour voir le héros, puis confirmez.</p>
        </section>

        {/* Le héros regardé, au centre de sa scène, debout sur son socle : son profil et ses caractéristiques à
            gauche, ses passifs et ses compétences à droite. La figure (.dr-figure) recevra l'animation de sélection. */}
        {(() => {
          return (
            <section className="dr-scene" aria-label={`${shown.nom}, ${shown.role}`}>
              <div className="dr-col left" key={`l-${shown.nom}`}>
                <div className="dr-id">
                  <h2>{shown.nom}</h2>
                  <span className="dr-role"><RoleIcon role={shown.role} size={22} />{shown.role}</span>
                  {HEROS_LORE[shown.nom] && <p className="dr-lore">{HEROS_LORE[shown.nom]}</p>}
                </div>
                <h3 className="dr-col-title">Caractéristiques</h3>
                <StatWheel hero={shown} />
              </div>

              <div className="dr-center">
                <HeroStage hero={shown} key={shown.nom} />
                {/* Même bouton que « Lancer le combat » (écran prêt), en plus compact. */}
                <div className="dr-actions">
                  <span className={`drr-glow ${shownTaken && !done ? 'off' : ''}`}>
                    {done
                      ? (
                        <button type="button" className="drr-start dr-confirm" onClick={() => onStart(roster('A'), roster('B'))}>
                          <span className="drr-sword l" aria-hidden="true">⚔</span>Lancer le combat<span className="drr-sword r" aria-hidden="true">⚔</span>
                        </button>
                      )
                      : (
                        <button type="button" className="drr-start dr-confirm" disabled={shownTaken} onClick={confirm}>
                          {shownTaken
                            ? 'Déjà dans l\'équipe'
                            : <><span className="drr-sword l" aria-hidden="true">⚔</span>Choisir {shown.nom}<span className="drr-sword r" aria-hidden="true">⚔</span></>}
                        </button>
                      )}
                  </span>
                </div>
                {picks.length > 0 && <button type="button" className="dr-undo" onClick={undo}>↶ Annuler le dernier choix</button>}
              </div>

              <div className="dr-col right" key={`r-${shown.nom}`}>
                <h3 className="dr-col-title">Arbre des talents</h3>
                <TalentTree hero={shown} key={shown.nom} />
              </div>
            </section>
          );
        })()}
      </main>

    </div>
  );
}
