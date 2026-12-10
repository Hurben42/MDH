/**
 * Panneau des jets de dés.
 * Attaque : les dés d'attaque roulent puis s'arrêtent un par un, puis ceux de défense ;
 * chaque parade annule une touche, les critiques passent ; enfin le résultat (dégâts, armure, PV).
 * Les autres jets (course, esquive, soin) gardent un affichage court.
 */
import { useEffect, useState } from 'react';
import { getHero, skillDef } from '../engine/game';
import { DICE_TIMING, DODGE_TIMING, REROLL_TIMING, chanceTimeline, diceTimeline, preRollMs, readAttackRoll } from '../ui/dice';
import { actionIconUrl, diceIconUrl, heroImageUrl, iconUrl, innateIconUrl, skillIconUrl } from './sprites';
import { innatePassives, passiveIndex } from '../engine/skillDefs';
import { skillCategory } from '../ui/heroUi';
import { CONDITION_STYLE, roleIcon } from '../ui/constants';
import SkillIcon from './SkillIcon';
import StatIcon from './StatIcon';
import PipDie from './Die3D';
import { RichText } from './Hud';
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
  if (url) return <img className="df-sym" src={url} alt="" draggable={false} style={{ width: size, height: size }} />;
  if (name === 'hit-ranged') return <TargetHit size={size} />;
  return <span className={`df-sym glyph ${name}`} style={{ fontSize: size * 0.8 }}>{FALLBACK[name]}</span>;
}

/** Tir réussi : une cible (anneaux rouge et ivoire) touchée en plein centre. */
function TargetHit({ size }) {
  return (
    <svg className="df-sym target-hit" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#b42318" />
      <circle cx="12" cy="12" r="8.2" fill="#fff4e0" />
      <circle cx="12" cy="12" r="5.6" fill="#b42318" />
      <circle cx="12" cy="12" r="3" fill="#fff4e0" />
      <circle cx="12" cy="12" r="1.5" fill="#7a1010" />
    </svg>
  );
}

/** Un dé : roule (faces qui défilent) jusqu'à `landAt`, puis montre sa face. */
function Die3D({ die, kind, side, index, t, landAt, resolved, reroll = null }) {
  // Dé relancé : il se pose d'abord sur sa première valeur (ratée), s'allume quand la relance est annoncée, puis roule
  // à nouveau jusqu'à `reroll.land`.
  const first = reroll && t < reroll.land;
  const rerolling = first && t >= reroll.land - REROLL_TIMING.roll;
  if (first && !rerolling && t >= landAt) {
    const marked = t >= reroll.at;
    return (
      <span className={`d3 landed f-miss ${marked ? 'reroll-mark' : ''}`} title={`${reroll.from} · Raté, relancé`}>
        {marked && <i className="d3-reroll-arrow" aria-hidden="true">▼</i>}
      </span>
    );
  }
  const rolling = t < landAt || rerolling;
  const started = side === 'def' ? t >= landAt - DICE_TIMING.roll : true;
  if (!started) return <span className="d3 waiting" />;
  const shown = rolling ? ROLL_FACES[side][(Math.floor(t / 75) + index * 2) % 6] : die.face;
  const name = shown === 'hit' ? (kind === 'ranged' ? 'hit-ranged' : 'hit-melee') : shown;
  const cls = [
    'd3', rolling ? 'rolling' : 'landed', `f-${shown}`, reroll && !rolling && t >= reroll.land && 'rerolled',
    !rolling && resolved && die.cancelled && 'cancelled',
    !rolling && resolved && die.used && 'used',
    !rolling && resolved && die.wasted && 'wasted',
  ].filter(Boolean).join(' ');
  return (
    <span className={cls} title={rolling ? undefined : `${die.v} · ${FACE_LABEL[name]}`}
      style={{ '--spin': `${(index % 2 ? -1 : 1) * (300 + index * 40)}deg` }}>
      <FaceSymbol face={shown} kind={kind} />
      {!rolling && resolved && die.cancelled && <i className="d3-cut" />}
      {reroll && !rolling && t >= reroll.land && <i className="d3-reroll-badge" aria-hidden="true">↻</i>}
    </span>
  );
}

/** Lignes de dés d'un jet d'attaque (animées si `t` avance, figées si `t` = Infinity). */
function RollRows({ ev, t, tl, resolved }) {
  const { atk, def } = readAttackRoll(ev);
  const n = (k) => `${k} dé${k > 1 ? 's' : ''}`;
  const rerollOf = (i) => {
    const r = tl?.rerollAt != null && ev.rerolls?.find((x) => x.i === i);
    return r ? { from: r.from, at: tl.rerollAt, land: tl.rerollLand } : null;
  };
  // Annonce de la relance, au-dessus des dés, du moment où ils s'allument jusqu'à leur second atterrissage.
  const announce = tl?.rerollAt != null && t >= tl.rerollAt;
  const max = ev.rerollMax ?? ev.rerolls?.length ?? 0;
  return (
    <>
      <div className={`dr-row ${announce ? 'has-reroll' : ''}`}>
        <span className="dr-label">Attaque<small>{n(ev.atkDice.length)}</small></span>
        <div className="dr-dice">
          {atk.map((d, i) => <Die3D key={i} die={d} kind={ev.kind} side="atk" index={i} t={t} landAt={tl ? tl.atkLand(i) : 0} resolved={resolved} reroll={rerollOf(i)} />)}
        </div>
        {announce && (
          <span className={`dr-reroll ${t >= tl.rerollLand ? 'done' : ''}`}>
            <b>{ev.rerollBy}</b>
            {t >= tl.rerollLand
              ? `${ev.rerolls.length} dé${ev.rerolls.length > 1 ? 's' : ''} relancé${ev.rerolls.length > 1 ? 's' : ''}`
              : `Relancer jusqu'à ${max} dé${max > 1 ? 's' : ''}`}
          </span>
        )}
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
            <small>{ev.magic ? 'Attaque magique' : ev.kind === 'ranged' ? 'Tir' : 'Corps à corps'}</small>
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

/**
 * Jet d'esquive (Insaisissable) : la compétence du défenseur, expliquée pour l'adversaire, et son dé 3D qui roule
 * puis se pose ; ensuite le verdict (5+ : l'attaque est annulée). `compact` : ligne au-dessus d'un jet d'attaque
 * (esquive ratée, l'attaque suit).
 */
function DodgeBlock({ game, dodge, attackerId, t, from = 0, compact = false }) {
  const hero = getHero(game, dodge.heroId), attacker = getHero(game, attackerId);
  if (!hero) return null;
  const comp = hero.competences[dodge.skill];
  return (
    <ChanceBlock hero={hero} compact={compact} die={dodge.die} success={dodge.success} done={t >= from + DODGE_TIMING.verdict}
      name={comp?.nom ?? dodge.label ?? 'Esquive'} icon={dodge.skill >= 0 ? skillIconUrl(hero, dodge.skill) : null}
      rule="1D6, sur 5+ l'attaque est annulée" description={comp?.description}
      ok={{ text: 'Esquive !', detail: `L'attaque de ${attacker?.nom} est annulée` }} ko={{ text: 'Raté', detail: 'il fallait 5+' }} />
  );
}

/** Nom, icône et description d'une passive du héros : carte de compétence, ou trait inné (Venin…). */
function passiveInfo(hero, id) {
  // Sortie de portail (pas un passif : une règle de la carte).
  if (id === 'portail') {
    return { name: 'Sortie de portail', origin: 'Carte', glyph: '🌀',
      description: `${hero.nom} sort du portail : immobilisé jusqu'à la fin du tour. **1D6** : sur 1 ou 2, il est aussi **désorienté** (aveuglé jusqu'à la fin du tour).` };
  }
  const i = passiveIndex(hero, id);
  if (i >= 0) return { name: hero.competences[i].nom, icon: skillIconUrl(hero, i), description: hero.competences[i].description };
  // Jet porté par une compétence active (Posture guerrière) : `id` est son nom.
  const j = (hero.competences ?? []).findIndex((c) => c.nom === id);
  if (j >= 0) return { name: hero.competences[j].nom, icon: skillIconUrl(hero, j), description: hero.competences[j].description };
  const innate = innatePassives(hero).find((p) => p.id === id);
  return {
    name: innate?.nom ?? 'Passif', glyph: innate?.glyph, description: innate?.description,
    icon: innate ? innateIconUrl(hero, innate) : null, ...(innate?.role ? { origin: 'Rôle' } : {}),
  };
}

/**
 * Jet de chance d'une passive : la compétence expliquée, son dé 3D qui roule puis se pose, puis le verdict.
 * Sert à l'esquive (Insaisissable) comme aux passives qui suivent une attaque ou un déplacement (Venin, Fuite…).
 * `compact` : une ligne dans un autre panneau (jet d'attaque).
 */
function ChanceBlock({ hero, name, icon, glyph, rule, description, die, success, done, ok, ko, origin = 'Passif', compact = false }) {
  return (
    <div className={`dodge-block team-${hero.team} ${compact ? 'compact' : ''}`}>
      <div className="dg-skill">
        <SkillIcon url={icon} glyph={glyph} category="passive" size={compact ? 30 : 44} title="" />
        <div>
          <b>{name}</b>
          <small>{origin} de <span className={`team-${hero.team}`}>{hero.nom}</span>{compact || !rule ? '' : ` : ${rule}`}</small>
          {!compact && description && <p><RichText text={description} /></p>}
        </div>
      </div>
      <div className="dg-roll">
        <PipDie value={die} size={compact ? 36 : 50} />
        {done && (
          <span className={`dg-verdict ${success ? 'ok' : 'ko'}`}>
            {(success ? ok : ko)?.text}<small>{(success ? ok : ko)?.detail}</small>
          </span>
        )}
      </div>
    </div>
  );
}

/** Aveuglement : le 1D6 d'un héros aveuglé avant son attaque au corps à corps (`blind` : { heroId, die, need, success }). */
const skillName = (hero, i) => hero.competences?.[i]?.nom ?? 'sa compétence';

function BlindBlock({ game, blind, targetId, t, compact = false }) {
  const hero = getHero(game, blind.heroId), target = getHero(game, targetId);
  if (!hero) return null;
  const st = CONDITION_STYLE.Aveuglement;
  return (
    <ChanceBlock hero={hero} compact={compact} origin="État" name="Aveuglement" icon={iconUrl(st.iconKey)} glyph={st.icon}
      die={blind.die} success={blind.success} done={t >= DODGE_TIMING.verdict}
      rule={blind.kind === 'skill' ? `1D6, il la lance sur ${blind.need}+` : `1D6, il attaque sur ${blind.need}+`}
      description={blind.kind === 'skill'
        ? `Aveuglé, ${hero.nom} ne lance ${skillName(hero, blind.skill)} que s'il trouve sa cible : **${blind.need}+** sur 1D6.`
        : `Aveuglé, ${hero.nom} ne frappe qu'au contact, et seulement s'il trouve sa cible : **${blind.need}+** sur 1D6.`}
      ok={{ text: 'Trouvé !', detail: blind.kind === 'skill' ? `${skillName(hero, blind.skill)} sur ${target?.nom ?? ''}` : `${hero.nom} attaque ${target?.nom ?? ''}` }}
      ko={{ text: 'Raté', detail: `il fallait ${blind.need}+ : ${blind.kind === 'skill' ? 'compétence perdue' : 'attaque perdue'}` }} />
  );
}

/** Jets de chance joints à un évènement, chacun monté à son heure (son dé roule à l'apparition). */
function ChanceRows({ game, ev, t, after = 0, compact = false }) {
  const tl = chanceTimeline(ev, after);
  return (ev.chances ?? []).map((c, i) => {
    const hero = getHero(game, c.heroId);
    if (!hero || t < tl.start(i)) return null;
    const info = passiveInfo(hero, c.passive);
    return (
      <ChanceBlock key={i} hero={hero} compact={compact} {...info} rule={`1D6, réussi sur ${c.need}+`}
        die={c.die} success={c.success} done={t >= tl.verdict(i)} ok={c.ok} ko={c.ko} />
    );
  });
}

/** Panneau d'un jet de chance hors attaque (Regard sournois, Fuite… pendant un déplacement). */
function ChanceRoll({ game, ev }) {
  const end = chanceTimeline(ev).end;
  const t = useElapsed(end);
  return (
    <div className="dice-panel dice-roll dodge-roll chance-roll dock-top" style={{ '--vanish-at': `${end}ms` }}>
      <ChanceRows game={game} ev={ev} t={t} />
    </div>
  );
}

/** Course : le 1D6 roule, se pose, et donne les cases gagnées ; la portée de déplacement n'apparaît qu'après. */
function RunRoll({ game, ev }) {
  const t = useElapsed(DODGE_TIMING.hold);
  const hero = getHero(game, ev.heroId);
  if (!hero) return null;
  const mouv = ev.mouv ?? 0;
  return (
    <div className="dice-panel dice-roll dodge-roll chance-roll run-roll dock-top" style={{ '--vanish-at': `${DODGE_TIMING.hold}ms` }}>
      <ChanceBlock hero={hero} origin="Action" name="Course" icon={actionIconUrl('run')} glyph="🏃" rule="MOUV + 1D6"
        description={`${hero.nom} lance **1D6** : le résultat s'ajoute à son **MOUV** (${mouv}) pour cette course.`}
        die={ev.die} success done={t >= DODGE_TIMING.verdict}
        ok={{ text: `+${ev.die} case${ev.die > 1 ? 's' : ''}`, detail: `MOUV ${mouv} + ${ev.die} = ${mouv + ev.die} cases` }} />
    </div>
  );
}

function DodgeRoll({ game, ev, dock }) {
  const t = useElapsed(DODGE_TIMING.hold);
  const [side] = useState(dock);
  return (
    <div className={`dice-panel dice-roll dodge-roll dock-${side}`} style={{ '--vanish-at': `${DODGE_TIMING.hold}ms` }}>
      {/* Le duel montre l'attaque ; la compétence d'esquive (celle du défenseur) est présentée juste dessous. */}
      <Duel game={game} ev={{ ...ev, skill: null }} />
      <DodgeBlock game={game} dodge={{ heroId: ev.targetId, die: ev.die, skill: ev.skill, label: ev.label, success: true }} attackerId={ev.heroId} t={t} />
    </div>
  );
}

/** Attaque au corps à corps perdue par un héros aveuglé (jet raté) : le duel, puis le dé et son verdict. */
function BlindRoll({ game, ev, dock }) {
  const t = useElapsed(DODGE_TIMING.hold);
  const [side] = useState(dock);
  return (
    <div className={`dice-panel dice-roll dodge-roll dock-${side}`} style={{ '--vanish-at': `${DODGE_TIMING.hold}ms` }}>
      <Duel game={game} ev={ev} />
      <BlindBlock game={game} blind={{ ...ev, success: ev.kind === 'skill' ? ev.success : false }} targetId={ev.targetId} t={t} />
    </div>
  );
}

function AttackRoll({ game, ev, dock }) {
  const tl = diceTimeline(ev);
  const t = useElapsed(tl.end);
  const [side] = useState(dock); // le panneau ne change pas de bord pendant le jet
  const resolved = t >= tl.resolve, showResult = t >= tl.result;
  const pre = preRollMs(ev);
  return (
    <div className={`dice-panel dice-roll dock-${side} ${showResult ? 'done' : ''} ${ev.dodge || ev.blind ? 'has-dodge' : ''}`} style={{ '--vanish-at': `${tl.end}ms` }}>
      <Duel game={game} ev={ev} />
      {/* Jets passés avant l'attaque, dans l'ordre : Aveuglement (réussi), puis esquive (ratée). */}
      {(ev.dodge || ev.blind) && (
        <div className="dr-pre">
          {ev.blind && <BlindBlock game={game} blind={ev.blind} targetId={ev.targetId} t={t} compact />}
          {ev.dodge && t >= pre && <DodgeBlock game={game} dodge={ev.dodge} attackerId={ev.heroId} t={t} from={pre} compact />}
        </div>
      )}
      <RollRows ev={ev} t={t} tl={tl} resolved={resolved} />
      {resolved && <RollModifiers game={game} mods={ev.modifiers} />}
      <RollOutcome ev={ev} sumOn={resolved} resultOn={showResult} />
      {ev.chances?.length > 0 && (
        <div className="dr-chances"><ChanceRows game={game} ev={ev} t={t} after={tl.result} compact /></div>
      )}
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

/** Dés simples (course, esquive, soin) : chiffres, petite entrée en rotation. */
export const DieNumber = ({ v, cls }) => <span className={`d3 num landed ${cls}`}>{v}</span>;
const Num = DieNumber;

/** `dock` : bord où ranger le jet d'attaque (« top », ou « bottom » quand le duel se joue en haut de l'écran). */
export function DicePanel({ game, dock = 'top' }) {
  const ev = game.lastEvent;
  if (!ev || (!['attack', 'heal', 'run', 'dodge', 'escape', 'blind'].includes(ev.type) && !ev.chances?.length)) return null;
  if (ev.type === 'attack') return <AttackRoll key={game.log.length} game={game} ev={ev} dock={dock} />;
  if (ev.type === 'run') return <RunRoll key={game.log.length} game={game} ev={ev} />;
  if (ev.type === 'dodge') return <DodgeRoll key={game.log.length} game={game} ev={ev} dock={dock} />;
  if (ev.type === 'blind') return <BlindRoll key={game.log.length} game={game} ev={ev} dock={dock} />;
  if (ev.chances?.length) return <ChanceRoll key={game.log.length} game={game} ev={ev} />;
  const who = getHero(game, ev.heroId);
  const target = ev.targetId && getHero(game, ev.targetId);
  return (
    <div className="dice-panel dice-roll small" key={game.log.length}>
      {ev.type === 'escape' && (
        <div className="dr-line">
          <b className={`team-${who.team}`}>{who.nom}</b> · {ev.name} · 1D{ev.max} <Num v={ev.die} cls="f-hit" />
          <em>fuite de {ev.die} case{ev.die > 1 ? 's' : ''}</em>
        </div>
      )}
      {ev.type === 'heal' && (
        <>
          <div className="dr-title"><b className={`team-${who.team}`}>{who.nom}</b> soigne <b className={`team-${target.team}`}>{target.nom}</b></div>
          <div className="dr-row"><span className="dr-label">Lanceur</span><div className="dr-dice">
            {ev.casterDice.map((v, i) => <Num key={i} v={v} cls={v === 6 ? 'f-crit' : v >= who.heal.threshold ? 'f-def' : 'f-miss'} />)}</div></div>
          <div className="dr-result on"><b className="dr-big heal">+{ev.healed}<small>PV</small></b></div>
        </>
      )}
    </div>
  );
}
