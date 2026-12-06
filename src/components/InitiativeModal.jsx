/**
 * Initiative : l'arène tirée au sort au centre, les deux camps de part et d'autre (décor, emblème et héros de leur
 * faction), et un duel de dés joué tout seul : les deux joueurs lancent leurs 2D6 en même temps (dés 3D qui tombent,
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
import { factionBgUrl, factionEmblemUrl, heroImageUrl, plateauUrl } from './sprites';
import GameIcon from './GameIcon';
import Die3D from './Die3D';
import './initiative.css';

/** Présentation de l'arène avant le lancer, durée d'un lancer (dés posés), annonce d'une égalité, silence avant le verdict. */
const INTRO_MS = 1600, ROLL_MS = 1700, TIE_MS = 2200, JUDGE_MS = 1100;

const sum = (d) => d[0] + d[1];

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

/** Camp d'un joueur, sur le décor de sa faction : emblème, héros, plateau de dés et score. */
function Side({ game, team, state, dice, round, outcome }) {
  const heroes = teamHeroes(game, team);
  // Le capitaine au centre, devant ses deux compagnons.
  const cap = heroes.find((h) => h.isCaptain) ?? heroes[0];
  const others = heroes.filter((h) => h !== cap);
  const lineup = [others[0], cap, others[1]].filter(Boolean);
  const faction = heroes[0]?.faction;
  const emblem = factionEmblemUrl(faction), bg = heroes[0] && factionBgUrl(heroes[0]);
  const cls = ['init-side', `team-${team}`, state, outcome, bg && 'has-bg'].filter(Boolean).join(' ');
  return (
    <div className={cls} style={bg ? { '--faction-bg': `url("${bg}")` } : undefined}>
      <span className="is-rays" aria-hidden="true" />
      <div className="is-head">
        {emblem && <img className="is-emblem" src={emblem} alt="" draggable={false} />}
        <b>{TEAM_LABEL[team]}</b>
        <small>{faction}</small>
        {outcome === 'won' && <span className="is-crown"><GameIcon name="ui/capitaine" size={34} fallback="👑" /></span>}
      </div>
      <div className="is-heroes" aria-hidden="true">
        {lineup.map((h) => (heroImageUrl(h)
          ? <img key={h.id} className={h === cap ? 'cap' : ''} src={heroImageUrl(h)} alt="" draggable={false} />
          : null))}
      </div>
      <div className={`is-tray ${state}`}>
        {state === 'idle'
          ? [0, 1].map((i) => <span key={i} className="idie-ghost" style={{ '--i': i }}>?</span>)
          : dice?.map((v, i) => <Die3D key={`${round}-${i}`} value={v} index={i} />)}
      </div>
      <div className="is-score" aria-live="polite">
        {state === 'done' && dice
          ? <><small>{dice[0]} + {dice[1]}</small><b key={round}>{sum(dice)}</b></>
          : state === 'rolling'
            ? <span className="is-wait">Les dés roulent<i>.</i><i>.</i><i>.</i></span>
            : <span className="is-wait muted">Prêt…</span>}
      </div>
    </div>
  );
}

/** L'arène de la partie, au centre : son plateau peint, son nom et la faction qui y règne. */
function ArenaCard({ map, label = 'Arène tirée au sort', mode }) {
  const art = map && plateauUrl(map.id);
  const emblem = map && factionEmblemUrl(map.faction), bg = map && factionBgUrl({ faction: map.faction });
  return (
    <div className={`init-arena-card ${mode ?? ''}`} style={bg ? { '--arena-bg': `url("${bg}")` } : undefined}>
      <small className="ia-label">{label}</small>
      <div className="ia-art">
        <span className="ia-glow" aria-hidden="true" />
        {art && <img key={map.id} src={art} alt="" draggable={false} />}
      </div>
      <h3>{map?.nom}</h3>
      {map?.faction && (
        <p className="ia-faction">
          {emblem && <img src={emblem} alt="" draggable={false} />}
          Domaine de la faction <b>{map.faction}</b>
        </p>
      )}
      {mode === 'swapped' && (
        <span className="ia-burst" aria-hidden="true">
          <i className="ia-ring" />
          {Array.from({ length: 14 }, (_, k) => <i key={k} className="ia-spark" style={{ '--a': `${k * (360 / 14)}deg`, '--d': `${(k % 3) * 60}ms` }} />)}
        </span>
      )}
      <div className="init-vs" aria-hidden="true"><span>VS</span></div>
    </div>
  );
}

export default function InitiativeModal({ game, dispatch }) {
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
  const shownMap = swap ? ARENAS.find((a) => a.id === swap.reel[swap.step]) : game.map;

  return (
    <div className={`init-back stage-${stage}`}>
      {stage === 'verdict' && <span className={`init-flash team-${winner}`} aria-hidden="true" />}
      <div className="init-stage" role="dialog" aria-modal="true" aria-labelledby="init-title">
        <h2 id="init-title">Initiative</h2>
        <p className="init-rule">
          {round > 0 ? <b>Relance n° {round} · </b> : null}
          Chaque joueur lance 2D6 : le plus haut score commence, ou change d'arène et laisse l'autre commencer.
        </p>
        <div className="init-duel">
          <Side game={game} team="A" state={sideState} dice={current?.A} round={round} outcome={outcome('A')} />
          <ArenaCard
            map={shownMap}
            mode={stage === 'shuffle' ? 'shuffling' : stage === 'swapped' ? 'swapped' : undefined}
            label={stage === 'shuffle' ? 'Changement d\'arène…' : stage === 'swapped' ? 'Nouvelle arène' : undefined}
          />
          <Side game={game} team="B" state={sideState} dice={current?.B} round={round} outcome={outcome('B')} />
        </div>
        <div className="init-foot" aria-live="assertive">
          {stage === 'intro' && <p className="init-call">Les deux camps prennent les dés…</p>}
          {stage === 'rolling' && <p className="init-call">Les dés sont jetés…</p>}
          {stage === 'tie' && <p className="init-tie">Égalité ! <small>On relance les dés…</small></p>}
          {stage === 'judging' && <p className="init-judging">Et l'initiative revient à<i>.</i><i>.</i><i>.</i></p>}
          {stage === 'verdict' && winner && (
            <>
              <p className={`init-winner team-${winner}`}><b>{TEAM_LABEL[winner]}</b> remporte l'initiative !</p>
              <p className="init-ask">
                {TEAM_LABEL[winner]}, à toi de choisir : commencer (placer le premier héros et jouer en premier),
                ou changer d'arène et laisser {TEAM_LABEL[loser]} commencer.
              </p>
              <div className="modal-actions">
                <button type="button" className="btn primary" onClick={() => choose(true)} autoFocus>Je commence</button>
                <button type="button" className="btn init-swap-btn" onClick={changeArena}>
                  Changer d'arène <small>({TEAM_LABEL[loser]} commence)</small>
                </button>
              </div>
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
    </div>
  );
}
