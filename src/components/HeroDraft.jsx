/**
 * Sélection des héros, après le choix des factions. Une équipe = trois héros de la faction, capitaine ou non.
 * Les joueurs choisissent chacun leur tour, un héros à la fois : Joueur 1, Joueur 2, Joueur 1, Joueur 2.
 * À gauche, les portraits de la faction du joueur dont c'est le tour ; au centre, le héros regardé en grand ;
 * à droite, ses compétences. Un clic sur un portrait le montre, « Confirmer » le prend dans l'équipe.
 * Une faction de trois héros n'a rien à choisir : son équipe est complète d'office et son tour est sauté.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import herosData from '../data/HerosData.json';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { HEROS_LORE } from '../data/herosLore';
import { roleIcon, TEAM_LABEL } from '../ui/constants';
import { aiDraftPick } from '../ai/duel';
import { useHeroStage } from './heroStage';
import { faceFocus, factionBgUrl, factionEmblemUrl, factionFrameUrl, hasFactionFrame, heroImageUrl, talentFrames } from './sprites';
import SkillIcon from './SkillIcon';
import GameIcon, { RoleIcon } from './GameIcon';
import { HeroSheet } from './TeamPanel';
import roueUrl from '../assets/ui/selection/roue.webp';
import TalentTree, { FaceSwitch } from './TalentTree';
import { isTwoFaced } from '../ui/heroUi';
import { Switch } from './GameMenu';
import { setSettings, useSettings } from '../ui/settings';
import { useIsMobile } from '../ui/useMobile';
import './draft.css';
import './initiative.css';
import './mobile.css';

const HEROES = herosData.HerosData;
const TEAM_SIZE = 3;
const TEAMS = ['A', 'B'];
const PLAYER = TEAM_LABEL; // « Joueur 1 », ou le nom du camp contre l'IA (src/ui/constants.js)
const isCaptain = (h) => h.stats.PE === 5;
/** Héros annoncé (« bientôt ») : visible dans la faction, pas encore jouable (compétences à coder). */
const soon = (h) => !!h?.bientot;
/** « 1er choix », « 2e choix »… pour un héros déjà pris. */
const rankShort = (n) => (n === 1 ? '1er' : `${n}e`);
const rankLabel = (n) => `${rankShort(n)} choix`;
/** Tous les héros de la faction, capitaine en premier. */
/** Héros de la faction, capitaine en premier ; un héros annoncé (`bientot`) n'y paraît qu'une fois son image prête. */
const teamOf = (faction) => HEROES.filter((h) => h.faction === faction && (!h.bientot || heroImageUrl(h)))
  .sort((a, b) => isCaptain(b) - isCaptain(a));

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

/** Le héros sur le socle de sa faction, à sa taille (heroStage.js). */
export function HeroStage({ hero, children = null }) {
  const { socle, style } = useHeroStage(hero);
  return (
    <div className="dr-figure" style={style}>
      {socle ? <img className="dr-socle" src={socle.url} alt="" draggable={false} /> : <span className="dr-socle disc" />}
      {/* Image fixe : l'animation signature est réservée au plateau (plus fluide à petite taille). */}
      <Portrait hero={hero} />
      {children}
    </div>
  );
}

/**
 * Équipes complètes : les deux camps face à face (héros sur des plaques penchées, décor de la faction), et pour
 * chacun un bouton « Prêt ». Le combat se lance quand les deux ont validé ; l'IA est prête d'office. « Modifier »
 * retire le dernier choix et rouvre la sélection.
 */
const READY_MS = 3000;
/** Compte à rebours circulaire (comme le chrono du tour) affiché quand les deux camps sont prêts. */
function ReadyCountdown() {
  const [left, setLeft] = useState(READY_MS / 1000);
  useEffect(() => {
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="dready-countdown" role="timer" aria-label={`Le combat commence dans ${left} secondes`}>
      <span className="dready-ring" style={{ '--ready-ms': `${READY_MS}ms` }}><b>{left}</b></span>
      <small>Le combat commence…</small>
    </div>
  );
}

function DraftReady({ factions, roster, aiTeam, onStart, onUndo }) {
  const [ready, setReady] = useState(() => ({ A: aiTeam === 'A', B: aiTeam === 'B' }));
  const start = useRef(onStart);
  useEffect(() => { start.current = onStart; });
  const both = ready.A && ready.B;
  const { friendsTimer } = useSettings();
  useEffect(() => {
    if (!both) return undefined;
    const id = setTimeout(() => start.current(), READY_MS); // un compte à rebours visible avant de changer d'écran
    return () => clearTimeout(id);
  }, [both]);
  return (
    <div className="dready-back">
      <div className="dready" role="dialog" aria-modal="true" aria-labelledby="dready-title">
        <small className="dready-kicker">Équipes complètes</small>
        <h2 id="dready-title">Prêts au combat ?</h2>
        <div className="dready-versus">
          {TEAMS.map((team) => {
            const bg = factionBgUrl({ faction: factions[team] });
            const emblem = factionEmblemUrl(factions[team]);
            return (
              <section key={team} className={`dready-side team-${team} ${ready[team] ? 'is-ready' : ''}`}
                style={bg ? { '--faction-bg': `url("${bg}")` } : undefined}>
                <header className="dready-head">
                  {emblem && <img src={emblem} alt="" draggable={false} />}
                  <b>{PLAYER[team]}</b>
                  <small>{FACTIONS_INFO[factions[team]]?.nom ?? factions[team]}</small>
                </header>
                {/* Mêmes cartes de héros que l'écran d'initiative (décor de faction, portrait, nom, classe). */}
                <ul className="vx-cards dready-cards">
                  {roster(team).map((h, i) => (
                    <li key={h.nom} className="vx-card" style={{ '--row': i, '--fc': FACTIONS_INFO[h.faction]?.color }}>
                      {factionBgUrl(h) && <span className="vx-card-bg" style={{ backgroundImage: `url("${factionBgUrl(h)}")` }} aria-hidden="true" />}
                      <span className="vx-portrait"><span className="vx-face">{heroImageUrl(h) && <img {...faceFocus(h, '', true)} src={heroImageUrl(h)} alt="" draggable={false} />}</span></span>
                      <span className="vx-name"><b>{h.nom}</b><small>{h.role}</small></span>
                    </li>
                  ))}
                </ul>
                {/* « Je suis prêt » : lame dorée à cliquer. Validé : un sceau vert « Prêt » (cliquable pour annuler). */}
                {ready[team]
                  ? (
                    <button type="button" className="dready-seal" disabled={team === aiTeam}
                      onClick={() => setReady((r) => ({ ...r, [team]: false }))} title={team === aiTeam ? undefined : 'Annuler'}>
                      <span className="dready-check" aria-hidden="true">✓</span>Prêt
                    </button>
                  )
                  : (
                    <button type="button" className="dready-btn" onClick={() => setReady((r) => ({ ...r, [team]: true }))}>
                      Je suis prêt
                    </button>
                  )}
              </section>
            );
          })}
          <span className="dready-vs" aria-hidden="true">VS</span>
        </div>
        {/* Entre amis : le chrono se décide ici, avant le combat (contre l'IA, il est toujours là). */}
        {!aiTeam && (
          <div className={`dready-rule ${friendsTimer ? 'on' : ''}`}>
            <GameIcon name="ui/chrono" size={22} fallback="" />
            <span><b>Chrono</b><small>{friendsTimer ? '30 s par activation, +10 s à chaque action, jusqu\'à la fin de la partie' : 'Sans limite de temps (activable en partie, sans retour)'}</small></span>
            <Switch on={friendsTimer} onChange={(v) => setSettings({ friendsTimer: v })} label="Chrono" disabled={both} />
          </div>
        )}
        {both ? <ReadyCountdown /> : <button type="button" className="dready-undo" onClick={onUndo}>↶ Modifier mon équipe</button>}
      </div>
    </div>
  );
}

export default function HeroDraft({ factions, onBack, onStart, aiTeam = null }) {
  const mobile = useIsMobile();
  const pools = useMemo(() => ({ A: teamOf(factions.A), B: teamOf(factions.B) }), [factions.A, factions.B]);
  // Choix faits, dans l'ordre : { team, nom }. Le capitaine se choisit comme les autres : il n'est pas imposé.
  const [picks, setPicks] = useState([]);
  /** Héros qu'un camp doit encore choisir lui-même (0 pour une faction de trois héros). */
  const toPick = (team) => (pools[team].filter((h) => !soon(h)).length > TEAM_SIZE ? TEAM_SIZE : 0);
  const roster = (team) => {
    if (!toPick(team)) return pools[team].filter((h) => !soon(h));
    return picks.filter((p) => p.team === team).map((p) => pools[team].find((h) => h.nom === p.nom));
  };
  // Ordre des tours : J1, J2, J1, J2, J1, J2, sans les camps qui n'ont rien à choisir.
  const order = Array.from({ length: TEAM_SIZE }, (_, i) => i).flatMap((round) => TEAMS.filter((t) => toPick(t) > round));
  const turn = order[picks.length] ?? null;
  const done = turn === null;

  // Héros regardé (au centre) : celui cliqué, sinon le premier encore libre du joueur dont c'est le tour.
  const [looked, setLooked] = useState(null); // { team, nom }
  const viewTeam = turn ?? looked?.team ?? 'A';
  const free = (team) => pools[team].filter((h) => !soon(h) && !roster(team).includes(h));
  const shown = (looked && looked.team === viewTeam && pools[viewTeam].find((h) => h.nom === looked.nom))
    || free(viewTeam)[0] || pools[viewTeam][0];
  // Héros à deux faces (Elyth) : la bascule de son arbre change aussi son illustration.
  const [nightOf, setNightOf] = useState(null);
  const staged = nightOf === shown.nom ? { ...shown, face: 'nuit' } : shown;
  const onFace = (f) => setNightOf(f === 'nuit' ? shown.nom : null);
  const shownTaken = roster(viewTeam).includes(shown);
  const shownSoon = soon(shown);

  const confirm = () => {
    if (done || shownTaken || shownSoon || turn === aiTeam) return;
    setPicks((p) => [...p, { team: turn, nom: shown.nom }]);
    setLooked(null);
  };
  // Retour en arrière : contre l'IA, on retire aussi ses choix faits depuis, jusqu'au dernier héros du joueur.
  const undo = () => {
    setPicks((p) => {
      let n = p.length;
      while (aiTeam && n > 0 && p[n - 1].team === aiTeam) n -= 1;
      return p.slice(0, Math.max(0, n - 1));
    });
    setLooked(null);
  };
  // L'IA choisit à son tour, après un court temps (on voit son choix arriver).
  useEffect(() => {
    if (!aiTeam || turn !== aiTeam) return undefined;
    const mine = picks.filter((p) => p.team === aiTeam).map((p) => pools[aiTeam].find((h) => h.nom === p.nom));
    const left = pools[aiTeam].filter((h) => !soon(h) && !mine.includes(h));
    const id = setTimeout(() => {
      const pick = aiDraftPick(left, mine);
      if (pick) setPicks((p) => [...p, { team: aiTeam, nom: pick.nom }]);
    }, 900);
    return () => clearTimeout(id);
  }, [aiTeam, turn, picks, pools]);
  const nth = turn ? picks.filter((p) => p.team === turn).length + 1 : 0;
  const info = FACTIONS_INFO[factions[viewTeam]];
  const bg = factionBgUrl({ faction: factions[viewTeam] });

  // Les deux équipes sont complètes : chaque joueur valide la sienne (« Prêt »), puis on passe à l'initiative.
  if (done) {
    return <DraftReady factions={factions} roster={roster} aiTeam={aiTeam}
      onStart={() => onStart(roster('A'), roster('B'))} onUndo={undo} />;
  }

  if (mobile) {
    return (
      <MobileDraft factions={factions} pools={pools} roster={roster} turn={turn} nth={nth} viewTeam={viewTeam}
        shown={shown} shownTaken={shownTaken} canUndo={picks.length > 0}
        onLook={(nom) => setLooked({ team: viewTeam, nom })} onConfirm={confirm} onUndo={undo} onBack={onBack} />
    );
  }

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
          const framed = hasFactionFrame({ faction: factions[team] });
          return (
            // Fond de cadre de la faction, le même que sa barre d'action en jeu ; à défaut, son décor.
            <section key={team} className={`dr-team team-${team} ${turn === team ? 'current' : ''} ${framed ? 'framed' : ''}`}
              style={{ '--team-bg': teamBg ? `url("${teamBg}")` : 'none', '--frame-bg': framed ? `url("${factionFrameUrl({ faction: factions[team] })}")` : undefined, '--fc': FACTIONS_INFO[factions[team]]?.color }}>
              {framed && <div className="ab-frame" aria-hidden="true" />}
              <div className="dr-team-head">
                {factionEmblemUrl(factions[team]) && <img className="dr-emblem" src={factionEmblemUrl(factions[team])} alt="" draggable={false} />}
                <div><b>{PLAYER[team]}</b><span>{FACTIONS_INFO[factions[team]]?.nom ?? factions[team]}</span></div>
              </div>
              <div className="dr-slots">
                {Array.from({ length: TEAM_SIZE }, (_, i) => {
                  const h = r[i];
                  const next = turn === team && i === r.length;
                  return h ? (
                    <button key={i} type="button" className="dr-slot filled" onClick={() => setLooked({ team, nom: h.nom })}
                      disabled={!done && turn !== team} title={h.nom}>
                      <span className="dr-face">{heroImageUrl(h) ? <img {...faceFocus(h, '', true)} src={heroImageUrl(h)} alt="" draggable={false} /> : <Portrait hero={h} />}</span>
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
                  className={`dr-card ${h === shown ? 'on' : ''} ${taken ? 'taken' : ''} ${soon(h) ? 'soon' : ''}`}
                  onClick={() => setLooked({ team: viewTeam, nom: h.nom })}
                  title={soon(h) ? `${h.nom} : bientôt disponible` : taken ? `${h.nom} : déjà dans l'équipe` : `Voir ${h.nom}`}>
                  <span className="dc-art"><Portrait hero={h} /></span>
                  {soon(h) && <span className="dc-soon">Bientôt</span>}
                  <span className="dc-text">
                    <span className="dc-name">{h.nom}</span>
                    <span className="dc-role"><RoleIcon role={h.role} size={16} />{h.role}</span>
                  </span>
                  {/* Onglet dans l'angle du cadre : coche (dans l'équipe) et rang du choix. */}
                  {taken && (
                    <span className="dc-check" aria-label={`Dans l'équipe, ${rankLabel(roster(viewTeam).indexOf(h) + 1)}`}>
                      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
                      <span aria-hidden="true">{rankShort(roster(viewTeam).indexOf(h) + 1)}</span>
                    </span>
                  )}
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
                {/* Un seul bloc : nom, rôle, description (hauteur fixe) puis, juste dessous, les caractéristiques. */}
                <div className="dr-profile">
                  <div className="dr-id">
                    <h2>{shown.nom}</h2>
                    <span className="dr-role"><RoleIcon role={shown.role} size={22} />{shown.role}</span>
                    <p className="dr-lore">{HEROS_LORE[shown.nom] ?? ''}</p>
                  </div>
                  <h3 className="dr-col-title">Caractéristiques</h3>
                  <StatWheel hero={shown} />
                </div>
              </div>

              <div className="dr-center">
                <HeroStage hero={staged} key={`${shown.nom}-${staged.face ?? ''}`}>
                  {isTwoFaced(shown) && <FaceSwitch hero={shown} face={staged.face ?? 'jour'} onPick={onFace} className="over-hero" />}
                </HeroStage>
                {/* Même bouton que « Lancer le combat » (écran prêt), en plus compact. */}
                <div className="dr-actions">
                  <span className={`drr-glow ${(shownTaken || shownSoon) && !done ? 'off' : ''}`}>
                    {done
                      ? (
                        <button type="button" className="drr-start dr-confirm" onClick={() => onStart(roster('A'), roster('B'))}>
                          <span className="drr-sword l" aria-hidden="true">⚔</span>Lancer le combat<span className="drr-sword r" aria-hidden="true">⚔</span>
                        </button>
                      )
                      : (
                        <button type="button" className="drr-start dr-confirm" disabled={shownTaken || shownSoon} onClick={confirm}>
                          {shownSoon
                            ? 'Bientôt disponible'
                            : shownTaken
                            ? 'Déjà dans l\'équipe'
                            : <><span className="drr-sword l" aria-hidden="true">⚔</span>Choisir {shown.nom}<span className="drr-sword r" aria-hidden="true">⚔</span></>}
                        </button>
                      )}
                  </span>
                </div>
                {picks.length > 0 && <button type="button" className="dr-undo" onClick={undo}>↶ Annuler le dernier choix</button>}
              </div>

              <div className="dr-col right" key={`r-${shown.nom}`}>
                {/* Le cadre (.dr-tree, draft.css) est le même pour toutes les factions ; le titre est posé sur sa bordure. */}
                <div className="dr-tree">
                  <h3 className="dr-col-title">Arbre des talents</h3>
                  <TalentTree hero={shown} key={`${shown.nom}-${staged.face ?? ''}`} face={isTwoFaced(shown) ? staged.face ?? 'jour' : null} />
                </div>
              </div>
            </section>
          );
        })()}
      </main>

    </div>
  );
}

/**
 * Sélection des héros en vue mobile, comme une application : en haut le joueur dont c'est le tour et les deux
 * équipes en miniature, puis les héros de sa faction en bande qui défile ; dessous, le héros regardé (nom, figure,
 * caractéristiques, arbre des talents) ; en bas, la barre fixe « Choisir ».
 */
function MobileDraft({ factions, pools, roster, turn, nth, viewTeam, shown, shownTaken, canUndo, onLook, onConfirm, onUndo, onBack }) {
  const info = FACTIONS_INFO[factions[viewTeam]];
  const bg = factionBgUrl({ faction: factions[viewTeam] });
  const mine = roster(viewTeam);
  // Caractéristiques (avec la description) et arbre des talents : blocs repliables, fermés d'office (le héros tient
  // sans défiler).
  const [open, setOpen] = useState({ stats: false, tree: false });
  const fold = (key, label) => (
    <button type="button" className={`m-fold ${open[key] ? 'open' : ''}`} aria-expanded={open[key]}
      onClick={() => setOpen((o) => ({ ...o, [key]: !o[key] }))}>
      <span>{label}</span><i aria-hidden="true">›</i>
    </button>
  );
  return (
    <div className={`draft mobile team-${viewTeam}`} style={{ '--fc': info?.color ?? '#a77a3e', '--draft-bg': bg ? `url("${bg}")` : 'none' }}>
      <header className="m-top">
        <button type="button" className="m-back" onClick={onBack} aria-label="Retour aux factions">‹</button>
        <div className="m-title">
          <b>{PLAYER[turn]}</b>
          <span>choisit son {rankShort(nth)} héros · {info?.nom ?? factions[viewTeam]}</span>
        </div>
      </header>

      {/* Les deux équipes en miniature : emblème et trois places. */}
      <div className="m-teams">
        {TEAMS.map((team) => {
          const r = roster(team);
          return (
            <div key={team} className={`m-team team-${team} ${turn === team ? 'current' : ''}`} aria-label={`${PLAYER[team]} : ${r.map((h) => h.nom).join(', ') || 'aucun héros'}`}>
              {factionEmblemUrl(factions[team]) && <img className="m-emblem" src={factionEmblemUrl(factions[team])} alt="" draggable={false} />}
              <span className="m-player">{PLAYER[team]}</span>
              <span className="m-slots">
                {Array.from({ length: TEAM_SIZE }, (_, i) => (
                  r[i]
                    ? <span key={i} className="m-slot filled" title={r[i].nom}><Portrait hero={r[i]} /></span>
                    : <span key={i} className={`m-slot ${turn === team && i === r.length ? 'next' : ''}`}>?</span>
                ))}
              </span>
            </div>
          );
        })}
      </div>

      {/* Les héros de la faction, en bande qui défile horizontalement. */}
      <div className="m-picker" aria-label={`Héros de ${info?.nom ?? factions[viewTeam]}`}>
        {pools[viewTeam].map((h) => {
          const taken = mine.includes(h);
          return (
            <button key={h.nom} type="button" aria-pressed={h === shown}
              className={`m-pick ${h === shown ? 'on' : ''} ${taken ? 'taken' : ''} ${soon(h) ? 'soon' : ''}`} onClick={() => onLook(h.nom)}>
              <span className="m-pick-art"><Portrait hero={h} /></span>
              {soon(h) && <span className="dc-soon">Bientôt</span>}
              <span className="m-pick-name">{h.nom}</span>
              {taken && <span className="m-pick-rank">✓ {rankShort(mine.indexOf(h) + 1)}</span>}
            </button>
          );
        })}
      </div>

      <section className="m-show" key={shown.nom} aria-label={`${shown.nom}, ${shown.role}`}>
        <div className="m-id">
          <h2>{shown.nom}</h2>
          <span className="dr-role"><RoleIcon role={shown.role} size={18} />{shown.role}</span>
        </div>
        <div className="m-stage"><HeroStage hero={shown} /></div>
        {fold('stats', 'Caractéristiques')}
        {open.stats && (
          <div className="dr-col left">
            {HEROS_LORE[shown.nom] && <p className="m-lore">{HEROS_LORE[shown.nom]}</p>}
            <StatWheel hero={shown} />
          </div>
        )}
        {fold('tree', 'Arbre des talents')}
        {open.tree && (
          <div className="dr-col right">
            <div className="dr-tree"><TalentTree hero={shown} key={shown.nom} /></div>
          </div>
        )}
      </section>

      <footer className="m-bar">
        {canUndo && <button type="button" className="m-undo" onClick={onUndo} aria-label="Annuler le dernier choix">↶</button>}
        <button type="button" className="btn primary m-go" disabled={shownTaken || soon(shown)} onClick={onConfirm}>
          {soon(shown) ? 'Bientôt disponible' : shownTaken ? 'Déjà dans l\'équipe' : `Choisir ${shown.nom}`}
        </button>
      </footer>
    </div>
  );
}
