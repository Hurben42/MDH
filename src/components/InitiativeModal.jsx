/**
 * Initiative, en écran de versus plein écran : le décor de l'arène tirée au sort en fond et son plateau peint au
 * centre derrière le VS, les deux camps de part et d'autre (leurs héros en cartes coupées en biais), et un duel de dés joué tout seul : les deux joueurs lancent leurs 2D6 en même temps (dés 3D qui tombent,
 * rebondissent et se posent), égalité (on relance) ou vainqueur, qui choisit : commencer, ou changer d'arène (une
 * autre est tirée au sort, les arènes défilent jusqu'à elle) et laisser le perdant du jet commencer.
 *
 * Le moteur tire tous les dés d'un coup (ROLL_INITIATIVE, à la fin de la présentation) : l'écran ne fait que les
 * révéler, manche par manche, y compris les lancers à égalité (`initiative.ties`).
 */
import { useEffect, useState } from 'react';
import { teamHeroes } from '../engine/game';
import { ARENAS, pickOtherArena } from '../engine/maps';
import { TEAM_LABEL } from '../ui/constants';
import { playSfx } from '../ui/sfx';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { faceFocus, factionBgUrl, factionEmblemUrl, heroImageUrl, plateauUrl, slug, arenaIconUrl, hasArenaArt } from './sprites';
import GameIcon from './GameIcon';
import Die3D from './Die3D';
import MusicControl from './MusicControl';
import ToolIcon from './ToolIcons';
import { MapInfoModal } from './MapInfo';
import herosData from '../data/HerosData.json';
import './initiative.css';

/** Présentation de l'arène avant le lancer, durée d'un lancer (dés posés), annonce d'une égalité, silence avant le verdict. */
import { INTRO_MS, ROLL_MS, TIE_MS, JUDGE_MS } from '../ui/initiativeTiming';
/** Secondes laissées au vainqueur de l'initiative pour choisir. */
const CHOICE_S = 10;

const sum = (d) => d[0] + d[1];

/** Braises qui montent du centre de l'écran : position, durée, retard et dérive (fixes, tirées une fois). */
const EMBERS = Array.from({ length: 18 }, (_, i) => {
  const r = (k) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  return { l: 30 + r(1) * 40, d: 5 + r(2) * 5, w: -r(3) * 10, x: (r(4) - .5) * 160 };
});

/** Changement d'arène : nombre d'arènes qui défilent avant la nouvelle, et temps d'annonce avant le placement. */
const SHUFFLE_STEPS = 11, SWAPPED_MS = 2600;
/** Délai avant l'arène suivante du défilement : rapide au début, puis de plus en plus lent. */
const shuffleDelay = (i) => 60 + i * i * 4;

/** Arènes qui défilent (jamais deux fois de suite la même), la dernière étant la nouvelle arène `target`. */
function shuffleReel(fromId, target) {
  const reel = [];
  let prev = fromId;
  for (let i = 0; i < SHUFFLE_STEPS - 1; i++) {
    const pool = ARENAS.filter((a) => a.id !== prev && (i < SHUFFLE_STEPS - 2 || a.id !== target.id));
    prev = pool[Math.floor(Math.random() * pool.length)].id;
    reel.push(prev);
  }
  return [...reel, target.id];
}

/**
 * Camp d'un joueur, façon écran de versus : son nom et son emblème, ses trois héros en cartes coupées en biais
 * (le décor de leur faction en fond, portrait, nom, rôle).
 */
function Side({ game, team, state, outcome, faction: pre = null }) {
  const heroes = teamHeroes(game, team);
  const faction = pre ?? heroes[0]?.faction;
  const emblem = factionEmblemUrl(faction);
  const cls = ['vx-side', `team-${team}`, state, outcome, pre && 'pre'].filter(Boolean).join(' ');
  // Avant le choix des héros : un champion de la faction, tiré une fois, à la place des trois cartes.
  const [champion] = useState(() => {
    if (!pre) return null;
    const pool = herosData.HerosData.filter((h) => h.faction === pre && !h.bientot && heroImageUrl(h));
    return pool[Math.floor(Math.random() * pool.length)] ?? null;
  });
  if (pre) {
    return (
      <div className={cls}>
        <div className="vx-head">
          {emblem && <img className="vx-emblem" src={emblem} alt="" draggable={false} />}
          <span><b>{TEAM_LABEL[team]}</b><small>{FACTIONS_INFO[faction]?.nom ?? faction}</small></span>
        </div>
        {champion && <img className="vx-champion" src={heroImageUrl(champion)} alt="" draggable={false} />}
      </div>
    );
  }
  return (
    <div className={cls}>
      <div className="vx-head">
        {emblem && <img className="vx-emblem" src={emblem} alt="" draggable={false} />}
        <span><b>{TEAM_LABEL[team]}</b><small>{faction}</small></span>
      </div>
      <ul className="vx-cards">
        {heroes.map((h, i) => (
          <li key={h.id} className="vx-card" style={{ '--row': i, '--fc': FACTIONS_INFO[h.faction]?.color }}>
            {factionBgUrl(h) && <span className="vx-card-bg" style={{ backgroundImage: `url("${factionBgUrl(h)}")` }} aria-hidden="true" />}
            <span className="vx-portrait"><span className="vx-face">{heroImageUrl(h) && <img {...faceFocus(h, '', true)} src={heroImageUrl(h)} alt="" draggable={false} />}</span></span>
            <span className="vx-name">
              <b>{h.nom}</b>
              <small>{h.role}</small>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Les dés d'un camp et leur total, dans la barre des scores. */
function Roll({ team, state, dice, round, outcome }) {
  return (
    <div className={['vx-roll', `team-${team}`, state, outcome].filter(Boolean).join(' ')}>
      <div className={`is-tray ${state}`}>
        {state === 'idle'
          ? [0, 1].map((i) => <span key={i} className="idie-ghost" style={{ '--i': i }}>?</span>)
          : dice?.map((v, i) => <Die3D key={`${round}-${i}`} value={v} index={i} />)}
      </div>
      <div className="is-score" aria-live="polite">
        {state === 'done' && dice
          ? <><b key={round}>{sum(dice)}</b><small>{dice[0]} + {dice[1]}</small></>
          : <b className="muted">–</b>}
      </div>
    </div>
  );
}

const ARENA_TITLES = Object.fromEntries(Object.entries(
  import.meta.glob('../assets/arena-titles/*.{png,webp}', { eager: true, query: '?url', import: 'default' }),
).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]));

/** L'arène, au centre : son plateau peint derrière le VS, son nom et la faction qui y règne au-dessus. */
function ArenaTitle({ map, label = 'Arène tirée au sort', mode, onInfo = null }) {
  const emblem = arenaIconUrl(map); // l'événement de l'arène (le bison…), sinon l'emblème de sa faction
  return (
    // Plaque de l'arène, comme l'en-tête d'une fiche de héros : l'emblème de la faction dans un médaillon, le nom de
    // l'arène, puis « Arène tirée au sort · Domaine des X ». Sobre, pour ne pas concurrencer le titre « Initiative ».
    <div className={`vx-arena vx-plaque ${mode ?? ''}`}>
      <span className={`vx-plaque-medal ${hasArenaArt(map) ? 'art' : ''}`}>{emblem && <img src={emblem} alt="" draggable={false} />}</span>
      <span className="vx-plaque-id">
        {/* Titre peint de l'arène (src/assets/arena-titles/<nom-en-slug>.webp) s'il existe, sinon son nom. Le nom et
            non l'id : deux arènes d'une même faction partagent leur id. */}
        {map && ARENA_TITLES[slug(map.nom)]
          ? <img key={map.nom} className="vx-arena-title" src={ARENA_TITLES[slug(map.nom)]} alt={map.nom} draggable={false} />
          : <h3 key={map?.id}>{map?.nom}</h3>}
        <small>{label}{map?.faction && <> · Domaine des <b>{map.faction}</b></>}</small>
      </span>
      {/* Avant la partie : la fiche de l'arène (règles, événement d'entre-tours), comme en jeu. */}
      {onInfo && <button type="button" className="vx-info" onClick={onInfo}>Règles de l'arène</button>}
    </div>
  );
}

/** `aiTeam` : camp joué par l'IA ('both' en démo). Quand elle gagne l'initiative, c'est elle qui choisit : pas de boutons. */
/**
 * `factions` ({ A, B }) : l'initiative se joue AVANT le choix des héros (écran de sélection). Chaque camp montre alors
 * sa faction et un champion ; le vainqueur choisit entre prendre l'initiative (il joue et choisit ses héros en
 * premier) et jouer second (il déploie et choisit en second) ; l'arène ne se change plus, sa fiche s'ouvre d'un bouton.
 */
export default function InitiativeModal({ game, dispatch, aiTeam = null, factions = null }) {
  const pre = !!factions;
  const [info, setInfo] = useState(false);
  // 'intro' (présentation de l'arène) → 'rolling' → 'tie' (puis manche suivante) ou 'judging' → 'verdict'
  // → (changement d'arène) 'shuffle' (les arènes défilent) → 'swapped' (la nouvelle, et qui commence).
  const [stage, setStage] = useState('intro');
  const [round, setRound] = useState(0); // 0 = premier lancer, puis une manche par égalité
  const [swap, setSwap] = useState(null); // { reel: [id], step, target } pendant le changement d'arène

  const init = game.initiative;
  const rounds = init ? [...(init.ties ?? []), { A: init.A, B: init.B }] : [];
  const current = rounds[Math.min(round, rounds.length - 1)] ?? null;
  const lastRound = round >= rounds.length - 1;

  // Le duel se joue tout seul : chaque étape programme la suivante.
  useEffect(() => {
    const step = {
      intro: [INTRO_MS, () => {
        if (game.phase === 'INITIATIVE' && !game.initiative) dispatch({ type: 'ROLL_INITIATIVE' });
        setStage('rolling');
      }],
      rolling: init && [ROLL_MS, () => setStage(lastRound ? 'judging' : 'tie')],
      tie: [TIE_MS, () => { setRound((r) => r + 1); setStage('rolling'); }],
      judging: [JUDGE_MS, () => setStage('verdict')],
      shuffle: swap && [shuffleDelay(swap.step), () => {
        if (swap.step < swap.reel.length - 1) setSwap({ ...swap, step: swap.step + 1 });
        else setStage('swapped');
      }],
      swapped: swap && [SWAPPED_MS, () => dispatch({ type: 'CHANGE_ARENA', mapId: swap.target.id })],
    }[stage];
    if (!step) return undefined;
    const id = setTimeout(step[1], step[0]);
    return () => clearTimeout(id);
  }, [stage, round, init, lastRound, swap, game.phase, game.initiative, dispatch]);

  // Chaque lancer (le premier, puis un par égalité) : les dés roulent.
  useEffect(() => { if (stage === 'rolling') playSfx('des'); }, [stage, round]);

  const sideState = stage === 'intro' ? 'idle' : stage === 'rolling' ? 'rolling' : 'done';
  const decided = ['verdict', 'shuffle', 'swapped'].includes(stage);
  const winner = decided ? init?.winner : null;
  const loser = winner && (winner === 'A' ? 'B' : 'A');
  const outcome = (t) => (stage === 'tie' ? 'tie' : winner ? (winner === t ? 'won' : 'lost') : null);
  const choose = (startFirst) => dispatch({ type: 'CHOOSE_FIRST', startFirst });
  // Changer d'arène : la nouvelle est tirée ici pour que le défilement s'arrête dessus, le moteur l'applique ensuite.
  const changeArena = () => {
    const target = pickOtherArena(game.map.id);
    setSwap({ reel: shuffleReel(game.map.id, target), step: 0, target });
    setStage('shuffle');
  };
  // 10 s pour choisir : sans réponse, la main passe à l'adversaire, qui commence (l'arène ne change pas).
  const [left, setLeft] = useState(CHOICE_S);
  const aiDecides = !!aiTeam && (aiTeam === 'both' || aiTeam === game.initiative?.winner);
  useEffect(() => {
    // L'IA qui a gagné choisit elle-même : pas de compte à rebours.
    if (stage !== 'verdict' || aiDecides) return undefined;
    const t0 = Date.now();
    const id = setInterval(() => {
      const s = Math.max(0, CHOICE_S - Math.floor((Date.now() - t0) / 1000));
      setLeft(s);
      if (s === 0) { clearInterval(id); dispatch({ type: 'CHOOSE_FIRST', startFirst: false }); }
    }, 250);
    return () => clearInterval(id);
  }, [stage, dispatch, aiDecides]);
  const shownMap = swap ? ARENAS.find((a) => a.id === swap.reel[swap.step]) : game.map;

  const art = shownMap && plateauUrl(shownMap.id);
  const scene = art ?? (shownMap && factionBgUrl({ faction: shownMap.faction }));

  return (
    <div className={`init-back vx stage-${stage}`}>
      {/* Fond : le plateau peint de l'arène, agrandi et flouté (à défaut, le décor de sa faction) ; il défile au
          changement d'arène. Puis les deux panneaux en biais, l'ombre de caverne sur les bords et des braises. */}
      {scene && <div key={`bg-${shownMap.id}`} className="vx-bg" style={{ backgroundImage: `url("${scene}")` }} aria-hidden="true" />}
      <span className="vx-panel team-A" aria-hidden="true" />
      <span className="vx-panel team-B" aria-hidden="true" />
      <span className="vx-cave" aria-hidden="true" />
      <span className="vx-embers" aria-hidden="true">
        {EMBERS.map((e, i) => <i key={i} style={{ left: `${e.l}%`, '--d': `${e.d}s`, '--w': `${e.w}s`, '--x': `${e.x}px` }} />)}
      </span>
      {stage === 'verdict' && <span className={`init-flash team-${winner}`} aria-hidden="true" />}
      {/* Le son, en haut à droite comme sur l'accueil : on peut le remettre (ou le couper) avant la bataille. */}
      <div className="music-corner"><MusicControl className="tool ico round" icon={(off) => <ToolIcon name={off ? 'mute' : 'sound'} size={22} />} /></div>
      <div className="init-stage vx-stage" role="dialog" aria-modal="true" aria-labelledby="init-title">
        <header className="vx-top">
          <h2 id="init-title">Initiative</h2>
        <ArenaTitle
            map={shownMap}
            mode={stage === 'shuffle' ? 'shuffling' : stage === 'swapped' ? 'swapped' : undefined}
            label={stage === 'shuffle' ? 'Changement d\'arène…' : stage === 'swapped' ? 'Nouvelle arène' : undefined}
            onInfo={pre && shownMap ? () => setInfo(true) : null}
          />
        </header>
        {/* La règle, à titre indicatif : un badge dans le coin. */}
        <aside className="init-rule vx-rule">
          {round > 0 && <b className="vx-rule-round">Relance n° {round}</b>}
          <span><b>2D6</b> pour chaque joueur</span>
          <small>{pre ? 'Le plus haut score choisit : jouer et choisir ses héros en premier, ou en second.' : 'Le plus haut score commence, ou change d\'arène et laisse l\'autre commencer.'}</small>
        </aside>
        <div className="vx-center">
          {/* Ellipses tournantes derrière le plateau (dans le DOM avant lui : elles passent dessous). */}
          <span className="vx-ring wave" aria-hidden="true" />
          <span className="vx-ring" aria-hidden="true" />
          {art && <img key={`art-${shownMap.id}`} className="vx-map" src={art} alt="" draggable={false} />}
        </div>
        <Side game={game} team="A" state={sideState} outcome={outcome('A')} faction={factions?.A} />
        <Side game={game} team="B" state={sideState} outcome={outcome('B')} faction={factions?.B} />
        {/* Barre des scores, au centre sous le plateau : chaque camp lance ses deux dés de son côté. */}
        <div className="vx-dice">
          <Roll team="A" state={sideState} dice={current?.A} round={round} outcome={outcome('A')} />
          {/* Le VS, entre les dés des deux camps (les ellipses dorées tournent toujours derrière le plateau). */}
          <span className="vx-dice-sep vx-vs-bar" aria-hidden="true">VS</span>
          <Roll team="B" state={sideState} dice={current?.B} round={round} outcome={outcome('B')} />
        </div>
        <div className="init-foot" aria-live="assertive">
          {stage === 'intro' && <p className="init-call">Les deux camps prennent les dés…</p>}
          {stage === 'rolling' && <p className="init-call">Les dés sont jetés…</p>}
          {stage === 'tie' && <p className="init-tie">Égalité ! <small>On relance les dés…</small></p>}
          {stage === 'judging' && <p className="init-judging">Et l'initiative revient à<i>.</i><i>.</i><i>.</i></p>}
          {stage === 'verdict' && winner && (
            <>
              <p className={`init-winner team-${winner}`}><b>{TEAM_LABEL[winner]}</b> remporte l'initiative !</p>
              {aiDecides ? (
                <p className="init-judging">{TEAM_LABEL[winner]} choisit<i>.</i><i>.</i><i>.</i></p>
              ) : (<>
              <div className="init-ask-row">
                <span className={`turn-timer init-timer ${left <= 3 ? 'low' : ''}`} style={{ '--p': `${(left / CHOICE_S) * 100}%` }}
                  role="timer" aria-label={`${left} secondes pour choisir`}><span>{left}</span></span>
                <p className="init-ask">À toi de choisir. Sans réponse, {pre ? 'tu joues second' : `${TEAM_LABEL[loser]} commence`}.</p>
              </div>
              <div className="modal-actions vx-actions">
                <span className="drr-glow">
                  <button type="button" className="drr-start vx-go" onClick={() => choose(true)} autoFocus>
                    <span className="drr-sword l" aria-hidden="true">⚔</span>{pre ? 'Prendre l\'initiative' : 'Je commence'}<span className="drr-sword r" aria-hidden="true">⚔</span>
                  </button>
                </span>
                {pre ? (
                  <button type="button" className="vx-swap" onClick={() => choose(false)}>
                    <span>Jouer second</span><small>Déployer et choisir ses héros en second</small>
                  </button>
                ) : (
                  <button type="button" className="vx-swap" onClick={changeArena}>
                    <span>Changer d'arène</span><small>{TEAM_LABEL[loser]} commence</small>
                  </button>
                )}
              </div>
              {pre && <p className="vx-choice-note">Prendre l'initiative : tu joues et déploies en premier, et tu choisis tes héros en premier.</p>}
              </>)}
            </>
          )}
          {stage === 'shuffle' && <p className="init-judging">Une nouvelle arène se dessine<i>.</i><i>.</i><i>.</i></p>}
          {stage === 'swapped' && (
            <>
              <p className="init-winner"><span className="init-new-arena">{swap.target.nom}</span> !</p>
              <p className={`init-call team-${loser}`}><b>{TEAM_LABEL[loser]}</b> commence et place le premier héros.</p>
            </>
          )}
        </div>
      </div>
      {info && shownMap && <MapInfoModal map={shownMap} tdj={0} onClose={() => setInfo(false)} />}
    </div>
  );
}
