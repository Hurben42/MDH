/**
 * Sélection des héros, après le choix des factions. Une équipe = trois héros de la faction, capitaine ou non.
 * Les joueurs choisissent chacun leur tour, un héros à la fois : Joueur 1, Joueur 2, Joueur 1, Joueur 2.
 * À gauche, les portraits de la faction du joueur dont c'est le tour ; au centre, le héros regardé en grand ;
 * à droite, ses compétences. Un clic sur un portrait le montre, « Confirmer » le prend dans l'équipe.
 * Une faction de trois héros n'a rien à choisir : son équipe est complète d'office et son tour est sauté.
 */
import { useMemo, useState } from 'react';
import herosData from '../data/HerosData.json';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { roleIcon } from '../ui/constants';
import { CATEGORY_STYLE, skillCategory } from '../ui/heroUi';
import { initialUnlocked, skillRank, RANK_LABEL } from '../engine/ranks';
import { makeHero, skillDef } from '../engine/game';
import { innatePassives } from '../engine/skillDefs';
import { factionBgUrl, factionEmblemUrl, heroImageUrl, innateIconUrl, skillIconUrl } from './sprites';
import SkillIcon from './SkillIcon';
import GameIcon, { LockIcon } from './GameIcon';
import { RichText } from './Hud';
import { HeroSheet } from './TeamPanel';
import './draft.css';

const HEROES = herosData.HerosData;
const TEAM_SIZE = 3;
const TEAMS = ['A', 'B'];
const PLAYER = { A: 'Joueur 1', B: 'Joueur 2' };
const isCaptain = (h) => h.stats.PE === 5;
/** Tous les héros de la faction, capitaine en premier. */
const teamOf = (faction) => HEROES.filter((h) => h.faction === faction).sort((a, b) => isCaptain(b) - isCaptain(a));

/** Caractéristiques montrées sous le héros : [clé, libellé, icône, secours, explication]. Celles à 0 sont masquées. */
const STATS = [
  ['PV', 'PV', 'stats/pv', '❤', 'Points de vie'],
  ['ARMURE', 'Armure', 'stats/armure', '🛡', 'Points d\'armure : ils absorbent les dégâts avant les PV'],
  ['DEF', 'Défense', 'stats/def', '◈', 'Dés de défense'],
  ['MOUV', 'Mouv.', 'stats/mouv', '👣', 'Cases de déplacement par activation'],
  ['ATT', 'Attaque', 'stats/att', '⚔', 'Dés d\'attaque au corps à corps'],
  ['TIR', 'Tir', 'actions/ranged', '🏹', 'Dés d\'attaque à distance'],
  ['SORT', 'Sort', 'stats/sort', '✨', 'Dés de sort'],
  ['CAC', 'Allonge', 'stats/cac', '↔', 'Allonge au corps à corps, en cases'],
  ['DIST', 'Portée', 'stats/dist', '🎯', 'Portée des tirs, sorts et compétences, en cases'],
];
const RANK_NAME = ['De base', 'Avancé', 'Ultime'];

/** Une compétence dans le panneau de droite : icône, nom, famille, coût, description, disponibilité. */
function SkillRow({ hero, index, open }) {
  const comp = hero.competences[index];
  const passive = comp.pe === 'Passif';
  const category = skillCategory(skillDef(hero, index));
  const style = CATEGORY_STYLE[category] ?? CATEGORY_STYLE.buff;
  return (
    <li className={`dr-skill ${passive ? 'passive' : ''} ${open ? '' : 'locked'}`}>
      <SkillIcon url={skillIconUrl(hero, index)} category={category} size={44} title="" />
      <div>
        <b>
          {comp.nom}
          {passive
            ? <em className="dr-cost passive">Passif</em>
            : <em className="dr-cost" title={`Coûte ${comp.pe}`}>{parseInt(comp.pe, 10)}<GameIcon name="stats/pe" size={15} fallback="⚡" /></em>}
        </b>
        <span className="dr-tags">
          <i style={{ '--tag': style.bg }}>{style.label}</i>
          {!passive && !open && <i className="lock" title="À éveiller en cours de partie, avec l'expérience du héros"><LockIcon size={11} /> À éveiller</i>}
          {!passive && open && <i className="open">Dès le début</i>}
        </span>
        <p><RichText text={comp.description} /></p>
      </div>
    </li>
  );
}

function Portrait({ hero, size }) {
  const url = heroImageUrl(hero);
  return url
    ? <img src={url} alt="" draggable={false} style={size ? { width: size, height: size } : undefined} />
    : <span className="dr-emoji">{roleIcon(hero.role)}</span>;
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
                    <span className="drr-role">{isCaptain(h) ? `Capitaine · ${h.role}` : h.role}</span>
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
  const [sheet, setSheet] = useState(false);
  const sheetHero = useMemo(() => (sheet ? makeHero(shown, viewTeam) : null), [sheet, shown, viewTeam]);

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
                    <span className="dc-role"><i aria-hidden="true">{roleIcon(h.role)}</i>{isCaptain(h) ? `Capitaine · ${h.role}` : h.role}</span>
                  </span>
                  {taken && <span className="dc-mark">✓</span>}
                </button>
              );
            })}
          </div>
          <p className="dr-hint">Cliquez un portrait pour voir le héros, puis confirmez.</p>
        </section>

        {/* Le héros regardé, en grand. */}
        <section className="dr-stage">
          <div className="dr-figure" key={shown.nom}><Portrait hero={shown} /></div>
          <div className="dr-id">
            <h2>{isCaptain(shown) && <GameIcon name="ui/capitaine" size={24} fallback="★" />}{shown.nom}</h2>
            <div className="dr-chips">
              <span className="dr-chip"><i aria-hidden="true">{roleIcon(shown.role)}</i>{shown.role}</span>
              {isCaptain(shown) && <span className="dr-chip cap">Capitaine</span>}
            </div>
          </div>
          <ul className="dr-stats">
            {STATS.filter(([k]) => parseInt(shown.stats[k], 10) > 0).map(([k, label, icon, fallback, help]) => (
              <li key={k} title={help}>
                <GameIcon name={icon} size={24} fallback={fallback} />
                <b>{shown.stats[k]}</b>
                <span>{label}</span>
              </li>
            ))}
          </ul>
          <div className="dr-actions">
            <button type="button" className="btn dr-sheet" onClick={() => setSheet(true)}>Fiche complète</button>
            {done
              ? <button type="button" className="btn primary dr-confirm" onClick={() => onStart(roster('A'), roster('B'))}>⚔ Lancer le combat</button>
              : (
                <button type="button" className="btn primary dr-confirm" disabled={shownTaken} onClick={confirm}>
                  {shownTaken ? 'Déjà dans l\'équipe' : `Confirmer ${shown.nom}`}
                </button>
              )}
          </div>
          {picks.length > 0 && <button type="button" className="dr-undo" onClick={undo}>↶ Annuler le dernier choix</button>}
        </section>

        {/* Ses compétences. */}
        <section className="dr-skills" aria-label={`Compétences de ${shown.nom}`}>
          <h2>Compétences</h2>
          <div className="dr-skill-scroll">
            {(() => {
              const all = shown.competences.map((c, i) => ({ c, i }));
              const open = initialUnlocked(shown.competences);
              const passives = all.filter(({ c }) => c.pe === 'Passif');
              const groups = [
                { title: 'Passifs', hint: 'agissent tout seuls', list: passives, keep: innatePassives(shown).length > 0 },
                ...[1, 2, 3].map((rank) => ({
                  title: `Rang ${RANK_LABEL[rank - 1]}`, hint: RANK_NAME[rank - 1],
                  list: all.filter(({ c }) => c.pe !== 'Passif' && skillRank(c) === rank),
                })),
              ].filter((g) => g.list.length || g.keep);
              return groups.map((g) => (
                <div key={g.title} className="dr-skill-group">
                  <h3>{g.title}<span>{g.hint}</span></h3>
                  <ul>
                    {/* Traits innés (hors carte) : en tête des passifs. */}
                    {g.title === 'Passifs' && innatePassives(shown).map((p) => (
                      <li key={p.id} className="dr-skill passive">
                        <SkillIcon url={innateIconUrl(shown, p)} category="passive" glyph={p.glyph} size={44} title="" />
                        <div>
                          <b>{p.nom}<em className="dr-cost passive">{p.role ? 'Rôle' : 'Inné'}</em></b>
                          <p><RichText text={p.description} /></p>
                        </div>
                      </li>
                    ))}
                    {g.list.map(({ i }) => <SkillRow key={i} hero={shown} index={i} open={open.includes(i)} />)}
                  </ul>
                </div>
              ));
            })()}
          </div>
        </section>
      </main>

      {sheetHero && <HeroSheet hero={sheetHero} preview onClose={() => { setSheet(false); document.activeElement?.blur(); }} />}
    </div>
  );
}
