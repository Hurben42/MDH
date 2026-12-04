import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import IsoBoard from './IsoBoard';
import {
  ActionBar, AttackPreview, CombatLog, DicePanel, PhaseOverlay, TeamGauge, Timeline, VariantPicker,
} from './Hud';
import { HeroSheet, TeamPanel } from './TeamPanel';
import { actionIconUrl, skillIconUrl } from './sprites';
import { ACTION_CATEGORY, skillCategory } from '../ui/heroUi';
import { TEAM_LABEL } from '../ui/constants';
import {
  createGame, applyAction, RuleError, getHero, activeHero, heroAt, heroOptions, moveOptions,
  movePath, meleeTargets, rangedTargets, healTargets, placementCells, activatable, teamHeroes,
  actionRangeCells, attackPreview, skillDef, skillBlocker, skillTargets, skillRangeCells, areaCells,
  moveTargetCells,
} from '../engine/game';
import './arena.css';
import './rpg.css';

const TURN_SECONDS = 60;
/** Change à chaque nouvelle activation : sert à relancer le chrono. */
const turnKey = (g) => `${g.phase}-${g.tdj}-${g.currentPlayer}-${g.activations.length}`;
const sameCell = (a, b) => a && b && a.x === b.x && a.y === b.y;

/** Barre de sorts : actions de base, puis compétences de la carte. */
function buildSlots(game, hero, options, mode) {
  const slots = [
    {
      id: 'melee', icon: '⚔️', name: 'Corps à corps', cost: 'Gratuit',
      desc: `Attaque de base sur un ennemi à portée d'allonge (${hero.stats.CAC} case${hero.stats.CAC > 1 ? 's' : ''}). Engage le combat au CàC.`,
      enabled: options.melee, selected: mode?.kind === 'melee',
    },
    {
      id: 'ranged', icon: '🎯', name: 'Tir', cost: 'Gratuit',
      desc: hero.stats.DIST > 0
        ? `Attaque de base à distance (portée ${hero.stats.DIST}, ligne de vue requise).${hero.isMage ? ' **Magicien** : ignore l\'armure.' : ''}`
        : 'Ce héros n\'a pas d\'attaque à distance.',
      enabled: options.ranged, selected: mode?.kind === 'ranged',
    },
    {
      id: 'run', icon: '🏃', name: 'Course', cost: '1 PE',
      desc: 'Déplacement de **MOUV + 1D6** cases. Ensuite, plus aucune action coûtant des PE ni passive ce tour.',
      enabled: options.run,
    },
    {
      id: 'disengage', icon: '↩️', name: 'Désengagement', cost: '1 PE',
      desc: 'Sortir d\'un combat au CàC pour pouvoir marcher ensuite.',
      enabled: options.disengage,
    },
  ];
  slots.forEach((s) => { s.category = ACTION_CATEGORY[s.id]; s.iconUrl = actionIconUrl(s.id); });
  if (hero.heal) {
    slots.push({
      id: 'heal', icon: '🌿', name: 'Soin', cost: 'Gratuit',
      desc: `${hero.heal.dice} dés, ${hero.heal.threshold}+ pour soigner. Une fois par tour **pour toute l'équipe**.`,
      enabled: options.heal, selected: mode?.kind === 'heal', category: 'support', iconUrl: actionIconUrl('heal'),
    });
  }
  hero.competences.forEach((c, i) => {
    const def = skillDef(hero, i);
    const passive = def.passive && !def.activePassive;
    const blocker = passive || def.manual ? null : skillBlocker(game, hero, i);
    slots.push({
      id: `skill-${i}`, index: i, def,
      icon: def.manual ? '✎' : undefined, category: skillCategory(def), iconUrl: skillIconUrl(hero, i),
      name: c.nom,
      cost: passive ? 'Passif' : def.activePassive ? 'Passif · actif' : c.pe,
      desc: c.description,
      note: def.note,
      enabled: !passive && !def.manual && !blocker,
      reason: blocker,
      passive: passive && !def.manual, manual: def.manual,
      used: passive && hero.passiveUsed.includes(def.passive),
      selected: mode?.kind === 'skill' && mode.index === i,
    });
  });
  return slots;
}

/** Transforme les évènements du moteur en animations et textes flottants. */
function visualsFrom(next, t0) {
  const floaters = [], anims = [], flashes = [];
  const perHero = {};
  const float = (heroId, text, color, big = false) => {
    const h = getHero(next, heroId);
    if (!h) return;
    const n = (perHero[heroId] = (perHero[heroId] ?? 0) + 1) - 1;
    floaters.push({ id: `${t0}-${floaters.length}`, x: h.x, y: h.y, text, color, big, start: t0 + n * 230 });
  };
  for (const ev of next.events) {
    switch (ev.type) {
      case 'move': anims.push({ heroId: ev.heroId, path: ev.path, start: t0 }); break;
      case 'damage':
        if (ev.arm) float(ev.heroId, `−${ev.arm} 🛡`, '#93c5fd');
        if (ev.pv) float(ev.heroId, `−${ev.pv}`, '#ff5a5a', true);
        break;
      case 'heal': float(ev.heroId, `+${ev.amount}`, '#4ade80', true); break;
      case 'cond': float(ev.heroId, ev.nom, '#d8b4fe'); break;
      case 'crit': float(ev.heroId, 'Critique !', '#ffd54a', true); break;
      case 'ko': float(ev.heroId, 'K.O.', '#ffffff', true); break;
      case 'text': float(ev.heroId, ev.text, '#e5e7eb'); break;
      case 'skill': float(ev.heroId, ev.name, '#ffd54a'); break;
      case 'area': flashes.push({ cells: ev.cells, start: t0 }); break;
      default:
    }
  }
  return { floaters, anims, flashes };
}

export default function Arena({ teamA, teamB, onExit }) {
  const [game, setGame] = useState(() => createGame({ teamA: teamA.heroes, teamB: teamB.heroes }));
  const [error, setError] = useState(null);
  const [hover, setHover] = useState(null);
  // null | { kind: 'melee' | 'ranged' | 'heal' } | { kind: 'skill', index, variant?, targetId? }
  const [mode, setMode] = useState(null);
  const [variantPick, setVariantPick] = useState(null);
  const [placingId, setPlacingId] = useState(null);
  const [inspectId, setInspectId] = useState(null);
  const [sheetId, setSheetId] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [fx, setFx] = useState({ floaters: [], anims: [], flashes: [] });
  const [logOpen, setLogOpen] = useState(true);
  const [timerOn, setTimerOn] = useState(false);
  const [deadline, setDeadline] = useState(null);
  const [now, setNow] = useState(() => Date.now());

  /** Applique une ou plusieurs actions ; affiche les refus de règle. */
  const dispatch = useCallback((...actions) => {
    try {
      let next = game;
      const t0 = performance.now();
      const all = { floaters: [], anims: [], flashes: [] };
      for (const a of actions) {
        next = applyAction(next, a);
        const v = visualsFrom(next, t0);
        all.floaters.push(...v.floaters); all.anims.push(...v.anims); all.flashes.push(...v.flashes);
      }
      setFx((f) => ({
        floaters: [...f.floaters.filter((x) => t0 - x.start < 2500), ...all.floaters],
        anims: all.anims.length ? all.anims : f.anims,
        flashes: [...f.flashes.filter((x) => t0 - x.start < 1500), ...all.flashes],
      }));
      if (turnKey(next) !== turnKey(game)) setDeadline(Date.now() + TURN_SECONDS * 1000);
      setGame(next);
      setError(null);
      setMode(null);
      setVariantPick(null);
    } catch (e) {
      if (!(e instanceof RuleError)) throw e;
      setError(e.message);
    }
  }, [game]);

  useEffect(() => {
    if (!error) return undefined;
    const t = setTimeout(() => setError(null), 2600);
    return () => clearTimeout(t);
  }, [error]);

  const active = activeHero(game);
  const options = heroOptions(game);
  const hovered = hover ? heroAt(game, hover.x, hover.y) : null;

  const toPlace = game.phase === 'PLACEMENT'
    ? (teamHeroes(game, game.currentPlayer).find((h) => h.id === placingId && !h.placed)
      ?? teamHeroes(game, game.currentPlayer).find((h) => !h.placed))
    : null;

  // --- Ce qui est affiché sur la carte -------------------------------------
  const melee = useMemo(() => meleeTargets(game), [game]);
  const ranged = useMemo(() => rangedTargets(game), [game]);
  const skill = mode?.kind === 'skill' && active ? skillDef(active, mode.index, mode.variant) : null;
  // Calculs légers : refaits à chaque rendu (pas de mémoïsation nécessaire).
  const skillHeroTargets = skill && !['cell', 'freeCell', 'self'].includes(skill.target) ? skillTargets(game, active, mode.index, mode.variant) : [];
  const skillCellTargets = skill && ['cell', 'freeCell'].includes(skill.target) ? skillTargets(game, active, mode.index, mode.variant) : [];
  const moveTargetOptions = skill?.moveTarget && mode.targetId ? moveTargetCells(game, active, mode.index, mode.targetId) : [];

  const highlights = (() => {
    const traps = game.traps.map((t) => ({ cells: t.cells, team: t.team }));
    if (game.phase === 'PLACEMENT') return { zone: placementCells(game), zoneTeam: game.currentPlayer, traps };
    if (game.phase !== 'BATTLE' || !active) return { traps };
    const hoveredTarget = hovered && hovered.team !== active.team ? hovered : null;
    if (mode?.kind === 'heal') {
      return { traps, range: actionRangeCells(game, 'heal'), heal: new Set(healTargets(game).map((h) => h.id)) };
    }
    if (mode?.kind === 'melee' || mode?.kind === 'ranged') {
      const list = mode.kind === 'melee' ? melee : ranged;
      const inList = hoveredTarget && list.some((t) => t.id === hoveredTarget.id);
      return {
        traps,
        range: actionRangeCells(game, mode.kind),
        targets: new Set(list.map((h) => h.id)),
        los: mode.kind === 'ranged' && inList ? { from: active, to: hoveredTarget } : null,
      };
    }
    if (skill) {
      // 2e étape : choisir la case d'arrivée de la cible.
      if (mode.targetId) {
        return { traps, move: new Set(moveTargetOptions.map((c) => `${c.x},${c.y}`)), path: hover && moveTargetOptions.some((c) => sameCell(c, hover)) ? [hover] : [] };
      }
      const range = skillRangeCells(game, active, mode.index, mode.variant);
      let area = [];
      if (skill.area) {
        if (skill.area.at === 'self' && skill.target === 'self') area = areaCells(game, active, skill.area, null);
        else if (hover && skillCellTargets.some((c) => sameCell(c, hover))) {
          area = skill.area.at === 'self' ? areaCells(game, { ...active, x: hover.x, y: hover.y }, skill.area, null) : areaCells(game, active, skill.area, hover);
        } else if (hover && skill.leap === 'toTarget' && hovered && skillHeroTargets.includes(hovered.id)) {
          area = areaCells(game, active, skill.area, hovered);
        }
      }
      if (skill.trap && hover && skillCellTargets.some((c) => sameCell(c, hover))) area = areaCells(game, active, skill.area, hover);
      const enemyTargets = skillHeroTargets.filter((id) => getHero(game, id).team !== active.team);
      const allyTargets = skillHeroTargets.filter((id) => getHero(game, id).team === active.team);
      return {
        traps, range, area, areaTrap: !!skill.trap,
        targets: new Set(enemyTargets), heal: new Set(allyTargets),
        cellTargets: skillCellTargets,
      };
    }
    const move = moveOptions(game);
    const path = hover && move.has(`${hover.x},${hover.y}`) ? movePath(game, hover.x, hover.y) : [];
    const rangedOnly = hoveredTarget && !melee.some((t) => t.id === hoveredTarget.id) && ranged.some((t) => t.id === hoveredTarget.id);
    return {
      traps,
      move: new Set(move.keys()), path,
      targets: new Set([...melee, ...ranged].map((h) => h.id)),
      los: rangedOnly ? { from: active, to: hoveredTarget } : null,
    };
  })();

  // Quelle attaque partirait sur l'ennemi survolé ?
  const attackKindOn = (h) => {
    if (!active || !h || h.team === active.team) return null;
    const inMelee = melee.some((t) => t.id === h.id), inRanged = ranged.some((t) => t.id === h.id);
    if (mode?.kind === 'melee') return inMelee ? 'melee' : null;
    if (mode?.kind === 'ranged') return inRanged ? 'ranged' : null;
    if (mode) return null;
    return inMelee ? 'melee' : inRanged ? 'ranged' : null;
  };

  const castSkill = (extra) => dispatch({ type: 'USE_SKILL', index: mode.index, variant: mode.variant, ...extra });

  const onCellClick = (cell) => {
    if (fx.anims.some((a) => performance.now() - a.start < a.path.length * 130)) return;
    const { x, y } = cell;
    if (game.phase === 'PLACEMENT') {
      if (toPlace) dispatch({ type: 'PLACE', heroId: toPlace.id, x, y });
      return;
    }
    if (game.phase !== 'BATTLE') return;
    const h = heroAt(game, x, y);

    if (skill) {
      if (mode.targetId) {
        if (moveTargetOptions.some((c) => sameCell(c, cell))) castSkill({ targetId: mode.targetId, cell2: cell });
        else setError('Choisissez une case verte.');
        return;
      }
      if (['cell', 'freeCell'].includes(skill.target)) {
        if (skillCellTargets.some((c) => sameCell(c, cell))) castSkill({ cell });
        else setError('Case hors de portée ou hors de vue (Échap pour annuler).');
        return;
      }
      if (h && skillHeroTargets.includes(h.id)) {
        if (skill.moveTarget) setMode({ ...mode, targetId: h.id });
        else castSkill({ targetId: h.id });
      } else setError('Cible invalide (Échap pour annuler).');
      return;
    }
    if (mode?.kind === 'heal') {
      if (h && healTargets(game).some((t) => t.id === h.id)) dispatch({ type: 'HEAL', targetId: h.id });
      else setMode(null);
      return;
    }
    if (h) {
      if (h.team === game.currentPlayer) {
        if (h.id !== active?.id) dispatch({ type: 'ACTIVATE', heroId: h.id });
        return;
      }
      if (!active) { setError('Activez d\'abord un de vos héros.'); return; }
      const kind = attackKindOn(h);
      if (kind) { dispatch({ type: kind === 'melee' ? 'MELEE' : 'RANGED', targetId: h.id }); return; }
      setError(h.invisible ? `${h.nom} est invisible.` : active.attacked ? `${active.nom} a déjà attaqué.` : 'Cible hors de portée ou hors de vue.');
      return;
    }
    if (mode) { setMode(null); return; }
    if (active && highlights.move?.has(`${x},${y}`)) dispatch({ type: 'MOVE', x, y });
  };

  const slots = active && options ? buildSlots(game, active, options, mode) : [];
  const onSlot = (s) => {
    if (!s.enabled) { if (s.reason) setError(s.reason); return; }
    setVariantPick(null);
    if (s.id === 'run') dispatch({ type: 'START_RUN' });
    else if (s.id === 'disengage') dispatch({ type: 'DISENGAGE' });
    else if (s.index !== undefined) {
      if (mode?.kind === 'skill' && mode.index === s.index) { setMode(null); return; }
      if (s.def.variants) { setVariantPick(s.index); setMode(null); return; }
      if (s.def.target === 'self') dispatch({ type: 'USE_SKILL', index: s.index });
      else setMode({ kind: 'skill', index: s.index });
    } else setMode((m) => (m?.kind === s.id ? null : { kind: s.id }));
  };

  // --- Chrono par activation (optionnel) ------------------------------------
  // Le délai est fixé dans dispatch (changement d'activation) ou à l'activation du chrono.
  const onExpire = useRef(null);
  useEffect(() => {
    // Temps écoulé : l'activation se termine (on active d'office un héros si besoin).
    onExpire.current = () => {
      if (active) dispatch({ type: 'END_ACTIVATION' });
      else {
        const h = activatable(game)[0];
        if (h) dispatch({ type: 'ACTIVATE', heroId: h.id }, { type: 'END_ACTIVATION' });
      }
    };
  });
  useEffect(() => {
    if (!timerOn || game.phase !== 'BATTLE' || !deadline) return undefined;
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= deadline) { clearInterval(id); onExpire.current?.(); }
    }, 250);
    return () => clearInterval(id);
  }, [timerOn, game.phase, deadline]);
  const remaining = Math.max(0, Math.ceil(((deadline ?? now) - now) / 1000));

  const timer = timerOn && game.phase === 'BATTLE' ? (
    <div className={`turn-timer ${remaining <= 10 ? 'low' : ''}`} style={{ '--p': `${(remaining / TURN_SECONDS) * 100}%` }}>
      <span>{remaining}</span>
    </div>
  ) : null;

  // --- Clavier : 1-9 sorts, Échap annule, Espace fin d'activation -----------
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea') || sheetId) return;
      if (e.key === 'Escape') { setMode(null); setVariantPick(null); }
      if (e.code === 'Space' && game.phase === 'BATTLE' && active) {
        e.preventDefault();
        dispatch({ type: 'END_ACTIVATION' });
      }
      const n = Number(e.key);
      if (n >= 1 && n <= 9 && slots[n - 1]) onSlot(slots[n - 1]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Héros mis en avant dans les panneaux d'équipe : survolé sur la carte, sinon dans la frise.
  const focusId = hovered?.id ?? inspectId;
  const previewKind = attackKindOn(hovered);
  const preview = previewKind ? attackPreview(game, hovered.id, previewKind) : null;

  const hint = (() => {
    if (game.phase === 'PLACEMENT') return toPlace && `${TEAM_LABEL[game.currentPlayer]} place ${toPlace.nom}`;
    if (game.phase !== 'BATTLE' || !active) return null;
    if (skill) {
      const label = skill.comp.nom;
      if (mode.targetId) return `${label} : choisissez la case d'arrivée de ${getHero(game, mode.targetId).nom} · Échap`;
      if (skill.target === 'cell') return `${label} : visez une case${skill.area?.precision ? ' (jet de précision : 3+ sur 1D6)' : ''} · Échap`;
      if (skill.target === 'freeCell') return `${label} : choisissez la case d'arrivée · Échap`;
      return `${label} : choisissez ${skill.target === 'enemy' ? 'un ennemi' : 'un allié'} · Échap`;
    }
    if (mode?.kind === 'melee') return 'Corps à corps : cliquez un ennemi en rouge · Échap pour annuler';
    if (mode?.kind === 'ranged') return 'Tir : cliquez un ennemi en rouge (cases pâles = hors de vue) · Échap';
    if (mode?.kind === 'heal') return 'Soin : cliquez un allié · Échap pour annuler';
    if (active.moved && active.bonusMove > 0) return `Repli gratuit : ${active.bonusMove} case(s) disponibles`;
    return null;
  })();

  return (
    <div className={`arena turn-${game.currentPlayer ?? 'A'}`}>
      <div className="arena-board">
        <IsoBoard
          map={game.map} heroes={game.heroes} activeHeroId={game.activeHeroId}
          highlights={highlights} hover={hover} zoom={zoom}
          anims={fx.anims} floaters={fx.floaters} flashes={fx.flashes}
          onHover={setHover} onCellClick={onCellClick} onZoom={setZoom} sidePanels
        />
      </div>

      <div className="hud-top">
        <TeamGauge game={game} team="A" />
        <Timeline game={game} onInspect={setInspectId}
          onPick={(h) => {
            if (game.phase === 'BATTLE' && activatable(game).some((x) => x.id === h.id)) dispatch({ type: 'ACTIVATE', heroId: h.id });
            else if (game.phase === 'PLACEMENT' && h.team === game.currentPlayer && !h.placed) setPlacingId(h.id);
          }} />
        <TeamGauge game={game} team="B" />
      </div>

      <TeamPanel game={game} team="A" side="left" hoveredId={focusId} onOpen={setSheetId} />
      <TeamPanel game={game} team="B" side="right" hoveredId={focusId} onOpen={setSheetId} />
      <AttackPreview preview={preview} target={hovered} />

      <div className="hud-tools">
        <button type="button" className={`tool ${timerOn ? 'on' : ''}`} onClick={() => {
          setDeadline(Date.now() + TURN_SECONDS * 1000);
          setNow(Date.now());
          setTimerOn((t) => !t);
        }}
          title={`Chrono de ${TURN_SECONDS} s par activation`}>⏱ {timerOn ? `${TURN_SECONDS} s` : 'off'}</button>
        <button type="button" className="tool" onClick={() => setZoom(1)} title="Molette : zoom · glisser : déplacer la vue">
          🔍 {Math.round(zoom * 100)} %</button>
        <button type="button" className="tool" onClick={() => { if (window.confirm('Abandonner la partie ?')) onExit(); }}>✕ Quitter</button>
      </div>

      <DicePanel game={game} />
      {hint && <div className="hud-hint">{hint}</div>}
      {error && <div className="hud-toast">{error}</div>}
      <CombatLog entries={game.log} open={logOpen} onToggle={() => setLogOpen((o) => !o)} />

      <div className="hud-bottom">
        {variantPick !== null && active && (
          <VariantPicker def={skillDef(active, variantPick)}
            onPick={(v) => { setMode({ kind: 'skill', index: variantPick, variant: v }); setVariantPick(null); }}
            onCancel={() => setVariantPick(null)} />
        )}
        <ActionBar
          game={game} hero={game.phase === 'BATTLE' ? active : null} options={options} slots={slots}
          onSlot={onSlot} onEnd={() => dispatch({ type: 'END_ACTIVATION' })} timer={timer}
          placement={game.phase === 'PLACEMENT' ? {
            heroes: teamHeroes(game, game.currentPlayer), selectedId: toPlace?.id, onSelect: setPlacingId,
          } : null}
        />
      </div>

      <PhaseOverlay game={game} dispatch={dispatch} onExit={onExit} />
      {sheetId && <HeroSheet hero={getHero(game, sheetId)} onClose={() => setSheetId(null)} />}
    </div>
  );
}
