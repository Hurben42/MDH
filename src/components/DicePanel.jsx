/**
 * Panneau des jets de dés.
 * Attaque : les dés d'attaque roulent puis s'arrêtent un par un, puis ceux de défense ;
 * chaque parade annule une touche, les critiques passent ; enfin le résultat (dégâts, armure, PV).
 * Les autres jets (course, esquive, soin) gardent un affichage court.
 */
import { useEffect, useState } from 'react';
import { getHero, skillDef } from '../engine/game';
import { DICE_TIMING, DODGE_TIMING, REROLL_TIMING, beforeChances, beforeMs, chanceTimeline, diceTimeline, preRollMs, readAttackRoll } from '../ui/dice';
import { actionIconUrl, diceIconUrl, factionBgUrl, heroImageUrl, iconUrl, innateIconUrl, skillIconUrl } from './sprites';
import { innatePassives, passiveIndex } from '../engine/skillDefs';
import { skillCategory } from '../ui/heroUi';
import { CONDITION_STYLE, roleIcon } from '../ui/constants';
import SkillIcon from './SkillIcon';
import StatIcon from './StatIcon';
import PipDie from './Die3D';
import { RichText } from './Hud';
import { playSfx } from '../ui/sfx';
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
            {ev.pvLoss > 0 && <span className="dr-pv"><StatIcon stat="pv" size={18} />−{ev.pvLoss} PV</span>}
            {ev.absorbed > 0 && <span className="dr-arm"><StatIcon stat="armure" size={18} />−{ev.absorbed} armure</span>}
            {ev.ignoreArmor && <em className="dr-note">armure ignorée</em>}
          </>
        )}
      </div>
    </>
  );
}

/**
 * Face-à-face du jet d'attaque, comme l'écran d'initiative : chaque héros sur une plaque penchée (décor de sa faction,
 * couleur de son camp), qui glissent l'un vers l'autre ; au centre, le type d'attaque ou la compétence. Sur chaque
 * plaque, ce qu'il lance (dés d'attaque, dés de défense) ; sur la cible, sa vie, puis les PV perdus quand le résultat tombe.
 */
function VsSide({ hero, side, label, dice, ev = null, resultOn = false }) {
  const url = heroImageUrl(hero), bg = factionBgUrl(hero);
  const healing = ev?.type === 'heal';
  const hit = side === 'right' && ev && resultOn && !healing && ev.damage > 0;
  const healed = side === 'right' && ev && resultOn && healing;
  // PV avant et après le coup ou le soin (l'état du jeu est déjà à jour quand le panneau s'affiche).
  const max = hero.stats.PV, after = hero.pv;
  const before = healing ? Math.max(0, after - (ev.healed ?? 0)) : Math.min(max, after + (ev?.pvLoss ?? 0));
  const shownPv = side === 'right' && ev ? (resultOn ? after : before) : hero.pv;
  return (
    <div className={`vs-side ${side} team-${hero.team} ${hit ? 'hit' : ''} ${healed ? 'healed' : ''}`} style={bg ? { '--faction-bg': `url("${bg}")` } : undefined}>
      <div className="vs-plate" aria-hidden="true" />
      <div className="vs-art">{url ? <img src={url} alt="" draggable={false} /> : <span>{roleIcon(hero.role)}</span>}</div>
      <div className="vs-info">
        <b>{hero.nom}</b>
        <span className="vs-dice-n">{label}{dice ? <> · <em>{dice}</em> dé{dice > 1 ? 's' : ''}</> : null}</span>
        <span className="vs-pv" title={`${shownPv}/${max} PV`}>
          <StatIcon stat="pv" size={14} /><i><s style={{ width: `${(shownPv / max) * 100}%` }} /></i><small>{shownPv}/{max}</small>
        </span>
      </div>
      {/* Coup reçu : ce qui a été perdu, PV et/ou armure, chacun dans sa pastille (« −4 armure », « −2 PV »). */}
      {hit && (
        <span className="vs-dmg-stack">
          {ev.pvLoss > 0 && <span className="vs-dmg">−{ev.pvLoss}<small>PV</small></span>}
          {ev.absorbed > 0 && <span className="vs-dmg armor">−{ev.absorbed}<small>armure</small></span>}
        </span>
      )}
      {side === 'right' && ev && resultOn && !healing && ev.damage === 0 && <span className="vs-dmg parried">Paré !</span>}
      {healed && <span className={`vs-dmg heal ${ev.healed ? '' : 'none'}`}>{ev.healed ? <>+{ev.healed}<small>PV</small></> : 'Raté'}</span>}
    </div>
  );
}

function VsDuel({ game, ev, resultOn }) {
  const who = getHero(game, ev.heroId), target = getHero(game, ev.targetId);
  const comp = ev.skill != null && ev.skill >= 0 ? who.competences[ev.skill] : null;
  return (
    <div className="vs-duel">
      <VsSide hero={who} side="left" label="Attaque" dice={ev.atkDice?.length} />
      <div className="vs-mid">
        <span className="vs-clash" aria-hidden="true" />
        {comp ? (
          <div className={`vs-medal skill ${ev.passive ? 'passive' : ''}`}>
            <SkillIcon url={skillIconUrl(who, ev.skill)} category={skillCategory(skillDef(who, ev.skill))} size={50} title="" />
          </div>
        ) : (
          <div className="vs-medal skill">
            <SkillIcon url={actionIconUrl(ev.magic ? 'magic' : ev.kind === 'ranged' ? 'ranged' : 'melee')} category="attack" size={50} title="" />
          </div>
        )}
        <small className="vs-kind">{comp ? comp.nom : ev.magic ? 'Attaque magique' : ev.kind === 'ranged' ? 'Tir' : 'Corps à corps'}</small>
      </div>
      <VsSide hero={target} side="right" label="Défense" dice={ev.defDice?.length} ev={ev} resultOn={resultOn} />
    </div>
  );
}

/**
 * Soin en face-à-face, comme l'attaque : le soigneur à gauche, l'allié soigné à droite, l'icône du soin au centre.
 * Les dés du soigneur roulent sous lui ; chaque dé à partir du seuil rend 1 PV (un 6 compte double). Puis les PV
 * rendus jaillissent en vert sur l'allié, dont la barre de vie remonte.
 */
/** Soin critique (6) : une pousse de deux feuilles qui scintille, à la place du chiffre. */
function HealSprout() {
  return (
    <svg className="heal-sprout" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22 C12 17 12 14 12 11" stroke="#166534" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M12 13 C7 13 4.5 10 4 5.5 C8.5 5.5 12 8 12 13 Z" fill="#22c55e" stroke="#14532d" strokeWidth="1" />
      <path d="M12 11 C12.5 6.5 15.5 3.5 20.5 3 C20.5 8 17 11 12 11 Z" fill="#4ade80" stroke="#14532d" strokeWidth="1" />
      <path d="M6.5 7.5 C8.5 8.5 10 10 11 12" stroke="#bbf7d0" strokeWidth=".8" fill="none" />
      <path d="M18.5 5 C16.5 6.5 14.5 8.5 13 10.5" stroke="#dcfce7" strokeWidth=".8" fill="none" />
      <path d="M19 15 l.8 1.8 1.8.8 -1.8.8 -.8 1.8 -.8 -1.8 -1.8 -.8 1.8 -.8 Z" fill="#fef9c3" />
    </svg>
  );
}

const HEAL_LAND = 700, HEAL_RESULT = 1250;
function HealRoll({ game, ev }) {
  const t = useElapsed(HEAL_RESULT + 50);
  const who = getHero(game, ev.heroId), target = getHero(game, ev.targetId);
  const th = ev.need ?? who.heal?.threshold ?? 4;
  const landed = t >= HEAL_LAND, resultOn = t >= HEAL_RESULT;
  const ok = ev.casterDice.filter((v) => v >= th).length;
  // Trois variantes du panneau de soin. Curée (Kuntur) : il se nourrit en picorant un ennemi. Drain de lumière
  // (Lirièn) : les PV d'un ennemi vont à un allié. Prisme (Lirièn) : ses dés retirent des PV à l'ennemi.
  const feed = ev.curee ?? ev.drain ?? null;
  const foe = feed ? getHero(game, feed.foeId) : null;
  const index = feed?.index ?? ev.prism?.index;
  const skill = index != null ? who.competences[index] : null;
  const icon = (skill && skillIconUrl(who, index)) ?? actionIconUrl('heal');
  const left = ev.prism ? <VsSide hero={who} side="left" label={skill.nom} dice={ev.casterDice.length} />
    : foe ? <VsSide hero={foe} side="left" label={ev.curee ? 'Picoré' : 'Drainé'} dice={0} />
      : <VsSide hero={who} side="left" label="Soin" dice={ev.casterDice.length} />;
  const kind = ev.prism ? `${skill.nom} : ${who.nom} frappe ${target.nom}`
    : ev.curee ? `${skill?.nom ?? 'Curée'} : ${who.nom} picore ${foe.nom}`
      : ev.drain ? `${skill.nom} : ${foe.nom} vers ${target.nom}`
        : `${who.nom} soigne ${target.nom}`;
  const rule = ev.prism ? `${th}+ : −1 PV` : ev.curee ? '4 ou 5 : 1 PV · 6 : 2 PV' : ev.drain ? `${th}+ : 1 PV drainé` : `${th}+ : 1 PV · 6 : critique`;
  // Le 6 ne vaut double que pour un soin ordinaire (critique) et pour la Curée.
  const sixSpecial = !ev.drain && !ev.prism;
  return (
    <div className="dice-panel dice-roll vs-roll vs-heal dock-top" style={{ '--vanish-at': '4.6s' }}>
      <div className="vs-duel">
        {left}
        <div className="vs-mid">
          <span className="vs-clash" aria-hidden="true" />
          <div className="vs-medal skill heal"><SkillIcon url={icon} category={ev.prism ? 'magic' : 'support'} size={50} title="" /></div>
          <small className="vs-kind">{kind}</small>
        </div>
        {ev.prism
          ? <VsSide hero={target} side="right" label={ev.prism.hits ? `−${ev.prism.hits} PV` : 'Indemne'} dice={0} />
          : <VsSide hero={target} side="right" label={ev.curee ? 'Se nourrit' : 'Reçoit'} dice={foe ? ev.casterDice.length : 0} ev={ev} resultOn={resultOn} />}
      </div>
      <div className="vs-dice heal">
        <div className="dr-row">
          <div className="dr-dice">
            {ev.casterDice.map((v, i) => landed
              ? (v === 6 && sixSpecial
                ? <span key={i} className="d3 num landed f-heal-crit" title={ev.curee ? '6 · 2 PV' : '6 · soin critique'}><HealSprout /></span>
                : <Num key={i} v={v} cls={v >= th ? 'f-def' : 'f-miss'} />)
              : <span key={i} className="d3 rolling num" style={{ '--spin': `${(i % 2 ? -1 : 1) * (300 + i * 40)}deg` }}>{1 + ((Math.floor(t / 75) + i * 2) % 6)}</span>)}
          </div>
        </div>
        <div className={`vs-tally left ${landed ? 'on' : ''}`}>
          <span className={ok ? 'heal' : 'zero'}><b>{ok}</b>{ok > 1 ? 'réussites' : 'réussite'}</span>
          <span className="rule">{rule}</span>
        </div>
      </div>
    </div>
  );
}

/** Décompte lisible sous les dés de chacun : ce qui touche et ce qui pare, en grands chiffres. */
function VsTally({ ev, on }) {
  const { cancelled } = readAttackRoll(ev);
  const hitFace = ev.kind === 'ranged' ? 'hit-ranged' : 'hit-melee';
  const pl = (n, w) => `${w}${n > 1 ? 's' : ''}`;
  return (
    <>
      <div className={`vs-tally left ${on ? 'on' : ''}`}>
        <span className={ev.hits ? '' : 'zero'}><FaceSymbol face={hitFace} size={20} /><b>{ev.hits}</b>{pl(ev.hits, 'touche')}</span>
        {ev.crits > 0 && <span className="crit"><FaceSymbol face="crit" size={20} /><b>{ev.crits}</b>{pl(ev.crits, 'critique')}</span>}
        {ev.bonus > 0 && <span><b>+{ev.bonus}</b>bonus</span>}
      </div>
      <div className={`vs-tally right ${on ? 'on' : ''}`}>
        <span className={cancelled ? 'def' : 'zero'}><FaceSymbol face="def" size={20} /><b>{cancelled}</b>{pl(cancelled, 'parade')}</span>
      </div>
    </>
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
function ChanceBlock({ hero, name, icon, glyph, rule, description, die, success, done, ok, ko, origin = 'Passif', compact = false, equation = null, need = null }) {
  // Un jet à un dé (course, compétence ou passif à dé, esquive…) : le dé roule, on l'entend.
  useEffect(() => { playSfx('des'); }, []);
  if (!compact) {
    // Carte de jet : bandeau (compétence, qui la lance, la règle en pastille), puis le jet en grand (le dé et son
    // verdict, ou l'équation de la course), et enfin l'explication, en petit.
    const verdict = success ? ok : ko;
    return (
      <div className={`dodge-block chance-card team-${hero.team} ${done ? (success ? 'is-ok' : 'is-ko') : ''}`}>
        <div className="dg-band">
          <SkillIcon url={icon} glyph={glyph} category="passive" size={40} title="" />
          <div className="dg-id">
            <b>{name}</b>
            <small>{origin} · <span className={`team-${hero.team}`}>{hero.nom}</span></small>
          </div>
          {rule && <em className="dg-rule">{rule}</em>}
        </div>
        <div className="dg-main">
          {equation ? equation(<PipDie value={die} size={50} />, done) : (
            <>
              <PipDie value={die} size={50} />
              {done && verdict && (
                <span className={`dg-verdict ${success ? 'ok' : 'ko'}`}>{verdict.text}<small>{verdict.detail}</small></span>
              )}
            </>
          )}
        </div>
        {description && <p className="dg-desc"><RichText text={description} /></p>}
      </div>
    );
  }
  if (compact && need) {
    // Jet de rôle dans le panneau d'attaque : une pastille par héros, côte à côte. Le dé et le seuil à atteindre au
    // centre ; une fois posé, la pastille s'allume (réussi : couleur et effet) ou s'éteint (raté, grisée).
    const state = !done ? 'rolling' : success ? 'ok' : 'ko';
    return (
      <div className={`chance-chip team-${hero.team} ${state}`}>
        <SkillIcon url={icon} glyph={glyph} category="passive" size={34} title="" />
        <div className="cc-id">
          <b>{name}</b>
          <small><span className={`team-${hero.team}`}>{hero.nom}</span></small>
        </div>
        <div className="cc-die">
          <PipDie value={die} size={34} />
          <em>{need}+</em>
        </div>
        <span className="cc-verdict">
          {done ? (success ? (ok?.text ?? 'Réussi') : 'Raté') : ''}
          {done && success && ok?.detail && <small>{ok.detail}</small>}
        </span>
      </div>
    );
  }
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
function ChanceRows({ game, ev, t, after = 0, compact = false, only }) {
  const tl = chanceTimeline(ev, after);
  return (ev.chances ?? []).map((c, i) => {
    const hero = getHero(game, c.heroId);
    // `only` : les jets d'avant l'attaque ('before', au-dessus des dés) ou ceux d'après ('after').
    if (!hero || t < tl.start(i) || (only && (only === 'before') !== !!c.before)) return null;
    const info = passiveInfo(hero, c.passive);
    return (
      <ChanceBlock key={i} hero={hero} compact={compact} {...info} rule={`1D6, réussi sur ${c.need}+`} need={c.need}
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
        description="Le dé s'ajoute au **MOUV** pour cette course."
        die={ev.die} success done={t >= DODGE_TIMING.verdict}
        equation={(dieEl, done) => (
          // MOUV + dé = cases de la course, lisible d'un coup d'œil.
          <span className="dg-eq">
            <span className="dg-term"><StatIcon stat="mouv" size={20} /><b>{mouv}</b><small>MOUV</small></span>
            <i>+</i>
            <span className="dg-term die">{dieEl}{done && <small className="dg-gain">+{ev.die}</small>}</span>
            <i>=</i>
            <span className={`dg-term total ${done ? 'on' : ''}`}><b>{done ? mouv + ev.die : '?'}</b><small>cases</small></span>
          </span>
        )} />
    </div>
  );
}

/** Scarification (Skara) : le 1D3 qui dit combien de dés d'attaque gagne l'allié entaillé. */
function ScarRoll({ game, ev }) {
  const t = useElapsed(DODGE_TIMING.hold);
  const hero = getHero(game, ev.heroId), target = getHero(game, ev.targetId);
  if (!hero || !target) return null;
  const index = hero.competences.findIndex((c) => c.nom === ev.name);
  return (
    <div className="dice-panel dice-roll dodge-roll chance-roll run-roll dock-top" style={{ '--vanish-at': `${DODGE_TIMING.hold}ms` }}>
      <ChanceBlock hero={hero} origin="Compétence" name={ev.name} icon={skillIconUrl(hero, index)} glyph="" rule={ev.plus ? '1D3 + 1' : '1D3'}
        description={`**${target.nom}** perd **-${ev.pv} PV** et saigne : il gagne ces dés en **${ev.stats.join('** et **')}** jusqu'à la fin du tour de jeu.`}
        die={ev.die} success done={t >= DODGE_TIMING.verdict}
        equation={(dieEl, done) => (
          <span className="dg-eq">
            <span className="dg-term die">{dieEl}<small>1D3</small></span>
            {ev.plus > 0 && <><i>+</i><span className="dg-term"><b>{ev.plus}</b><small>entaille</small></span></>}
            <i>=</i>
            <span className={`dg-term total ${done ? 'on' : ''}`}><b>{done ? `+${ev.bonus}` : '?'}</b><small>dé{ev.bonus > 1 ? 's' : ''} pour {target.nom}</small></span>
          </span>
        )} />
    </div>
  );
}

function DodgeRoll({ game, ev, dock }) {
  const t = useElapsed(DODGE_TIMING.hold);
  const [side] = useState(dock);
  return (
    <div className={`dice-panel dice-roll vs-roll chance-roll dock-${side}`} style={{ '--vanish-at': `${DODGE_TIMING.hold}ms` }}>
      {/* Le face-à-face de l'attaque (comme un jet d'attaque) ; la compétence d'esquive du défenseur juste dessous. */}
      <VsDuel game={game} ev={{ ...ev, skill: null }} resultOn={false} />
      <DodgeBlock game={game} dodge={{ heroId: ev.targetId, die: ev.die, skill: ev.skill, label: ev.label, success: true }} attackerId={ev.heroId} t={t} />
    </div>
  );
}

/** Attaque au corps à corps perdue par un héros aveuglé (jet raté) : le duel, puis le dé et son verdict. */
function BlindRoll({ game, ev, dock }) {
  const t = useElapsed(DODGE_TIMING.hold);
  const [side] = useState(dock);
  return (
    <div className={`dice-panel dice-roll vs-roll chance-roll dock-${side}`} style={{ '--vanish-at': `${DODGE_TIMING.hold}ms` }}>
      <VsDuel game={game} ev={ev} resultOn={false} />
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
  // Voile nécrotique, Rempart : le jet raté se joue d'abord ; les jets suivants (et les dés) attendent son verdict.
  const nb = beforeChances(ev), tb = t - beforeMs(ev);
  return (
    <div className={`dice-panel dice-roll vs-roll dock-${side} ${showResult ? 'done' : ''} ${ev.dodge || ev.blind || nb ? 'has-dodge' : ''}`} style={{ '--vanish-at': `${tl.end}ms` }}>
      <VsDuel game={game} ev={ev} resultOn={showResult} />
      {/* Jets passés avant l'attaque, dans l'ordre : Aveuglement (réussi), puis esquive (ratée). */}
      {(ev.dodge || ev.blind || nb > 0) && (
        <div className="dr-pre">
          {nb > 0 && <ChanceRows game={game} ev={ev} t={t} after={tl.result} compact only="before" />}
          {ev.blind && tb >= 0 && <BlindBlock game={game} blind={ev.blind} targetId={ev.targetId} t={tb} compact />}
          {ev.dodge && tb >= pre && <DodgeBlock game={game} dodge={ev.dodge} attackerId={ev.heroId} t={tb} from={pre} compact />}
        </div>
      )}
      {/* Les dés de chacun sous son héros : attaque à gauche, défense à droite. */}
      {(nb === 0 || tb >= 0) && <div className="vs-dice"><RollRows ev={ev} t={t} tl={tl} resolved={resolved} /><VsTally ev={ev} on={resolved} /></div>}
      {resolved && <RollModifiers game={game} mods={ev.modifiers} />}
      {(ev.chances?.length ?? 0) > nb && (
        <div className="dr-chances"><ChanceRows game={game} ev={ev} t={t} after={tl.result} compact only="after" /></div>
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
  if (!ev || (!['attack', 'heal', 'run', 'dodge', 'escape', 'blind', 'scar'].includes(ev.type) && !ev.chances?.length)) return null;
  if (ev.type === 'attack') return <AttackRoll key={game.log.length} game={game} ev={ev} dock={dock} />;
  if (ev.type === 'heal') return <HealRoll key={game.log.length} game={game} ev={ev} />;
  if (ev.type === 'run') return <RunRoll key={game.log.length} game={game} ev={ev} />;
  if (ev.type === 'scar') return <ScarRoll key={game.log.length} game={game} ev={ev} />;
  if (ev.type === 'dodge') return <DodgeRoll key={game.log.length} game={game} ev={ev} dock={dock} />;
  if (ev.type === 'blind') return <BlindRoll key={game.log.length} game={game} ev={ev} dock={dock} />;
  if (ev.chances?.length) return <ChanceRoll key={game.log.length} game={game} ev={ev} />;
  const who = getHero(game, ev.heroId);
  return (
    <div className="dice-panel dice-roll small" key={game.log.length}>
      {ev.type === 'escape' && (
        <div className="dr-line">
          <b className={`team-${who.team}`}>{who.nom}</b> · {ev.name} · 1D{ev.max} <Num v={ev.die} cls="f-hit" />
          <em>fuite de {ev.die} case{ev.die > 1 ? 's' : ''}</em>
        </div>
      )}
    </div>
  );
}
