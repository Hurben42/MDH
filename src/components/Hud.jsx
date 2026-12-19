/**
 * Éléments d'interface de l'arène (frise des tours, barre de sorts, infobulles, fenêtres).
 * Purement présentatifs : ils lisent l'état du moteur et remontent des intentions.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useIsPhone } from '../ui/useMobile';
import { CONDITION_STYLE, CRATE_STYLE, POLARITY_COLOR, roleIcon, TEAM_LABEL } from '../ui/constants';
import SkillIcon from './SkillIcon';
import StatIcon from './StatIcon';
import { diceIconUrl, iconUrl, tileUrl, faceFocus, factionBgUrl, factionEmblemUrl, factionFrameUrl, hasFactionFrame, heroImageUrl } from './sprites';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { CATEGORY_STYLE, heroStatuses, MOD_STAT, STAR_RGB } from '../ui/heroUi';
import { hpTier, hpVars } from '../ui/health';
import VitalBars from './VitalBars';
import { LAST_TDJ, scoreBoard, SONG_CRITS, CADENCE_ARMOR_AT, CADENCE_HEAL_AT, getHero, activeHero, teamHeroes, OTHER, CONDITIONS, TEAM_PE, ORB_SHOP, seasonOf, dotOf, OMENS, BIRD, birdParts, birdOf, isScribs, INSECTI, insectiParts, insectiOf, insectiNext, insectiShiftOptions, MOON, moonParts, moonOf, starsOf, isKosmo, STAR_AURA, offeringDue, OFFERING_BLOOD } from '../engine/game';

/** Orbes minimum pour un échange (l'offre la moins chère : +1 XP, 3 orbes). */
const MIN_ORBS = Math.min(...Object.values(ORB_SHOP).map((o) => o.cost));
import GameIcon, { LockIcon } from './GameIcon';
import StateIcon from './StateIcon';
import { BATTERY_MAX } from '../engine/combat';
import { isShado, shadowsOf, SHADOW_MAX } from '../engine/shado';
import { isQomir, KNOT_COLOR, KNOT_NAME, knotMax, offeringsAhead } from '../engine/qomirs';
import InitiativeModal from './InitiativeModal';
import { OfferingAnnounce, OfferingTeams } from './OfferingModal';

/** Nom de la polarité d'un état d'après la couleur de son cercle (info-bulle de la barre d'actions). */
const POLARITY_NAME = { [POLARITY_COLOR.bonus]: 'Bonus', [POLARITY_COLOR.malus]: 'Malus', [POLARITY_COLOR.neutral]: 'État' };
import VictoryModal from './VictoryModal';
import { InsectiChoice } from './Insecti';

/** Racines des mots qui désignent un état (poison, empoisonnement, empoisonné…) → l'état, pour sa couleur de badge. */
const CONDITION_WORDS = [
  [/poison/i, 'Poison'], [/immobilis/i, 'Immobilisation'], [/saign/i, 'Saignement'],
  [/[ée]puis/i, 'Epuisement'], [/aveugl/i, 'Aveuglement'], [/br[ûu]l/i, 'Brûlure'],
];
const conditionOf = (word) => CONDITION_WORDS.find(([re]) => re.test(word))?.[1];

/**
 * Pastille du vrai Wyrn (verte) ou de son double (rouge, silhouette avant en pointillés) : la même que sur le plateau
 * (IsoBoard, drawTwinMark), pour l'expliquer dans le texte des cartes.
 */
export const TwinMark = ({ real, size = 16 }) => (
  <svg className="twin-mark" width={size} height={size} viewBox="-10 -10 20 20" role="img"
    aria-label={real ? 'vrai Wyrn' : 'double de Wyrn'}>
    <circle r="9" fill={real ? '#15803d' : '#b91c1c'} stroke={real ? '#bbf7d0' : '#fecaca'} strokeWidth="1.5" />
    <g fill="none" stroke="#fff" strokeWidth="1.2" strokeLinecap="round">
      <g opacity="0.55">
        <circle cx="2.3" cy="-1.5" r="1.7" />
        <path d="M-1 5 Q2.3 -0.9 5.6 5" />
      </g>
      <g strokeDasharray={real ? undefined : '1.6 1.3'}>
        <circle cx="-1.6" cy="-1.8" r="2" />
        <path d="M-5.4 5 Q-1.6 -1.1 2.2 5" />
      </g>
    </g>
  </svg>
);

/** Remplace les jetons [[vrai]] / [[faux]] d'un texte par la pastille correspondante. */
const withTwinMarks = (text, key) => (text.includes('[[')
  ? text.split(/\[\[(vrai|faux)\]\]/g).map((p, j) => (j % 2 ? <TwinMark key={`${key}-${j}`} real={p === 'vrai'} /> : p))
  : text);

/** Texte des cartes : **gras** → <b> ; un état en gras prend la couleur de son badge (empoisonnement en vert…). */
export const RichText = ({ text }) => (
  <>{text.split(/\*\*(.+?)\*\*/g).map((part, i) => {
    if (!(i % 2)) return withTwinMarks(part, i);
    const cond = conditionOf(part);
    return <b key={i} className={cond ? 'cond-word' : undefined} style={cond ? { color: CONDITION_STYLE[cond].color } : undefined}>{part}</b>;
  })}</>
);

/** Dans le détail d'un état : les bonus, les malus (« +1 MOUV », « −1D ATT », « +2 PV ») et les zones (« 3 × 3 »). */
const EMPH = /((?:[+−-]|±)\d+D?(?: (?:d['’]|de )?(?:MOUV|PORTÉE|SORT|ATT|DEF|TIR|ARMURE|ALLONGE|PV|PE|XP)\b)?|\b\d+ × \d+\b)/g;
/** Détail d'un état, bonus et zones en gras blanc (un `**gras**` écrit à la main reste possible). */
export const StatusText = ({ text }) => (
  <>{text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2
    ? <b key={i} className="st-em">{part}</b>
    : part.split(EMPH).map((p, j) => (j % 2 ? <b key={`${i}-${j}`} className="st-em">{p}</b> : p))))}</>
);

export function Portrait({ hero, size = 44, onClick, title }) {
  // Chat gris (Shado adverse) : anneau plein, sa vie dirait qui il est.
  const pct = hero.greyCat ? 100 : Math.round((hero.pv / hero.stats.PV) * 100);
  return (
    <button type="button" className={`portrait team-${hero.team} ${hero.alive ? '' : 'dead'} ${hero.greyCat ? 'grey-cat' : ''}`}
      style={{ '--size': `${size}px`, '--pv': `${pct}%`, '--pv-color': hpTier(hero.pv, hero.stats.PV).mid }} onClick={onClick} title={title ?? hero.nom}>
      {heroImageUrl(hero)
        ? <span className="portrait-face"><img {...faceFocus(hero, '', true)} src={heroImageUrl(hero)} alt="" draggable={false} /></span>
        : <span className="portrait-icon">{hero.alive ? roleIcon(hero.role) : <GameIcon name="ui/ko" size={size * 0.55} fallback="☠" />}</span>}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Frise des tours (ordre d'activation)
// ---------------------------------------------------------------------------

function timeline(game) {
  const alive = (h) => h.alive;
  if (game.phase !== 'BATTLE' && game.phase !== 'CLEANUP') {
    const a = teamHeroes(game, 'A'), b = teamHeroes(game, 'B');
    return Array.from({ length: 3 }, (_, i) => [a[i], b[i]]).flat().filter(Boolean).map((h) => ({ h, state: 'wait' }));
  }
  const done = game.activations.map((id) => getHero(game, id)).filter(alive).map((h) => ({ h, state: 'done' }));
  const active = activeHero(game);
  const rest = {
    A: teamHeroes(game, 'A').filter((h) => h.alive && !h.activated && h.id !== active?.id),
    B: teamHeroes(game, 'B').filter((h) => h.alive && !h.activated && h.id !== active?.id),
  };
  // Les activations alternent : on montre les héros restants dans l'ordre des équipes.
  let team = active ? OTHER[game.currentPlayer] : game.currentPlayer;
  const upcoming = [];
  while (rest.A.length || rest.B.length) {
    if (!rest[team].length) team = OTHER[team];
    upcoming.push({ h: rest[team].shift(), state: 'next' });
    team = OTHER[team];
  }
  const dead = game.heroes.filter((h) => !h.alive).map((h) => ({ h, state: 'dead' }));
  return [...done, ...(active ? [{ h: active, state: 'active' }] : []), ...upcoming, ...dead];
}

export function Timeline({ game, onPick, onInspect, below = null }) {
  // Deux camps de part et d'autre du compteur de tour : le joueur 1 (bleu) à gauche, le joueur 2 (rouge) à droite.
  // Dans chaque camp, l'ordre reste celui du tour (déjà joués, actif, à venir, hors combat). La vie se lit sur
  // l'anneau de chaque portrait ; le prochain à jouer porte un chevron.
  const list = timeline(game);
  const firstNext = list.find((x) => x.state === 'next')?.h.id;
  const item = ({ h, state }) => (
    <div key={h.id} data-hero={h.id} onMouseEnter={() => onInspect(h.id)} onMouseLeave={() => onInspect(null)}
      className={`tl-item ${state} team-${h.team} ${h.id === firstNext ? 'first-next' : ''}`}>
      <Portrait hero={h} size={42} onClick={() => onPick(h)}
        title={`${h.nom}${h.greyCat ? '' : ` — ${h.pv}/${h.stats.PV} PV`}${state === 'done' ? ' (activé)' : ''}`} />
      <span className="tl-name">{h.nom}</span>
    </div>
  );
  return (
    <div className="timeline split">
      <div className="tl-side team-A">{list.filter((x) => x.h.team === 'A').map(item)}</div>
      <div className={`timeline-tdj ${game.tdj === LAST_TDJ ? 'last' : game.tdj === LAST_TDJ - 1 ? 'warn' : ''}`}
        style={{ '--tdj-p': `${((game.tdj || 0) / LAST_TDJ) * 360}deg` }}
        title={`La partie se joue aux points à la fin du tour ${LAST_TDJ}`}>
        <span>Tour</span><b>{game.tdj || '–'}</b>
      </div>
      <div className="tl-side team-B">{list.filter((x) => x.h.team === 'B').map(item)}</div>
      {/* Sous la frise, centré (Sanctuaire des augures : le rouleau). */}
      {below && <div className="tl-below">{below}</div>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Réserves de PE des deux joueurs
// ---------------------------------------------------------------------------

/** Le critique tel qu'il sort sur les dés (DicePanel) : l'icône peinte `dice/crit` si elle existe, sinon le même glyphe. */
const CritMark = ({ taken }) => {
  const url = (taken && iconUrl('zamba/critique-subi')) || diceIconUrl('crit');
  return url ? <img className="crit-mark" src={url} alt="" draggable={false} /> : <span className="crit-mark glyph" aria-hidden>✸</span>;
};

/** Bandeau peint de la fenêtre du Chant de la terre (docs/prompts-chant-de-la-terre.md), s'il existe. */
const SONG_ART = Object.values(import.meta.glob('../assets/ui/chant-de-la-terre.{png,webp}', { eager: true, query: '?url', import: 'default' }))[0];

/** Chant de la terre (Zamba) : le détail du compteur de critiques, dans une fenêtre. */
function SongModal({ game, team, song, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  const up = song.made >= SONG_CRITS, down = song.taken >= SONG_CRITS;
  const next = up && down ? 'Les deux seuils sont atteints : ils s\'annulent, rien ne change au tour suivant.'
    : up ? 'Seuil atteint : au tour suivant, la première touche de chaque Zamba fera +1 dégât.'
    : down ? 'Seuil subi : au tour suivant, la première touche de chaque Zamba ne fera aucun dégât.'
    : `Encore ${SONG_CRITS - song.made} critique${SONG_CRITS - song.made > 1 ? 's' : ''} à faire pour le bonus ; ${SONG_CRITS - song.taken} à subir avant le malus.`;
  const now = teamHeroes(game, team).filter((h) => h.alive && h.warSong);
  const pips = (n) => <span className="sg-pips" aria-hidden>{Array.from({ length: SONG_CRITS }, (_, i) => <i key={i} className={i < n ? 'on' : ''} />)}</span>;
  return createPortal(
    <div className="jl-back" onClick={onClose}>
      <div className="game-menu song-modal" role="dialog" aria-modal="true" aria-labelledby="song-title" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="sheet-close" onClick={onClose} aria-label="Fermer" autoFocus>✕</button>
        {SONG_ART && <div className="sg-banner" aria-hidden><img src={SONG_ART} alt="" draggable={false} /></div>}
        <h2 id="song-title">Chant de la terre</h2>
        <p className="sg-kicker">Passif d'armée des Zamba · {TEAM_LABEL[team]}</p>
        <section>
          <h3>Critiques de ce tour</h3>
          <div className="sg-counts">
            <div className={`sg-count made ${up ? 'full' : ''}`}><CritMark /><b>{song.made}<i>/{SONG_CRITS}</i></b><span>faits</span>{pips(song.made)}</div>
            <div className={`sg-count taken ${down ? 'full' : ''}`}><CritMark taken /><b>{song.taken}<i>/{SONG_CRITS}</i></b><span>subis</span>{pips(song.taken)}</div>
          </div>
          <p className="sg-next">{next}</p>
        </section>
        <section>
          <h3>En cours ce tour</h3>
          {now.length
            ? <ul className="sg-now">{now.map((h) => <li key={h.id} className={h.warSong}><b>{h.nom}</b>{h.warSong === 'bonus' ? 'sa première touche fera +1 dégât' : 'sa première touche ne fera aucun dégât'}</li>)}</ul>
            : <p className="sg-none">Aucun effet du chant ce tour.</p>}
        </section>
        <section>
          <h3>La règle</h3>
          <p>Les critiques se comptent pendant tout le tour de jeu, puis le compteur repart de zéro.</p>
          <ul className="sg-rule">
            <li className="made"><b>{SONG_CRITS} critiques faits ou plus</b> : au tour suivant, la première touche qui blesse de chaque Zamba fait <b>+1 dégât</b>.</li>
            <li className="taken"><b>{SONG_CRITS} critiques subis ou plus</b> : au tour suivant, cette première touche ne fait <b>aucun dégât</b>.</li>
            <li>Les deux dans le même tour s'annulent.</li>
          </ul>
        </section>
      </div>
    </div>, document.body);
}

/**
 * Chant de la terre (Zamba) : les critiques faits et subis du tour de jeu, sous le bloc de l'équipe. Un clic ouvre
 * le détail. Rien pour une équipe sans Zamba.
 */
export function SongCounter({ game, team }) {
  const [open, setOpen] = useState(false);
  if (!teamHeroes(game, team).some((h) => h.faction === 'zamba')) return null;
  const song = { made: game.songCrits?.[team]?.made ?? 0, taken: game.songCrits?.[team]?.taken ?? 0 };
  return (
    <>
      <button type="button" className="tg-crits" onClick={() => setOpen(true)} aria-haspopup="dialog"
        aria-label={`Chant de la terre : ${song.made} critiques faits et ${song.taken} subis ce tour, sur ${SONG_CRITS}. Ouvrir le détail.`}
        title="Chant de la terre : critiques faits et subis ce tour (cliquer pour le détail)">
        <span className="tc-name">Chant de la terre</span>
        <span className={`made ${song.made >= SONG_CRITS ? 'full' : ''}`}><CritMark /><b>{song.made}</b><i>/{SONG_CRITS}</i><em>faits</em></span>
        <span className={`taken ${song.taken >= SONG_CRITS ? 'full' : ''}`}><CritMark taken /><b>{song.taken}</b><i>/{SONG_CRITS}</i><em>subis</em></span>
      </button>
      {open && <SongModal game={game} team={team} song={song} onClose={() => setOpen(false)} />}
    </>
  );
}

/**
 * Cadence (Komoh, Kawap) : le cran de son tambour, sous le bloc de l'équipe, avec les bonus que donne son aura à
 * ce cran. Rien pour une équipe sans Komoh.
 */
export function CadenceCounter({ game, team, onAura }) {
  const komoh = teamHeroes(game, team).find((h) => h.passives?.includes('cadence'));
  if (!komoh) return null;
  const n = komoh.alive ? (komoh.cadence ?? 0) : 0;
  // Les trois paliers, toujours visibles : atteints en couleur, à venir en grisé.
  const steps = [
    { key: 'mouv', at: 1, icon: 'states/mouv-bonus', label: '+1 MOUV', tip: '+1 MOUV pour le tour' },
    { key: 'arm', at: CADENCE_ARMOR_AT, icon: 'states/armure-bonus', label: '+1 ARMURE', tip: '+1 armure pour le tour' },
    // `states/pv-bonus` dès que l'icône existe (docs/prompts-icones.md) ; d'ici là, l'icône du soin.
    { key: 'pv', at: CADENCE_HEAL_AT, icon: iconUrl('states/pv-bonus') ? 'states/pv-bonus' : 'ui/soin', label: '+1 PV', tip: '+1 PV rendu' },
  ];
  const on = steps.filter((b) => n >= b.at).map((b) => b.label);
  const drum = iconUrl('kawap/cadence');
  // Survol (ou focus clavier) : la zone de l'aura se dessine autour de Komoh, sur le plateau.
  const show = () => onAura?.(komoh.id), hide = () => onAura?.(null);
  return (
    <div className={`tg-cadence ${n > 0 ? 'on' : ''}`} role="status" tabIndex={0}
      onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}
      aria-label={`Cadence de ${komoh.nom} : aura de ${n} case${n > 1 ? 's' : ''}, ${on.length ? on.join(', ') : 'aucun bonus'}.`}>
      {/* Le tambour : une vignette carrée sur toute la hauteur du bloc, collée à son bord gauche. */}
      {drum && <img className="tgc-drum" src={drum} alt="" draggable={false} />}
      <div className="tgc-body">
        <span className="tgc-name">Cadence de {komoh.nom}</span>
        <span className="tgc-sub">
          {iconUrl('ui/case') && <img src={iconUrl('ui/case')} alt="" draggable={false} />}
          {n > 0 ? `Aura de ${n} case${n > 1 ? 's' : ''}` : 'Aura éteinte'}
        </span>
        <div className="tgc-bonus">
          {steps.map((b) => (
            <span key={b.key} className={`tgc-badge ${n >= b.at ? '' : 'off'}`}>
              <StateIcon name={b.icon} ring={n >= b.at ? POLARITY_COLOR.bonus : '#6b6257'} size={34} fallback="▲" />
              <span className="tgc-tip" role="tooltip">
                <b>{b.label}</b>
                <small>{n >= b.at ? `${b.tip}, aux alliés dans l'aura` : `À ${b.at} crans : ${b.tip}`}</small>
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Face d'un dé gardé (6 ou 1), ou emplacement vide de la besace. */
const PIPS = { 1: [[17, 17]], 6: [[10, 9], [24, 9], [10, 17], [24, 17], [10, 25], [24, 25]] };
const KeptDie = ({ face }) => (
  <svg className={`tgb-die ${face ? `f${face}` : 'empty'}`} viewBox="0 0 34 34" width="34" height="34" aria-hidden="true">
    <rect x="2" y="2" width="30" height="30" rx="7" />
    {(PIPS[face] ?? []).map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={face === 1 ? 4.2 : 2.9} />)}
  </svg>
);

/**
 * Besace (Ohma) : les dés qu'elle garde (les 6 et les 1 copiés de ses attaques, BATTERY_MAX au plus), sous le bloc de
 * l'équipe, dans le style des caisses de Zefyn. Un emplacement par dé ; au survol, ce que le dé permet. Rien pour une
 * équipe sans Ohma.
 */
export function BatteryCounter({ game, team }) {
  const ohma = teamHeroes(game, team).find((h) => h.passives?.includes('batterie'));
  if (!ohma) return null;
  const kept = ohma.alive ? ohma.battery ?? [] : [];
  const six = kept.filter((d) => d === 6).length, one = kept.length - six;
  return (
    <div className={`tg-cadence tg-battery ${kept.length ? 'on' : ''}`} role="group"
      aria-label={`Besace de ${ohma.nom} : ${kept.length} dé${kept.length > 1 ? 's' : ''} sur ${BATTERY_MAX}${kept.length ? ` (${six} six, ${one} un)` : ''}.`}>
      <div className="tgc-body">
        <span className="tgc-name">Besace de {ohma.nom}</span>
        <div className="tgc-bonus">
          {Array.from({ length: BATTERY_MAX }, (_, i) => {
            const face = kept[i];
            return (
              <span key={i} className={`tgc-badge ${face ? '' : 'off'}`}>
                <KeptDie face={face} />
                <span className="tgc-tip" role="tooltip">
                  <b>{face === 6 ? 'Un 6 gardé' : face === 1 ? 'Un 1 gardé' : 'Emplacement libre'}</b>
                  <small>{face === 6 ? 'À dépenser pour Décharge ou Surtension.' : face === 1 ? 'À dépenser pour Court-circuit ou Surtension.'
                    : `${ohma.nom} y garde un 6 ou un 1 de ses attaques.`}</small>
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Quipus (Qomirs) : les nœuds de chaque Qomir de l'équipe, sous le bloc de l'équipe, une rangée par héros (du plus
 * ancien au plus récent). Au survol d'un quipu, les offrandes que le prochain nœud déclencherait. Rien pour une équipe
 * sans Qomir.
 */
export function QuipuCounter({ game, team }) {
  const qomirs = teamHeroes(game, team).filter((h) => isQomir(h) && h.alive);
  if (!qomirs.length) return null;
  const any = qomirs.some((h) => h.knots?.length);
  return (
    <div className={`tg-cadence tg-battery tg-quipu ${any ? 'on' : ''}`} role="group" aria-label="Quipus des Qomirs.">
      <div className="tgc-body">
        <span className="tgc-name">Quipus</span>
        {qomirs.map((h) => {
          const knots = h.knots ?? [], ahead = offeringsAhead(h);
          return (
            <span key={h.id} className="tgq-row" tabIndex={0}
              aria-label={`${h.nom} : ${knots.length ? knots.map((k) => KNOT_NAME[k]).join(', ') : 'aucun nœud'}.`}>
              <Portrait hero={h} size={28} />
              <span className="tgq-knots">
                {Array.from({ length: knotMax(h) }, (_, i) => (
                  <i key={i} className={`tgq-knot ${knots[i] ? '' : 'off'}`} style={knots[i] ? { '--knot': KNOT_COLOR[knots[i]] } : undefined} />
                ))}
              </span>
              <span className="tgc-tip" role="tooltip">
                <b className="tgc-plain">{h.nom}</b>
                <small>{knots.length ? `Nœuds : ${knots.map((k) => KNOT_NAME[k]).join(', ')}.` : 'Aucun nœud pour l\'instant.'}</small>
                {ahead.map((o) => (
                  <small key={o.offering.nom}>Un nœud {KNOT_NAME[o.color]} : <b>{o.offering.nom}</b> ({o.offering.effet}).</small>
                ))}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Caisses (Zefyn) : ses trois caisses, sous le bloc de l'équipe. Celles qui sont sur le plateau sont en couleur ;
 * au survol (ou au focus clavier) d'une caisse posée, sa zone de bonus se dessine sur le plateau. Rien pour une
 * équipe sans Zefyn.
 */
export function CrateCounter({ game, team, onCrate }) {
  const zefyn = teamHeroes(game, team).find((h) => h.competences?.some((c) => c.nom === 'Caisse larguée') && h.passives?.includes('nacelle'));
  if (!zefyn) return null;
  const placed = new Set(game.map.obstacles.filter((o) => o.crate && o.team === team).map((o) => o.crate));
  const art = iconUrl('gnome/zefyn-3');
  return (
    <div className={`tg-cadence tg-crates ${placed.size ? 'on' : ''}`} role="group" aria-label={`Caisses de ${zefyn.nom} : ${placed.size} sur le plateau.`}>
      {art && <img className="tgc-drum" src={art} alt="" draggable={false} />}
      <div className="tgc-body">
        <span className="tgc-name">Caisses de {zefyn.nom}</span>
        <div className="tgc-bonus">
          {Object.entries(CRATE_STYLE).map(([type, c]) => {
            const on = placed.has(type);
            const show = () => { if (on) onCrate?.({ team, type }); }, hide = () => onCrate?.(null);
            return (
              <span key={type} className={`tgc-badge ${on ? '' : 'off'}`} tabIndex={0} aria-label={`${c.label} : ${c.short}. ${on ? 'Sur le plateau.' : 'Pas encore larguée.'}`}
                onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
                <StateIcon name={c.iconKey} ring={on ? c.color : '#6b6257'} size={34} fallback="▲" />
                <span className="tgc-tip" role="tooltip">
                  <b style={{ color: c.color }}>{c.label}</b>
                  <small>{c.short}, pour les alliés autour d'elle.{on ? '' : ' Pas encore larguée.'}</small>
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Cortège (Félix) : ses invocations sous le bloc de l'équipe, chacune avec sa barre de PV. Pendant l'activation de
 * Félix, un clic en choisit une : on la replace ou on la fait frapper sur le plateau. Rien sans invocation.
 */
export function MinionCounter({ game, team, picked, onMinion }) {
  const list = game.heroes.filter((m) => m.minion && m.alive && m.team === team);
  if (!list.length) return null;
  const owner = getHero(game, list[0].ownerId);
  const mine = game.activeHeroId === owner?.id;
  return (
    <div className="tg-cadence tg-minions on" role="group" aria-label={`Invocations de ${owner?.nom ?? 'Félix'} : ${list.length}.`}>
      <div className="tgc-body">
        <span className="tgc-name">Cortège de {owner?.nom ?? 'Félix'}</span>
        <div className="tgm-list">
          {list.map((m) => {
            const hit = m.hitTdj !== game.tdj, move = m.movedTdj !== game.tdj;
            const tip = `${m.nom} : ${m.pv}/${m.stats.PV} PV, ${m.stats.ATT} dés d'attaque. ${hit ? 'Peut frapper' : 'A déjà frappé'}, ${move ? 'peut bouger' : 'a déjà bougé'}.`;
            // Un médaillon par invocation, comme ceux des héros : le portrait dans son anneau de PV, le nom, ses PV.
            return (
              <div key={m.id} className={`tgm-item ${picked === m.id ? 'sel' : ''} ${mine ? '' : 'idle'}`}>
                <Portrait hero={m} size={38} title={tip} onClick={mine ? () => onMinion?.(m.id) : undefined} />
                <span className="tgm-name">{m.nom}</span>
                <span className="tgm-pv"><StatIcon stat="pv" size={13} />{m.pv}<small>/{m.stats.PV}</small></span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const BIRD_ICON = { envolee: 'scribs/cycle-envolee', ponte: 'scribs/cycle-ponte', nid: 'scribs/cycle-nid', naissance: 'scribs/cycle-naissance' };

/** Bloc des Scribs sous le bloc de l'équipe : le cycle de l'oiseau, ses quatre phases et celle du tour de jeu. */
export function BirdCounter({ game, team }) {
  if (!teamHeroes(game, team).some(isScribs)) return null;
  const now = birdOf(game) ?? BIRD[0], at = BIRD.findIndex((x) => x.id === now.id);
  return (
    <div className="tg-kosmo tg-bird" role="group" aria-label={`Cycle de l'oiseau : ${now.nom}, ${now.effet}.`}>
      <div className="tgk-moon">
        <b className="tgk-title">Cycle de l'oiseau</b>
        <div className="tgk-path" style={{ '--at': at }}>
          {BIRD.map((b, i) => {
            const on = i === at, url = iconUrl(BIRD_ICON[b.id]);
            return (
              <span key={b.id} className={`tgc-badge tgk-step ${on ? 'on' : i < at ? 'past' : 'off'}`} tabIndex={0} aria-label={`${b.nom} : ${b.effet}.${on ? ' Phase en cours.' : ''}`}>
                {url ? <img className="tgc-ico" src={url} alt="" draggable={false} /> : <b className="tgk-letter">{b.nom[0]}</b>}
                <span className="tgc-tip" role="tooltip">
                  <b>{b.nom}</b>
                  <small>{birdParts(b)[0]}<b className="tgc-up">{birdParts(b)[1]}</b>{birdParts(b)[2]}.{on ? ' Phase en cours.' : ''}</small>
                </span>
              </span>
            );
          })}
        </div>
        <span className="tgc-name">{now.nom} · <b className="tgc-up">{now.fort}</b></span>
      </div>
    </div>
  );
}

const cycleIcon = (id) => iconUrl(`hexapoda/cycle-${id}`);

/**
 * Bloc des Hexapoda sous le bloc de l'équipe : l'Insecti-cycle, ses cinq crans, celui du tour de jeu et l'état du
 * changement de cycle (une fois par partie, dans la fenêtre de fin de tour).
 */
export function InsectiCounter({ game, team }) {
  const w = game.insecti?.[team];
  if (!w) return null;
  const now = insectiOf(game, team), next = insectiNext(game, team), wheel = tileUrl('hexapoda', 'insecti-roue');
  return (
    <div className="tg-kosmo tg-bird tg-insecti" role="group" aria-label={`Insecti-cycle : ${now.nom}, ${now.effet}.`}>
      <div className="tgk-moon">
        <b className="tgk-title">{wheel && <img className="tgi-wheel" src={wheel} alt="" draggable={false} />}Insecti-cycle</b>
        {/* Dans l'ordre de la partie (depuis le tirage, l'Essaimage en cinquième). */}
        <div className="tgk-path" style={{ '--at': w.pos }}>
          {w.order.map((ci, i) => {
            const c = INSECTI[ci], on = i === w.pos, url = cycleIcon(c.id), parts = insectiParts(c);
            return (
              <span key={c.id} className={`tgc-badge tgk-step ${on ? 'on' : i < w.pos ? 'past' : 'off'}`} tabIndex={0} aria-label={`${c.nom} : ${c.effet}.${on ? ' Cran en cours.' : ''}`}>
                {url ? <img className="tgc-ico" src={url} alt="" draggable={false} /> : <b className="tgk-letter">{c.nom[0]}</b>}
                <span className="tgc-tip" role="tooltip">
                  <b>{c.nom}</b>
                  <small>{parts[0]}<b className="tgc-up">{parts[1]}</b>{parts[2]}.{on ? ' Cran en cours.' : ''}</small>
                </span>
              </span>
            );
          })}
        </div>
        <span className="tgc-name">{now.nom} · <b className="tgc-up">{now.fort}</b></span>
        <span className={`tgi-shift ${w.shifted ? 'used' : ''}`}>
          {w.shifted ? `Roue changée au tour ${w.shifted} · suivant : ${next.nom}` : 'Changement de cycle disponible (fin de tour)'}
        </span>
      </div>
    </div>
  );
}

const MOON_ICON = { nouvelle: 'kosmo/lune-nouvelle', croissante: 'kosmo/lune-croissante', pleine: 'kosmo/lune-pleine', decroissante: 'kosmo/lune-decroissante' };
const kosmoSlug = (nom) => nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const plainSlug = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/**
 * Bloc des Shado sous le bloc de l'équipe : les nappes d'ombre en jeu (six au plus, une pastille par nappe) et les
 * chats gris. Pour son propre camp, une pastille par héros, allumée tant qu'il est gris ; pour un camp adverse masqué
 * (src/ui/greyCats.js), seulement leur nombre, sans dire lesquels. Rien sans Shado.
 */
export function ShadoCounter({ game, team }) {
  const crew = teamHeroes(game, team).filter((h) => isShado(h) && h.alive);
  if (!crew.length) return null;
  const pools = shadowsOf(game, team), fading = pools.filter((o) => o.until <= game.tdj).length;
  const masked = crew.some((h) => h.greyCat);
  const grey = crew.filter((h) => h.grey).length;
  const poolIco = iconUrl('shado/nappe-d-ombre'), catIco = iconUrl('shado/chats-gris');
  return (
    <div className="tg-kosmo tg-shado" role="group" aria-label={`Shado : ${pools.length} nappe${pools.length > 1 ? 's' : ''} d'ombre sur ${SHADOW_MAX}, ${grey} chat${grey > 1 ? 's' : ''} gris.`}>
      <div className="tgk-row">
        <span className="tgc-name">Nappes d'ombre</span>
        <div className="tgc-bonus tgs-pools">
          {Array.from({ length: SHADOW_MAX }, (_, i) => {
            const on = i < pools.length, pale = on && i >= pools.length - fading;
            return (
              <span key={i} className={`tgc-badge tgs-pool ${on ? (pale ? 'pale' : '') : 'off'}`} tabIndex={0}
                aria-label={on ? `Nappe d'ombre${pale ? ', dernier tour' : ''}.` : 'Pas de nappe.'}>
                {poolIco ? <img className="tgc-ico" src={poolIco} alt="" draggable={false} /> : <b>◐</b>}
                <span className="tgc-tip" role="tooltip">
                  <b>Nappes d'ombre : {pools.length} / {SHADOW_MAX}</b>
                  <small>La case qu'un Shado quitte devient une nappe jusqu'à la fin du tour suivant ; une 7e efface la plus ancienne.
                    {fading ? ` ${fading} disparaî${fading > 1 ? 'ssent' : 't'} à la fin de ce tour.` : ''} Un ennemi posté sur une nappe la ferme.</small>
                </span>
              </span>
            );
          })}
        </div>
      </div>
      <div className="tgk-row">
        <span className="tgc-name">Chats gris</span>
        <div className="tgc-bonus">
          {crew.map((h, i) => {
            const on = masked ? i < grey : h.grey;
            const url = masked ? catIco : iconUrl(`shado/${plainSlug(h.nom)}-1`) ?? catIco;
            const who = masked ? 'Un Shado' : h.nom;
            return (
              <span key={h.id} className={`tgc-badge ${on ? '' : 'off'}`} tabIndex={0} aria-label={`${who} : ${on ? 'gris' : 'montré'}.`}>
                {url ? <img className="tgc-ico" src={url} alt="" draggable={false} /> : <b>{who[0]}</b>}
                <span className="tgc-tip" role="tooltip">
                  <b className="tgc-plain">{masked ? `${grey} chat${grey > 1 ? 's' : ''} gris sur ${crew.length}` : h.nom}</b>
                  <small>{masked ? 'L\'adversaire ne sait pas qui est qui tant qu\'un Shado ne s\'est pas montré.'
                    : on ? 'Gris : l\'adversaire ne sait pas qui il est. +1D à son attaque de base.' : 'Montré : il redevient gris au tour suivant dans une nappe, ou loin des ennemis.'}</small>
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Bloc des Kosmo sous le bloc de l'équipe : la lune du tour de jeu (les
 * quatre phases) et les étoiles (une pastille par Kosmo, allumée quand son étoile est posée). Rien sans Kosmo.
 */
export function KosmoCounter({ game, team, onStar }) {
  const crew = teamHeroes(game, team).filter(isKosmo);
  if (!crew.length) return null;
  const now = moonOf(game) ?? MOON[0], stars = starsOf(game, team);
  return (
    <div className="tg-kosmo" role="group" aria-label={`Kosmo : ${now.nom}, ${now.effet}. ${stars.length} étoile${stars.length > 1 ? 's' : ''} sur le plateau.`}>
      <div className="tgk-moon">
        <b className="tgk-title">Pouvoir lunaire</b>
        <div className="tgk-path" style={{ '--at': MOON.findIndex((x) => x.id === now.id) }}>
          {MOON.map((m, i) => {
            const at = MOON.findIndex((x) => x.id === now.id), on = i === at, url = iconUrl(MOON_ICON[m.id]);
            return (
              <span key={m.id} className={`tgc-badge tgk-step ${on ? 'on' : i < at ? 'past' : 'off'}`} tabIndex={0} aria-label={`${m.nom} : ${m.effet}.${on ? ' Phase en cours.' : ''}`}>
                {url ? <img className="tgc-ico" src={url} alt="" draggable={false} /> : <b>{m.nom[0]}</b>}
                <span className="tgc-tip" role="tooltip">
                  <b>{m.nom}</b>
                  <small>{moonParts(m)[0]}<b className="tgc-up">{moonParts(m)[1]}</b>{moonParts(m)[2]}.{on ? ' Phase en cours.' : ''}</small>
                </span>
              </span>
            );
          })}
        </div>
        <span className="tgc-name">{now.nom}</span>
      </div>
      <div className="tgk-row">
        <span className="tgc-name">Étoiles</span>
        <div className="tgc-bonus">
          {crew.map((h) => {
            const n = stars.filter((o) => o.owner === h.id).length, on = n > 0, url = iconUrl(`kosmo/${kosmoSlug(h.nom)}-2`);
            return (
              <span key={h.id} className={`tgc-badge ${on ? '' : 'off'}`} tabIndex={0} aria-label={`Étoile de ${h.nom} : ${on ? `${n} sur le plateau` : 'pas posée'}.`}
                onMouseEnter={() => on && onStar?.({ team, star: h.id })} onMouseLeave={() => onStar?.(null)} onFocus={() => on && onStar?.({ team, star: h.id })} onBlur={() => onStar?.(null)}>
                {url ? <img className="tgc-ico" src={url} alt="" draggable={false} /> : <b>{h.nom[0]}</b>}
                {n > 1 && <i className="tgc-count">{n}</i>}
                <span className="tgc-tip" role="tooltip">
                  <b className="tgc-plain">Étoile de <span style={{ color: `rgb(${STAR_RGB[h.nom] ?? '255, 255, 255'})` }}>{h.nom}</span></b>
                  <small>
                    {on ? 'Sur le plateau.' : 'Pas encore posée.'} {stars.length} étoile{stars.length > 1 ? 's' : ''} en jeu.{' '}
                    {stars.length ? (
                      <>
                        Dans la zone : <b className="tgc-up">{STAR_AURA.filter((t) => stars.length >= t.stars).map((t) => t.bonus).join(', ')}</b> pour les alliés,{' '}
                        <b className="tgc-down">{STAR_AURA.filter((t) => stars.length >= t.stars).map((t) => t.malus).join(', ')}</b> pour les ennemis.
                      </>
                    ) : 'Aucun bonus.'}
                  </small>
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** `onOrbs` : ouvre l'échange d'orbes (seulement pour l'équipe dont c'est le tour, pendant le combat). */
/** Vue mobile : l'équipe en une pastille (PE, points, orbes) ; un appui ouvre son panneau en pleine page. */
export function TeamChip({ game, team, onOpen }) {
  const current = game.currentPlayer === team && game.phase !== 'END';
  return (
    <button type="button" className={`m-team-chip team-${team} ${current ? 'current' : ''}`} onClick={onOpen}
      aria-label={`${TEAM_LABEL[team]} : ${game.pe[team]} PE, ${scoreBoard(game)[team].total} points, ${game.orbs[team]} orbes. Voir l'équipe`}>
      <b>{TEAM_LABEL[team]}</b>
      <span className="mtc-pe">{game.pe[team]} PE</span>
      <span>{scoreBoard(game)[team].total} pt</span>
      <span className="mtc-orbs"><GameIcon name="ui/orbe" size={14} fallback="◆" />{game.orbs[team]}</span>
    </button>
  );
}

export function TeamGauge({ game, team, onOrbs = null }) {
  const current = game.currentPlayer === team && game.phase !== 'END';
  const shop = onOrbs && current && game.phase === 'BATTLE';
  const orbs = <><GameIcon name="ui/orbe" size={18} fallback="◆" /><b>{game.orbs[team]}</b></>;
  return (
    <div className={`team-gauge team-${team} ${current ? 'current' : ''}`}>
      <div className="tg-name">{TEAM_LABEL[team]}{current && <span className="tg-turn">Actif</span>}</div>
      <div className="tg-pe-row">
        {/* Une gemme par PE de l'équipe : pleine (disponible) ou éteinte (dépensée). */}
        <div className="tg-pe-gems" role="meter" aria-valuemin={0} aria-valuemax={TEAM_PE}
          aria-valuenow={game.pe[team]} aria-label="Points d'énergie de l'équipe" title="Points d'énergie de l'équipe pour ce tour">
          {Array.from({ length: Math.max(TEAM_PE, game.pe[team]) }, (_, i) => <i key={i} className={i < game.pe[team] ? 'on' : ''} />)}
        </div>
        <span className="tg-pe">{game.pe[team]} PE</span>
      </div>
      <div className="tg-score" title="Points de la partie (décompte à la fin du dernier tour)">
<b>{scoreBoard(game)[team].total}</b><span>{scoreBoard(game)[team].total > 1 ? 'pts' : 'pt'}</span>
      </div>
      {shop
        ? (
          // Sous le minimum d'un échange, le bouton reste visible mais grisé et inactif.
          <button type="button" className={`tg-orbs-btn ${game.orbs[team] >= MIN_ORBS ? 'ready' : ''}`} onClick={onOrbs}
            disabled={game.orbs[team] < MIN_ORBS}
            title={game.orbs[team] >= MIN_ORBS
              ? 'Échanger les orbes de l\'équipe : XP, PE, bonus d\'équipe'
              : `Il faut au moins ${MIN_ORBS} orbes pour un échange.`}>
            {orbs}<span>Dépenser</span>
          </button>
        )
        : <span className="tg-orbs-btn idle" title="Orbes d'équipe : à dépenser pendant votre tour">{orbs}<span>orbe{game.orbs[team] > 1 ? 's' : ''}</span></span>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Aperçu de l'attaque sur l'ennemi survolé
// ---------------------------------------------------------------------------

export function AttackPreview({ preview, target }) {
  if (!preview || !target) return null;
  return (
    <div className="attack-preview">
      <span>{preview.kind === 'melee' ? '⚔' : '🎯'} <b>{target.nom}</b></span>
      <span>{preview.att} dés {preview.kind === 'melee' ? 'ATT' : preview.magic ? 'SORT' : 'TIR'} contre {preview.def} DEF{preview.ignoreArmor && ' · armure ignorée'}</span>
      <b>~{preview.expected.toFixed(1)} PV</b>
      <b className={preview.killChance > 0.5 ? 'hot' : ''}>{Math.round(preview.killChance * 100)} % de K.O.</b>
      {preview.blindNeed && <span className="ap-blind">Aveuglé : 1D6, {preview.blindNeed}+ pour attaquer</span>}
    </div>
  );
}

export function Bar({ value, max, kind, label }) {
  return (
    <div className={`bar ${kind}`} style={kind === 'pv' ? hpVars(value, max) : undefined}>
      <div className="bar-fill" style={{ width: `${(value / max) * 100}%` }} />
      <span>{label} {value} / {max}</span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Barre d'actions façon « barre de sorts »
// ---------------------------------------------------------------------------

const RANK_NAME = ['I', 'II', 'III'];

/** Actions de la barre regroupées : actions de base, puis une rangée par rang de compétence (numéros clavier conservés). */
function groupSlots(actions) {
  const groups = [];
  actions.forEach((slot, i) => {
    const key = slot.rank == null ? 'base' : `rank-${slot.rank}`;
    let g = groups.find((x) => x.key === key);
    if (!g) groups.push(g = { key, label: slot.rank == null ? 'Actions' : `Rang ${RANK_NAME[slot.rank - 1]}`, slots: [] });
    g.slots.push({ slot, n: i + 1 });
  });
  return groups;
}

/** Largeur de l'infobulle des compétences, et largeur minimale en dessous de laquelle elle ne se range plus à gauche. */
const TIP_WIDTH = 340, TIP_MIN_WIDTH = 250, TIP_MARGIN = 14;

/** Compteur du cartouche du héros actif : icône, valeur (sur son maximum, avec une jauge, s'il y en a un) et légende. */
/**
 * slots : [{ id, icon, name, cost, enabled, selected, desc, soon }]
 */
/**
 * Fond de cadre de la faction de `h` derrière une barre : la classe et les variables CSS de la barre, et le calque à
 * poser en premier enfant (ornements aux deux bouts, centre laissé sombre). Rien si la faction n'a pas son fond.
 */
const framing = (h) => (h && hasFactionFrame(h)
  ? {
    cls: 'framed', style: { '--frame-bg': `url("${factionFrameUrl(h)}")`, '--fc': FACTIONS_INFO[h.faction]?.color },
    layer: <div className="ab-frame" aria-hidden="true" />,
  }
  : { cls: '', style: undefined, layer: null });

/** Repli des icônes de saison (src/assets/icons/saisons/). */
const SEASON_GLYPH = { printemps: '🌸', ete: '☀️', automne: '🍂', hiver: '❄️' };

export function ActionBar({ game, hero, options, slots, onSlot, onEnd, timer, placement, onPreview, stance: posture, variant, escape, peek }) {
  // Une posture à choisir passe avant une variante de compétence ; les deux s'affichent de la même façon.
  const stance = posture ?? variant;
  const [tip, setTip] = useState(null);
  // Vue mobile : pas de survol. Un premier appui met la compétence au point (sa fiche s'ouvre au-dessus de la barre,
  // sa zone s'affiche sur le plateau) ; « Utiliser » dans la fiche, ou un second appui, la lance.
  const touch = useIsPhone();
  const closeTip = () => { setTip(null); setArmed(null); onPreview?.(null); };
  // Infobulle rangée à gauche de la barre (largeur en px) quand l'écran laisse la place, sinon au-dessus (null).
  const [tipDock, setTipDock] = useState(null);
  // Choix en attente (posture, case de fuite) : la barre ne montre que lui, sans le bouton de fin d'activation.
  const pending = !!stance || !!escape;
  // Le bouton cliqué quitte alors la barre sans que la souris en sorte : son infobulle part avec lui.
  const [wasPending, setWasPending] = useState(false);
  if (pending !== wasPending) { setWasPending(pending); if (pending) setTip(null); }
  const barRef = useRef(null);
  // Précisions de règle (⚙) d'une compétence : repliées, affichées tant qu'on tient Maj (l'infobulle reste courte).
  const [details, setDetails] = useState(false);
  useEffect(() => {
    const on = (e) => { if (e.key === 'Shift') setDetails(e.type === 'keydown'); };
    const off = () => setDetails(false);
    window.addEventListener('keydown', on); window.addEventListener('keyup', on); window.addEventListener('blur', off);
    return () => { window.removeEventListener('keydown', on); window.removeEventListener('keyup', on); window.removeEventListener('blur', off); };
  }, []);
  const showTip = (s) => {
    const room = (barRef.current?.getBoundingClientRect().left ?? 0) - 2 * TIP_MARGIN;
    setTipDock(room >= TIP_MIN_WIDTH ? Math.min(TIP_WIDTH, Math.floor(room)) : null);
    setTip(s);
  };
  // Compétence éveillable « armée » par un premier clic : le second clic confirme l'éveil.
  const [armed, setArmed] = useState(null);
  if (placement) {
    const team = placement.heroes;
    const placed = team.filter((h) => h.placed).length;
    const emblem = factionEmblemUrl(team[0]?.faction);
    const fr = framing(team[0]);
    return (
      <div className={`action-bar placement-bar ${fr.cls}`} style={fr.style}>
        {fr.layer}
        <div className="pl-head">
          {emblem && <img className="pl-emblem" src={emblem} alt="" draggable={false} />}
          <div>
            <div className="ab-title">Placement · {TEAM_LABEL[game.currentPlayer]}</div>
            <div className="pl-progress" aria-label={`${placed} héros placés sur ${team.length}`}>
              {team.map((h) => <i key={h.id} className={h.placed ? 'on' : ''} />)}
              <span>{placed}/{team.length} placés</span>
            </div>
            <div className="pl-hint">Choisissez un héros, puis une case de votre zone.</div>
          </div>
          {timer && <span className="pl-timer">{timer}</span>}
        </div>
        <div className="pl-heroes">
          {team.map((h) => {
            const selected = h.id === placement.selectedId, art = heroImageUrl(h), bg = factionBgUrl(h);
            return (
              <button key={h.id} type="button" disabled={h.placed} onClick={() => placement.onSelect(h.id)}
                className={`pl-hero team-${h.team} ${selected ? 'selected' : ''} ${h.placed ? 'placed' : ''} ${bg ? 'has-bg' : ''}`}
                style={bg ? { '--faction-bg': `url("${bg}")` } : undefined}
                aria-pressed={selected} aria-label={`${h.nom}${h.placed ? ' (déjà placé)' : ''}`}>
                {/* Héros à placer : le faisceau lumineux du bloc d'équipe fait le tour de sa carte. */}
                {selected && <span className="tb-beam" aria-hidden />}
                {/* Héros placé : l'onglet coché du choix d'équipe, dans l'angle de la carte. */}
                {h.placed && <span className="pl-check" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" /></svg>Placé</span>}
                <span className="pl-art">
                  {art ? <img src={art} alt="" draggable={false} /> : <span className="pl-glyph">{roleIcon(h.role)}</span>}
                </span>
                <span className="pl-info">
                  <b className="pl-name">{h.nom}{h.role && <small className="pl-role">{h.role}</small>}</b>
                  <span className="pl-stats">
                    <span title="Points de vie"><StatIcon stat="pv" size={14} />{h.stats.PV}</span>
                    <span title="Déplacement"><StatIcon stat="mouv" size={14} />{h.stats.MOUV}</span>
                    {h.stats.DIST > 0
                      ? <span title="Portée de tir"><StatIcon stat="dist" size={14} />{h.stats.DIST}</span>
                      : <span title="Allonge au corps à corps"><StatIcon stat="cac" size={14} />{h.stats.CAC}</span>}
                  </span>
                  {!h.placed && <span className="pl-state">{selected ? 'Placez-le' : 'À placer'}</span>}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }
  if (!hero) {
    // Invitation à choisir un héros : texte seul, sans cadre ni décor, lisible sur le plateau (ombre portée).
    return (
      <div className={`action-bar idle-bar plain team-${game.currentPlayer}`}>
        <div className="ab-hero">
          <div className="ab-title">{TEAM_LABEL[game.currentPlayer]}</div>
          <div className="idle-hint">Choisissez un héros à activer, sur la carte ou dans la frise.</div>
        </div>
        {timer}
      </div>
    );
  }
  // Les passifs se déclenchent seuls : ils quittent la rangée d'actions (et sa numérotation au clavier).
  const passives = slots.filter((s) => s.passive), actions = slots.filter((s) => !s.passive);
  // Épuisée (une compétence du même groupe a servi) : ne s'affiche que sur une compétence éveillée et pas déjà utilisée.
  const spent = (s) => s.exhausted && !s.used && !s.locked;
  // Éveil jumelé (Elyth) : deux compétences qu'un seul point éveille ensemble. Réunies dans un cadre, avec un bouton
  // vertical commun (deux clics, comme l'éveil ordinaire) ; chacune garde sa fiche au survol.
  const twinOf = (s) => (s.awaken && s.twinId ? actions.find((o) => o.id === s.twinId && o.awaken) : null);
  const twinArmed = (a) => armed === `${hero.id}/twin-${a.id}`;
  const renderTwins = (a, b, keys) => {
    const on = twinArmed(a), go = () => {
      if (on) { setArmed(null); setTip(null); onSlot(a, { confirmed: true }); } else setArmed(`${hero.id}/twin-${a.id}`);
    };
    return (
      <div key={`twin-${a.id}`} className={`twin-awaken ${on ? 'armed' : ''}`} onMouseLeave={() => setArmed(null)}>
        <div className="twin-pair">
        {[a, b].map((s, i) => (
          <button key={s.id} type="button" data-slot={s.id} className="slot locked awakenable by-xp twin" aria-label={`${s.name} (${s.def?.face ?? ''})`}
            onClick={go} onMouseEnter={() => { showTip(s); onPreview?.(s); }} onMouseLeave={() => { setTip(null); onPreview?.(null); }}>
            {keys[i] != null && <span className="slot-key">{keys[i]}</span>}
            <SkillIcon url={s.iconUrl} category={s.category} glyph={s.icon} size={46} title="" />
            {s.def?.face && <span className={`twin-face face-${s.def.face}`}>{s.def.face === 'nuit' ? 'Nuit' : 'Jour'}</span>}
          </button>
        ))}
        </div>
        {/* Bouton commun, à la place des deux étiquettes de coût : il court sous les deux compétences. */}
        <button type="button" className="twin-btn" onClick={go} aria-label={`Éveil jumelé : ${a.name} et ${b.name}`}>
          <span aria-hidden="true">✦</span> {on ? 'Confirmer' : 'Éveil jumelé'}
        </button>
      </div>
    );
  };
  /** Les emplacements d'un groupe, les jumelles à éveiller réunies. */
  const renderRow = (row) => {
    const done = new Set();
    return row.map(({ slot, n }) => {
      if (done.has(slot.id)) return null;
      // Lentille (Wezen) : le tir (ou l'attaque magique) et sa version courbe dans un même cadre, un seul coût au milieu.
      const curved = slot.id === 'ranged' ? row.find((r) => r.slot.id === 'lens') : null;
      if (curved) { done.add('lens'); return renderShots(slot, n, curved.slot, curved.n); }
      const mate = twinOf(slot), other = mate && row.find((r) => r.slot.id === mate.id);
      if (!other) return renderSlot(slot, n);
      done.add(mate.id);
      return renderTwins(slot, mate, [n, other.n]);
    });
  };
  const renderShots = (a, ka, b, kb) => {
    const sel = a.selected || b.selected, off = !a.enabled && !b.enabled;
    return (
      <div key="shots" className={`shot-pair ${sel ? 'selected' : ''} ${off ? 'off' : ''}`} role="group" aria-label={`${a.name} ou ${b.name}, ${a.cost}`}>
        {renderSlot(a, ka)}
        <span className="shot-or" aria-hidden="true">ou</span>
        {renderSlot(b, kb)}
      </div>
    );
  };
  const renderSlot = (s, key = null) => {
    const isArmed = !!s.awaken && armed === `${hero.id}/${s.id}`;
    const awakenCls = s.awaken ? `awakenable by-xp ${isArmed ? 'armed' : ''}` : '';
    return (
      <button key={s.id} type="button" data-slot={s.id}
        className={`slot ${touch && tip?.id === s.id ? 'm-focus' : ''} ${s.selected ? 'selected' : ''} ${s.passive ? 'passive' : ''} ${s.manual ? 'manual' : ''} ${s.used && !s.bomb ? 'used' : ''} ${s.bomb ? `bomb-${s.bomb}` : ''} ${spent(s) ? 'exhausted' : ''} ${s.locked ? 'locked' : ''} ${awakenCls} ${s.enabled || s.passive || s.awaken ? '' : 'off'}`}
        aria-disabled={!s.enabled && !s.awaken} aria-pressed={!!s.selected} aria-label={s.awaken ? `Éveiller ${s.name}` : s.name}
        onClick={() => {
          // Mobile : le premier appui ne fait que montrer la compétence (une compétence déjà choisie se désélectionne direct).
          if (touch && tip?.id !== s.id && !s.selected) { setArmed(null); showTip(s); onPreview?.(s); return; }
          if (touch && s.passive) { closeTip(); return; }
          if (!s.awaken) { if (touch) closeTip(); onSlot(s); return; }
          if (isArmed || touch) { setArmed(null); setTip(null); if (touch) onPreview?.(null); onSlot(s, { confirmed: true }); } else setArmed(`${hero.id}/${s.id}`);
        }}
        onMouseEnter={touch ? undefined : () => { showTip(s); onPreview?.(s); }}
        onMouseLeave={touch ? undefined : () => { setTip(null); setArmed(null); onPreview?.(null); }}>
        {key != null && <span className="slot-key">{key}</span>}
        <SkillIcon url={s.iconUrl} category={s.category} glyph={s.icon} size={s.passive ? 44 : 46} title="" />
        {s.locked && !s.awaken && <LockIcon size={s.passive ? 16 : 20} className="slot-lock" />}
        {s.awaken && <span className="slot-awaken" aria-hidden="true">✦</span>}
        {s.selected && <span className="slot-armed" aria-hidden="true" />}
        {s.count > 0 && <span className="slot-count" title={`${s.count} en jeu`}>{s.count}</span>}
        {(!s.passive || s.awaken || s.locked) && (
          <span className="slot-cost">
            {s.awaken ? (isArmed ? 'Confirmer' : 'Éveiller')
              : s.locked ? 'Bloquée' : s.bomb === 'ready' ? 'Larguer' : s.bomb === 'waiting' ? 'En attente' : s.used ? 'Utilisée' : spent(s) ? 'Épuisé' : s.unmet ? 'Manquée' : s.confirm ? 'Valider' : s.selected ? 'Ciblez' : s.cost}
          </span>
        )}
      </button>
    );
  };
  const frame = factionFrameUrl(hero);
  const fr = framing(hero), plate = !!fr.layer;
  // États actifs du héros (bonus, malus, conditions), rappelés à côté des passifs : cercle vert (bonus) ou rouge (malus).
  // Clairière des saisons : la saison du tour s'affiche en tête, bonus (vert) ou malus (rouge) ; le +2 MOUV du
  // printemps n'est pas répété à part.
  const season = seasonOf(game);
  const omen = game.augure?.last?.team === hero.team ? game.augure.last : null;
  const states = [
    ...(season ? [{
      key: 'season', iconKey: `saisons/${season.id}`, icon: SEASON_GLYPH[season.id], ring: POLARITY_COLOR[season.bonus ? 'bonus' : 'malus'],
      label: season.nom, detail: `${season.effet} · Jusqu'à la fin du tour de jeu`, kind: `Saison · ${season.bonus ? 'bonus' : 'malus'}`,
    }] : []),
    // Sanctuaire des augures : le présage qui a frappé le camp du héros en début de tour.
    ...(omen ? [{
      key: 'omen', iconKey: `arenes/${omen.id}`, icon: '◈', ring: POLARITY_COLOR[OMENS[omen.id].bonus ? 'bonus' : 'malus'],
      label: OMENS[omen.id].nom, detail: `${OMENS[omen.id].effet(omen.n)} · Présage de ce tour`, kind: `Présage · ${OMENS[omen.id].bonus ? 'bonus' : 'malus'}`,
    }] : []),
    ...heroStatuses(hero).filter((st) => (!season || st.src !== season.nom) && (!omen || st.src !== OMENS[omen.id].nom)),
  ];
  const perched = passives.length > 0 || states.length > 0;
  return (
    <div ref={barRef} className={`action-bar ${fr.cls} ${perched && !pending ? 'has-passives' : ''} ${peek && !peek.live ? 'peek' : ''}`} style={fr.style}>
      {fr.layer}
      <div className={`ab-hero ${heroImageUrl(hero) ? 'has-bust' : ''} ${hero.greyCat ? 'grey-cat' : ''}`}>
        {heroImageUrl(hero)
          ? (
            // Le héros entier, debout dans la barre : le haut du corps dépasse du cadre.
            <div className="ab-bust" aria-hidden="true">
              <img src={heroImageUrl(hero)} alt="" draggable={false} />
            </div>
          )
          : <Portrait hero={hero} size={52} />}
        {/* Cartouche du héros actif : une plaque sur le fond de cadre de sa faction. */}
        <div className={`ab-res ${frame ? 'has-frame' : ''} ${plate ? 'plate' : ''}`}
          style={{ '--frame-bg': frame ? `url("${frame}")` : undefined, '--fc': FACTIONS_INFO[hero.faction]?.color }}>
          {/* Le nom, puis la vie et l'armure (mêmes barres que les cartes d'équipe). Les PE de l'équipe sont dans sa jauge, en haut de l'écran ;
              le mouvement restant se lit sur le plateau (cases atteignables). */}
          <div className="ab-name">
            <span>{hero.nom}</span>
          </div>
          {hero.greyCat ? <span className="ab-vitals ab-grey">Un Shado qui ne s'est pas montré</span> : <VitalBars hero={hero} className="ab-vitals" />}
        </div>
      </div>
      {escape ? (
        // Fuite en cours : le dé lancé, et la case d'arrivée à cliquer sur le plateau.
        <div className="ab-stance ab-escape" style={{ '--cat': CATEGORY_STYLE[escape.slot?.category]?.bg }}>
          <div className="abs-head">
            {escape.slot && <SkillIcon url={escape.slot.iconUrl} category={escape.slot.category} glyph={escape.slot.icon} size={50} title="" />}
            <div>
              <div className="abs-name">{escape.slot?.name ?? 'Fuite'}</div>
              <div className="abs-hint">Choisissez la case d'arrivée</div>
            </div>
          </div>
          <div className="abs-roll" title={`1D${escape.max} : ${escape.range}`}>
            <small>1D{escape.max}</small>
            <div className="abs-faces">
              {Array.from({ length: escape.max }, (_, i) => <b key={i} className={i + 1 === escape.range ? 'on' : ''}>{i + 1}</b>)}
            </div>
          </div>
          <p className="abs-text">
            <b>Fuite de {escape.range} case{escape.range > 1 ? 's' : ''}.</b> Cliquez une case libre en surbrillance autour de {escape.nom} :
            téléportation immédiate.{escape.disengaged ? ' Corps à corps quitté.' : ''}
          </p>
        </div>
      ) : stance ? (
        // Posture à choisir : la barre ne montre que cette compétence et ses options, rien d'autre n'est jouable avant.
        <div className="ab-stance" style={{ '--cat': CATEGORY_STYLE[stance.slot.category]?.bg }}>
          <div className="abs-head">
            <SkillIcon url={stance.slot.iconUrl} category={stance.slot.category} glyph={stance.slot.icon} size={50} title="" />
            <div>
              <div className="abs-name">{stance.slot.name}</div>
              <div className="abs-hint">{stance.hint ?? 'Choisissez l\'effet de ce tour'}</div>
            </div>
          </div>
          <div className="abs-choices">
            {stance.variants.map((v, i) => {
              const why = stance.disabled?.(v) ?? null;
              return (
                <button key={v.key ?? v.label} type="button" className={`abs-choice ${v.swatchOnly ? 'tint' : v.scar ? 'scar' : v.art?.skill ? 'art loot' : v.art ? 'art' : ''}`} disabled={!!why}
                  style={v.swatchOnly ? { '--tint': v.swatch } : undefined} aria-label={v.swatchOnly ? v.label : undefined}
                  title={v.tip ? undefined : why ?? v.detail} onClick={() => stance.onPick(i)}
                  onMouseEnter={() => { if (v.tip) showTip(v.tip); stance.onHover?.(i); }} onMouseLeave={() => { if (v.tip) setTip(null); stance.onHover?.(null); }}
                  onFocus={() => { if (v.tip) showTip(v.tip); stance.onHover?.(i); }} onBlur={() => { if (v.tip) setTip(null); stance.onHover?.(null); }}>
                  <span className="slot-key">{i + 1}</span>
                  {/* Choix par couleur (Courant marin) : la couleur de la zone sur le plateau, rien d'autre. */}
                  {v.swatchOnly ? null : v.scar ? <ScarChoice n={v.scar} /> : v.art ? (
                    // Choix illustré : les icônes peintes de ce qu'il change, le résultat en gros, la précision dessous.
                    <span className="ch-art">
                      <span className="ch-pics">{v.art.skill ? <SkillIcon url={v.art.skill.url} category={v.art.skill.category} size={40} title="" /> : v.art.icons.map((name) => <GameIcon key={name} name={name} size={30} fallback="" />)}</span>
                      {v.art.skill
                        // Butin (Pillage) : le nom et le coût ; coût en rouge si les PE manquent, sinon la raison en court.
                        ? <span className="ch-text"><b>{v.art.title}</b><small className={why ? 'ch-why' : 'ch-cost'}>{why && !v.noPe ? why : v.art.sub}</small></span>
                        : <span className="ch-text"><b>{v.art.title}</b><small>{why ?? v.art.sub}</small></span>}
                    </span>
                  ) : <><b>{v.swatch && <i className="ch-swatch" style={{ background: v.swatch }} aria-hidden="true" />}{v.label}{why ? ` (${why.toLowerCase()})` : ''}</b><small>{v.detail}</small></>}
                </button>
              );
            })}
          </div>
          {stance.onCancel && <button type="button" className="abs-cancel" onClick={stance.onCancel}>Annuler<kbd>Échap</kbd></button>}
        </div>
      ) : (
        <>
        {perched && (
          // Passifs du héros, au-dessus de son nom : des bulles sans légende (le titre suffit), détail au survol.
          // Puis ses états actifs, au même endroit.
          <div className="ab-passives">
          {passives.length > 0 && (
          <div className="abp-group">
            <div className="abp-title">Passifs</div>
            <div className="abp-row">
              {passives.map((s) => renderSlot(s))}
              {options.stance && (
                // Posture choisie pour ce tour (Tranchoir courroucé) : rappelée à côté des passifs.
                <span className="abp-stance" title={options.stance.detail}>
                  <small>{options.stance.nom} · ce tour</small><b>{options.stance.label}</b>
                </span>
              )}
            </div>
          </div>
          )}
          {states.length > 0 && (
            <div className="abp-group abp-states">
              <div className="abp-title">États</div>
              <div className="abp-row">
                {states.map((st) => (
                  <span key={st.key} className="abp-state" tabIndex={0} aria-label={`${st.label}${st.detail ? ` — ${st.detail}` : ''}`}
                    style={{ '--ring': st.ring }}>
                    <StateIcon name={st.iconKey} ring={st.ring} size={44}
                      fallback={st.stat && MOD_STAT[st.stat] ? <><StatIcon stat={MOD_STAT[st.stat]} size={22} />{st.icon}</> : st.icon} />
                    {st.turns > 1 ? <em className="abs-turns">{st.turns}</em> : null}
                    {st.count ? <em className="st-stack">×{st.count}</em> : null}
                    {/* Info-bulle aux couleurs de l'état, au-dessus de son icône. */}
                    <span className="abs-tip" role="tooltip">
                      <span className="abs-tip-head">
                        <span className="abs-tip-ico"><StateIcon name={st.iconKey} ring={st.ring} size={38} fallback={st.icon} /></span>
                        <span className="abs-tip-titles">
                          <span className="abs-tip-kind">{st.kind ?? POLARITY_NAME[st.ring] ?? 'État'}{st.turns > 0 ? ` · ${st.turns} tour${st.turns > 1 ? 's' : ''}` : ''}</span>
                          <b>{st.label}</b>
                        </span>
                      </span>
                      {st.detail && <small>{st.detail.split(' · ').map((d) => <span key={d}><StatusText text={d} /></span>)}</small>}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}
          </div>
        )}
        <div className="ab-slots">
          {groupSlots(actions).map((g) => (
            <div key={g.key} className={`ab-group ${g.key}`}>
              <div className="ab-group-title">{g.label}</div>
              <div className="ab-group-row">{renderRow(g.slots)}</div>
            </div>
          ))}
        </div>
        </>
      )}
      {tip && (
        <div className={`slot-tip ${tipDock ? 'docked' : ''} ${touch ? 'touch' : ''}`}
          style={{ '--cat': CATEGORY_STYLE[tip.category]?.bg, '--tip-w': tipDock ? `${tipDock}px` : undefined }}>
          <div className="tip-head">
            <SkillIcon url={tip.iconUrl} category={tip.category} glyph={tip.icon} size={44} title="" />
            <div>
              <div className="tip-name">{tip.name}</div>
              <div className="tip-tags">
                <span className="tip-cat">{CATEGORY_STYLE[tip.category]?.label}</span>
                {!tip.passive && <span className="tip-cost">{tip.cost}</span>}
              </div>
            </div>
            {tip.dice > 0 && (
              <span className="tip-dice" title={`${tip.dice} dé${tip.dice > 1 ? 's' : ''} lancé${tip.dice > 1 ? 's' : ''}`}>
                <b>{tip.dice}</b><GameIcon name="ui/des" size={26} fallback="🎲" />
              </span>
            )}
          </div>
          <p className="tip-desc"><RichText text={tip.desc} /></p>
          {tip.note && (details
            ? <p className="tip-note"><GameIcon name="ui/regle" size={14} fallback="⚙" /> {tip.note}</p>
            : <p className="tip-more"><GameIcon name="ui/regle" size={12} fallback="⚙" /> <kbd>Maj</kbd> précisions de règle</p>)}
          {tip.passive && <p className="tip-foot">{tip.foot ?? (tip.used ? 'Déjà déclenchée ce tour.' : 'Se déclenche automatiquement.')}</p>}
          {tip.awaken
            ? (
              <p className="tip-awaken">
                ✦ <b>{tip.twinId ? 'Éveil jumelé' : 'Éveil disponible'}</b> (1 point d'éveil) : {tip.twinId ? 'cliquez deux fois pour éveiller ensemble sa compétence de jour et celle de nuit.' : 'cliquez deux fois pour éveiller cette compétence.'}
              </p>
            )
            : tip.reason && <p className="tip-reason">⛔ {tip.reason}</p>}
          {touch && (() => {
            // La compétence telle qu'elle est maintenant (la fiche garde celle du moment de l'appui).
            const live = slots.find((o) => o.id === tip.id) ?? tip, can = !live.passive && (live.enabled || live.awaken);
            return (
              <p className="tip-actions">
                <button type="button" className="btn" onClick={closeTip}>Fermer</button>
                {!live.passive && (
                  <button type="button" className="btn primary" disabled={!can}
                    onClick={() => { closeTip(); onSlot(live, live.awaken ? { confirmed: true } : undefined); }}>
                    {live.awaken ? 'Éveiller' : live.confirm ? 'Valider' : `Utiliser · ${live.cost}`}
                  </button>
                )}
              </p>
            );
          })()}
        </div>
      )}
      {(!pending || timer) && (
        <div className="ab-end">
          {timer}
          {peek ? (
            // Aperçu : on regarde un héros qu'on ne joue pas ; le bouton referme l'aperçu.
            <button type="button" className={`end-btn peek-btn ${peek.live ? 'back-btn' : ''}`} onClick={peek.onClose}>
              {peek.live && <span className="back-arrow" aria-hidden="true" />}
              {peek.back ? `Revenir à ${peek.back}` : 'Fermer'}<small>{peek.note ?? (peek.activated ? 'Déjà joué · Échap' : 'Aperçu · Échap')}</small>
            </button>
          ) : !pending && onEnd && <button type="button" className="end-btn" onClick={onEnd}>Fin d'activation<kbd className="key-space">Espace</kbd></button>}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Dés du dernier jet
// ---------------------------------------------------------------------------

/** `disabled(variante)` : raison pour laquelle une option n'est pas disponible (Kaliana : totem déjà en jeu), ou null. */
/**
 * Scarification (Skara) : un choix illustré. À gauche le prix (une goutte de sang par PV perdu), à droite le gain
 * (les dés d'attaque, pleins s'ils sont sûrs, en pointillé s'ils dépendent du jet).
 */
const SCAR_GAIN = { 1: { text: '+1D', sure: 1, maybe: 0, sub: 'd\'attaque' }, 2: { text: '+1 à 3 dés', sure: 1, maybe: 2, sub: 'd\'attaque · 1D3' }, 3: { text: '+2 à 4 dés', sure: 2, maybe: 2, sub: 'd\'attaque · 1D3+1' } };
function ScarChoice({ n }) {
  const g = SCAR_GAIN[n];
  const die = (key, maybe) => (
    <svg key={key} className={maybe ? 'maybe' : ''} viewBox="0 0 16 16" aria-hidden>
      <rect x="1.5" y="1.5" width="13" height="13" rx="3" /><circle cx="5.2" cy="5.2" r="1.3" /><circle cx="10.8" cy="10.8" r="1.3" /><circle cx="8" cy="8" r="1.3" />
    </svg>
  );
  return (
    <span className="scar-art">
      <span className="sc-cost">
        <span className="sc-pics">{Array.from({ length: n }, (_, i) => <svg key={i} viewBox="0 0 16 16" aria-hidden><path d="M8 1c2.6 3.6 4.6 6.2 4.6 8.8A4.6 4.6 0 0 1 3.4 9.8C3.4 7.2 5.4 4.6 8 1z" /></svg>)}</span>
        <b>−{n} PV</b><small>saignement</small>
      </span>
      <svg className="sc-arrow" viewBox="0 0 20 12" aria-hidden><path d="M1 6h15M12 2l5 4-5 4" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <span className="sc-gain">
        <span className="sc-pics">{Array.from({ length: g.sure }, (_, i) => die(`s${i}`, false))}{Array.from({ length: g.maybe }, (_, i) => die(`m${i}`, true))}</span>
        <b>{g.text}</b><small>{g.sub}</small>
      </span>
    </span>
  );
}

// ---------------------------------------------------------------------------
// Fenêtres de phase
// ---------------------------------------------------------------------------

export function PhaseOverlay({ game, dispatch, onExit, feats = [], aiTeam = null, online = false, solo = false }) {
  // Même composant pour le lancer et le choix : il garde le fil du duel de dés d'une phase à l'autre.
  if (game.phase === 'INITIATIVE' || game.phase === 'CHOOSE_FIRST') return <InitiativeModal game={game} dispatch={dispatch} aiTeam={aiTeam} />;
  // Citadelle du Soleil : l'annonce de l'offrande au Soleil, puis la fenêtre de fin de tour (où chaque camp la fait).
  if (game.phase === 'CLEANUP' && game.map?.offrande && game.tdj < LAST_TDJ) {
    return <OfferingPhase key={game.tdj} game={game} dispatch={dispatch} aiTeam={aiTeam} online={online} solo={solo} />;
  }
  if (game.phase === 'CLEANUP') return <CleanupModal game={game} dispatch={dispatch} aiTeam={aiTeam} online={online} solo={solo} />;
  if (game.phase === 'END') return <VictoryModal game={game} onExit={onExit} feats={feats} />;
  return null;
}

/** Offrande au Soleil : l'annonce passe toute seule, puis la fenêtre de fin de tour. */
function OfferingPhase({ game, dispatch, aiTeam, online, solo }) {
  const [announced, setAnnounced] = useState(false);
  const done = useCallback(() => setAnnounced(true), []);
  return announced ? <CleanupModal game={game} dispatch={dispatch} aiTeam={aiTeam} online={online} solo={solo} />
    : <OfferingAnnounce game={game} onDone={done} />;
}

const Modal = ({ title, children, className = '' }) => (
  <div className="modal-back">
    <div className={`modal-box ${className}`}>
      <h2>{title}</h2>
      {children}
    </div>
  </div>
);

/**
 * Fin du tour : chaque équipe peut dépenser ses PE restants pour retirer un malus (1 PE chacun).
 * Par équipe : PE restants, puis chaque héros touché avec ses malus (icône, effet, bouton « Retirer »).
 */
/** Fin de tour contre l'IA : temps laissé au joueur avant d'être déclaré prêt d'office. */
const CLEANUP_SECONDS = 15;
function CleanupModal({ game, dispatch, aiTeam = null, online = false, solo = false }) {
  // `online` : le camp `aiTeam` est un adversaire sur son propre écran, pas l'IA.
  const ready = game.cleanupReady ?? {};
  const removable = (h) => heroStatuses(h).filter((st) => st.tone === 'cond' && CONDITIONS[st.name]?.removable);
  const dot = (h) => h.conditions.reduce((n, c) => n + dotOf(h, c.nom), 0);
  // Citadelle du Soleil : sans malus à retirer d'aucun côté, la fenêtre ne montre que l'offrande.
  const showMalus = !game.map?.offrande || game.heroes.some((h) => h.alive && !h.decoy && !h.minion && removable(h).length);
  // Contre l'IA : le joueur a CLEANUP_SECONDS pour retirer ses malus ; à zéro, il est déclaré prêt et le tour reprend.
  const human = aiTeam === 'A' ? 'B' : aiTeam === 'B' ? 'A' : null;
  // Offrande au Soleil (obligatoire) : le chrono ne part qu'une fois l'offrande du joueur faite.
  const waiting = !solo && !!human && !ready[human] && !offeringDue(game, human);
  // Insecti-cycle : le joueur Hexapoda a deux fois plus de temps tant que son changement de cycle est possible.
  const shiftable = !!human && !!insectiShiftOptions(game, human, LAST_TDJ);
  const [left, setLeft] = useState(shiftable ? CLEANUP_SECONDS * 2 : CLEANUP_SECONDS);
  // La fenêtre ne s'est ouverte que pour le changement de cycle de l'IA : le joueur n'a rien à faire ici, il est prêt d'office.
  // (Jugé à l'ouverture : après son changement de cycle, le joueur valide lui-même l'écran.)
  const [idle] = useState(() => !!human && !shiftable && !game.map?.offrande && !game.heroes.some((h) => h.alive && !h.decoy && !h.minion && game.pe[h.team] > 0
    && h.conditions.some((c) => CONDITIONS[c.nom]?.removable)));
  useEffect(() => {
    if (waiting && idle) dispatch({ type: 'READY_TDJ', team: human });
  }, [waiting, idle, human, dispatch]);
  useEffect(() => {
    if (!waiting) return undefined;
    const id = setInterval(() => setLeft((n) => Math.max(0, n - 1)), 1000);
    return () => clearInterval(id);
  }, [waiting]);
  useEffect(() => {
    if (waiting && left <= 0) dispatch({ type: 'READY_TDJ', team: human });
  }, [waiting, left, human, dispatch]);
  return (
    <div className="modal-back">
      <div className="cu-stack">
      <div className="modal-box cleanup-modal">
      <h2>{`Fin du tour ${game.tdj}`}</h2>
      {showMalus && <p className="cu-intro">
        Les malus de dégâts s'appliquent maintenant. Chaque équipe peut dépenser ses <b>PE restants</b> pour en retirer
        (<b>1 PE</b> par malus) ; les PE non utilisés sont perdus.{!solo && <> Le tour reprend quand <b>les deux camps</b> sont prêts.</>}
      </p>}
      {/* Insecti-cycle des Hexapoda : sur toute la largeur, au-dessus des deux camps (visible des deux joueurs). */}
      {/* Visible du seul joueur Hexapoda : contre l'IA, son bloc à elle reste caché (à deux sur cet écran, il s'affiche). */}
      {Object.keys(game.insecti ?? {}).filter((team) => team !== aiTeam && aiTeam !== 'both').map((team, _, all) => (
        <InsectiChoice key={team} game={game} team={team} dispatch={dispatch} showTeam={all.length > 1} locked={!!ready[team]} />
      ))}
      {/* Citadelle du Soleil : l'offrande, obligatoire, des deux camps côte à côte. */}
      {game.map?.offrande && game.tdj < LAST_TDJ && <OfferingTeams game={game} aiTeam={aiTeam} online={online} dispatch={dispatch} />}
      {showMalus && <div className="cu-teams">
        {['A', 'B'].map((team) => {
          const heroes = game.heroes.filter((h) => h.team === team && h.alive && !h.decoy && !h.minion && removable(h).length);
          const faction = game.heroes.find((h) => h.team === team)?.faction;
          const pe = game.pe[team];
          return (
            <section key={team} className={`cu-team team-${team}`}>
              <header>
                {factionEmblemUrl(faction) && <img className="cu-emblem" src={factionEmblemUrl(faction)} alt="" />}
                <b>{TEAM_LABEL[team]}</b>
                <span className="cu-pe" title="PE restants de l'équipe">
                  {Array.from({ length: TEAM_PE }, (_, i) => <i key={i} className={i < pe ? 'full' : ''} />)}
                  <em><StatIcon stat="pe" size={16} />{pe} PE</em>
                </span>
              </header>
              {heroes.length === 0 && <p className="cu-none">Aucun malus à retirer.</p>}
              {heroes.map((h) => (
                <div key={h.id} className="cu-hero">
                  <div className="cu-who">
                    {heroImageUrl(h) ? <img src={heroImageUrl(h)} alt="" /> : <span>{roleIcon(h.role)}</span>}
                    <div>
                      <b>{h.nom}</b>
                      <small><StatIcon stat="pv" size={13} />{h.pv}/{h.stats.PV} PV{dot(h) ? <em> · −{dot(h)} PV à la fin du tour</em> : null}</small>
                    </div>
                  </div>
                  <ul className="cu-conds">
                    {removable(h).map((st) => (
                      <li key={st.key} title={st.detail} style={{ '--tone': st.color ?? st.ring }}>
                        <StateIcon name={st.iconKey} ring={st.ring} size={38} fallback={st.icon} />
                        <span className="cu-txt"><b>{st.name}</b><small>{st.short}</small></span>
                        <button type="button" className="btn cu-btn" disabled={pe < 1 || ready[team] || team === aiTeam || aiTeam === 'both'}
                          onClick={() => dispatch({ type: 'CLEANSE', heroId: h.id, condition: st.name })}>
                          Retirer · 1 <StatIcon stat="pe" size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          );
        })}
      </div>}
      {solo && <button type="button" className="btn primary cu-go" onClick={() => dispatch({ type: 'END_TDJ' })}>Appliquer les malus et continuer</button>}
      </div>
      {/* Sous la fenêtre : un bouton « Je suis prêt » par camp, comme avant le combat ; validé, un sceau vert « Prêt ». */}
      {!solo && (
        <div className="cu-ready-row">
          {/* Entre les deux boutons : le chrono du joueur, le même cadran que celui des activations. */}
          <span className="cu-clock">
            {waiting && (
              <span key={left <= 5 ? `c${left}` : 'clock'} className={`turn-timer cu-timer ${left <= 10 ? 'low' : ''} ${left <= 5 ? 'urgent' : ''}`}
                style={{ '--p': `${(left / CLEANUP_SECONDS) * 100}%` }} role="timer" aria-label={`Validation automatique dans ${left} secondes`}
                title="À zéro, vous êtes déclaré prêt et le tour reprend">
                <span>{left}</span>
              </span>
            )}
          </span>
          {['A', 'B'].map((team) => (ready[team]
            // Sceau vert pour les deux camps (pas la couleur de l'équipe), avec le nom de celui qui a validé.
            ? <span key={team} className="cu-seal"><span className="cu-check" aria-hidden="true">✓</span><span className="cu-who"><small>{TEAM_LABEL[team]}</small>Prêt</span></span>
            : team === aiTeam || aiTeam === 'both'
              ? <span key={team} className={`cu-pending team-${team}`}>{online ? 'Votre adversaire termine…' : 'L\'IA termine…'}</span>
              : (
                <button key={team} type="button" className={`cu-ready-btn team-${team}`} disabled={offeringDue(game, team)}
                  title={offeringDue(game, team) ? 'Faites d\'abord votre offrande au Soleil.' : undefined} onClick={() => dispatch({ type: 'READY_TDJ', team })}>
                  <small>{TEAM_LABEL[team]}</small>Je suis prêt
                </button>
              )))}
        </div>
      )}
      </div>
    </div>
  );
}
