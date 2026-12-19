/**
 * Écran de sélection en face à face, première étape : chaque joueur choisit sa faction. Chaque côté présente la
 * faction sur son décor : emblème, accroche, tous ses héros, forces, faiblesses et compétences signatures.
 * Une fois les deux factions validées, on passe à la sélection des héros (HeroDraft.jsx), puis au combat.
 */
import { createPortal } from 'react-dom';
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import herosData from '../data/HerosData.json';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { FACTIONS_LORE } from '../data/factionsLore';
import { roleIcon, roleIconName, TEAM_LABEL } from '../ui/constants';
import { CATEGORY_STYLE, skillCategory, isTwoFaced } from '../ui/heroUi';
import { makeHero, skillDef } from '../engine/game';
import { tileUrl, faceFocus, heroSelectionAnim, hasFightPoses, hasCinematic, hasPresentation, heroVideoUrl, talentFrames, factionBgUrl, factionEmblemUrl, heroImageUrl, heroSheetRatio, heroSize, heroStandBoost, skillIconUrl } from './sprites';
import SkillIcon from './SkillIcon';
import { HeroSheet } from './TeamPanel';
import { RichText } from './Hud';
import { CinePlayer, SelectionPlayer } from './HeroCinematic';
import ghostDuelUrl from '../assets/ui/selection/fantome-duel.png';
import welcomeUrl from '../assets/ui/accueil-campagne.webp';
// Duel en ligne : le salon d'attente de chaque faction (docs/prompts-salons.md), montré pendant que l'adversaire
// choisit : src/assets/ui/salons/<faction>.webp, pris s'il existe.
const LOUNGES = Object.fromEntries(Object.entries(import.meta.glob('../assets/ui/salons/*.{webp,png,jpg}', { eager: true, query: '?url', import: 'default' }))
  .map(([path, url]) => [path.replace(/^.*\//, '').replace(/\.\w+$/, ''), url]));
const START_COUNTDOWN = 5; // secondes entre les deux factions validées et l'initiative, en ligne
const loungeOf = (faction) => LOUNGES[String(faction ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()];
import './rpg.css';
import './selection.css';
import GameIcon from './GameIcon';
import StatIcon from './StatIcon';
import HeroDraft from './HeroDraft';
import { aiFactionPick } from '../ai/duel';
import InitiativeModal from './InitiativeModal';
import { drawArena } from '../ui/arenaDraw';
import { initiativeRevealMs } from '../ui/initiativeTiming';
import { useIsMobile } from '../ui/useMobile';
import './mobile.css';
import { MobilePage } from './MobilePage';

const HEROES = herosData.HerosData;
// Factions par ordre alphabétique.
const FACTIONS = [...new Set(HEROES.map((h) => h.faction))].sort((a, b) => a.localeCompare(b, 'fr'));
/** Héros de la faction ; un héros annoncé (`bientot`) n'y paraît qu'une fois son image prête. */
const teamOf = (faction) => HEROES.filter((h) => h.faction === faction && (!h.bientot || heroImageUrl(h)));
/** Présentation d'une faction (anneau des héros, fiches) : par ordre alphabétique, le premier mis en avant. */
const alphaOf = (heroes) => [...heroes].sort((x, y) => x.nom.localeCompare(y.nom, 'fr'));
const heroByName = (nom) => HEROES.find((h) => h.nom === nom);

/** Emblème de la faction ; sans `size`, sa taille vient de la feuille de style (médaillons du choix de faction). */
function Emblem({ faction, size }) {
  const url = factionEmblemUrl(faction);
  return url
    ? <img className="emblem" src={url} alt="" draggable={false} style={size ? { width: size, height: size } : undefined} />
    : <span className="emblem emoji" style={size ? { fontSize: size * 0.6 } : undefined}>{FACTIONS_INFO[faction]?.icon ?? '◆'}</span>;
}

/**
 * `aiTeam` (partie contre l'IA) : ce camp est joué par l'IA. Seul le joueur choisit sa faction, sur tout l'écran ; celle
 * de l'IA reste secrète jusqu'à l'écran suivant : tirée au sort à la validation, jamais la même que celle du joueur.
 * L'IA choisit ensuite ses héros elle-même.
 */
export default function SelectionScreen({ onStartGame, onBack, aiTeam: aiSide = null, aiLevel = null, net = null }) {
  // Duel en ligne (`net` : { team, pre, send }) : chacun est sur son écran. L'adversaire tient la place de l'IA
  // (son camp ne se joue pas ici) et l'avancée vient du journal partagé (`net.pre`, src/net/pregame.js).
  const aiTeam = net ? (net.team === 'A' ? 'B' : 'A') : aiSide;
  const [localPicks, setPicks] = useState({ A: null, B: null });
  const sent = net ? net.pre.factions[net.team] : null; // ma faction, une fois validée
  const picks = !net ? localPicks : net.pre.phase === 'factions' ? { ...localPicks, [net.team]: sent ?? localPicks[net.team] } : net.pre.factions;
  // Étapes : choix des factions, puis l'initiative sur l'arène tirée au sort, puis la sélection des héros.
  const [localStep, setStep] = useState('factions');
  // En ligne, les deux factions validées : on reste 5 s sur le salon d'attente, un compte à rebours au milieu,
  // avant l'initiative (les deux écrans le voient au même moment).
  const netPhase = net?.pre.phase;
  const [seenPhase, setSeenPhase] = useState(netPhase);
  const [countdown, setCountdown] = useState(0); // secondes restantes, 0 = pas de compte à rebours
  if (netPhase !== seenPhase) {
    setSeenPhase(netPhase);
    if (seenPhase === 'factions' && netPhase !== 'factions') setCountdown(START_COUNTDOWN);
  }
  useEffect(() => {
    if (!countdown) return undefined;
    const id = setTimeout(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    return () => clearTimeout(id);
  }, [countdown]);
  const step = !net ? localStep : netPhase === 'factions' || countdown ? 'factions' : netPhase === 'initiative' ? 'initiative' : 'heroes';
  // Arène de la partie et jet d'initiative, joués avant le choix des héros : { map, initiative, firstPlayer }.
  const [localSetup, setSetup] = useState(null);
  const netMap = net?.pre.map, netInit = net?.pre.initiative, netFirst = net?.pre.firstPlayer;
  const netSetup = useMemo(() => (netMap ? { map: netMap, initiative: netInit ?? null, firstPlayer: netFirst ?? null } : null), [netMap, netInit, netFirst]);
  const setup = net ? netSetup : localSetup;
  const pick = (team, f) => { if (!sent) setPicks((p) => ({ ...p, [team]: f })); };
  const human = aiTeam === 'A' ? 'B' : 'A';
  /** Valider : contre l'IA, c'est là qu'elle prend sa faction (une autre que celle du joueur). */
  const validate = () => {
    if (net) { if (!sent && picks[human]) net.send({ type: 'PRE_FACTION', faction: picks[human] }); return; }
    if (aiTeam) {
      const others = FACTIONS.filter((f) => f !== picks[human]);
      setPicks((p) => ({ ...p, [aiTeam]: aiFactionPick(others, picks[human], aiLevel) }));
    }
    setSetup({ map: drawArena(), initiative: null, firstPlayer: null });
    setStep('initiative');
  };
  /** L'écran d'initiative parle au moteur par des actions : ici, le jet et le choix se jouent sans partie. */
  const initDispatch = useCallback((action) => {
    if (net) {
      // Le jet sort de la graine : l'hôte le déclenche, les deux écrans le voient. Seul le vainqueur choisit.
      if (action.type === 'ROLL_INITIATIVE') { if (net.team === 'A') net.send({ type: 'PRE_ROLL' }); }
      else if (action.type === 'CHOOSE_FIRST' && net.pre.initiative?.winner === net.team) net.send({ type: 'PRE_FIRST', startFirst: !!action.startFirst });
      return;
    }
    if (action.type === 'ROLL_INITIATIVE') {
      const d = () => 1 + Math.floor(Math.random() * 6);
      const ties = [];
      let A, B;
      for (;;) {
        A = [d(), d()]; B = [d(), d()];
        if (A[0] + A[1] !== B[0] + B[1] || ties.length >= 49) break;
        ties.push({ A, B });
      }
      setSetup((s) => (s.initiative ? s : { ...s, initiative: { A, B, winner: A[0] + A[1] > B[0] + B[1] ? 'A' : 'B', rerolls: ties.length, ties } }));
    } else if (action.type === 'CHOOSE_FIRST') {
      setSetup((s) => ({ ...s, firstPlayer: action.startFirst ? s.initiative.winner : (s.initiative.winner === 'A' ? 'B' : 'A') }));
      setStep('heroes');
    }
  }, [net]);
  // L'IA qui gagne le jet prend l'initiative, après le temps de voir les dés et le verdict.
  const aiWon = step === 'initiative' && !net && !!aiTeam && setup?.initiative?.winner === aiTeam;
  const initOf = setup?.initiative;
  useEffect(() => {
    if (!aiWon) return undefined;
    const id = setTimeout(() => initDispatch({ type: 'CHOOSE_FIRST', startFirst: true }), initiativeRevealMs(initOf) + 3500);
    return () => clearTimeout(id);
  }, [aiWon, initOf, initDispatch]);
  // Fiche détaillée ouverte : camp et héros (brut). Les flèches passent aux autres héros de la même faction,
  // dans l'ordre de la scène, sans boucler.
  const [sheet, setSheet] = useState(null); // { team, raw }
  const sheetLineup = sheet ? alphaOf(teamOf(sheet.raw.faction)) : [];
  const sheetIdx = sheet ? sheetLineup.findIndex((h) => h.nom === sheet.raw.nom) : -1;
  const neighbour = (d) => {
    const raw = sheetLineup[sheetIdx + d];
    return raw ? { nom: raw.nom, go: () => setSheet((s) => ({ ...s, raw })) } : null;
  };
  const sheetHero = useMemo(() => (sheet ? makeHero(sheet.raw, sheet.team) : null), [sheet]);
  const ready = aiTeam ? !!picks[human] : picks.A && picks.B;
  const waiting = !!sent; // en ligne : ma faction est validée, j'attends celle de l'adversaire
  const mobile = useIsMobile();
  // Vue mobile : un joueur à la fois, Joueur 1 puis Joueur 2, chacun sur son écran (contre l'IA : le joueur seul).
  const [mTeam, setMTeam] = useState(human);

  if (step === 'initiative' && setup) {
    const pseudo = { phase: setup.initiative ? 'CHOOSE_FIRST' : 'INITIATIVE', initiative: setup.initiative, map: setup.map, heroes: [] };
    return <InitiativeModal game={pseudo} dispatch={initDispatch} aiTeam={aiTeam} factions={picks} />;
  }
  if (step === 'heroes') {
    return <HeroDraft factions={picks} aiTeam={aiSide} aiLevel={aiLevel} net={net} first={setup?.firstPlayer ?? 'A'} map={setup?.map} onQuit={onBack}
      onStart={(a, b) => onStartGame({ faction: picks.A, heroes: a }, { faction: picks.B, heroes: b }, setup)} />;
  }

  const sheetEl = sheetHero && (
    <HeroSheet hero={sheetHero} preview nav={{ prev: neighbour(-1), next: neighbour(1) }}
      onClose={() => { setSheet(null); document.activeElement?.blur(); }} />
  );

  if (mobile) {
    const first = mTeam === 'A' && !aiTeam;
    const back = first || aiTeam ? onBack : () => setMTeam('A');
    const next = () => {
      if (first) { setMTeam('B'); window.scrollTo(0, 0); } else validate();
    };
    return (
      <div className={`selection mobile team-${mTeam}`}>
        <header className="m-top">
          {back && <button type="button" className="m-back" onClick={back} aria-label={first ? 'Accueil' : 'Retour au Joueur 1'}>‹</button>}
          <div className="m-title">
            <b>{TEAM_LABEL[mTeam]}</b>
            <span>Choix de la faction{aiTeam ? '' : ` · ${first ? '1' : '2'}/2`}</span>
          </div>
        </header>
        <PlayerSide key={mTeam} team={mTeam} faction={picks[mTeam]} mobile onPick={(f) => pick(mTeam, f)}
          onOpenHero={(raw) => setSheet({ team: mTeam, raw })} />
        <footer className="m-bar">
          <button type="button" className="btn primary m-go" disabled={!picks[mTeam]} onClick={next}>
            {!picks[mTeam] ? 'Choisissez une faction' : first ? 'Valider · au Joueur 2 ›' : 'Valider · choix des héros ›'}
          </button>
        </footer>
        {sheetEl}
      </div>
    );
  }

  return (
    <div className="selection">
      {onBack && <button type="button" className="sel-back" onClick={onBack}>‹ Accueil</button>}

      {aiTeam ? (
        // Contre l'IA : le camp du joueur seul ; l'adversaire se découvre à l'écran suivant.
        // En ligne, l'invité (Joueur 2) a la même mise en page que le Joueur 1, à sa couleur : rien n'est inversé.
        <div className={`sel-versus solo ${net ? 'net' : ''}`}>
          <PlayerSide team={human} layout="A" faction={picks[human]} onPick={(f) => pick(human, f)}
            onOpenHero={(raw) => setSheet({ team: human, raw })} />
          {net && <span className={`sel-online-tag team-${human}`}>{TEAM_LABEL[human]}</span>}
          {/* En ligne, ma faction validée : ses héros patientent dans leur salon d'attente. */}
          {waiting && loungeOf(sent) && (
            <div className="sel-lounge" style={{ '--lounge': `url("${loungeOf(sent)}")` }} aria-hidden="true" />
          )}
          {countdown > 0 && (
            <div className="sel-countdown" role="status" aria-live="polite">
              <small>Votre adversaire a choisi sa faction</small>
              <b key={countdown}>{countdown}</b>
              <span>La partie commence…</span>
            </div>
          )}
        </div>
      ) : (
        <div className="sel-versus">
          <PlayerSide team="A" faction={picks.A} onPick={(f) => pick('A', f)}
            onOpenHero={(raw) => setSheet({ team: 'A', raw })} />
          <div className="sel-vs" aria-hidden="true"><span>VS</span></div>
          <PlayerSide team="B" faction={picks.B} onPick={(f) => pick('B', f)}
            onOpenHero={(raw) => setSheet({ team: 'B', raw })} />
        </div>
      )}

      <footer className="sel-footer">
        {aiTeam && <small className="sel-ai-note">{net ? (countdown ? 'Les deux factions sont choisies : vous découvrirez celle de votre adversaire à l\'écran suivant.' : waiting ? 'Votre adversaire choisit sa faction sur son écran.' : 'Votre adversaire choisit de son côté : vous découvrirez sa faction à l\'écran suivant.') : 'L\'IA choisira une autre faction : vous la découvrirez à l\'écran suivant.'}</small>}
        <button type="button" className="btn btn-epic sel-start" disabled={!ready || waiting} onClick={validate}>
          {countdown ? `La partie commence dans ${countdown}…` : waiting ? 'En attente de votre adversaire…' : aiTeam ? (ready ? 'Valider ma faction ›' : 'Choisissez votre faction') : ready ? 'Valider les factions ›' : 'Choisissez deux factions'}
        </button>
      </footer>

      {sheetEl}
    </div>
  );
}

function PlayerSide({ team, layout = team, faction: picked, onPick, onOpenHero, mobile = false }) {
  // Survol d'un emblème : tant qu'aucune faction n'est choisie, elle s'affiche en aperçu.
  // Une fois une faction choisie, le survol ne change plus l'affichage.
  const [hovered, setHovered] = useState(null);
  // Héros en focus depuis 2 s : sa cinématique passe en fond du camp.
  const [cine, setCine] = useState(null);
  const faction = picked ?? hovered;
  const previewing = !picked && !!hovered;
  const info = faction ? FACTIONS_INFO[faction] : null;
  const lore = faction ? FACTIONS_LORE[faction] : null;
  const members = faction ? teamOf(faction) : [];
  const lineup = alphaOf(members);
  // Sans faction : la rangée de héros avec le Kawap choisi au centre, nette, façon écran de choix d'un MMORPG.
  const bg = faction ? factionBgUrl({ faction }) : welcomeUrl;
  // Vue mobile : les trois blocs repliables (compétences de faction, atouts et faiblesses, compétences à la une).
  const [folds, setFolds] = useState({});
  const fold = (key, label) => (
    <button type="button" className={`m-fold ${folds[key] ? 'open' : ''}`} aria-expanded={!!folds[key]} onClick={() => setFolds((o) => ({ ...o, [key]: !o[key] }))}>
      <span>{label}</span><i aria-hidden="true">›</i>
    </button>
  );
  const page = (key, label, node) => <MobilePage portal style={{ '--fc': info?.color ?? '#a77a3e' }} title={label} onClose={() => setFolds((o) => ({ ...o, [key]: false }))}>{node}</MobilePage>;
  // Fenêtre étroite (moins de 1000 px, vue mobile comprise) : pas de cinématique, le héros reste à l'écran.
  const narrow = useSyncExternalStore(watchNarrow, isNarrow, () => false);

  return (
    <section className={`sel-side side-${layout} team-${team} ${faction ? 'chosen' : 'welcome'} ${previewing ? 'previewing' : ''} ${cine && cine.faction === faction ? 'cine-playing' : ''}`}
      style={{ '--fc': info?.color ?? '#a77a3e', '--side-bg': bg ? `url("${bg}")` : 'none' }}>
      {cine && cine.faction === faction && (
        <HeroCinematic key={cine.nom} hero={cine}
          first={(() => { const s = lore?.skills.find((sk) => sk.hero === cine.nom); return s && cine.competences[s.index]?.nom; })()} />
      )}
      {/* En-tête sur toute la largeur du camp : il part du bord du bloc des factions. */}
      <header className="side-head">
        <span className="side-player">{TEAM_LABEL[team]}</span>
        {faction && (
          <div className="faction-title">
            <Emblem faction={faction} size={58} />
            <div>
              <h3>{info?.nom ?? faction}{previewing && <span className="preview-tag">Aperçu</span>}</h3>
              {lore?.tagline && <p>{lore.tagline}</p>}
            </div>
          </div>
        )}
      </header>
      {/* Les factions en colonne sur le bord extérieur du camp ; le nom apparaît au survol. Sur mobile, en bande
          avec des flèches de part et d'autre. */}
      <RailFrame mobile={mobile}>
      <div className="faction-rail" role="radiogroup" aria-label="Faction" style={{ '--n': FACTIONS.length }}>
        {FACTIONS.map((f) => (
          <button key={f} type="button" role="radio" aria-checked={f === picked} aria-label={FACTIONS_INFO[f]?.nom ?? f}
            className={`faction-btn ${f === picked ? 'on' : ''}`} style={{ '--fc': FACTIONS_INFO[f]?.color }}
            onClick={() => onPick(f)}
            {...(mobile ? {} : {
              onMouseEnter: () => setHovered(f), onMouseLeave: () => setHovered(null),
              onFocus: () => setHovered(f), onBlur: () => setHovered(null),
            })}>
            <span className="fb-medal"><Emblem faction={f} /></span>
            <span className="fb-name" aria-hidden="true">{FACTIONS_INFO[f]?.nom ?? f}</span>
          </button>
        ))}
      </div>
      </RailFrame>

      <div className="side-main">
        {faction ? (
          <>
            <HeroRing key={faction} lineup={lineup} onOpenHero={onOpenHero} onCine={previewing || narrow ? undefined : setCine} mobile={mobile} />

            {mobile ? (
              // Vue mobile : trois blocs sous le nom du héros ; chacun s'ouvre en pleine page.
              <div className="m-folds">
                {lore?.army && fold('army', 'Compétences de faction')}
                {lore && fold('traits', 'Atouts et faiblesses')}
                {lore && fold('skills', 'Compétences à la une')}
                {folds.army && lore?.army && page('army', 'Compétences de faction', <FactionArmy key={`army-${faction}`} army={lore.army} info={info} mobile />)}
                {folds.traits && lore && page('traits', 'Atouts et faiblesses', <FactionTiles key={`traits-${faction}`} part="traits" faction={faction} lore={lore} info={info} onOpenHero={onOpenHero} />)}
                {folds.skills && lore && page('skills', 'Compétences à la une', <FactionTiles key={`skills-${faction}`} part="skills" faction={faction} lore={lore} info={info} onOpenHero={onOpenHero} />)}
              </div>
            ) : (
              <>
                {lore?.army && <FactionArmy key={`army-${faction}`} army={lore.army} info={info} />}
                <div className="fd-foot">
                  {lore && <FactionTiles key={`tiles-${faction}`} faction={faction} lore={lore} info={info} onOpenHero={onOpenHero} />}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="side-empty">
            <p>{mobile ? '' : layout === 'A' ? '‹ ' : ''}Choisissez une faction{!mobile && layout === 'B' ? ' ›' : ''}</p>
            <small>Trois héros par équipe, à choisir à l'étape suivante.</small>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Bande des factions en vue mobile : la bande ne se fait pas glisser à la main, deux flèches la font défiler d'une
 * page, et s'éteignent au bout. À l'ouverture, la faction choisie est amenée dans la bande. Sur grand écran, rien.
 */
function RailFrame({ mobile, children }) {
  const box = useRef(null);
  const [ends, setEnds] = useState({ prev: false, next: false });
  const rail = () => box.current?.querySelector('.faction-rail');
  useEffect(() => {
    const r = box.current?.querySelector('.faction-rail');
    if (!mobile || !r) return undefined;
    const update = () => setEnds({ prev: r.scrollLeft > 2, next: r.scrollLeft + r.clientWidth < r.scrollWidth - 2 });
    r.querySelector('.faction-btn.on')?.scrollIntoView({ block: 'nearest', inline: 'center' });
    const raf = requestAnimationFrame(update);
    r.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { cancelAnimationFrame(raf); r.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [mobile]);
  if (!mobile) return children;
  const page = (d) => { const r = rail(); r?.scrollBy({ left: d * r.clientWidth * 0.8, behavior: 'smooth' }); };
  return (
    <div className="m-rail" ref={box}>
      <button type="button" className="m-rail-arrow" disabled={!ends.prev} onClick={() => page(-1)} aria-label="Factions précédentes">‹</button>
      {children}
      <button type="button" className="m-rail-arrow" disabled={!ends.next} onClick={() => page(1)} aria-label="Factions suivantes">›</button>
    </div>
  );
}

/**
 * Écartement des héros de l'anneau, en % de la scène : chaque rang s'écarte moins que le précédent (RING_FALL), pour
 * que les voisins du centre soient proches et que ceux de derrière tiennent à l'écran (7 héros par armée).
 */
const RING_SPREAD = 56, RING_FALL = 0.66;
/** Rang signé d'un héros autour du centre, ramené entre -n/2 et n/2. */
const wrapRank = (x, n) => { const k = ((x % n) + n) % n; return k > n / 2 ? k - n : k; };
/** Durée d'un quart de tour… d'un cran de l'anneau, en millisecondes. */
const RING_MS = 560;
/**
 * Zoom des grands héros (STAND_BOOST) adouci dans l'anneau : au centre, seul et en pleine lumière, un colosse zoomé
 * ×2 (Wyrn, Kalha, Herni…) écrasait la scène. On n'en garde qu'un cinquième.
 */
const ringBoost = (b) => (b > 1 ? 1 + (b - 1) * 0.2 : b);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Les héros de la faction sur un anneau vu en perspective. Le héros au centre, devant, est en pleine lumière ; les
 * autres tournent derrière lui, plus petits et dans l'ombre (on les devine, masqués). Les deux flèches font tourner
 * l'anneau d'un cran, dans un sens ou dans l'autre ; un clic sur un héros de côté l'amène au centre, un clic sur le
 * héros du centre ouvre sa fiche. Au départ, le premier par ordre alphabétique est au centre.
 */
/** Durée d'une face (jour, puis nuit) du héros à deux faces dans l'anneau, fondu compris. */
const FACE_MS = 3500;

function HeroRing({ lineup, onOpenHero, onCine, mobile = false }) {
  const n = lineup.length;
  const start = 0; // le premier par ordre alphabétique
  // `target` : le cran visé (entier, sans modulo, pour tourner toujours dans le bon sens) ; `rot` : l'angle affiché.
  const [target, setTarget] = useState(start);
  const [rot, setRot] = useState(start);
  const rotRef = useRef(start);
  const swipe = useRef(null);
  // Héros à deux faces (Elyth) : son illustration passe du jour à la nuit, en fondu, toutes les FACE_MS.
  const [night, setNight] = useState(false);
  const faced = lineup.some(isTwoFaced);
  useEffect(() => {
    if (!faced || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setNight((v) => !v), FACE_MS);
    return () => clearInterval(id);
  }, [faced]);
  useEffect(() => {
    const from = rotRef.current, to = target;
    if (from === to) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now(), ms = reduce ? 1 : RING_MS * Math.min(2, Math.abs(to - from));
    let raf;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      rotRef.current = from + (to - from) * easeInOut(k);
      setRot(rotRef.current);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  const active = n ? ((target % n) + n) % n : 0;
  // Au bout de 2 s sur un même héros (sans bouger la souris sur la scène), il s'efface et sa cinématique prend le
  // fond du camp ; le moindre mouvement ou changement de héros la coupe et relance l'attente.
  const [wake, setWake] = useState(0);
  const twoFacedFocus = isTwoFaced(lineup[active]);
  const cineKey = `${target}:${wake}`;
  const [litKey, setLitKey] = useState(null);
  // Héros sans vidéo, ni poses, ni animation (nouvelle faction encore sans dessins) : il reste à l'écran.
  const canCine = hasPresentation(lineup[active]);
  useEffect(() => {
    if (!onCine || !canCine) return undefined;
    // Héros à deux faces : la cinématique attend qu'il ait montré son jour puis sa nuit.
    const t = setTimeout(() => setLitKey(cineKey), twoFacedFocus ? 2 * FACE_MS + 1500 : 2000);
    return () => clearTimeout(t);
  }, [cineKey, onCine, twoFacedFocus, canCine]);
  const cineOn = !!onCine && canCine && litKey === cineKey;
  const focus = lineup[active];
  useEffect(() => { onCine?.(cineOn ? focus : null); }, [cineOn, focus, onCine]);
  useEffect(() => () => onCine?.(null), [onCine]);
  const lastMove = useRef(0);
  if (!n) return null;
  const turn = (d) => setTarget((t) => t + d);
  /** Amène le héros `i` au centre par le plus court chemin. */
  const bring = (i) => setTarget((t) => {
    let d = (i - t) % n; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
    return t + d;
  });
  const hero = lineup[active];

  return (
    <div className={`lineup ring ${cineOn ? 'cine-on' : ''}`} tabIndex={-1}
      onPointerMove={() => {
        const now = performance.now();
        if (now - lastMove.current > 150) { lastMove.current = now; setWake((w) => w + 1); }
      }}
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') turn(-1); if (e.key === 'ArrowRight') turn(1); }}
      onPointerDown={(e) => { swipe.current = e.clientX; }}
      onPointerUp={(e) => {
        const dx = swipe.current == null ? 0 : e.clientX - swipe.current;
        swipe.current = null;
        if (Math.abs(dx) > 40) turn(dx < 0 ? 1 : -1);
      }}>
      {lineup.map((h, i) => {
        // Rang du héros par rapport au centre : 0 devant, ±1 ses voisins, ±2 ceux de derrière… (au plus près, par
        // la gauche ou par la droite). Chaque rang est plus écarté, plus petit, plus haut et plus sombre que le précédent.
        const k = wrapRank(i - rot, n), d = Math.abs(k);
        // La lumière suit le cran visé, pas l'angle affiché : dès le clic, le nouveau héros du centre est éclairé
        // (sans passer par l'ombre) et l'ancien s'assombrit.
        const dAim = Math.abs(wrapRank(i - target, n));
        // Vue mobile : les deux voisins (précédent, suivant) restent bien lisibles de part et d'autre.
        const light = dAim < 0.5 ? 1 : (mobile ? 0.6 : 0.2) * 0.55 ** (dAim - 1);
        // Écart de taille entre héros resserré (racine) : le héros au centre domine toujours, même petit face à un colosse.
        const url = heroImageUrl(h), ratio = heroSheetRatio(h) ** 0.4, boost = ringBoost(heroStandBoost(h));
        const center = i === active;
        const nightHero = url && isTwoFaced(h) ? { ...h, face: 'nuit' } : null, nightUrl = nightHero && heroImageUrl(nightHero);
        return (
          <button key={h.nom} type="button" className={`hero-stand ring-stand ${center ? 'center' : ''}`}
            onClick={() => (i === active ? onOpenHero(h) : bring(i))}
            aria-label={i === active ? `Fiche de ${h.nom}` : `Amener ${h.nom} au centre`}
            title={i === active ? `Fiche de ${h.nom} : statistiques et compétences` : h.nom}
            style={{
              left: `${50 + Math.sign(k) * (mobile ? 100 : RING_SPREAD) * (1 - RING_FALL ** d)}%`, // mobile : voisins écartés, sur les bords
              zIndex: Math.round(100 - d * 10),
              // Le héros du centre, ses voisins, puis ceux de derrière ; le plus lointain, au point où l'anneau se
              // referme (n / 2), s'efface : c'est là qu'un héros passe d'un bord à l'autre.
              opacity: Math.min(1, Math.max(0, n / 2 - d)) * (0.45 + 0.55 * light),
              '--ring-scale': 0.42 + 0.58 * 0.6 ** d,
              '--ring-lift': `${12 * (1 - 0.6 ** d)}%`,
              '--ring-light': 0.1 + 0.9 * light,
              '--ring-sat': 0.15 + 0.85 * light,
            }}>
            <span className="hs-art">
              {url
                ? <img className={nightUrl ? `face-day ${night ? 'off' : ''}` : undefined} src={url} alt={h.nom} draggable={false} style={{ height: `${Math.round(ratio * 100)}%`, scale: boost === 1 ? undefined : `${boost}` }} />
                : <span className="hs-emoji">{roleIcon(h.role)}</span>}
              {nightUrl && nightUrl !== url && (
                <img className={`face-night ${night ? '' : 'off'}`} src={nightUrl} alt="" draggable={false}
                  style={{ height: `${Math.round(ratio * (heroSize(nightHero).body / heroSize(h).body) * 100)}%`, scale: boost === 1 ? undefined : `${boost}` }} />
              )}
              {center && <span className="hs-profile" aria-hidden="true">Voir le profil</span>}
            </span>
          </button>
        );
      })}
      <button type="button" className="ring-arrow prev" onClick={() => turn(-1)} aria-label="Héros précédent">‹</button>
      <button type="button" className="ring-arrow next" onClick={() => turn(1)} aria-label="Héros suivant">›</button>
      <button type="button" className="hs-plate ring-plate" onClick={() => onOpenHero(hero)}
        title={`Fiche de ${hero.nom} : statistiques et compétences`}>
        <span className="rp-in">
          <span className="rp-role"><GameIcon name={roleIconName(hero.role)} size={30} fallback={roleIcon(hero.role)} /></span>
          <span className="rp-id">
            <b>{hero.nom}</b>
            <span className="hs-role">
              {hero.role}{hero.bientot ? ' · bientôt' : ''}
            </span>
          </span>
          <span className="rp-more" aria-hidden="true">Fiche ›</span>
        </span>
      </button>
    </div>
  );
}

/**
 * Cadre en haut à droite du camp : ce que toute la faction a en commun (passifs d'armée, mécanique de faction), en
 * bref. Les étapes d'un cycle (`steps`) tiennent en une rangée d'icônes, leur explication au survol ou au focus.
 * Absent pour une faction sans règle commune.
 */
/** Fenêtre étroite (moins de 1000 px) : le cadre des compétences de faction n'a plus sa place à côté des héros. */
const NARROW = '(max-width: 1000px)';
const watchNarrow = (cb) => { const m = window.matchMedia(NARROW); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb); };
const isNarrow = () => window.matchMedia(NARROW).matches;

function FactionArmy({ army, info, mobile = false }) {
  // Sous 1000 px (hors vue mobile, qui a sa propre mise en page) : un bouton en haut à droite du camp ouvre le cadre
  // dans une fenêtre, au lieu de le poser sur les héros.
  const asButton = useSyncExternalStore(watchNarrow, isNarrow, () => false) && !mobile;
  const [modal, setModal] = useState(false);
  useEffect(() => {
    if (!modal) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setModal(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal]);
  const full = army.rules.filter((r) => !r.compact), compact = army.rules.filter((r) => r.compact);
  const tabbed = !!army.tabs && full.length > 1;
  // L'onglet ouvert d'entrée : celui marqué `open` (la roue des Hexapoda), sinon le premier.
  const [tab, setTab] = useState(() => Math.max(0, full.findIndex((r) => r.open)));
  // Cycle : le tour de jeu de chaque étape, sauf si l'étape donne sa propre étiquette (roue des Hexapoda, au départ tiré au sort).
  const stepLabel = (r, st, i) => st.label ?? (r.cycle ? `T${i + 1}` : undefined);
  const steps = (r) => r.steps && (
    <span className={`fa-steps ${r.cycle ? 'cycle' : ''}`}>
      {r.steps.map((st, i) => (
        <span key={st.nom} className="fa-step" tabIndex={0} aria-label={`${stepLabel(r, st, i)}, ${st.nom}. ${st.text}`}>
          <small aria-hidden="true">{stepLabel(r, st, i)}</small>
          <GameIcon name={st.icon} size={32} fallback="" />
          <span className="fa-tip" role="tooltip"><b>{st.nom}</b>{st.text}</span>
        </span>
      ))}
    </span>
  );
  // Roue (Insecti-cycle des Hexapoda) : l'illustration au centre, et chaque cran en médaillon posé
  // sur un cercle, en face de son secteur (le premier en haut, puis dans le sens des aiguilles d'une montre).
  const wheel = (r) => (
    <>
      <div className="fa-wheel" role="group" aria-label={`${r.nom}. ${r.text}`}>
        <img className="fa-art" src={tileUrl(...r.image.split('/'))} alt="" draggable={false} />
        {r.steps.map((st, i) => {
          const a = (i / r.steps.length) * Math.PI * 2;
          return (
            <span key={st.nom} className="fa-step fa-orbit" tabIndex={0} aria-label={`${st.nom}. ${st.text}`}
              style={{ left: `${50 + Math.sin(a) * 41}%`, top: `${50 - Math.cos(a) * 41}%` }}>
              <GameIcon name={st.icon} size={30} fallback="" />
              <span className="fa-tip" role="tooltip"><b>{st.nom}</b>{st.text}</span>
            </span>
          );
        })}
      </div>
    </>
  );
  const shown = tabbed ? full[Math.min(tab, full.length - 1)] : null;
  const box = (
    <aside className={`fd-army ${asButton ? 'in-modal' : ''}`} style={{ '--fc': info?.color }} aria-label="Compétences de faction"
      role={asButton ? 'dialog' : undefined} aria-modal={asButton ? 'true' : undefined}>
      {asButton && <button type="button" className="fa-close" onClick={() => setModal(false)} aria-label="Fermer (Échap)">✕</button>}
      <h4>Compétences de faction</h4>
      {tabbed ? (
        <>
          {/* Plus de trois règles (Shado) : les onglets ne gardent que leur icône, le nom passe en tête du texte. */}
          <div className={`fa-tabs ${full.length > 3 ? 'icons' : ''}`} role="tablist">
            {full.map((r, i) => (
              <button key={r.nom} type="button" role="tab" aria-selected={i === tab} aria-label={r.nom} title={r.nom} className={`fa-tab ${i === tab ? 'on' : ''}`} onClick={() => setTab(i)}>
                <GameIcon name={r.icon} size={full.length > 3 ? 30 : 22} fallback="" />{full.length > 3 ? null : <span>{r.nom}</span>}
              </button>
            ))}
          </div>
          <div className="fa-panel" role="tabpanel" key={shown.nom}>
            {full.length > 3 && <b className="fa-name">{shown.nom}</b>}
            {shown.image ? wheel(shown) : <>{shown.text}{steps(shown)}</>}
          </div>
        </>
      ) : (
        <ul>
          {full.map((r) => (r.image ? <li key={r.nom} className="fa-wheel-row">{wheel(r)}</li> : (
            <li key={r.nom}>
              <span className="fa-ico"><GameIcon name={r.icon} size={30} fallback="" /></span>
              <span><b>{r.nom}</b>{r.text}{steps(r)}</span>
            </li>
          )))}
        </ul>
      )}
      {compact.length > 0 && (
        <div className="fa-more">
          {compact.map((r) => (
            <span key={r.nom} className="fa-step" tabIndex={0} aria-label={`${r.nom}. ${r.text}`}>
              <GameIcon name={r.icon} size={34} fallback="" />
              <span className="fa-tip" role="tooltip"><b>{r.nom}</b>{r.text}</span>
            </span>
          ))}
        </div>
      )}
    </aside>
  );
  if (!asButton) return box;
  return (
    <>
      <button type="button" className="fa-open" style={{ '--fc': info?.color }} onClick={() => setModal(true)} aria-haspopup="dialog">
        <GameIcon name={army.rules[0]?.icon} size={22} fallback="" />Compétences de faction
      </button>
      {modal && createPortal(<div className="fa-veil" onClick={(e) => { if (e.target === e.currentTarget) setModal(false); }}>{box}</div>, document.body)}
    </>
  );
}

/**
 * Bas du camp, en blocs coupés en biais comme sur l'accueil : le profil de la faction (accroche et jauges de ses
 * statistiques face aux autres), ses atouts et ses faiblesses, puis trois sorts signatures illustrés par leur icône.
 */
function FactionTiles({ faction, lore, info, onOpenHero, part = null }) {
  // Sort signature ouvert en grand, par-dessus le camp.
  const [open, setOpen] = useState(null);
  const losange = talentFrames({ faction }).losange;
  return (
    <>
    <div className={`fd-tiles ${part ? `part part-${part}` : ''}`} style={{ '--fc': info?.color }}>
      {part !== 'skills' && <section className="fd-tile fd-traits">
        <div className="fd-in">
          <div className="fd-half up">
            <h4>Atouts</h4>
            <ul>{lore.strengths.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div className="fd-half down">
            <h4>Faiblesses</h4>
            <ul>{lore.weaknesses.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </section>}
      {part !== 'traits' && lore.skills.map((sk) => (
        <SignatureSkill key={`${sk.hero}-${sk.index}`} {...sk} losange={losange} onOpen={() => setOpen(sk)} />
      ))}
    </div>
    {/* Hors du camp : le voile couvre toute la page, pas seulement le cadre du camp. */}
    {open && createPortal(<SkillSpotlight {...open} onClose={() => setOpen(null)} onOpenHero={onOpenHero} />, document.body)}
    </>
  );
}

/** Sort signature : son icône dans le cadre en losange de la faction (comme l'arbre de talents), son nom, son effet
 * et son lanceur. Un clic l'ouvre en grand. */
function SignatureSkill({ hero: nom, index, losange, onOpen }) {
  const hero = heroByName(nom);
  if (!hero) return null;
  const comp = hero.competences[index];
  const def = skillDef(hero, index);
  const category = skillCategory(def);
  const cat = CATEGORY_STYLE[category] ?? CATEGORY_STYLE.buff;
  return (
    <button type="button" className="fd-tile fd-sig" onClick={onOpen} title={`${comp?.nom} : voir le détail`}
      style={{ '--cat': cat.bg, ...(losange && { '--frame-losange': `url("${losange}")` }) }}>
      <span className="fd-in">
        <span className="fs-head">
          <span className="fs-gem"><SkillIcon url={skillIconUrl(hero, index)} category={category} size={38} title="" /></span>
          <span className="fs-id">
            <b>{comp?.nom}</b>
            <span className="tip-tags">
              <span className="tip-cat">{cat.label}</span>
              {def?.cost != null && <span className="tip-cost">{def.cost} PE</span>}
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}

/**
 * Sort signature en grand, par-dessus le camp : le héros qui le lance, debout sur le décor de sa faction, et la carte
 * du sort façon infobulle de la barre d'actions (catégorie, coût, description, précision de règle).
 */
function SkillSpotlight({ hero: nom, index, onClose, onOpenHero }) {
  const hero = heroByName(nom);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  if (!hero) return null;
  const comp = hero.competences[index];
  const def = skillDef(hero, index);
  const cat = CATEGORY_STYLE[skillCategory(def)] ?? CATEGORY_STYLE.buff;
  const bg = factionBgUrl(hero);
  const losange = talentFrames(hero).losange;
  return (
    <div className="sk-spot-back" onClick={onClose}>
      <div className="sk-spot" role="dialog" aria-label={comp?.nom} onClick={(e) => e.stopPropagation()}
        style={{ '--cat': cat.bg, ...(losange && { '--frame-losange': `url("${losange}")` }) }}>
        <button type="button" className="sk-close" onClick={onClose} aria-label="Fermer">×</button>
        <div className="sk-hero" style={bg ? { backgroundImage: `url("${bg}")` } : undefined}>
          {/* L'animation de ce sort, en boucle, si elle est dessinée ; sinon l'illustration du héros. */}
          {hasCinematic(hero, comp?.nom)
            ? <div className="sk-cine"><CinePlayer hero={hero} first={comp.nom} max={1} viewBox="-0.76 -1.04 1.52 1.08" /></div>
            : heroImageUrl(hero) && <img src={heroImageUrl(hero)} alt="" draggable={false} />}
        </div>
        <div className="sk-card">
          <div className="tip-head">
            <span className="fs-gem big"><SkillIcon url={skillIconUrl(hero, index)} category={skillCategory(def)} size={52} title="" /></span>
            <div>
              <div className="tip-name">{comp?.nom}</div>
              <div className="tip-tags">
                <span className="tip-cat">{cat.label}</span>
                {def?.cost != null && <span className="tip-cost">{def.cost} PE</span>}
              </div>
            </div>
          </div>
          <p className="tip-desc"><b className="sk-by">{hero.nom}</b><RichText text={comp?.description ?? ''} /></p>
          {def?.note && <p className="tip-note"><GameIcon name="ui/regle" size={14} fallback="" /> {def.note}</p>}
          <button type="button" className="sk-sheet" onClick={() => { onClose(); onOpenHero?.(hero); }}>
            <span className="sk-face" style={bg ? { backgroundImage: `url("${bg}")` } : undefined} aria-hidden="true">
              {heroImageUrl(hero) && <img {...faceFocus(hero, '')} src={heroImageUrl(hero)} alt="" draggable={false} />}
            </span>
            <span>Voir la fiche de <b>{hero.nom}</b></span><i aria-hidden="true">›</i>
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Cinématique du héros en focus, en fond du camp : le décor de sa faction s'approche lentement, et le héros enchaîne
 * son animation de sélection puis ses poses de combat ; sans l'une ni l'autre, ses compétences dessinées. Une vidéo du héros (src/assets/heroes/<faction>/videos/<nom>.mp4),
 * si elle existe, la remplace.
 */
function HeroCinematic({ hero, first }) {
  const video = heroVideoUrl(hero);
  const bg = factionBgUrl(hero);
  return (
    <div className="cine" aria-hidden="true">
      {bg && <span className="cine-bg" style={{ backgroundImage: `url("${bg}")` }} />}
      {video ? <video className="cine-video" src={video} autoPlay muted loop playsInline />
        : heroSelectionAnim(hero) || hasFightPoses(hero) ? <SelectionPlayer hero={hero} /> : <CinePlayer hero={hero} first={first} />}
    </div>
  );
}

/**
 * Camp sans faction : un duel de deux héros, sans décor, à peine visible et en grisaille, pour habiller le vide
 * (docs/prompts-ecran-factions.md). Le vide entre les deux héros laisse la place au texte ; le camp B le voit en miroir.
 */
function GhostFaction({ team }) {
  return (
    <div className="side-ghost" aria-hidden="true">
      <img className={`sg-duel ${team === 'B' ? 'flip' : ''}`} src={ghostDuelUrl} alt="" draggable={false} />
    </div>
  );
}
