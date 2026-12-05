/**
 * Panneau des jets de dés.
 * Attaque : les dés d'attaque roulent puis s'arrêtent un par un, puis ceux de défense ;
 * chaque parade annule une touche, les critiques passent ; enfin le résultat (dégâts, armure, PV).
 * Les autres jets (course, esquive, précision, soin) gardent un affichage court.
 */
import { useEffect, useState } from 'react';
import { getHero, skillDef } from '../engine/game';
import { DICE_TIMING, diceTimeline, readAttackRoll } from '../ui/dice';
import { diceIconUrl, heroImageUrl, skillIconUrl } from './sprites';
import { skillCategory } from '../ui/heroUi';
import { roleIcon } from '../ui/constants';
import SkillIcon from './SkillIcon';
import StatIcon from './StatIcon';
import './dice.css';

/** Symboles de secours tant que la planche des faces n'est pas générée. */
const FALLBACK = { 'hit-melee': '⚔', 'hit-ranged': '➶', crit: '✸', def: '⛉', 'def-crit': '★' };
const FACE_LABEL = {
  'hit-melee': 'Touche', 'hit-ranged': 'Touche', crit: 'Critique (imparable)', def: 'Parade', 'def-crit': 'Défense critique', miss: 'Raté',
};
const ROLL_FACES = { atk: ['miss', 'hit', 'miss', 'crit', 'hit', 'miss'], def: ['miss', 'def', 'miss', 'def-crit', 'def', 'miss'] };

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Temps écoulé depuis l'apparition (ms), rafraîchi à chaque image jusqu'à `limit`. */
function useElapsed(limit) {
  const [t, setT] = useState(() => (reducedMotion() ? Infinity : 0));
  useEffect(() => {
    if (reducedMotion()) return undefined;
    const t0 = performance.now();
    let id;
    const tick = () => {
      const e = performance.now() - t0;
      setT(e);
      if (e < limit) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [limit]);
  return t;
}

function FaceSymbol({ face, kind, size = 26 }) {
  const name = face === 'hit' ? (kind === 'ranged' ? 'hit-ranged' : 'hit-melee') : face;
  if (name === 'miss') return null;
  const url = diceIconUrl(name);
  return url
    ? <img className="df-sym" src={url} alt="" draggable={false} style={{ width: size, height: size }} />
    : <span className={`df-sym glyph ${name}`} style={{ fontSize: size * 0.8 }}>{FALLBACK[name]}</span>;
}

/** Un dé : roule (faces qui défilent) jusqu'à `landAt`, puis montre sa face. */
function Die3D({ die, kind, side, index, t, landAt, resolved }) {
  const rolling = t < landAt;
  const started = side === 'def' ? t >= landAt - DICE_TIMING.roll : true;
  if (!started) return <span className="d3 waiting" />;
  const shown = rolling ? ROLL_FACES[side][(Math.floor(t / 75) + index * 2) % 6] : die.face;
  const name = shown === 'hit' ? (kind === 'ranged' ? 'hit-ranged' : 'hit-melee') : shown;
  const cls = [
    'd3', rolling ? 'rolling' : 'landed', `f-${shown}`,
    !rolling && resolved && die.cancelled && 'cancelled',
    !rolling && resolved && die.used && 'used',
    !rolling && resolved && die.wasted && 'wasted',
  ].filter(Boolean).join(' ');
  return (
    <span className={cls} title={rolling ? undefined : `${die.v} · ${FACE_LABEL[name]}`}
      style={{ '--spin': `${(index % 2 ? -1 : 1) * (300 + index * 40)}deg` }}>
      <FaceSymbol face={shown} kind={kind} />
      {!rolling && resolved && die.cancelled && <i className="d3-cut" />}
    </span>
  );
}

/** Lignes de dés d'un jet d'attaque (animées si `t` avance, figées si `t` = Infinity). */
function RollRows({ ev, t, tl, resolved }) {
  const { atk, def } = readAttackRoll(ev);
  const n = (k) => `${k} dé${k > 1 ? 's' : ''}`;
  return (
    <>
      <div className="dr-row">
        <span className="dr-label">Attaque<small>{n(ev.atkDice.length)}</small></span>
        <div className="dr-dice">
          {atk.map((d, i) => <Die3D key={i} die={d} kind={ev.kind} side="atk" index={i} t={t} landAt={tl ? tl.atkLand(i) : 0} resolved={resolved} />)}
        </div>
      </div>
      <div className="dr-row">
        <span className="dr-label">Défense<small>{ev.defDice.length ? n(ev.defDice.length) : 'aucun dé'}</small></span>
        <div className="dr-dice">
          {def.map((d, i) => <Die3D key={i} die={d} kind={ev.kind} side="def" index={i} t={t} landAt={tl ? tl.defLand(i) : 0} resolved={resolved} />)}
        </div>
      </div>
    </>
  );
}

/** Bilan (touches − parées + critiques) puis résultat (dégâts, armure, PV). */
function RollOutcome({ ev, sumOn = true, resultOn = true }) {
  const { cancelled } = readAttackRoll(ev);
  const hitFace = ev.kind === 'ranged' ? 'hit-ranged' : 'hit-melee';
  return (
    <>
      <div className={`dr-sum ${sumOn ? 'on' : ''}`}>
        <span className="chip"><FaceSymbol face={hitFace} size={16} />{ev.hits} touche{ev.hits > 1 ? 's' : ''}</span>
        <span className="op">−</span>
        <span className="chip"><FaceSymbol face="def" size={16} />{cancelled} parée{cancelled > 1 ? 's' : ''}</span>
        <span className="op">+</span>
        <span className="chip crit"><FaceSymbol face="crit" size={16} />{ev.crits} critique{ev.crits > 1 ? 's' : ''}</span>
        {ev.bonus > 0 && <><span className="op">+</span><span className="chip">{ev.bonus} bonus</span></>}
      </div>
      <div className={`dr-result ${resultOn ? 'on' : ''} ${ev.damage === 0 ? 'parried' : ''}`}>
        {ev.damage === 0 ? (
          <b className="dr-big">Paré !</b>
        ) : (
          <>
            <b className="dr-big">{ev.damage}<small>dégât{ev.damage > 1 ? 's' : ''}</small></b>
            {ev.absorbed > 0 && <span className="dr-arm"><StatIcon stat="armure" size={18} />−{ev.absorbed}</span>}
            {ev.pvLoss > 0
              ? <span className="dr-pv"><StatIcon stat="pv" size={18} />−{ev.pvLoss} PV</span>
              : <span className="dr-pv safe"><StatIcon stat="pv" size={18} />PV intacts</span>}
            {ev.ignoreArmor && <em className="dr-note">armure ignorée</em>}
          </>
        )}
      </div>
    </>
  );
}

/** Un combattant du duel : portrait (le défenseur est retourné pour faire face à l'attaquant) et nom. */
function DuelSide({ hero, side }) {
  const url = heroImageUrl(hero);
  return (
    <div className={`duel-side ${side} team-${hero.team}`}>
      <div className="duel-portrait">{url ? <img src={url} alt="" draggable={false} /> : <span>{roleIcon(hero.role)}</span>}</div>
      <b>{hero.nom}</b>
    </div>
  );
}

/** Attaquant et cible face à face ; au centre, la compétence qui a déclenché la frappe, sinon le type d'attaque. */
function Duel({ game, ev }) {
  const who = getHero(game, ev.heroId), target = getHero(game, ev.targetId);
  const comp = ev.skill != null && ev.skill >= 0 ? who.competences[ev.skill] : null;
  return (
    <div className="duel">
      <DuelSide hero={who} side="left" />
      <div className="duel-mid">
        {comp ? (
          <div className={`duel-skill ${ev.passive ? 'passive' : ''}`}>
            <SkillIcon url={skillIconUrl(who, ev.skill)} category={skillCategory(skillDef(who, ev.skill))} size={40} title="" />
            <b>{comp.nom}</b>
            <small>{ev.passive ? `Passif de ${who.nom}` : `Compétence de ${who.nom}`}</small>
          </div>
        ) : (
          <div className="duel-vs">
            <FaceSymbol face={ev.kind === 'ranged' ? 'hit-ranged' : 'hit-melee'} size={30} />
            <small>{ev.kind === 'ranged' ? 'Tir' : 'Corps à corps'}</small>
          </div>
        )}
        <span className="duel-arrow" aria-hidden="true" />
      </div>
      <DuelSide hero={target} side="right" />
    </div>
  );
}

/** Passives qui ont modifié le jet (Défense renforcée, Aura protectrice, Visée ajustée…). */
function RollModifiers({ game, mods }) {
  if (!game || !mods?.length) return null;
  return (
    <div className="dr-mods">
      {mods.map(({ heroId, skill }, i) => {
        const h = getHero(game, heroId);
        if (!h) return null;
        return (
          <span key={i} className={`dr-mod team-${h.team}`} title={h.competences[skill]?.description?.replace(/\*\*/g, '')}>
            <SkillIcon url={skillIconUrl(h, skill)} category="passive" size={18} title="" />
            {h.competences[skill]?.nom} <em>· {h.nom}</em>
          </span>
        );
      })}
    </div>
  );
}

function AttackRoll({ game, ev }) {
  const tl = diceTimeline(ev);
  const t = useElapsed(tl.end);
  const resolved = t >= tl.resolve, showResult = t >= tl.result;
  return (
    <div className={`dice-panel dice-roll ${showResult ? 'done' : ''}`} style={{ '--vanish-at': `${tl.end}ms` }}>
      <Duel game={game} ev={ev} />
      <RollRows ev={ev} t={t} tl={tl} resolved={resolved} />
      {resolved && <RollModifiers game={game} mods={ev.modifiers} />}
      <RollOutcome ev={ev} sumOn={resolved} resultOn={showResult} />
    </div>
  );
}

/** Jet d'attaque figé, pour le journal détaillé. */
export function RollDetail({ roll, game }) {
  return (
    <div className="roll-detail">
      <RollRows ev={roll} t={Infinity} resolved />
      <RollModifiers game={game} mods={roll.modifiers} />
      <RollOutcome ev={roll} />
    </div>
  );
}

/** Dés simples (course, esquive, précision, soin) : chiffres, petite entrée en rotation. */
export const DieNumber = ({ v, cls }) => <span className={`d3 num landed ${cls}`}>{v}</span>;
const Num = DieNumber;

export function DicePanel({ game }) {
  const ev = game.lastEvent;
  if (!ev || !['attack', 'heal', 'run', 'skill', 'dodge'].includes(ev.type)) return null;
  if (ev.type === 'attack') return <AttackRoll key={game.log.length} game={game} ev={ev} />;
  const who = getHero(game, ev.heroId);
  const target = ev.targetId && getHero(game, ev.targetId);
  if (ev.type === 'skill' && ev.precision == null) return null;
  return (
    <div className="dice-panel dice-roll small" key={game.log.length}>
      {ev.type === 'run' && <div className="dr-line"><b className={`team-${who.team}`}>{who.nom}</b> court : MOUV + <Num v={ev.die} cls="f-hit" /></div>}
      {ev.type === 'dodge' && <div className="dr-line"><b className={`team-${target.team}`}>{target.nom}</b> esquive <b className={`team-${who.team}`}>{who.nom}</b> : <Num v={ev.die} cls="f-def" /></div>}
      {ev.type === 'skill' && (
        <div className="dr-line">
          <b className={`team-${who.team}`}>{who.nom}</b> · {ev.name} · précision <Num v={ev.precision} cls={ev.precision >= 3 ? 'f-hit' : 'f-miss'} />
          <em>{ev.deviation ? `dévie de ${ev.deviation.dist} case(s)` : 'dans le mille'}</em>
        </div>
      )}
      {ev.type === 'heal' && (
        <>
          <div className="dr-title"><b className={`team-${who.team}`}>{who.nom}</b> soigne <b className={`team-${target.team}`}>{target.nom}</b></div>
          <div className="dr-row"><span className="dr-label">Lanceur</span><div className="dr-dice">
            {ev.casterDice.map((v, i) => <Num key={i} v={v} cls={v === 6 ? 'f-crit' : v >= who.heal.threshold ? 'f-def' : 'f-miss'} />)}</div></div>
          <div className="dr-row"><span className="dr-label">Receveur</span><div className="dr-dice">
            {ev.receiverDice.length ? ev.receiverDice.map((v, i) => <Num key={i} v={v} cls={v >= 4 ? 'f-def' : 'f-miss'} />) : <em>—</em>}</div></div>
          <div className="dr-result on"><b className="dr-big heal">+{ev.healed}<small>PV</small></b></div>
        </>
      )}
    </div>
  );
}
