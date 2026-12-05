/**
 * Initiative : l'arène tirée au sort au centre, les deux camps de part et d'autre (décor, emblème et héros de leur
 * faction), et un duel de dés joué tout seul : les deux joueurs lancent leurs 2D6 en même temps (dés 3D qui tombent,
 * rebondissent et se posent), égalité (on relance) ou vainqueur, qui choisit qui commence.
 *
 * Le moteur tire tous les dés d'un coup (ROLL_INITIATIVE, à la fin de la présentation) : l'écran ne fait que les
 * révéler, manche par manche, y compris les lancers à égalité (`initiative.ties`).
 */
import { useEffect, useState } from 'react';
import { teamHeroes } from '../engine/game';
import { TEAM_LABEL } from '../ui/constants';
import { factionBgUrl, factionEmblemUrl, heroImageUrl, plateauUrl } from './sprites';
import GameIcon from './GameIcon';
import Die3D from './Die3D';
import './initiative.css';

/** Présentation de l'arène avant le lancer, durée d'un lancer (dés posés), annonce d'une égalité, silence avant le verdict. */
const INTRO_MS = 1600, ROLL_MS = 1700, TIE_MS = 2200, JUDGE_MS = 1100;

const sum = (d) => d[0] + d[1];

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
function ArenaCard({ map }) {
  const art = map && plateauUrl(map.id);
  const emblem = map && factionEmblemUrl(map.faction), bg = map && factionBgUrl({ faction: map.faction });
  return (
    <div className="init-arena-card" style={bg ? { '--arena-bg': `url("${bg}")` } : undefined}>
      <small className="ia-label">Arène tirée au sort</small>
      <div className="ia-art">
        <span className="ia-glow" aria-hidden="true" />
        {art && <img src={art} alt="" draggable={false} />}
      </div>
      <h3>{map?.nom}</h3>
      {map?.faction && (
        <p className="ia-faction">
          {emblem && <img src={emblem} alt="" draggable={false} />}
          Domaine de la faction <b>{map.faction}</b>
        </p>
      )}
      <div className="init-vs" aria-hidden="true"><span>VS</span></div>
    </div>
  );
}

export default function InitiativeModal({ game, dispatch }) {
  // 'intro' (présentation de l'arène) → 'rolling' → 'tie' (puis manche suivante) ou 'judging' → 'verdict'.
  const [stage, setStage] = useState('intro');
  const [round, setRound] = useState(0); // 0 = premier lancer, puis une manche par égalité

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
    }[stage];
    if (!step) return undefined;
    const id = setTimeout(step[1], step[0]);
    return () => clearTimeout(id);
  }, [stage, round, init, lastRound, game.phase, game.initiative, dispatch]);

  const sideState = stage === 'intro' ? 'idle' : stage === 'rolling' ? 'rolling' : 'done';
  const winner = stage === 'verdict' ? init?.winner : null;
  const outcome = (t) => (stage === 'tie' ? 'tie' : winner ? (winner === t ? 'won' : 'lost') : null);
  const choose = (startFirst) => dispatch({ type: 'CHOOSE_FIRST', startFirst });

  return (
    <div className={`init-back stage-${stage}`}>
      {stage === 'verdict' && <span className={`init-flash team-${winner}`} aria-hidden="true" />}
      <div className="init-stage" role="dialog" aria-modal="true" aria-labelledby="init-title">
        <h2 id="init-title">Initiative</h2>
        <p className="init-rule">
          {round > 0 ? <b>Relance n° {round} · </b> : null}
          Chaque joueur lance 2D6 : le plus haut score choisit qui commence.
        </p>
        <div className="init-duel">
          <Side game={game} team="A" state={sideState} dice={current?.A} round={round} outcome={outcome('A')} />
          <ArenaCard map={game.map} />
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
              <p className="init-ask">{TEAM_LABEL[winner]}, qui place le premier héros et joue en premier ?</p>
              <div className="modal-actions">
                <button type="button" className="btn primary" onClick={() => choose(true)} autoFocus>Je commence</button>
                <button type="button" className="btn" onClick={() => choose(false)}>L'adversaire commence</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
