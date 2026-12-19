import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { InsectiDrawModal } from './Insecti';
import IsoBoard from './IsoBoard';
import { skillPeCost } from '../engine/skills';
import {
  ActionBar, AttackPreview, PhaseOverlay, Portrait, Timeline, RichText,
} from './Hud';
import { TeamChip } from './Hud';
import { useIsPhone, useIsPortrait } from '../ui/useMobile';
import { MobilePage } from './MobilePage';
import './mobile.css';
import './arena-mobile.css';
import { JournalModal } from './Journal';
import { hiddenCat, catView, maskGame } from '../ui/greyCats';
import { RulesModal } from './RulesBook';
import BlockLegend from './BlockLegend';
import { DicePanel } from './DicePanel';
import { DODGE_TIMING, chanceVerdictMs, diceRevealMs, preRollMs } from '../ui/dice';
import { FX, SKILL_PEAK_MS, attackStart, fxEnd, moveDuration, unitDir } from '../ui/heroAnim';
import { FX_DELAY_MS, FX_MAX_CELLS, SPRIT_HOLD_MS, SPRIT_STEP_MS, BUFF_SFX, COND_SFX, MAGIC_SFX, MELEE_SFX, PASSIVE_ATTACK_SFX, factionSfx, hurtSfx, koSfx, RANGED_HERO_SFX, RANGED_SFX, TEXT_SFX, auraSfx, fxSfx, skillFx, skillSfx } from '../ui/skillFx';
import { heldView } from '../ui/heldView';
import { rangesFrom } from '../ui/rangePreview';
import { arenaTheme } from '../ui/arenaThemes';
import { drawArena } from '../ui/arenaDraw';
import { awakenOptions, skillRank } from '../engine/ranks';
import { HeroSheet, TeamPanel } from './TeamPanel';
import ObstacleCard from './ObstacleCard';
import TotemPicker from './TotemPicker';
import RoundModal from './RoundModal';
import OrbShop from './OrbShop';
import AwakenModal from './AwakenModal';
import LevelModal from './LevelModal';
import SeasonModal from './SeasonModal';
import MoonModal from './MoonModal';
import BisonModal from './BisonModal';
import HerdModal from './HerdModal';
import { AugureBadge, AugureScroll, AugureModal, AugurePushModal } from './AugureScroll';
import HandsModal from './HandsModal';
import HiveModal from './HiveModal';
import LegalPage from './LegalPage';
import CreditsPage from './CreditsPage';
import StormModal from './StormModal';
import BannerModal from './BannerModal';
import { MapBadge, MapInfoModal } from './MapInfo';
import SpritPanel, { TargetPanel } from './SpritPanel';
import { actionIconUrl, iconUrl, backdropUrl, ceilingUrl, hasFx, hasPlateauBas, hasSkillAnim, innateIconUrl, skillIconUrl, slug } from './sprites';
import { MINIONS } from '../engine/core.js';
import { ACTION_CATEGORY, GROUND_COLOR, rgbOf, skillCategory, skillGroundColor } from '../ui/heroUi';
import { TEAM_LABEL } from '../ui/constants';
import {
  createGame, applyAction, actionRng, RuleError, getHero, activeHero, heroAt, heroOptions, moveOptions,
  movePath, extendMoveTrail, moveBudget, mover, meleeTargets, rangedTargets, healTargets, duneTargets, lensFor, minionTargets, minionMoveCells, bubblesOf, placementCells, activatable, teamHeroes, pickupOptions, pickupNeedsPe, portalOptions,
  actionRangeCells, attackPreview, skillDef, skillBlocker, skillTargets, lootOptions, lootChoices, lootHero, rainCells, skillRangeCells, areaCells, clipToRange, kosmoPreview, starZoneCells,
  moveTargetCells, drainAllyTargets, castsMagic, hasCondition, teleports, stanceSkill, escapeCells, escapeArea, isObstacle, skillExhaustedBy, BLIND_NEED, totemStanding, crateStanding, pendingBomb, bombReady,
  seasonOf, depthOf, HEAL_COST, PYLON_NAMES, starLinks, moonOf, featherCells, FEATHER_RANGE, wingCells, wingZoneCells, wingsOpen,
  breakableDunes, DUNE_BREAK_COST, openableCrates, CRATE_OPEN_COST, itemById,
} from '../engine/game';
import { duneMoveCells, currentCells, currentAura, currentRiders, suckPreview } from '../engine/skills';
import DuneBreakModal from './DuneBreakModal';
import { CrateOpenModal, CrateRevealModal } from './CrateModal';
import { seesInvisible } from '../engine/core';
import { innatePassives } from '../engine/skillDefs';
import './arena.css';
import './rpg.css';
import GameIcon from './GameIcon';
import { toggleSound, useSoundOff } from '../ui/sound';
import ToolIcon from './ToolIcons';
import GameMenu from './GameMenu';
import LeaveGuard from './LeaveGuard';
import { playMusic } from '../ui/music';
import { playSfx, playTick, preloadSfx, scheduleSfx } from '../ui/sfx';
import { aiStep } from '../ai/duel';
import { recordDuel, recordFriendly, recordOnline } from '../ui/profile';
import { settings, setSettings, aiPaceFactor, clampZoom, ZOOM_MIN, ZOOM_MAX } from '../ui/settings';
import { duelFeats } from '../ui/feats';
import { initiativeRevealMs } from '../ui/initiativeTiming';
import './gameui.css';

/** Malus annoncé sur la cible (« −1 ATT », « −2 MOUV »…) : en grand, orange vif. */
const MALUS_COLOR = '#fb923c';
const GAIN_COLOR = '#4ade80', LOSS_COLOR = '#f87171';

/** Chrono : 40 s par activation ; chaque action du héros (déplacement, attaque, compétence…) rend 10 s, sans
 * dépasser les 40 s de départ. */
const TURN_SECONDS = 40;
const ACTION_BONUS_SECONDS = 10;
/** Placement : temps pour poser chaque héros ; au-delà, l'IA le pose à la place du joueur. */
const PLACE_SECONDS = 15;
/** Pause entre la fin du coup de grâce (animations comprises) et l'écran de victoire. */
const END_PAUSE_MS = 1200;
/** Change à chaque nouvelle activation : sert à relancer le chrono. */
/** Niveau d'une arène à deux niveaux (Nalga) au tour `tdj` : surface aux tours impairs, profondeurs (1) aux tours pairs. */
// Marécage (carte `depths`) : la règle du moteur (depthOf), peint ou non.
const levelOf = (map, tdj) => (map.depths ? depthOf(tdj) : hasPlateauBas(map.id) && tdj > 0 && tdj % 2 === 0 ? 1 : 0);

/** Gestes qui jouent pour le camp dont c'est le tour : pendant le tour de l'IA, le joueur ne les fait pas à sa place. */
const TURN_ACTIONS = new Set(['CHOOSE_FIRST', 'CHANGE_ARENA', 'PLACE', 'ACTIVATE', 'CHOOSE_REAL', 'CHOOSE_STANCE', 'START_RUN', 'MOVE',
  'ENTER_PORTAL', 'SELECT_BODY', 'DISENGAGE', 'MELEE', 'RANGED', 'ATTACK_DUNE', 'HEAL', 'SPEND_ORBS', 'USE_SKILL',
  'ESCAPE_TO', 'PICKUP', 'END_ACTIVATION']);
/** Grande envergure (Kuntur) : la couleur de chacune des quatre zones, sur le plateau et sur son bouton. */
const WING_RGB = ['96, 165, 250', '250, 204, 21', '244, 114, 182', '74, 222, 128'];
function aiTurnRefusal(g, a, aiTeam, online = false) {
  // `online` : l'autre camp est un adversaire sur son propre écran, pas l'IA.
  const say = (forAi, forRival) => (online ? forRival : forAi);
  // Pattes collantes : c'est le camp de Shinzu qui répond, pas celui dont c'est le tour.
  if (a.type === 'STICKY_FOLLOW') return g.sticky && getHero(g, g.sticky.heroId)?.team === aiTeam ? say('C\'est à l\'IA de répondre pour son héros.', 'C\'est à votre adversaire de répondre pour son héros.') : null;
  // Rempart de plumes : de même, c'est le camp de Kuntur qui répond.
  if (a.type === 'FEATHER_ANSWER' || a.type === 'FEATHER_TO') return g.feather && getHero(g, g.feather.heroId)?.team === aiTeam ? say('C\'est à l\'IA de répondre pour son héros.', 'C\'est à votre adversaire de répondre pour son héros.') : null;
  if (TURN_ACTIONS.has(a.type) && g.currentPlayer === aiTeam) return say('C\'est au tour de l\'IA.', 'C\'est au tour de votre adversaire.');
  if ((a.type === 'CLEANSE' || a.type === 'AWAKEN') && getHero(g, a.heroId)?.team === aiTeam) return say('Ce héros est à l\'IA.', 'Ce héros est à votre adversaire.');
  if (a.type === 'READY_TDJ' && a.team === aiTeam) return say('L\'IA valide elle-même.', 'Votre adversaire valide lui-même.');
  if (a.type === 'END_TDJ' && aiTeam !== 'both') return 'Les deux camps doivent valider la fin du tour.';
  return null;
}
/**
 * Démo (enregistrement d'une bande-annonce, ?demo) : chaque geste marquant de l'IA est noté dans `window.__demoLog`,
 * avec l'heure et la position à l'écran du héros et de sa cible (scripts/trailer).
 */
function demoLog(actions, game) {
  const canvas = document.querySelector('.arena canvas');
  const at = (x, y) => canvas?.__toScreen?.(x, y);
  const h = game.activeHeroId && getHero(game, game.activeHeroId);
  for (const a of actions) {
    if (!['MELEE', 'RANGED', 'USE_SKILL', 'HEAL', 'MOVE', 'ATTACK_DUNE'].includes(a.type)) continue;
    const target = a.targetId ? getHero(game, a.targetId) : a.cell ?? (a.x != null ? a : null);
    (window.__demoLog ??= []).push({
      t: performance.now(), type: a.type, hero: h?.nom, from: h && at(h.x, h.y), to: target && at(target.x, target.y),
    });
  }
}

/** Temps laissé pour voir chaque geste de l'IA avant le suivant (ms). */
/**
 * À qui sont les effets visuels d'une compétence lancée : au lanceur, sauf si elle n'est pas à lui (butin du Pillage
 * de Korso), auquel cas à l'ennemi qui la possède.
 */
function fxOwner(g, ev) {
  const h = getHero(g, ev.heroId), mine = (o) => o.competences?.some((c) => c.nom === ev.name);
  if (!h || mine(h)) return h?.nom;
  return g.heroes.find((o) => o.team !== h.team && mine(o))?.nom ?? h.nom;
}

const AI_PACE = { PLACE: 900, ACTIVATE: 900, MOVE: 1100, MELEE: 2400, RANGED: 2400, USE_SKILL: 2400, HEAL: 2200, END_ACTIVATION: 1100 };
/** L'IA attend en plus la fin des animations de son geste : jet de dés posé, résultat affiché un instant, textes lus. */
const AI_CHOOSE_FIRST_MS = 5000;
/**
 * Temps de réflexion de l'IA avant un geste de décision (ms, entre deux bornes, tiré au hasard) : elle « regarde » le
 * plateau avant de choisir un héros, de finir son activation ou de dépenser ses orbes, comme un joueur en face.
 * Les autres gestes (déplacement, attaque d'un héros déjà choisi) ne prennent qu'un court instant en plus.
 */
const AI_THINK = {
  ACTIVATE: [1800, 3400], END_ACTIVATION: [1600, 3000], SPEND_ORBS: [1500, 2800], AWAKEN: [1500, 2600],
  PLACE: [1000, 2200], END_TDJ: [1400, 2400], READY_TDJ: [900, 1600], CLEANSE: [1000, 1800], CHOOSE_STANCE: [1200, 2200], CHOOSE_REAL: [1200, 2200],
};
const AI_THINK_DEFAULT = [250, 800];
const thinkMs = (type) => { const [lo, hi] = AI_THINK[type] ?? AI_THINK_DEFAULT; return lo + Math.random() * (hi - lo); };
const AI_ROLL_MS = 900, AI_RESULT_MS = 1600, AI_FLOATER_MS = 1100, AI_AFTER_FX_MS = 450;

/** Gestes qui ne rallongent pas le chrono : choisir le héros à activer (ou en changer), sa posture. */
const FREE_PICKS = new Set(['ACTIVATE', 'CHOOSE_STANCE', 'CHOOSE_REAL']);
// Au placement, chaque héros posé relance aussi le chrono (PLACE_SECONDS par héros).
const turnKey = (g) => `${g.phase}-${g.tdj}-${g.currentPlayer}-${g.activations.length}-${g.phase === 'PLACEMENT' ? g.heroes.filter((h) => h.placed).length : ''}`;
const sameCell = (a, b) => a && b && a.x === b.x && a.y === b.y;

/**
 * Fiche des zones posées sous la case survolée : pièges, sceaux et flaques, fumées, zones de bombardement (celles-ci
 * pour le seul camp `viewer`). Pour chacune : son nom, qui l'a posée, la description de la compétence et sa règle.
 */
const ZONE_KINDS = [
  ['traps', 'Piège', 'Se déclenche sur le premier ennemi qui le traverse, puis disparaît.'],
  ['glyphs', 'Zone', null],
  ['smokes', 'Fumée', null],
  ['bombs', 'Zone visée', null],
];
function ZoneTip({ game, cell, viewer }) {
  if (!cell) return null;
  const zones = ZONE_KINDS.flatMap(([list, kind, rule]) => (game[list] ?? [])
    .filter((z) => (list !== 'bombs' || z.team === viewer) && z.cells?.some((c) => sameCell(c, cell)))
    .map((z) => ({ ...z, kind, rule })));
  if (!zones.length) return null;
  return (
    <div className="zone-tip" role="status">
      {zones.map((z) => {
        const owner = getHero(game, z.owner);
        const skill = owner?.competences?.find((c) => c.nom === z.name);
        const until = z.until != null && z.until < 99 ? `Jusqu'à la fin du tour ${z.until}.` : null;
        return (
          <section key={z.id} className={`team-${z.team}`}>
            <b>{z.name ?? z.kind}</b>
            <small>{z.kind}{owner ? ` de ${owner.nom}` : ''} · {TEAM_LABEL[z.team]}</small>
            {skill?.description && <p><RichText text={skill.description} /></p>}
            {(z.rule || until) && <p className="zone-tip-rule">{[z.rule, until].filter(Boolean).join(' ')}</p>}
          </section>
        );
      })}
    </div>
  );
}

/**
 * Emplacement « Tir », ou « Attaque magique » pour un mage sans TIR (dés = SORT). `reason` : pourquoi il est grisé,
 * affiché quand on clique dessus.
 */
function rangedSlot(hero, options, mode) {
  const magic = castsMagic(hero);
  const dice = magic ? hero.stats.SORT : hero.stats.TIR;
  const can = dice > 0 && hero.stats.DIST > 0;
  const what = magic ? 'd\'attaque magique' : 'de tir';
  const blind = hasCondition(hero, 'Aveuglement');
  const reason = !can ? null
    : blind ? `${hero.nom} est aveuglé : pas ${what} jusqu'à la fin du tour. Il ne frappe plus qu'au contact.`
    : hero.ran ? `${hero.nom} a couru : plus ${what} ce tour.`
      : options.engaged ? `${hero.nom} est engagé au corps à corps : pas ${what}. Attaquez au CàC ou désengagez-vous (1 PE).`
        : hero.attacked ? `${hero.nom} a déjà attaqué pendant cette activation.`
          : !options.rangedPe ? `Plus assez de PE pour l'équipe (${options.rangedCost} PE).`
            : 'Aucun ennemi à portée et en ligne de vue.';
  return {
    id: 'ranged', none: !can, icon: magic ? '✨' : '🎯', name: magic ? 'Attaque magique' : 'Tir', cost: `${options.rangedCost ?? 1} PE`, magic, dice: can ? dice : null,
    desc: !can
      ? 'Ce héros n\'a pas d\'attaque à distance.'
      : magic
        ? `Attaque de base à distance par la magie : **${dice} dés** (SORT), portée ${hero.stats.DIST}, ligne de vue requise. Impossible au corps à corps.`
        : `Attaque de base à distance : **${dice} dés**, portée ${hero.stats.DIST}, ligne de vue requise. Impossible au corps à corps.`,
    note: can && blind ? 'Aveuglé : sa portée tombe à 0 jusqu\'à la fin du tour.' : undefined,
    enabled: options.rangedSelf, selected: mode?.kind === 'ranged' && !mode.lens,
    reason: options.rangedSelf ? null : reason,
  };
}

/** Dés lancés par une compétence qui frappe (effet `strike`) : nombre fixe, sinon ATT ou TIR du héros. */
function skillDice(hero, def) {
  const st = def.effects?.find((e) => e.strike)?.strike;
  if (!st) return null;
  return st.dice ?? (st.kind === 'ranged' ? hero.stats.TIR : hero.stats.ATT) ?? null;
}

/** Barre de sorts : actions de base, puis compétences de la carte. */
/** `veiled` : compétences éveillées par le jet en cours, montrées verrouillées tant que les dés n'ont pas fini (clés `héros/n°`). */
function buildSlots(game, hero, options, mode, veiled = [], moveLocked = null) {
  // Posture du tour (Tranchoir courroucé) : elle change le coût ou les dés du corps à corps.
  const stance = options.stance;
  // Aveuglé : allonge de 1 case, et un 1D6 à réussir avant de frapper.
  const blind = hero.conditions.some((c) => c.nom === 'Aveuglement');
  const reach = blind ? 1 : hero.stats.CAC;
  // Le même héros sans son aveuglement, pour savoir ce que l'aveuglement seul lui interdit.
  const seeing = blind ? (() => {
    const h2 = { ...hero, conditions: hero.conditions.filter((c) => c.nom !== 'Aveuglement') };
    return { hero: h2, game: { ...game, heroes: game.heroes.map((o) => (o.id === hero.id ? h2 : o)) } };
  })() : null;
  const slots = [
    {
      // Se déplacer : le déplacement est le geste par défaut (cliquer une case en surbrillance) ; ce bouton le rend
      // visible pour qui découvre le jeu, et ramène aux cases de déplacement quand une autre action est choisie.
      id: 'move', icon: '👣', name: 'Se déplacer', cost: moveLocked ? 'Valider' : 'Gratuit', confirm: !!moveLocked,
      desc: `Déplacement de **${Math.max(0, options.mouvLeft ?? 0)} case${options.mouvLeft > 1 ? 's' : ''}** au plus (son MOUV). Cliquez une **case en surbrillance** : son trajet reste affiché. Puis **validez avec ce bouton** ; cliquer une autre case change le trajet. Une fois déplacé, il ne peut plus courir.`,
      enabled: options.mouvLeft > 0 && !options.engaged, selected: !!moveLocked,
      reason: options.mouvLeft > 0 && !options.engaged ? null
        : options.engaged ? `${hero.nom} est engagé au corps à corps : désengagez-vous d'abord (1 PE).`
          : hero.moved ? `${hero.nom} s'est déjà déplacé pendant cette activation.`
            : `${hero.nom} ne peut pas bouger (MOUV à 0).`,
    },
    {
      id: 'melee', icon: '⚔️', name: 'Corps à corps', cost: options.meleeCost === 0 ? 'Gratuit' : `${options.meleeCost} PE`,
      dice: (stance?.dice ?? hero.stats.ATT + (stance?.extraDice ?? 0)) || null,
      desc: `Attaque de base sur un ennemi à portée d'allonge (${reach} case${reach > 1 ? 's' : ''}). Engage le combat au CàC.`,
      note: [stance && `${stance.nom} : ${stance.detail}`,
        blind && `Aveuglé : allonge de 1 case, et 1D6 avant de frapper. Sur ${BLIND_NEED}+ il attaque, sinon son attaque est perdue (sans PE dépensé).`]
        .filter(Boolean).join(' ') || undefined,
      enabled: options.melee, selected: mode?.kind === 'melee',
      reason: options.melee ? null
        : hero.ran ? `${hero.nom} a couru : plus d'attaque ce tour.`
          : hero.attacked ? `${hero.nom} a déjà attaqué pendant cette activation.`
            : !options.attackPe ? 'Plus assez de PE pour l\'équipe (1 PE).' : 'Aucun ennemi à portée d\'allonge.',
      // Sans arme (les Kosmo, Blac) : aucune attaque au corps à corps, le bouton n'a pas lieu d'être.
      hidden: !!hero.passives?.includes('sansArme'),
    },
    // Un héros sans attaque à distance n'a pas d'emplacement « Tir » du tout (plutôt qu'une icône toujours grisée).
    ...(rangedSlot(hero, options, mode).none ? [] : [rangedSlot(hero, options, mode)]),
    ...(options.lens && hero.stats.DIST > 0 ? [lensSlot(hero, options, mode)] : []),
    {
      id: 'run', icon: '🏃', name: 'Course', cost: '1 PE',
      desc: 'Déplacement de **MOUV + 1D6** cases. Ensuite, **plus d\'attaque ni de tir** ce tour, ni de compétence qui blesse, attaque ou met un état : seules les **compétences de soutien** restent possibles (Rempart, soins, armure, bonus aux alliés…).',
      enabled: options.run,
      // Grisée : on dit pourquoi.
      reason: options.run ? null
        : hero.ran ? `${hero.nom} a déjà couru pendant cette activation.`
          : hero.moved ? `${hero.nom} s'est déjà déplacé pendant cette activation.`
            : options.engaged ? `${hero.nom} est engagé au corps à corps : désengagez-vous d'abord (1 PE).`
              : hero.passives?.includes('sansCourse') ? `${hero.nom} ne court jamais.`
                : !(options.mouvLeft > 0) ? `${hero.nom} ne peut pas bouger (MOUV à 0).`
                  : 'Plus assez de PE pour l\'équipe (1 PE).',
      // Pas spectral : Alfred se téléporte seulement (même engagé) : ni course ni désengagement.
      // Ymir, Félix : ils ne courent jamais, le bouton n'a pas lieu d'être.
      hidden: teleports(hero) || !!hero.passives?.includes('sansCourse'),
    },
    {
      id: 'disengage', icon: '↩️', name: 'Désengagement', cost: options.disengageCost === 0 ? 'Gratuit' : '1 PE',
      desc: 'Sortir d\'un combat au CàC pour pouvoir marcher ensuite.',
      enabled: options.disengage,
      // Grisé : on dit pourquoi (le cas courant : il a déjà marché, se désengager ne lui rendrait pas de déplacement).
      reason: options.disengage ? null
        : !hero.engagedWith?.length ? `${hero.nom} n'est pas engagé au corps à corps.`
          : hero.moved ? `${hero.nom} s'est déjà déplacé pendant cette activation : il ne peut plus se désengager.`
            : hero.heldBy && hero.engagedWith.includes(hero.heldBy) ? `${hero.nom} est retenu : il ne peut pas se désengager ce tour.`
              : hero.ran ? `${hero.nom} a couru : plus d'action payante ce tour.`
                : 'Plus assez de PE pour l\'équipe (1 PE).',
      hidden: teleports(hero),
    },
  ].filter((s) => !s.hidden);
  slots.forEach((s) => {
    const kind = s.lens ? 'ranged' : s.id;
    s.category = ACTION_CATEGORY[s.magic ? 'magic' : kind];
    // Tir courbe, Sort courbe : leur icône propre, sinon celle de la Lentille en attendant.
    s.iconUrl = s.lens ? iconUrl(`kosmo/${s.magic ? 'sort' : 'tir'}-courbe`) ?? iconUrl('kosmo/wezen-4') : actionIconUrl(s.magic ? 'magic' : kind);
    // Se déplacer : l'icône de sa faction (<faction>/deplacement, docs/prompts-icones.md), sinon celle de la statistique MOUV.
    if (s.id === 'move') s.iconUrl = iconUrl(`${slug(hero.faction)}/deplacement`) ?? actionIconUrl('move') ?? iconUrl('stats/mouv');
  });
  if (hero.heal) {
    slots.push({
      id: 'heal', icon: '🌿', name: 'Soin', cost: `${HEAL_COST} PE`, dice: hero.heal.dice,
      desc: `${hero.heal.dice} dés : chaque **${hero.heal.threshold}+** rend **+1 PV**, chaque **6** rend **+2 PV**. Une fois par tour **pour toute l'équipe**. Les héros ne gênent pas la vue, seul le décor la coupe.`,
      enabled: options.heal, selected: mode?.kind === 'heal', category: 'support', iconUrl: actionIconUrl('heal'),
      reason: options.heal ? null
        : game.healUsed?.[hero.team] ? 'Le soin de l\'équipe a déjà servi ce tour.'
          : game.pe[hero.team] < HEAL_COST ? `Plus assez de PE pour l'équipe (${HEAL_COST} PE).` : 'Aucun allié blessé à portée.',
    });
  }
  const awakenable = awakenOptions(hero);
  hero.competences.forEach((c, i) => {
    const def = skillDef(hero, i);
    // Une posture (Tranchoir courroucé) se range avec les passifs : elle se choisit au début de l'activation.
    const passive = (def.passive && !def.activePassive) || !!def.stance;
    const hidden = veiled.includes(`${hero.id}/${i}`);
    const blocked = passive || def.manual ? null : hidden ? 'Verrouillée.' : skillBlocker(game, hero, i);
    // Bloquée seulement parce qu'il est aveuglé (portée tombée à 0) : on le dit, plutôt que « aucune cible ».
    const blocker = blocked && !hidden && blind && seeing && !skillBlocker(seeing.game, seeing.hero, i)
      ? `${hero.nom} est aveuglé : sa portée tombe à 0 jusqu'à la fin du tour.` : blocked;
    slots.push({
      id: `skill-${i}`, index: i, def,
      // Éveil jumelé (Elyth) : l'emplacement de la compétence qui s'éveille avec celle-ci.
      twinId: def.twin ? `skill-${hero.competences.findIndex((o) => o.nom === def.twin)}` : null,
      icon: def.manual ? '✎' : undefined, category: skillCategory(def), iconUrl: skillIconUrl(hero, i),
      name: c.nom, dice: skillDice(hero, def),
      // Coût du moment : une étoile de Kosmo est gratuite à la lune croissante.
      cost: passive ? 'Passif' : def.activePassive ? 'Passif · actif' : def.cost > 0 && skillPeCost(game, hero, def) === 0 ? 'Gratuit' : c.pe,
      desc: c.description,
      note: def.note,
      // Condition de lancement non remplie pendant cette activation (Souffle retenu après un déplacement).
      unmet: (!!def.still && (hero.moved || hero.leapt)) || (!!hero.exposed && (def.self ?? []).some((e) => e.invisible)),
      // Pied de l'infobulle d'une posture : l'effet choisi pour ce tour.
      foot: !def.stance ? undefined
        : stance?.index === i ? `Ce tour : ${stance.label}. ${stance.detail}` : 'Se choisit au début de l\'activation.',
      enabled: !passive && !def.manual && !blocker,
      reason: blocker,
      passive: passive && !def.manual, manual: def.manual,
      locked: hidden || (!!hero.unlocked && !hero.unlocked.includes(i)), rank: skillRank(c),
      // Verrouillée mais éveillable tout de suite, avec un point d'éveil du héros : { byXp }.
      awaken: hidden ? null : awakenable.find((o) => o.index === i) ?? null,
      // Déjà servie : passif déclenché ce tour, passif actif lancé ce tour, ou compétence lancée pendant cette activation.
      used: passive ? hero.passiveUsed.includes(def.passive)
        : def.activePassive ? hero.passiveUsed.includes(def.comp.nom)
          : hero.skillsUsed.includes(i),
      // Épuisée : une autre compétence du même groupe d'exclusion a servi pendant cette activation (assauts de Slam).
      exhausted: !passive && !!skillExhaustedBy(hero, i),
      selected: mode?.kind === 'skill' && mode.index === i,
      // Bombardement (Zefyn) : sa bombe attend ('waiting', marquée ce tour de jeu) ou peut être larguée ('ready').
      bomb: def.bomb && pendingBomb(game, hero) ? (bombReady(game, hero) ? 'ready' : 'waiting') : null,
      // Dune (Séí) : combien de ses dunes sont sur le plateau (une Tempête de sable les fait exploser).
      count: def.dune ? game.map.obstacles.filter((o) => o.kind === 'dune' && (o.owner ?? hero.id) === hero.id && o.team === hero.team).length : undefined,
    });
  });
  // Compétences rangées par rang (I, II, III) après les actions de base : la barre les groupe par rang.
  const base = slots.filter((sl) => sl.rank == null);
  const skills = slots.filter((sl) => sl.rank != null).sort((a, b) => a.rank - b.rank);
  slots.length = 0;
  slots.push(...base, ...skills);
  // Traits innés (ex. Venin de Malfuri) : des passifs comme les autres, hors des cartes de compétence.
  innatePassives(hero).forEach((p) => {
    slots.push({
      id: `innate-${p.id}`, name: p.nom, cost: 'Passif', desc: p.description, icon: p.glyph, category: 'passive',
      iconUrl: innateIconUrl(hero, p),
      enabled: false, passive: true, used: false,
    });
  });
  return slots;
}

/** Passifs dont la zone se montre au survol : id de la case de la barre → rayon (diagonales comprises). */
const PASSIVE_AURA = { 'innate-roleSoutien': 1 };

/**
 * Lentille (Wezen) active : le second bouton d'attaque à distance du Kosmo, « Tir courbe » ou « Sort courbe ». Même
 * attaque, mêmes dés, même coût, mais la portée et la ligne de vue se mesurent depuis le trou noir.
 */
function lensSlot(hero, options, mode) {
  const magic = castsMagic(hero), base = rangedSlot(hero, options, mode);
  const reason = hero.ran ? `${hero.nom} a couru : plus d'attaque ce tour.`
    : options.engaged ? `${hero.nom} est engagé au corps à corps : ni tir ni magie.`
      : hero.attacked ? `${hero.nom} a déjà attaqué pendant cette activation.`
        : !options.rangedPe ? `Plus assez de PE pour l'équipe (${options.rangedCost} PE).`
          : 'Aucun ennemi à portée et en vue depuis le trou noir.';
  return {
    ...base, id: 'lens', lens: true, name: magic ? 'Sort courbe' : 'Tir courbe',
    desc: `${magic ? 'Son attaque magique' : 'Son tir'}, lancé **à travers le trou noir** de Wezen : la **portée** et la **ligne de vue** se mesurent **depuis le trou noir**, pas depuis ${hero.nom}. Mêmes dés, même coût. Une seule attaque par activation : ce bouton ou ${magic ? 'l\'attaque magique' : 'le tir'} classique.`,
    note: 'Lentille de Wezen : jusqu\'à la fin du tour de jeu.',
    enabled: options.rangedLens, selected: mode?.kind === 'ranged' && !!mode.lens,
    reason: options.rangedLens ? null : reason,
  };
}

/** Mode d'affichage correspondant à une action de la barre (pour l'aperçu au survol), ou null. */
function modeFromSlot(slot) {
  if (slot.id === 'lens') return { kind: 'ranged', lens: true };
  if (['melee', 'ranged', 'heal'].includes(slot.id)) return { kind: slot.id };
  // Passif à zone (Veille des soutiens : alliés adjacents, diagonales comprises) : la zone au sol et les alliés dedans.
  if (PASSIVE_AURA[slot.id]) return { kind: 'aura', r: PASSIVE_AURA[slot.id] };
  if (slot.index !== undefined && !slot.passive && !slot.manual) {
    return { kind: 'skill', index: slot.index, variant: slot.def.variants ? 0 : undefined };
  }
  return null;
}

/**
 * Son par défaut d'une zone lancée par une compétence offensive (dégâts ou conditions sur des ennemis) qui n'a pas
 * de son propre : impact de sort. Pas pour les zones d'explosion de Sprit ni les pièges (ils ont les leurs).
 */
function offensiveAreaSfx(caster, ev) {
  if (!caster || ev.triggeredBy) return undefined;
  const i = caster.competences.findIndex((c) => c.nom === ev.name);
  const def = i >= 0 ? skillDef(caster, i) : null;
  if (!def?.area || def.area.affects === 'allies' || def.trap) return undefined;
  return def.effects?.some((e) => e.dmg || e.cond || e.strike) ? 'sort-impact' : undefined;
}

/** Transforme les évènements du moteur en animations et textes flottants. */
function visualsFrom(next, t0, viewer = null) {
  // Événement secret (zone du Bombardement de Zefyn) : contre l'IA, le joueur ne voit pas celui du camp adverse.
  if (viewer && next.events.some((ev) => ev.secret && ev.secret !== viewer)) next = { ...next, events: next.events.filter((ev) => !ev.secret || ev.secret === viewer) };
  const floaters = [], anims = [], flashes = [], heroFx = [];
  // Effets sonores, calés sur ce qu'ils accompagnent : { name, at } (src/ui/sfx.js).
  const sounds = [];
  // Jauges retenues : les PV, l'armure et l'XP ne bougent à l'écran qu'au moment où le coup porte (`until`).
  const holds = [], xpGain = {};
  const perHero = {}, awakenShown = new Set();
  // Après un jet d'attaque, les dégâts n'apparaissent sur le plateau qu'une fois les dés posés.
  const delay = diceRevealMs(next.lastEvent);
  // Après un jet de chance (Venin…), ses effets (condition, texte) attendent le verdict du dé dans le panneau.
  let chanceWait = 0;
  // Sprits d'Alfred : ils apparaissent un à un, puis explosent ; leurs effets attendent l'explosion.
  let spritWait = 0, explodeAt = 0, explosions = 0;
  const float = (heroId, text, color, big = false) => {
    const h = getHero(next, heroId);
    if (!h) return;
    const n = (perHero[heroId] = (perHero[heroId] ?? 0) + 1) - 1;
    const start = t0 + delay + chanceWait + spritWait + n * 230;
    floaters.push({ id: `${t0}-${floaters.length}`, x: h.x, y: h.y, text, color, big, start });
    return start;
  };
  // Animations des héros : le coup porte (`impactAt`) quand les dés sont posés, et après un éventuel bond.
  let impactAt = t0 + delay, attacks = 0, lastAttack = null;
  const moveEnds = {};
  let soloFx = null, soloSound = null, orbPurchase = false, buffSound = null, skillHero = null;
  // Compétence dessinée en cours de lecture, et premier coup porté par chaque héros (pour y caler son apogée).
  let skillAnim = null;
  const firstStrike = {};
  const pose = (heroId, kind, start, dir = { dx: 0, dy: 0 }) => heroFx.push({ heroId, kind, start, ...dir });
  const awayFromAttacker = (heroId) => (lastAttack?.targetId === heroId ? lastAttack.dir : undefined);
  for (const ev of next.events) {
    switch (ev.type) {
      case 'move': {
        // Un déplacement provoqué par une attaque (poussée, repli) attend que le coup ait porté.
        // Un second déplacement du même héros dans la même action attend la fin du premier.
        const anim = { heroId: ev.heroId, path: ev.path, kind: ev.kind, run: ev.run, start: Math.max(attacks ? impactAt + 120 : t0, moveEnds[ev.heroId] ?? 0) };
        anims.push(anim);
        moveEnds[ev.heroId] = anim.start + moveDuration(anim);
        // Téléportation (Pas spectral d'Alfred, Téléportation majeure) : son de magie noire au départ.
        if (ev.kind === 'teleport') sounds.push({ name: 'teleport', at: anim.start });
        // Bond (Bond dévastateur, charges) : son d'élan au saut, avant le coup.
        if (ev.kind === 'leap') sounds.push({ name: 'bond', at: anim.start });
        // Revenant de Félix : il râle en se traînant.
        if (getHero(next, ev.heroId)?.minion === 'revenant') sounds.push({ name: 'revenant-marche', at: anim.start });
        break;
      }
      case 'attack': {
        const a = getHero(next, ev.heroId), t = getHero(next, ev.targetId);
        if (!a || !t) break;
        const kind = ev.kind === 'ranged' ? 'shoot' : 'lunge';
        const dir = unitDir(a, t);
        // Plusieurs attaques dans la même action s'enchaînent au lieu de se superposer.
        impactAt = Math.max(t0 + delay, (moveEnds[a.id] ?? 0) + FX[kind].impact) + attacks * 260;
        attacks += 1;
        lastAttack = { targetId: t.id, dir };
        firstStrike[a.id] ??= { at: impactAt, dir };
        pose(a.id, kind, attackStart(kind, impactAt), dir);
        // Double de Wyrn : les deux corps frappent en même temps, l'adversaire ne sait pas lequel porte le coup.
        const twin = next.heroes.find((d) => d.decoy && d.ownerId === a.id && d.alive);
        if (twin) pose(twin.id, kind, attackStart(kind, impactAt), unitDir(twin, t));
        if (!ev.hit) pose(t.id, 'block', impactAt, dir);
        // Tir (pas un sort) : l'arc par défaut, l'arme de sa faction sinon (fusil des Nains), au moment du tir.
        if (ev.kind === 'ranged' && !ev.magic) sounds.push(shotSound(a, impactAt));
        // Corps à corps : la lame siffle ; le son culmine ~0,25 s après son début, on le cale sur l'impact.
        // Attaque d'un passif à son propre son (le faucon de Kujom) : il fond sur la cible juste avant l'impact.
        if (ev.passive && PASSIVE_ATTACK_SFX[a.nom]) sounds.push({ name: PASSIVE_ATTACK_SFX[a.nom], at: Math.max(t0, impactAt - SWOOP_LEAD_MS) });
        // Assassin au couteau (Marama) : coup sec à l'impact.
        else if (ev.kind === 'melee' && MELEE_SFX[a.nom]) sounds.push({ name: MELEE_SFX[a.nom], at: Math.max(t0, impactAt - KNIFE_LEAD_MS) });
        else if (ev.kind === 'melee') sounds.push({ name: 'epee', at: Math.max(t0, impactAt - SWORD_PEAK_MS) });
        // Revenant de Félix : son râle, en plus du coup de griffe.
        if (ev.kind === 'melee' && a.minion === 'revenant') sounds.push({ name: 'revenant-attaque', at: Math.max(t0, impactAt - SWORD_PEAK_MS) });
        // Attaque magique : son d'incantation quand le lanceur commence son geste.
        if (ev.magic) sounds.push({ name: MAGIC_SFX[a.faction] ?? factionSfx('sort', a), at: attackStart(kind, impactAt) });
        break;
      }
      case 'dodge': {
        const a = getHero(next, ev.byId), t = getHero(next, ev.heroId);
        if (!a || !t) break;
        const kind = ev.kind === 'ranged' ? 'shoot' : 'lunge';
        const dir = unitDir(a, t);
        // Une fois le dé d'esquive posé (`delay`), l'attaque part et le héros fait un pas de côté.
        const at = t0 + delay + FX[kind].impact + 120;
        firstStrike[a.id] ??= { at, dir };
        pose(a.id, kind, attackStart(kind, at), dir);
        const twinD = next.heroes.find((d) => d.decoy && d.ownerId === a.id && d.alive);
        if (twinD) pose(twinD.id, kind, attackStart(kind, at), unitDir(twinD, t));
        if (ev.kind === 'ranged' && !castsMagic(a)) sounds.push(shotSound(a, at));
        if (ev.kind === 'ranged' && castsMagic(a)) sounds.push({ name: MAGIC_SFX[a.faction] ?? factionSfx('sort', a), at: attackStart(kind, at) });
        if (ev.kind !== 'ranged' && MELEE_SFX[a.nom]) sounds.push({ name: MELEE_SFX[a.nom], at: Math.max(t0, at - KNIFE_LEAD_MS) });
        else if (ev.kind !== 'ranged') sounds.push({ name: 'epee', at: Math.max(t0, at - SWORD_PEAK_MS) });
        // Pas de côté, perpendiculaire à l'attaque, juste avant qu'elle n'arrive.
        pose(t.id, 'dodge', at - 110, { dx: -dir.dy, dy: dir.dx });
        break;
      }
      case 'damage':
        if (ev.arm) float(ev.heroId, `−${ev.arm} 🛡`, '#93c5fd');
        if (ev.pv) float(ev.heroId, `−${ev.pv}`, '#ff5a5a', true);
        pose(ev.heroId, 'hit', impactAt, awayFromAttacker(ev.heroId));
        // PV perdus : le héros encaisse (grognement), sauf s'il tombe (son cri de K.O. suit).
        if (ev.pv) {
          const h = getHero(next, ev.heroId);
          const name = h?.alive && hurtSfx(h);
          if (name) sounds.push({ name, at: impactAt });
        }
        if (impactAt > t0) holds.push({ heroId: ev.heroId, pv: ev.lost?.pv ?? ev.pv, arm: ev.lost?.arm ?? ev.arm, until: impactAt });
        break;
      // XP gagnée : annoncée sur le héros une fois les dégâts imputés (un seul « +N » par héros et par action).
      case 'xp': xpGain[ev.heroId] = (xpGain[ev.heroId] ?? 0) + ev.amount; break;
      case 'heal': {
        // Tout soin (Soin, compétences, Sprit d'air, passifs) : son de soin quand le « +PV » apparaît.
        const at = float(ev.heroId, `+${ev.amount}`, '#4ade80', true);
        if (at != null) sounds.push({ name: 'soin', at });
        pose(ev.heroId, 'heal', t0 + delay + spritWait);
        break;
      }
      case 'cond': {
        const at = float(ev.heroId, ev.nom, '#d8b4fe');
        if (at != null && COND_SFX[ev.nom]) sounds.push({ name: COND_SFX[ev.nom], at });
        break;
      }
      // PE retirés à l'équipe du héros visé (Épuisement), annoncés sur lui comme les PV perdus.
      case 'pe': float(ev.heroId, ev.amount < 0 ? `−${-ev.amount} PE` : `+${ev.amount} PE`, '#fbbf24', true); break;
      case 'crit': float(ev.heroId, 'Critique !', '#c4a1ff', true); break;
      case 'ko':
        float(ev.heroId, 'K.O.', '#ffffff', true);
        pose(ev.heroId, 'ko', impactAt + 140, awayFromAttacker(ev.heroId));
        // Cri du héros qui tombe, quand il s'effondre.
        sounds.push({ name: koSfx(getHero(next, ev.heroId)), at: impactAt + 140 });
        if (impactAt > t0) holds.push({ heroId: ev.heroId, alive: true, until: impactAt + 140 });
        break;
      case 'text': {
        // Malus (« -1 ATT », « -2 MOUV »…) : annoncé en grand sur la cible, comme les PV perdus.
        const malus = /^[-−]\d/.test(ev.text);
        // Aura gagnée ou perdue (lanterne, totem, caisse, ciel étoilé) : le nom de la compétence, en vert ou en rouge.
        const at = ev.tone ? float(ev.heroId, ev.text, ev.tone === 'gain' ? GAIN_COLOR : LOSS_COLOR, true)
          : malus ? float(ev.heroId, ev.text.replace('-', '−'), MALUS_COLOR, true) : float(ev.heroId, ev.text, '#e5e7eb');
        // Disparition (Tapi dans l'ombre) : son seul, sans celui des bonus qui l'accompagnent.
        if (at != null && TEXT_SFX[ev.text]) { sounds.push({ name: TEXT_SFX[ev.text], at }); buffSound = false; }
        break;
      }
      // Achat avec les orbes d'équipe : un son d'achat, pas ceux des bonus qu'il donne.
      case 'orbs': orbPurchase = true; sounds.push({ name: 'achat-orbes', at: t0 }); break;
      // Bonus reçu (compétence, attaque préparée) : un son d'amélioration avec l'effet, celui de la défense
      // l'emportant si l'action en donne aussi (Vélocité : +1 DEF et +1 ATT → bouclier seul).
      case 'buff':
        if (!orbPurchase && buffSound !== false && (!buffSound || BUFF_SFX[ev.stat])) {
          buffSound = { name: BUFF_SFX[ev.stat] ?? factionSfx('amelioration', getHero(next, ev.heroId)), at: t0 + FX_DELAY_MS + delay + spritWait };
        }
        break;
      // Cases à orbes : un éclat quand les orbes apparaissent au début du tour ; un médaillon « +n » à l'icône d'orbe
      // quand un héros les ramasse, à son arrivée sur la case (l'orbe reste visible jusque-là, voir IsoBoard).
      case 'herd': {
        // La grande migration : le troupeau traverse la bande ; les dégâts tombent quand il passe au milieu.
        flashes.push({ cells: ev.cells, start: t0, until: t0 + HERD_RUN_MS, herd: { y0: ev.y0, rows: ev.rows }, quiet: true });
        sounds.push({ name: 'seisme', at: t0 }, { name: 'seisme', at: t0 + 900 });
        impactAt = t0 + HERD_HIT_MS;
        spritWait = Math.max(spritWait, HERD_HIT_MS - delay);
        break;
      }
      case 'bison': {
        // Charge du Bison-Esprit : l'esprit traverse la bande ; les dégâts tombent quand il passe sur les héros.
        flashes.push({ cells: ev.cells, start: t0, until: t0 + BISON_RUN_MS, bison: { gate: ev.gate, to: ev.to }, quiet: true });
        sounds.push({ name: 'seisme', at: t0 }, { name: 'bond', at: t0 + 120 });
        impactAt = t0 + BISON_HIT_MS;
        spritWait = Math.max(spritWait, BISON_HIT_MS - delay);
        break;
      }
      case 'hands': {
        // Étreinte des Trépassés : les mains sortent de terre dans les zones éveillées ; l'immobilisation tombe quand
        // elles agrippent les héros.
        flashes.push({ cells: Object.values(ev.zones).flat(), start: t0, until: t0 + HANDS_RISE_MS, hands: { hits: ev.hits, zones: Object.values(ev.zones) }, quiet: true });
        sounds.push({ name: 'seisme', at: t0 });
        impactAt = t0 + HANDS_GRAB_MS;
        spritWait = Math.max(spritWait, HANDS_GRAB_MS - delay);
        break;
      }
      case 'hive': {
        // Ruche d'ambre : le miel se répand, ou la nuée de lucioles sort du cocon et éclate ; les effets tombent ensuite.
        flashes.push({ cells: ev.zones.flat(), start: t0, until: t0 + HIVE_MS, hive: { kind: ev.kind, zones: ev.zones, cocoon: ev.cocoon ?? null }, quiet: true });
        sounds.push({ name: 'seisme', at: t0 + (ev.kind === 'eclosion' ? HIVE_HIT_MS - 100 : 0) });
        impactAt = t0 + HIVE_HIT_MS;
        spritWait = Math.max(spritWait, HIVE_HIT_MS - delay);
        break;
      }
      case 'storm': {
        // Tempête des glaces : les pics tombent sur les deux zones ; les dégâts quand ils touchent le sol.
        flashes.push({ cells: ev.zones.flat(), start: t0, until: t0 + STORM_MS, storm: { zones: ev.zones, meteor: !!ev.meteor, shield: !!ev.shield, crates: !!ev.crates, cells: ev.cells }, quiet: true });
        sounds.push({ name: ev.meteor ? 'kosmo-impact' : 'seisme', at: t0 + STORM_HIT_MS - 100 });
        impactAt = t0 + STORM_HIT_MS;
        spritWait = Math.max(spritWait, STORM_HIT_MS - delay);
        break;
      }
      case 'crateOpen':
        flashes.push({ cells: [{ x: ev.x, y: ev.y }], start: t0, until: t0 + CRATE_OPEN_MS, crateOpen: true, quiet: true });
        break;
      case 'omen': {
        // Sanctuaire des augures : le présage frappe ; la moitié du camp touché s'embrase à sa couleur, ses héros sont cerclés.
        if (ev.team && !ev.announce) flashes.push({ cells: [], start: t0, until: t0 + OMEN_MS, omen: { team: ev.team, hits: ev.hits ?? [] }, quiet: true });
        break;
      }
      case 'tide': {
        // Marécage : la vague (ou le souffle) traverse le plateau d'un côté à l'autre ; les soins tombent à mi-course.
        flashes.push({ cells: [], start: t0, until: t0 + TIDE_MS, tide: { kind: ev.kind, from: ev.from }, quiet: true });
        sounds.push({ name: ev.kind === 'vague' ? 'seisme' : 'bond', at: t0 });
        impactAt = t0 + TIDE_MS / 2;
        spritWait = Math.max(spritWait, TIDE_MS / 2 - delay);
        break;
      }
      case 'orbSpawn': sounds.push({ name: 'amelioration-eclat', at: t0 + 200 }); break;
      case 'orbPickup': {
        const start = Math.max(t0, moveEnds[ev.heroId] ?? t0);
        floaters.push({ id: `${t0}-orbpick-${ev.x}-${ev.y}`, x: ev.x, y: ev.y, text: `+${ev.amount}`, color: '#c4a1ff', orb: true, gain: true, pickup: true, amount: ev.amount, start });
        sounds.push({ name: 'achat-orbes', at: start });
        break;
      }
      // Bannière : prise, perdue (porteur hors de combat), renvoyée sur sa base par son camp, ou capturée (plantée
      // sur la base du porteur : un médaillon d'orbes pour la récompense).
      case 'bannerPickup': float(ev.heroId, 'Bannière !', '#ffd54a', true); sounds.push({ name: 'amelioration-eclat', at: t0 }); break;
      case 'bannerDrop': if (ev.heroId) float(ev.heroId, ev.shaken ? 'Ébranlé : bannière lâchée' : 'Bannière perdue', '#ff6b6b'); break;
      case 'bannerReturn': float(ev.heroId, 'Bannière sauvée', '#7dd3fc'); sounds.push({ name: 'amelioration', at: t0 }); break;
      case 'bannerCapture': {
        const h = getHero(next, ev.heroId);
        const start = Math.max(t0, moveEnds[ev.heroId] ?? t0);
        float(ev.heroId, 'Bannière capturée !', '#ffd54a', true);
        if (h) floaters.push({ id: `${t0}-capture-${ev.heroId}`, x: h.x, y: h.y, text: 'Grande Bannière : bonus pour toute la partie', color: '#ffd54a', gain: true, start: start + 350 });
        sounds.push({ name: 'amelioration-eclat', at: start + 350 });
        break;
      }
      // Orbe perdue (Fardeau maudit) : un médaillon « −1 » rouge à l'icône d'orbe, une fois le coup porté.
      case 'orbLoss': {
        const h = getHero(next, ev.heroId);
        if (h) floaters.push({ id: `${t0}-orb-${ev.heroId}`, x: h.x, y: h.y, text: `−${ev.amount}`, color: '#ff4d4d', orb: true, start: impactAt + ORB_AFTER_HIT_MS });
        break;
      }
      case 'chance': chanceWait = Math.max(chanceWait, chanceVerdictMs(next.lastEvent, ev.index) - delay); break;
      case 'skill': {
        float(ev.heroId, ev.name, '#ffd54a');
        // Compétence dessinée (planches d'animation) : ses cinq images, tournées vers la cible ; sinon un petit bond.
        const caster = getHero(next, ev.heroId), aim = ev.targetId && ev.targetId !== ev.heroId && getHero(next, ev.targetId);
        if (hasSkillAnim(caster, ev.name)) {
          skillAnim = { heroId: ev.heroId, kind: 'skill', skill: ev.name, start: t0, ...(aim ? unitDir(caster, aim) : { dx: 0, dy: 0 }) };
          heroFx.push(skillAnim);
        } else pose(ev.heroId, 'cast', t0);
        // Compétence sans zone dotée d'un effet : il se joue sous la cible (sous le lanceur s'il se vise lui-même),
        // sauf si une zone suit.
        const fx = skillFx(fxOwner(next, ev), ev.name, hasFx);
        if (fx) soloFx = { fx, heroId: ev.heroId, targetId: ev.targetId ?? ev.heroId };
        const own = skillSfx(getHero(next, ev.heroId)?.nom, ev.name);
        // Une compétence qui a son propre son (Œil du faucon) le joue seul, sans celui de ses bonus.
        if (own) buffSound = false;
        const sfx = own ?? fxSfx(fx, getHero(next, ev.heroId));
        soloSound = sfx ? { name: sfx, heroId: ev.heroId, aura: !own && fx === 'aura' } : null;
        skillHero = getHero(next, ev.heroId);
        break;
      }
      // Compétence éveillée : la fenêtre de succès prend le relais (voir dispatch) ; le texte flottant annonce le point gagné.
      case 'awaken':
        // Un seul « Éveil ! » par héros, même s'il franchit plusieurs paliers d'un coup.
        if (ev.skill == null && !awakenShown.has(ev.heroId)) { awakenShown.add(ev.heroId); float(ev.heroId, ev.text ?? 'Éveil !', '#c4a1ff', true); }
        break;
      case 'sprits': {
        // Chaque Sprit se pose à son tour sur sa case, puis tous explosent l'un après l'autre (zones qui suivent).
        const first = t0 + 220;
        explodeAt = first + (ev.sprits.length - 1) * SPRIT_STEP_MS + SPRIT_HOLD_MS;
        ev.sprits.forEach((sp, i) => {
          flashes.push({
            cells: [{ x: sp.x, y: sp.y }], start: first + i * SPRIT_STEP_MS, until: explodeAt + i * SPRIT_EXPLODE_GAP_MS, quiet: true, sprit: sp.kind,
          });
          // Son de pose : un par Sprit, quand il apparaît sur sa case.
          sounds.push({ name: 'sprit', at: first + i * SPRIT_STEP_MS });
        });
        spritWait = explodeAt - t0;
        impactAt = Math.max(impactAt, explodeAt);
        break;
      }
      case 'area': {
        soloFx = null; soloSound = null;
        // Explosion d'un Sprit : à son tour, une fois tous les Sprits posés ; un Sprit d'air soigne (vert d'eau).
        const at = explodeAt ? explodeAt + explosions++ * SPRIT_EXPLODE_GAP_MS : t0;
        // L'effet au sol attend que le lanceur ait atterri (bond) ; un piège qui se referme n'a pas de geste à attendre.
        // Piège déclenché : il se referme quand l'ennemi a fini son déplacement, pas quand il part.
        const fxStart = explodeAt ? at : Math.max(t0 + FX_DELAY_MS, moveEnds[ev.triggeredBy ?? ev.heroId] ?? 0);
        const sfx = skillSfx(getHero(next, ev.heroId)?.nom, ev.name)
          ?? fxSfx(skillFx(fxOwner(next, ev), ev.name, hasFx), getHero(next, ev.heroId))
          ?? offensiveAreaSfx(getHero(next, ev.heroId), ev);
        if (sfx) sounds.push({ name: sfx, at: fxStart });
        flashes.push({
          cells: ev.cells, start: at, fx: skillFx(fxOwner(next, ev), ev.name, hasFx),
          fxCells: ev.cells.length > FX_MAX_CELLS && getHero(next, ev.heroId) ? [{ x: getHero(next, ev.heroId).x, y: getHero(next, ev.heroId).y }] : undefined,
          fxStart,
          tone: ev.name === "Sprit d'air" ? '94, 234, 212' : undefined,
        });
        break;
      }
      default:
    }
  }
  // Un seul son par compétence : celui de l'effet (séisme, aura…) plutôt que l'amélioration, mais le bouclier
  // (bonus de DEF) plutôt que l'aura dorée.
  if (buffSound && soloSound) {
    if (buffSound.name === BUFF_SFX.DEF && soloSound.aura) soloSound = null;
    else buffSound = null;
  }
  // Compétence qui ne fait aucun son (ni effet, ni coup, ni bonus) : l'aura de sa faction.
  if (skillHero && !sounds.length && !buffSound && !soloSound && auraSfx(skillHero)) {
    soloSound = { name: auraSfx(skillHero), heroId: skillHero.id };
  }
  // Compétence qui porte une attaque : son apogée tombe sur le coup (le geste attend que les dés soient posés).
  const strike = skillAnim && firstStrike[skillAnim.heroId];
  if (strike) {
    skillAnim.start = Math.max(t0, strike.at - SKILL_PEAK_MS);
    if (!skillAnim.dx && !skillAnim.dy) Object.assign(skillAnim, strike.dir);
  }
  if (buffSound) sounds.push(buffSound);
  if (soloSound) sounds.push({ name: soloSound.name, at: Math.max(t0 + FX_DELAY_MS + delay, moveEnds[soloSound.heroId] ?? 0) });
  const solo = soloFx && getHero(next, soloFx.targetId);
  if (solo) {
    flashes.push({
      cells: [{ x: solo.x, y: solo.y }], start: t0, quiet: true, fx: soloFx.fx,
      fxStart: Math.max(t0 + FX_DELAY_MS + delay, moveEnds[soloFx.heroId] ?? 0),
    });
  }
  for (const [heroId, amount] of Object.entries(xpGain)) {
    const h = getHero(next, heroId);
    if (!h) continue;
    const start = Math.max(impactAt, t0 + delay) + XP_AFTER_HIT_MS;
    floaters.push({ id: `${t0}-xp-${heroId}`, x: h.x, y: h.y, text: `+${amount}`, color: '#c4a1ff', xp: true, start });
    holds.push({ heroId, xp: amount, until: start });
    // Gain d'XP : son quand le médaillon surgit (une seule fois si plusieurs héros en gagnent ensemble).
    sounds.push({ name: 'xp', at: start });
  }
  return { floaters, anims, flashes, heroFx, holds, sounds, impactAt: attacks ? impactAt : t0 };
}

/** Fond de l'écran : un dégradé sobre aux couleurs de l'arène, pour que le plateau ressorte. Un fond peint (Atelier :
 * l'intérieur de la tour, le ciel au toit) se pose par-dessus quand il existe. */
const arenaBackdrop = (map, tdj) => {
  const gradient = arenaTheme(map, seasonOf({ map, tdj })?.id).backdrop;
  const painted = backdropUrl(map.id, map.lift ? `etage-${map.lift.floor}` : null);
  return painted ? `center / cover no-repeat url("${painted}"), ${gradient}` : gradient;
};

/** Nécropole : aucune zone éveillée (référence stable). */
const NO_ZONES = [];
/** Délai avant la fenêtre « Éveil » : un instant après l'action, ou après l'impact quand l'éveil vient d'une attaque. */
/** Sanctuaire des augures : durée de l'embrasement du camp frappé par le présage. */
const OMEN_MS = 2600;
/** Charge du Bison-Esprit : durée de la traversée, et moment où il frappe (les dégâts tombent alors). */
/** Marécage : durée de la traversée de la vague ou du souffle. */
const TIDE_MS = 1800;
/** Lac givré : durée de la chute des pics de glace, et moment où ils touchent le sol. */
const STORM_MS = 1700, STORM_HIT_MS = 800;
// Hangar à vapeur : la caisse de matériel s'ouvre sur le plateau (planche caisse-ouverture), puis son contenu s'affiche.
const CRATE_OPEN_MS = 1500;
const BISON_RUN_MS = 1500, BISON_HIT_MS = 750;
/** La grande migration : durée de la traversée du troupeau, et moment où il piétine. */
const HERD_RUN_MS = 2600, HERD_HIT_MS = 1300;
/** Étreinte des Trépassés : durée de la sortie des mains, et moment où elles agrippent (Nécropole). */
const HANDS_RISE_MS = 1600, HANDS_GRAB_MS = 700;
// Ruche d'ambre : durée de l'animation (miel qui se répand, nuée qui éclate) et instant où les effets tombent.
const HIVE_MS = 1900, HIVE_HIT_MS = 1000;
const AWAKEN_SHOW_MS = 280, AWAKEN_AFTER_HIT_MS = 1100;
/** Écart entre les explosions de deux Sprits (ms). */
const SPRIT_EXPLODE_GAP_MS = 160;
/** Délai entre le coup qui déclenche Fardeau maudit et l'annonce de l'orbe perdue. */
const ORB_AFTER_HIT_MS = 380;
/** Son d'épée : délai entre le début du fichier et son pic (le coup). */
const SWORD_PEAK_MS = 250;
/** Le faucon (Bec et ongle) : son lancé un peu avant l'impact, le temps qu'il fonde sur sa cible (ms). */
const SWOOP_LEAD_MS = 500;
/** Le couteau de l'assassin frappe presque dès le début du son (ms). */
const KNIFE_LEAD_MS = 60;
/** La corde de l'arc claque ~0,25 s après le début du son : on l'avance d'autant pour la caler sur le tir (ms). */
const BOW_LEAD_MS = 250;
/** Son d'un tir : l'arme du héros (mitrailleuse de Brumin), sinon celle de sa faction (fusil des Nains), sinon l'arc. */
const shotSound = (shooter, at) => (RANGED_HERO_SFX[shooter.nom] ?? RANGED_SFX[shooter.faction]
  ? { name: RANGED_HERO_SFX[shooter.nom] ?? RANGED_SFX[shooter.faction], at }
  : { name: factionSfx('arc', shooter), at: Math.max(0, at - BOW_LEAD_MS) });
/** Phases avant la bataille (initiative, placement) : colonnes d'équipe et journal cachés. */
const PREPARATION_PHASES = ['INITIATIVE', 'CHOOSE_FIRST', 'PLACEMENT'];
/** Délai entre l'imputation des dégâts et l'annonce de l'XP gagnée sur le héros. */
const XP_AFTER_HIT_MS = 650;

/** Nom de chaque vue du plateau (quarts de tour). */
const VIEW_NAMES = ['Vue de face', 'Vue de droite', 'Vue opposée', 'Vue de gauche'];


/** Délai entre le geste (la bannière plantée, ses textes flottants) et l'annonce de la capture. */
const BANNER_MODAL_DELAY_MS = 900;
/** Chat gris (Shado) : le dessin prêté à tout Shado adverse qui ne s'est pas montré (le grand chat gris, en gris). */

/**
 * `guide` (didacticiel, voir src/tutorial) : { initialGame, guard(game, action, { auto }) → refus ou null,
 * rng(action) → dés prévus, onChange(game), auto(game) → coup de l'adversaire scénarisé, goals: [{ x, y }] }.
 * `ai` (partie contre l'IA) : { team: 'B', level: 'facile' | 'normal' | 'difficile' } : l'IA joue ce camp (src/ai/duel.js),
 * le joueur l'autre, et l'écran reste de son côté.
 */
/**
 * Réglages rapides de la barre du haut : un bouton « Outils » ; au clic, un petit menu sous lui (chrono, vue dégagée,
 * portées, son, journal), chaque ligne avec son état. Échap ou un clic à côté le ferme. Le menu complet reste sur la
 * roue dentée.
 */
function QuickTools({ open, onOpen, items }) {
  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => { if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest?.('.quick-tools')) onOpen(false); };
    window.addEventListener('pointerdown', close); window.addEventListener('keydown', close);
    return () => { window.removeEventListener('pointerdown', close); window.removeEventListener('keydown', close); };
  }, [open, onOpen]);
  return (
    <div className="quick-tools">
      <button type="button" className={`tool ico qt-toggle ${open ? 'on' : ''}`} aria-haspopup="menu" aria-expanded={open}
        aria-label="Outils" title="Outils : chrono, vue dégagée, portées, son, journal" onClick={() => onOpen(!open)}>
        <ToolIcon name="menu" />
      </button>
      {open && (
        <ul className="qt-menu" role="menu">
          {items.map((it) => (
            <li key={it.id} role="none">
              <button type="button" role={it.action ? 'menuitem' : 'menuitemcheckbox'} aria-checked={it.action ? undefined : it.on}
                className={`qt-row ${it.on ? 'on' : ''} ${it.locked ? 'locked' : ''}`} aria-disabled={it.locked || undefined} onClick={it.onClick}>
                <span className="qt-ico">{it.icon}</span>
                <span className="qt-label"><b>{it.label}</b><small>{it.hint}</small></span>
                {it.action ? <em className="qt-action">{it.action}</em> : <i className={`qt-switch ${it.on ? 'on' : ''}`} aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Nom de l'attaque de chaque invocation de Félix, sur sa barre d'action. */
const MINION_ATTACK_NAME = { revenant: 'Griffer', goule: 'Baffer', charnier: 'Étriper' };

export default function Arena({ teamA, teamB, onExit, guide = null, ai = null, net = null, setup = null }) {
  // Mon camp : celui qu'on joue sur cet écran, quand l'autre est tenu ailleurs (par l'IA, ou par un adversaire sur son
  // propre écran : `net.team` est alors mon camp). Aucun (`null`) quand les deux camps se jouent ici (même écran, démo).
  const myTeam = net ? net.team : ai && ai.team !== 'both' ? (ai.team === 'A' ? 'B' : 'A') : null;
  // Ce camp se joue-t-il ailleurs que sous ma main (IA, ou adversaire en ligne) ?
  const away = (team) => (!!ai && (ai.team === 'both' || ai.team === team)) || (!!net && team !== net.team);
  // `?orbes` dans l'adresse (essais) : des orbes apparaissent sur toutes les cases à orbes, à chaque tour de jeu.
  const [game, setGame] = useState(() => guide?.initialGame ?? createGame({
    // `setup` : arène et initiative déjà jouées sur l'écran de sélection ; la partie s'ouvre alors au placement.
    teamA: teamA.heroes, teamB: teamB.heroes, map: setup?.map ?? drawArena(), initiative: setup?.initiative, firstPlayer: setup?.firstPlayer,
    orbChance: new URLSearchParams(window.location.search).has('orbes') ? 1 : null,
    // En ligne : la graine de la partie, la même sur les deux écrans (les dés de chaque action en sortent).
    ...(net ? { seed: net.seed } : null),
  }));
  const [error, setError] = useState(null);
  const [hover, setHover] = useState(null);
  // Tracé de déplacement suivi à la souris, valable pour un héros à une position et un mouvement donnés.
  const [trail, setTrail] = useState({ owner: null, cells: [] });
  // null | { kind: 'melee' | 'ranged' | 'heal' } | { kind: 'skill', index, variant?, targetId? }
  const [mode, setMode] = useState(null);
  const [variantPick, setVariantPick] = useState(null);
  // Bulle d'air (Onu) avec deux bulles en jeu : la compétence dont on choisit la bulle à faire disparaître, et la
  // bulle survolée dans la barre d'action (mise en lumière sur le plateau).
  const [bubblePick, setBubblePick] = useState(null);
  const [bubbleFocus, setBubbleFocus] = useState(null);
  // Déplacement en deux temps : la case cliquée est retenue (trajet figé), le bouton « Se déplacer » le valide.
  // { x, y, heroId, stamp } ; `stamp` (longueur du journal) le périme dès qu'une action a été jouée.
  const [moveLock, setMoveLock] = useState(null);
  // Courant marin : la fenêtre « qui emmener ? » (ouverte avant le choix du sens) et les alliés laissés sur place.
  const [currentAsk, setCurrentAsk] = useState(false);
  const [currentStay, setCurrentStay] = useState([]);
  const [wingFocus, setWingFocus] = useState(null); // Grande envergure : la zone survolée dans la barre d'action
  // Course : tant que son 1D6 roule dans le panneau des dés, la portée de déplacement reste cachée.
  const [runRolling, setRunRolling] = useState(false);
  const [placingId, setPlacingId] = useState(null);
  const [inspectId, setInspectId] = useState(null);
  const [sheetId, setSheetId] = useState(null);
  // Fiche d'une dune ou d'un totem ({ x, y }), ouverte d'un clic sur sa case.
  const [obstacleAt, setObstacleAt] = useState(null);
  // Aperçu d'un héros qu'on ne peut pas activer (déjà joué, ou du camp adverse) : sa barre d'action, grisée.
  const [peekId, setPeekId] = useState(null);
  // Invocation de Félix choisie (sur le plateau ou dans son bloc) : on la replace ou on la fait frapper.
  const [minionId, setMinionId] = useState(null);
  // Action de l'invocation choisie dans sa barre : 'attack', 'move', ou null (les deux se montrent sur le plateau).
  const [minionAct, setMinionAct] = useState(null);
  // Réglages de départ (page du compte) ; ce qu'on change en partie est retenu pour la suivante.
  // Chaque partie s'ouvre en vue à 100 % : le plateau entier, cadré.
  const [zoom, setZoom] = useState(1);
  // Encart « Cadence de Komoh » survolé : sa zone ressort sur le plateau.
  const [auraFocus, setAuraFocus] = useState(null);
  // Caisse de Zefyn survolée dans le bloc « Caisses » : { team, type }, sa zone de bonus se dessine sur le plateau.
  const [crateFocus, setCrateFocus] = useState(null);
  const [toolsOpen, setToolsOpen] = useState(false); // menu des réglages rapides (barre du haut)
  const soundOff = useSoundOff();
  const [fx, setFx] = useState({ floaters: [], anims: [], flashes: [], heroFx: [] });
  // Dégâts, K.O. et XP déjà décidés par le moteur mais pas encore montrés (les dés roulent encore).
  const [holds, setHolds] = useState([]);
  useEffect(() => {
    if (!holds.length) return undefined;
    const next = Math.min(...holds.map((x) => x.until));
    const id = setTimeout(() => setHolds((hs) => hs.filter((x) => x.until > performance.now())), Math.max(0, next - performance.now()) + 4);
    return () => clearTimeout(id);
  }, [holds]);
  const shown = useMemo(() => heldView(game, holds), [game, holds]);
  // Shado : la partie vue par ce joueur, les chats gris adverses sans nom ni PV (src/ui/greyCats.js).
  const seen = useMemo(() => maskGame(shown, myTeam), [shown, myTeam]);
  const seenNow = useMemo(() => maskGame(game, myTeam), [game, myTeam]);
  const [menuOpen, setMenuOpen] = useState(false);
  // Vue mobile (application) : les panneaux d'équipe quittent le plateau ; une pastille par équipe ouvre le sien en pleine page.
  const mobile = useIsPhone();
  // Sur téléphone le combat se joue en paysage : en portrait, l'écran est bloqué par une invitation à basculer.
  const rotate = useIsPortrait() && mobile;
  const [teamPage, setTeamPage] = useState(null); // 'A' | 'B' | null
  const [mapInfoOpen, setMapInfoOpen] = useState(false);
  // Chrono : imposé contre l'IA ; entre amis, choisi avant le combat, et une fois lancé il reste jusqu'à la fin.
  const [timerOn, setTimerOn] = useState(() => Boolean(ai) || Boolean(net) || settings().friendsTimer); // toujours là contre l'IA et en ligne
  const [deadline, setDeadline] = useState(null);
  const [now, setNow] = useState(() => Date.now());
  const [journalOpen, setJournalOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false); // informations légales, ouvertes depuis le menu du jeu
  const [creditsOpen, setCreditsOpen] = useState(false); // crédits des musiques et des sons, depuis le menu du jeu
  const [previewSlot, setPreviewSlot] = useState(null);
  const [xrayOn, setXrayOn] = useState(() => settings().xray); // vue dégagée permanente (bouton)
  const [rangesOn, setRangesOn] = useState(() => settings().ranges); // aperçu des portées depuis la case survolée (bouton)
  useEffect(() => { setSettings({ xray: xrayOn, ranges: rangesOn, zoom }); }, [xrayOn, rangesOn, zoom]);
  const [boardTurn, setBoardTurn] = useState(0); // angle de vue du plateau : 0 (de face), 90, 180 ou 270
  const [turning, setTurning] = useState(false); // courte transition du plateau quand on le tourne
  /** Tourne le plateau d'un quart de tour (sens horaire ; `back` : l'autre sens). */
  const turnBoard = (back = false) => {
    setTurning(true);
    setTimeout(() => setBoardTurn((v) => (v + (back === true ? 270 : 90)) % 360), 160); // au plus fort de la transition
    setTimeout(() => setTurning(false), 340);
  };
  const [orbShop, setOrbShop] = useState(null); // équipe qui échange ses orbes
  const [xrayHold, setXrayHold] = useState(false); // vue dégagée tant que Maj est maintenue // action survolée dans la barre (aperçu sur la carte)
  const [roundModal, setRoundModal] = useState(null); // n° du tour de jeu qui commence (fenêtre affichée)
  // Arène à deux niveaux : niveau affiché par le plateau, et annonce du nouveau niveau (après la fenêtre du tour).
  const [boardLevel, setBoardLevel] = useState(() => levelOf(game.map, game.tdj));
  const [levelModal, setLevelModal] = useState(null);
  // Atelier à vapeur : étage annoncé ({ floor, from }) et dernier étage annoncé.
  const [liftModal, setLiftModal] = useState(null);
  const shownFloor = useRef(game.map.lift?.floor ?? null);
  const [bannerModal, setBannerModal] = useState(null); // capture de bannière annoncée
  // Chute en cours (caisses du Hangar, pics, météorites) : les annonces suivantes (lune, éveil…) attendent sa fin.
  const [stormAnim, setStormAnim] = useState(false);
  const stormTimer = useRef(null);
  const [stormModal, setStormModal] = useState(false); // Lac givré : la tempête annoncée, puis lancée à la fermeture
  const [hiveModal, setHiveModal] = useState(null); // Ruche d'ambre : Coulée de miel ou Éclosion annoncée, puis lancée à la fermeture
  const [handsModal, setHandsModal] = useState(false); // Nécropole : l'Étreinte annoncée, puis lancée à la fermeture
  const [dunePick, setDunePick] = useState(null); // dune voisine qu'un héros imposant propose de casser
  const [cratePick, setCratePick] = useState(null); // Hangar à vapeur : caisse au contact que le héros propose d'ouvrir
  const [crateReveal, setCrateReveal] = useState(null); // { heroId, item } : contenu de la caisse ouverte
  const [augurePick, setAugurePick] = useState(null); // pierre levée (ou œuf) cliquée : choix du camp vers lequel pousser l'augure
  const [augureModal, setAugureModal] = useState(false); // Sanctuaire des augures : le présage annoncé, puis appliqué à la fermeture
  const [bisonModal, setBisonModal] = useState(false); // Arène du bison : la charge annoncée, puis lancée à la fermeture
  const herdArena = !!game.map.migration; // Savane du grand acacia : la même annonce d'entre-tours lance la grande migration
  const [moonModal, setMoonModal] = useState(null); // lune du tour (Kosmo), annoncée après la saison
  // Insecti-cycle (Hexapoda) : le tirage animé de la roue, avant la pose des héros ; le placement attend sa fermeture.
  const [insectiSeen, setInsectiSeen] = useState(false);
  const insectiDraw = game.phase === 'PLACEMENT' && !!game.insecti && !insectiSeen;
  const [seasonModal, setSeasonModal] = useState(null); // saison annoncée (Clairière), à la fermeture du résumé du tour
  const [awakened, setAwakened] = useState([]); // compétences tout juste éveillées, à célébrer l'une après l'autre
  // Compétences éveillées par un jet : elles restent verrouillées dans la barre jusqu'à la fin des dés (pas de spoil).
  const [veiled, setVeiled] = useState([]);
  const awakenTimers = useRef([]);
  useEffect(() => () => awakenTimers.current.forEach(clearTimeout), []);
  // Musique de l'arène : elle change en fondu si le gagnant de l'initiative change d'arène.
  const arenaId = game.map.id;
  useEffect(() => { playMusic(arenaId); }, [arenaId]);
  useEffect(() => { preloadSfx(); }, []);

  /** Lance des animations (textes flottants, déplacements, éclats, poses des héros, jauges retenues, sons). */
  // Animation d'arène en cours (bison, mains, tempête, vague, souffle) : la fenêtre d'éveil attend qu'elle finisse.
  const [arenaBusy, setArenaBusy] = useState(false);
  // Éveil gagné sur un jet : les boutons « Éveiller » n'apparaissent qu'une fois l'animation du jet terminée (sinon
  // ils dévoilent le résultat avant les dés).
  const [awakenHold, setAwakenHold] = useState(false);
  const awakenHoldTimer = useRef(null);
  useEffect(() => () => clearTimeout(awakenHoldTimer.current), []);
  const fxUntil = useRef(0); // fin des animations du dernier geste joué : l'IA attend jusque-là (performance.now())
  const arenaTimer = useRef(null);
  useEffect(() => () => clearTimeout(arenaTimer.current), []);
  const playVisuals = useCallback((all, t0) => {
    scheduleSfx(all.sounds);
    const arenaEnd = Math.max(0, ...all.flashes.filter((f) => f.bison || f.herd || f.hands || f.hive || f.storm || f.tide).map((f) => f.until));
    if (arenaEnd > t0) {
      setArenaBusy(true);
      clearTimeout(arenaTimer.current);
      arenaTimer.current = setTimeout(() => setArenaBusy(false), arenaEnd - performance.now() + 250);
    }
    setHolds((hs) => [...hs.filter((x) => x.until > t0), ...all.holds]);
    setFx((f) => ({
      floaters: [...f.floaters.filter((x) => t0 - x.start < 3000), ...all.floaters],
      anims: all.anims.length ? all.anims : f.anims,
      flashes: [...f.flashes.filter((x) => t0 - (x.fxStart ?? x.start) < 1500), ...all.flashes],
      heroFx: [...f.heroFx.filter((x) => t0 < fxEnd(x)), ...all.heroFx],
    }));
  }, []);
  // Ce qui arrive entre deux tours de jeu (malus de fin de tour, pics, héros projetés…) : joué à la fermeture de la
  // fenêtre du tour, sinon on ne le voit pas derrière elle.
  const deferred = useRef(null);
  const deferredDue = useRef(false); // la fenêtre du nouveau tour est fermée : ces animations partent dès que les annonces le sont aussi
  const playDeferred = useCallback(() => {
    const later = deferred.current;
    deferred.current = null;
    if (later?.events.length) { const t0 = performance.now(); playVisuals(visualsFrom(later, t0, myTeam), t0); }
  }, [playVisuals, myTeam]);

  /**
   * Applique une ou plusieurs actions ; affiche les refus de règle. `auto` : coup de l'adversaire du didacticiel.
   * En ligne (`net`), une action décidée ici n'est pas appliquée : elle part au journal partagé, et c'est sa
   * réception (`fromLog`) qui l'applique, ici comme chez l'adversaire. Elle est d'abord essayée à blanc, pour
   * refuser tout de suite ce que les règles interdisent.
   */
  const run = useCallback((actions, auto = false, fromLog = false) => {
    if (net && !fromLog) {
      try {
        let dry = game;
        for (const a of actions) {
          const refusal = auto ? null : aiTurnRefusal(dry, a, net.team === 'A' ? 'B' : 'A', true);
          if (refusal) { setError(refusal); return false; }
          dry = applyAction(dry, a, actionRng(dry));
        }
      } catch (e) {
        if (!(e instanceof RuleError)) throw e;
        if (!auto) setError(e.message);
        return false;
      }
      actions.forEach((a) => net.send(a));
      setError(null);
      setMode(null);
      setVariantPick(null);
      return true;
    }
    try {
      let next = game;
      const t0 = performance.now();
      const all = { floaters: [], anims: [], flashes: [], heroFx: [], holds: [], sounds: [] };
      const unlocked = [];
      let wait = AWAKEN_SHOW_MS;
      let later = null; // fin de tour : ses animations attendent la fermeture de la fenêtre du tour
      for (const a of actions) {
        // Didacticiel : l'action doit suivre la consigne de la leçon, avec ses dés prévus.
        const refusal = guide?.guard(next, a, { auto }) ?? (!auto && ai ? aiTurnRefusal(next, a, ai.team) : null);
        if (refusal) { setError(refusal); return false; }
        const songBefore = next.songCrits;
        next = applyAction(next, a, guide?.rng?.(a) ?? actionRng(next));
        const cut = next.events.findIndex((e) => e.type === 'tdjEnd');
        if (cut >= 0 && next.phase !== 'END') later = { ...next, events: next.events.slice(cut + 1), lastEvent: null };
        const v = visualsFrom(cut >= 0 && next.phase !== 'END' ? { ...next, events: next.events.slice(0, cut) } : next, t0, myTeam);
        for (const ev of next.events) {
          if (ev.type !== 'awaken' || ev.skill == null) continue;
          unlocked.push({ key: `${t0}-${unlocked.length}`, heroId: ev.heroId, index: ev.skill, auto: !!ev.auto });
          // Éveil gagné sur une attaque : on laisse les dés se poser et le coup porter avant la fenêtre.
          if (next.events.some((e) => e.type === 'attack')) wait = Math.max(wait, diceRevealMs(next.lastEvent) + AWAKEN_AFTER_HIT_MS);
        }
        all.floaters.push(...v.floaters); all.anims.push(...v.anims); all.flashes.push(...v.flashes);
        all.heroFx.push(...v.heroFx); all.holds.push(...v.holds); all.sounds.push(...v.sounds);
        // Chant de la terre : les critiques du jet ne s'ajoutent au compteur qu'une fois le coup porté.
        if (next.songCrits && v.impactAt > t0) {
          for (const team of ['A', 'B']) for (const field of ['made', 'taken']) {
            const n = (next.songCrits[team]?.[field] ?? 0) - (songBefore?.[team]?.[field] ?? 0);
            if (n > 0) all.holds.push({ song: { team, field, n }, until: v.impactAt });
          }
        }
      }
      playVisuals(all, t0);
      // L'IA attend que ce geste se voie en entier (déplacements, poses, textes, jet de dés et son résultat).
      const shown = Math.max(
        t0,
        ...all.anims.map((x) => x.start + moveDuration(x)),
        ...all.heroFx.map(fxEnd),
        ...all.holds.map((x) => x.until),
        ...all.flashes.map((x) => x.until ?? x.start),
        ...all.floaters.map((x) => x.start + AI_FLOATER_MS),
        ['attack', 'heal', 'run', 'dodge', 'blind', 'scar'].includes(next.lastEvent?.type) && next.lastEvent !== game.lastEvent
          ? t0 + preRollMs(next.lastEvent) + Math.max(diceRevealMs(next.lastEvent), AI_ROLL_MS) + AI_RESULT_MS : t0,
      );
      fxUntil.current = Math.max(fxUntil.current, shown);
      const awakenPts = (g) => g.heroes.reduce((n, h) => n + (h.awaken?.length ?? 0), 0);
      if (awakenPts(next) > awakenPts(game) && shown > performance.now()) {
        setAwakenHold(true);
        clearTimeout(awakenHoldTimer.current);
        awakenHoldTimer.current = setTimeout(() => setAwakenHold(false), shown - performance.now());
      }
      // Une annonce d'arène qui se ferme lance son propre geste : les effets encore en attente ne sont pas perdus.
      deferred.current = later ?? deferred.current;
      if (turnKey(next) !== turnKey(game)) setDeadline(Date.now() + (next.phase === 'PLACEMENT' ? PLACE_SECONDS : TURN_SECONDS) * 1000);
      // Une action dans la même activation : 10 s de plus au chrono (plafonné à 40 s). Choisir ou changer de héros
      // (ACTIVATE, tant qu'il n'a rien fait) ou de posture n'est pas une action : le chrono continue de tourner.
      else if (next !== game && actions.some((a) => !FREE_PICKS.has(a.type))) setDeadline((d) => (d == null ? d : Math.min(Date.now() + TURN_SECONDS * 1000, Math.max(d, Date.now()) + ACTION_BONUS_SECONDS * 1000)));
      // Didacticiel : pas de bilan entre deux tours (le bandeau de la leçon annonce le nouveau tour).
      if (next.tdj > game.tdj && next.phase !== 'END' && !guide) setRoundModal(next.tdj);
      // Capture de bannière : l'annonce, une fois la bannière plantée (le temps de voir le geste sur le plateau).
      const cap = next.events.find((e) => e.type === 'bannerCapture');
      if (cap) {
        const capture = { team: cap.team, banner: cap.banner, hero: getHero(next, cap.heroId)?.nom ?? '', arena: next.map.id,
          faction: teamHeroes(next, cap.banner)[0]?.faction };
        awakenTimers.current.push(setTimeout(() => setBannerModal(capture), BANNER_MODAL_DELAY_MS));
      }
      if (unlocked.length) {
        const keys = unlocked.map((u) => `${u.heroId}/${u.index}`);
        setVeiled((v) => [...v, ...keys]);
        awakenTimers.current.push(setTimeout(() => {
          setVeiled((v) => v.filter((k) => !keys.includes(k)));
          setAwakened((q) => [...q, ...unlocked]);
        }, wait));
      }
      setGame(next);
      setError(null);
      setMode(null);
      setVariantPick(null);
      guide?.onChange?.(next);
      return true;
    } catch (e) {
      if (!(e instanceof RuleError)) throw e;
      if (!fromLog) setError(e.message); // une entrée du journal sans objet (doublon) est ignorée, des deux côtés
      return false;
    }
  }, [game, playVisuals, guide, ai, net, myTeam]);
  const dispatch = useCallback((...actions) => run(actions), [run]);
  // Développement : la partie et ses actions, pour piloter l'écran depuis la console (captures, essais).
  useEffect(() => { if (import.meta.env.DEV) window.__mdh = { game, dispatch, setGame }; }, [game, dispatch]);
  // Didacticiel : l'adversaire scénarisé joue seul, un coup à la fois, le temps de voir chacun (et pas derrière la
  // fenêtre d'un nouveau tour).
  useEffect(() => {
    if (!guide?.auto || roundModal) return undefined;
    const a = guide.auto(game);
    if (!a) return undefined;
    const t = setTimeout(() => run([a], true), a.type === 'END_ACTIVATION' || a.type === 'END_TDJ' ? 1600 : 800);
    return () => clearTimeout(t);
  }, [game, guide, run, roundModal]);

  // Partie contre l'IA : elle joue son camp un geste à la fois, le temps de voir chacun, et attend que les fenêtres
  // (nouveau tour, annonces d'arène, éveil) soient fermées. Un geste refusé termine son activation : la partie
  // ne reste jamais bloquée.
  // Une annonce d'arène est-elle à l'écran (ou en attente) ? Les annonces de faction attendent qu'elle soit fermée.
  const arenaModalOpen = !!(seasonModal || levelModal != null || liftModal || stormModal || stormAnim || handsModal || hiveModal || bisonModal || augureModal);
  const aiBusy = !!(insectiDraw || roundModal || stormAnim || levelModal != null || seasonModal || moonModal || bannerModal || stormModal || handsModal || hiveModal || bisonModal || augureModal || awakened.length);
  // En ligne : les entrées du journal s'appliquent une à une, dans l'ordre. Les miennes tout de suite ; celles de
  // l'adversaire après le temps de voir le geste précédent, et pas derrière une fenêtre (nouveau tour, annonce).
  const [applied, setApplied] = useState(0);
  const pendingEntry = net && applied < net.entries.length ? net.entries[applied] : null;
  useEffect(() => {
    if (!pendingEntry) return undefined;
    const mine = pendingEntry.by === net.me;
    if (!mine && aiBusy) return undefined;
    const t = setTimeout(() => { run([pendingEntry.action], true, true); setApplied((n) => n + 1); },
      mine ? 0 : Math.max(0, fxUntil.current - performance.now()));
    return () => clearTimeout(t);
  }, [pendingEntry, net, aiBusy, run]);
  // Fin de partie : l'écran de victoire attend que le dernier geste se voie en entier (jet de dés, coup, héros mis
  // K.O.), puis encore un instant : le coup de grâce ne se joue pas derrière la fenêtre.
  const [endShown, setEndShown] = useState(false);
  useEffect(() => {
    if (game.phase !== 'END') return undefined;
    const id = setTimeout(() => setEndShown(true), Math.max(0, fxUntil.current - performance.now()) + END_PAUSE_MS);
    return () => clearTimeout(id);
  }, [game.phase]);
  // Partie terminée : elle compte dans le profil, une seule fois. Duel contre l'IA : bilan, hauts faits et
  // statistiques ; duel entre amis sur le même écran : les statistiques seulement (le nombre de parties, voir
  // src/ui/stats.js). Ni la démo (l'IA contre elle-même) ni le didacticiel.
  const recorded = useRef(false);
  // Hauts faits gagnés par ce duel : annoncés sur l'écran de victoire.
  const [newFeats, setNewFeats] = useState([]);
  useEffect(() => {
    if (guide || ai?.team === 'both' || game.phase !== 'END' || recorded.current) return;
    recorded.current = true;
    if (net) { recordOnline(game, net.team); net.onEnd?.(); return; }
    if (!ai) { recordFriendly(game); return; }
    const me = ai.team === 'A' ? 'B' : 'A';
    const fresh = recordDuel(game.winner === me, (totals, owned) => duelFeats(game, { me, level: ai.level, totals, owned }), { game, me });
    if (fresh.length) queueMicrotask(() => setNewFeats(fresh));
  }, [ai, net, game, guide]);
  const aiLast = useRef(null); // dernier geste de l'IA : le suivant attend le temps de le voir (AI_PACE)
  useEffect(() => {
    if (!ai || aiBusy || game.phase === 'END') return undefined;
    // Démo avec « &hold » : on reste sur l'écran d'initiative (captures, essais de l'écran de versus).
    if (ai.demo && game.phase === 'CHOOSE_FIRST' && new URLSearchParams(window.location.search).has('hold')) return undefined;
    // Démo (`ai.team === 'both'`) : l'IA joue le camp dont c'est le tour, et valide elle-même la fin du tour.
    const team = ai.team !== 'both' ? ai.team
      : (game.activeHeroId && getHero(game, game.activeHeroId)?.team) || game.currentPlayer;
    // Le geste est choisi tout de suite ; il part après le temps de voir le précédent, plus le temps d'y « réfléchir ».
    let acts = aiStep(game, team, ai.level);
    if (!acts && ai.team === 'both' && game.phase === 'CLEANUP') acts = aiStep(game, team === 'A' ? 'B' : 'A', ai.level);
    if (!acts) return undefined;
    const seen = Math.max((AI_PACE[aiLast.current] ?? 600) * aiPaceFactor(), fxUntil.current - performance.now() + AI_AFTER_FX_MS);
    const delay = game.phase === 'CHOOSE_FIRST'
      // Initiative gagnée par l'IA : le temps de voir les dés et le verdict, puis 5 s avant qu'elle choisisse.
      ? initiativeRevealMs(game.initiative) + AI_CHOOSE_FIRST_MS
      : seen + thinkMs(acts.at(-1)?.type);
    const t = setTimeout(() => {
      aiLast.current = acts.at(-1)?.type ?? null;
      if (ai.demo) demoLog(acts, game);
      if (!run(acts, true) && game.activeHeroId && getHero(game, game.activeHeroId)?.team === team) run([{ type: 'END_ACTIVATION' }], true);
    }, delay);
    return () => clearTimeout(t);
  }, [game, ai, aiBusy, run]);

  useEffect(() => {
    if (!error) return undefined;
    const t = setTimeout(() => setError(null), 2600);
    return () => clearTimeout(t);
  }, [error]);

  const active = activeHero(game);
  // Sanctuaire des augures : la pierre levée (ou l'œuf) allumée au pied duquel se tient le héros actif du joueur (pas pendant le tour de l'IA).
  // Wyrn dédoublé : chacun de ses deux corps peut activer le pylône à son pied.
  const activeBodies = active ? [active, ...game.heroes.filter((d) => d.decoy && d.ownerId === active.id && d.alive && d.placed)] : [];
  const pylonsHere = game.augure?.awake && active && game.phase === 'BATTLE' && !mode
    && !away(active.team)
    ? game.map.augure.pylons.filter((p) => !game.augure.used.includes(`${p.x},${p.y}`)
      && activeBodies.some((b) => Math.max(Math.abs(p.x - b.x), Math.abs(p.y - b.y)) <= 1))
    : [];
  const pushAugure = (dir) => {
    if (pickOpen) dispatch({ type: 'PYLON', x: pickOpen.x, y: pickOpen.y, dir });
    setAugurePick(null);
  };
  const pylonNames = (p) => PYLON_NAMES[p?.kind] ?? PYLON_NAMES.pierre;
  // Tous les pylônes encore allumés, signalés d'un cercle doré pâle pendant le tour du joueur (le plus proche du héros actif brille).
  const humanTurn = game.augure?.awake && game.phase === 'BATTLE' && !away(game.currentPlayer);
  const pylonsLit = humanTurn ? game.map.augure.pylons.filter((p) => !game.augure.used.includes(`${p.x},${p.y}`)).map((p) => `${p.x},${p.y}`) : [];
  // Le choix se ferme de lui-même si le héros actif change ou n'est plus au pied de la pierre.
  const pickOpen = augurePick && pylonsHere.some((p) => sameCell(augurePick, p)) ? augurePick : null;
  // Héros imposant du joueur : les dunes ennemies voisines qu'il peut casser (1 PE, une fois par tour), en surbrillance.
  const dunesHere = active && !mode && game.phase === 'BATTLE' && !away(active.team) ? breakableDunes(game) : [];
  const duneOpen = dunePick && dunesHere.some((d) => sameCell(d, dunePick)) ? dunePick : null;
  const cratesHere = active && !mode && game.phase === 'BATTLE' && !away(active.team) ? openableCrates(game, active) : [];
  const crateOpen = cratePick && cratesHere.some((d) => sameCell(d, cratePick)) ? cratePick : null;
  // La caisse ouverte par le joueur : son contenu, l'objet qu'il porte maintenant.
  const revealItem = crateReveal && !crateReveal.wait ? getHero(game, crateReveal.heroId)?.item : null;
  const options = heroOptions(game);
  // Corps qui se déplace : le héros actif, ou le double de Wyrn quand le joueur l'a choisi.
  const body = active ? mover(game) : null;
  const trailOwner = body && moveBudget(game) > 0 ? `${body.id}@${body.x},${body.y}/${moveBudget(game)}` : null;
  const trailCells = trail.owner === trailOwner ? trail.cells : [];
  const onHover = (cell) => {
    setHover(cell);
    // La souris est sur le plateau : l'aperçu de portée d'un bouton survolé n'a plus lieu d'être. Sans cela, un aperçu
    // resté affiché (bouton déplacé sous la souris, compétence désélectionnée d'un second clic) faisait croire la
    // compétence armée, et le clic sur un allié l'activait au lieu de le viser.
    if (cell) setPreviewSlot(null);
    // Le tracé ne suit la souris que quand un clic sur la carte déplacerait le héros.
    if (!trailOwner || mode || !cell) return;
    const next = extendMoveTrail(game, trailCells, cell);
    if (next !== trailCells) setTrail({ owner: trailOwner, cells: next });
  };
  // Invisibilité : face à l'IA (et partout où l'écran n'est qu'à un camp), l'ennemi invisible disparaît du plateau, sans
  // survol ni clic sur sa case. Reste visible : celui qu'un de mes héros perçoit (Écholocation, Oreilles dressées).
  // Entre amis, sur le même écran, il reste affiché en transparence pour celui qui le joue.
  const unseen = (h) => !!myTeam && !!h && h.invisible && h.team !== myTeam
    && !game.heroes.some((v) => v.team === myTeam && v.alive && v.placed && seesInvisible(v, h));
  const seenAt = (x, y) => { const h = heroAt(game, x, y); return unseen(h) ? null : h; };
  const hovered = hover ? seenAt(hover.x, hover.y) : null;
  const boardHeroes = useMemo(() => {
    if (!myTeam) return shown.heroes;
    const mine = seen.heroes.filter((v) => v.team === myTeam && v.alive && v.placed);
    // La nuit, tous les chats sont gris : un Shado adverse qui ne s'est pas montré a la même silhouette que les autres.
    return seen.heroes.filter((h) => !(h.invisible && h.team !== myTeam && !mine.some((v) => seesInvisible(v, h))));
  }, [shown.heroes, seen.heroes, myTeam]);

  const toPlace = game.phase === 'PLACEMENT'
    ? (teamHeroes(game, game.currentPlayer).find((h) => h.id === placingId && !h.placed)
      ?? teamHeroes(game, game.currentPlayer).find((h) => !h.placed))
    : null;

  // --- Ce qui est affiché sur la carte -------------------------------------
  const melee = useMemo(() => meleeTargets(game), [game]);
  // Ce que le héros actif peut ramasser d'un clic (orbes sur sa case ou une case voisine).
  const pickups = useMemo(() => pickupOptions(game), [game]);
  const portals = useMemo(() => portalOptions(game), [game]);
  // Bannières de l'arène (s'il y en a), avec la faction de leur équipe pour l'emblème.
  // Avant le tour 1 (placement), le moteur n'a pas encore planté les bannières : on les montre déjà sur leurs bases.
  const banners = useMemo(() => {
    const live = Object.values(game.banners ?? {});
    // Terres de lave : elles partent du centre (`map.banners`), pas des bases.
    const start = (b) => (game.map.banners ?? []).find((c) => c.team === b.team) ?? b;
    const shown = live.length ? live : (game.map.bases ?? []).map((b) => ({ team: b.team, x: start(b).x, y: start(b).y, state: 'base' }));
    return shown.map((b) => ({ ...b, faction: teamHeroes(game, b.team)[0]?.faction }));
  }, [game]);
  // Sans bouton choisi ou avec le tir classique : les ennemis que le héros voit lui-même. Tir courbe, Sort courbe
  // (Lentille de Wezen) : ceux que voit le trou noir.
  const lensMode = mode?.kind === 'ranged' && !!mode.lens;
  const ranged = useMemo(() => rangedTargets(game, lensMode ? 'lens' : 'self'), [game, lensMode]);
  // Pillage (Korso) : une fois le butin choisi (`mode.loot`), la compétence en cours est celle volée, jouée par
  // Korso avec ses propres portées ; avant, c'est le Pillage lui-même, qui vise un ennemi à dépouiller.
  const casting = (m) => (m?.loot && active && lootHero(game, active, m.loot)) || { hero: active, index: m?.index };
  const modeIconUrl = (m) => (m.loot ? skillIconUrl(getHero(game, m.loot.heroId), m.loot.index) : skillIconUrl(active, m.index));
  const pillable = (sk) => (id) => !sk.pillage || lootOptions(game, active, getHero(game, id)).length > 0;
  const skill = mode?.kind === 'skill' && active ? skillDef(casting(mode).hero, casting(mode).index, mode.variant) : null;
  const previewMode = !mode && active && previewSlot?.heroId === active.id ? modeFromSlot(previewSlot) : null;
  // Calculs légers : refaits à chaque rendu (pas de mémoïsation nécessaire).
  const skillHeroTargets = skill && !['cell', 'freeCell', 'self'].includes(skill.target) ? skillTargets(game, casting(mode).hero, casting(mode).index, mode.variant).filter(pillable(skill)) : [];
  const skillCellTargets = skill && ['cell', 'freeCell'].includes(skill.target) ? skillTargets(game, casting(mode).hero, casting(mode).index, mode.variant) : [];
  const moveTargetOptions = skill?.moveTarget && mode.targetId ? moveTargetCells(game, casting(mode).hero, casting(mode).index, mode.targetId) : [];
  const drainAllies = skill?.drainTo && mode.targetId ? drainAllyTargets(game, casting(mode).hero, casting(mode).index, mode.targetId) : [];

  // Ce qui est surligné sur la carte pour un mode donné : le mode en cours, ou à défaut l'action survolée
  // dans la barre (aperçu de la portée et de la zone sans cliquer).
  // Action survolée mais impossible (aveuglé, engagé, déjà attaqué, plus de PE…) : sa portée reste montrée, grise et
  // rayée. Aveuglé, la portée affichée est celle qu'il aurait sans l'aveuglement (sinon elle vaut 0).
  const previewOff = !mode && !!previewMode && previewSlot?.enabled === false;
  const sighted = (h) => (h && hasCondition(h, 'Aveuglement') ? { ...h, conditions: h.conditions.filter((c) => c.nom !== 'Aveuglement') } : h);
  const sightedGame = previewOff && active && hasCondition(active, 'Aveuglement')
    ? { ...game, heroes: game.heroes.map((o) => (o.id === active.id ? sighted(o) : o)) } : game;
  const minion = minionId && active && !mode ? game.heroes.find((m) => m.id === minionId && m.alive && m.ownerId === active.id) ?? null : null;
  const minionAllCells = minion ? minionMoveCells(game, minion.id) : [], minionAllFoes = minion ? minionTargets(game, minion.id) : [];
  const minionCells = minionAct === 'attack' ? [] : minionAllCells, minionFoes = minionAct === 'move' ? [] : minionAllFoes;
  const pickMinion = (id) => {
    setMode(null); setMinionAct(null);
    // Un revenant râle quand on le choisit.
    if (minionId !== id && getHero(game, id)?.minion === 'revenant') playSfx('revenant-selection');
    setMinionId((cur) => (cur === id ? null : id));
  };
  const highlightsFor = (mode) => {
    const skill = mode?.kind === 'skill' && active ? skillDef(casting(mode).hero, casting(mode).index, mode.variant) : null;
    const skillHeroTargets = skill && !['cell', 'freeCell', 'self'].includes(skill.target) ? skillTargets(game, casting(mode).hero, casting(mode).index, mode.variant).filter(pillable(skill)) : [];
    const skillCellTargets = skill && ['cell', 'freeCell'].includes(skill.target) ? skillTargets(game, casting(mode).hero, casting(mode).index, mode.variant) : [];
    const moveTargetOptions = skill?.moveTarget && mode.targetId ? moveTargetCells(game, casting(mode).hero, casting(mode).index, mode.targetId) : [];
    // Zones posées : pièges, sceaux au sol (Bromm), fumées (Fenka) et zones marquées par le Bombardement de Zefyn.
    // Celles du Bombardement ne se montrent qu'au camp de Zefyn (le joueur contre l'IA, sinon le camp dont c'est le tour).
    const bombSide = myTeam ?? game.currentPlayer;
    const traps = [...game.traps, ...(game.glyphs ?? []), ...(game.smokes ?? []), ...(game.bombs ?? []).filter((b) => b.team === bombSide)]
      .map((t) => ({ id: t.id, cells: t.cells, team: t.team, name: t.name, effects: t.effects ?? [] }))
      // Kosmo : les étoiles posées, les traits qui les relient et les traits changés en murs (Trait de lumière).
      .concat((game.stars ?? []).map((o) => ({ id: o.id, team: o.team, name: o.hole ? `Trou noir de ${o.nom} : −2 PV à l'ennemi qui l'éteint` : `Étoile de ${o.nom}`, effects: [], cells: [{ x: o.x, y: o.y }], star: o.nom })))
      .concat(['A', 'B'].flatMap((team) => starLinks(game, team).map((l) => ({
        id: `trait-${l.a.id}-${l.b.id}`, team, name: `Trait ${l.a.nom}–${l.b.nom} : −1 PV à l'ennemi qui le franchit`, effects: [], cells: l.cells.slice(1, -1), link: [l.cells[0], l.cells[l.cells.length - 1]], colors: [l.a.nom, l.b.nom],
      }))).filter((z) => z.cells.length))
      // Shado : les nappes d'ombre, visibles des deux camps ; plus pâles au tour où elles vont disparaître.
      .concat((game.shadows ?? []).map((o) => ({ id: o.id, team: o.team, name: o.until <= game.tdj ? 'Nappe d\'ombre (dernier tour)' : 'Nappe d\'ombre', effects: [], cells: [{ x: o.x, y: o.y }], ground: true })))
      .concat((game.lightWalls ?? []).filter((w) => w.until >= game.tdj).map((w) => ({ id: w.id, team: w.team, name: 'Mur de lumière', effects: [], cells: w.cells })))
      // Ciel étoilé : la zone de chaque équipe (3 × 3 autour des étoiles, une case de chaque côté des traits), en
      // voile léger ; plus marquée quand on survole une de ses étoiles, un de ses traits ou sa pastille du bloc Kosmo.
      .concat(['A', 'B'].filter((team) => (game.stars ?? []).some((o) => o.team === team)).map((team) => {
        const cells = starZoneCells(game, team);
        const lit = (crateFocus?.star && crateFocus.team === team)
          || (hover && ((game.stars ?? []).some((o) => o.team === team && sameCell(hover, o)) || starLinks(game, team).some((l) => l.cells.some((c) => sameCell(c, hover)))));
        return { id: `ciel-${team}`, team, name: 'Ciel étoilé', effects: [], cells, aura: lit ? 'lit' : 'soft' };
      }))
      // Caisse de Zefyn survolée dans le bloc « Caisses » de son équipe : son aura, les cases à 2 ou moins d'elle.
      .concat(game.map.obstacles.filter((o) => o.crate && crateFocus && o.team === crateFocus.team && o.crate === crateFocus.type).map((o) => ({
        id: `aura-${o.owner}-${o.crate}`, team: o.team, name: `Aura caisse ${o.crate}`, effects: [],
        cells: [-2, -1, 0, 1, 2].flatMap((dx) => [-2, -1, 0, 1, 2].map((dy) => ({ x: o.x + dx, y: o.y + dy }))).filter((c) => c.x !== o.x || c.y !== o.y)
          .filter((c) => c.x >= 0 && c.y >= 0 && c.x < game.map.width && c.y < game.map.height && !isObstacle(game.map, c.x, c.y)),
      })));
    // Grande envergure (Kuntur) : le tapis de plumes de la zone couverte, tant que ses ailes sont ouvertes ; et, pendant
    // le choix, les quatre zones possibles, chacune de sa couleur (celle survolée dans la barre ressort).
    for (const g of game.heroes) {
      if (wingsOpen(g)) traps.push({ id: `plumes-${g.id}`, team: g.team, name: `Grande envergure de ${g.nom} : alliés couverts des tirs et de la magie`, effects: [], cells: wingCells(game, g), aura: 'soft', rgb: '236, 226, 205', feathers: true });
    }
    if (variantPick !== null && active && skillDef(active, variantPick)?.wingZones) {
      WING_RGB.forEach((rgb, z) => traps.push({
        id: `envergure-${z}`, team: active.team, name: `Zone ${z + 1}`, effects: [], cells: wingZoneCells(game, active.x, active.y, z),
        aura: wingFocus === z ? 'strong' : 'lit', rgb, tag: `${z + 1}`,
      }));
    }
    // Courant marin (Nalga) : pendant le choix, les quatre courants possibles, chacun de sa couleur ; celui survolé
    // (barre d'action ou plateau) ressort.
    if (variantPick !== null && active && skillDef(active, variantPick)?.currentZones) {
      // La zone du courant (4 cases autour du lanceur) en voile, les Nalga qu'il emporte cerclés.
      const cdef = skillDef(active, variantPick);
      traps.push({ id: 'courant-zone', team: active.team, name: 'Courant marin : les Nalga de cette zone sont emportés', effects: [], cells: currentAura(game, active, cdef), aura: 'soft', rgb: '94, 200, 235', edge: '255, 255, 255' });
      traps.push({ id: 'courant-emportes', team: active.team, name: 'Emporté par le courant', effects: [], cells: currentRiders(game, active, cdef).filter((o) => !currentStay.includes(o.id)).map((o) => ({ x: o.x, y: o.y })), aura: 'strong', rgb: '94, 200, 235' });
      skillDef(active, variantPick).variants.forEach((_, z) => {
        const cells = currentCells(game, active, skillDef(active, variantPick, z));
        if (!cells.length) return;
        const lit = wingFocus === z || (hover && cells.some((c) => sameCell(c, hover)));
        traps.push({ id: `courant-${z}`, team: active.team, name: 'Courant marin', effects: [], cells, aura: lit ? 'strong' : 'lit', rgb: WING_RGB[z] });
      });
    }
    // Bulle d'air (Onu) : la bulle qui va disparaître (survolée dans la barre, ou déjà choisie) est mise en lumière.
    const doomed = bubbleFocus ?? (mode?.kind === 'skill' ? mode.drop : null) ?? [];
    for (const g of game.glyphs ?? []) if (doomed.includes(g.id)) traps.push({ id: `${g.id}-focus`, team: g.team, name: g.name, effects: [], cells: g.cells, aura: 'lit' });
    if (game.phase === 'PLACEMENT') return { zone: placementCells(game), zoneTeam: game.currentPlayer, traps };
    if (game.phase !== 'BATTLE' || !active) return { traps };
    // Tour adverse d'un chat gris : ni zone de déplacement ni portées (elles diraient qui il est).
    if (hiddenCat(active, myTeam)) return { traps };
    // Ressac et Maelström (Onu) : la zone d'aspiration de chaque bulle (survol de la compétence, ou visée en cours),
    // pour voir quels ennemis seront tirés vers elle.
    const suck = mode?.kind === 'skill' ? skillDef(casting(mode).hero, casting(mode).index, mode.variant)?.suck : null;
    if (suck) {
      // Ressac avec deux bulles : la bulle survolée montre seule sa zone, pour voir ce que chacune prendrait.
      const mine = bubblesOf(game, active);
      const over = suck.all || !hover ? null : mine.find((b) => b.cells.some((c) => sameCell(c, hover)));
      for (const b of over ? [over] : mine) {
        const cells = [];
        for (let x = b.x - suck.reach; x <= b.x + suck.reach; x++) for (let y = b.y - suck.reach; y <= b.y + suck.reach; y++) {
          if (x >= 0 && y >= 0 && x < game.map.width && y < game.map.height && !isObstacle(game.map, x, y)) cells.push({ x, y });
        }
        traps.push({ id: `${b.id}-aspire`, team: active.team, name: `Aspiré vers la bulle (${suck.pull} cases)`, effects: [], cells, aura: 'soft', rgb: '94, 200, 235', edge: '255, 255, 255' });
      }
    }
    // Invocation de Félix choisie : les cases où la replacer, et les ennemis qu'elle peut frapper.
    if (minion) {
      return {
        traps, tone: rgbOf(GROUND_COLOR.move), range: minionCells.map((c) => ({ ...c, los: true })), cellTargets: minionCells,
        targets: new Set(minionFoes.map((e) => e.id)), path: hover && minionCells.some((c) => sameCell(c, hover)) ? [hover] : [],
      };
    }
    // Rempart de plumes (Kuntur) : les cases libres où il envoie l'allié dont il prend la place.
    if (game.feather?.pick && !away(getHero(game, game.feather.heroId)?.team)) {
      const cells = featherCells(game, getHero(game, game.feather.allyId));
      return { traps, tone: rgbOf(GROUND_COLOR.move), range: cells.map((c) => ({ ...c, los: false })), cellTargets: cells, path: hover && cells.some((c) => sameCell(c, hover)) ? [hover] : [] };
    }
    // Fuite en cours (Poudre d'escampette) : la grille autour du héros, et dedans les cases libres où il peut se poser.
    if (active.escape) {
      const cells = escapeCells(game, active);
      return {
        traps, tone: rgbOf(GROUND_COLOR.move),
        range: escapeArea(game, active, active.escape.max).filter((c) => !isObstacle(game.map, c.x, c.y)).map((c) => ({ ...c, los: false })),
        cellTargets: cells, path: hover && cells.some((c) => sameCell(c, hover)) ? [hover] : [],
      };
    }
    const hoveredTarget = hovered && hovered.team !== active.team ? hovered : null;
    if (mode?.kind === 'aura') {
      const cells = [];
      for (let dx = -mode.r; dx <= mode.r; dx++) {
        for (let dy = -mode.r; dy <= mode.r; dy++) {
          const x = active.x + dx, y = active.y + dy;
          if ((dx || dy) && x >= 0 && y >= 0 && x < game.map.width && y < game.map.height && !isObstacle(game.map, x, y)) cells.push({ x, y, los: true });
        }
      }
      const allies = game.heroes.filter((h) => h.alive && h.team === active.team && h.id !== active.id && cells.some((c) => sameCell(c, h)));
      return { traps, tone: rgbOf(GROUND_COLOR.support), range: cells, heal: new Set(allies.map((h) => h.id)) };
    }
    if (mode?.kind === 'heal') {
      return { traps, tone: rgbOf(GROUND_COLOR.support), range: actionRangeCells(game, 'heal'), heal: new Set(healTargets(game).map((h) => h.id)) };
    }
    if (mode?.kind === 'melee' || mode?.kind === 'ranged') {
      const via = mode.lens ? 'lens' : 'self';
      const list = mode.kind === 'melee' ? melee : rangedTargets(game, via);
      const inList = hoveredTarget && list.some((t) => t.id === hoveredTarget.id);
      return {
        traps,
        range: actionRangeCells(mode.kind === 'ranged' ? sightedGame : game, mode.kind, via),
        // Portée d'une attaque en rouge, d'une attaque magique en violet.
        tone: rgbOf(mode.kind === 'ranged' && castsMagic(active) ? GROUND_COLOR.magic : GROUND_COLOR.attack),
        targets: new Set(list.map((h) => h.id)),
        cellTargets: duneTargets(game).filter((d) => d.kind === mode.kind),
        // Lentille (Wezen) : le trou noir d'où part aussi la portée, et le trait qui passe par lui.
        lens: mode.kind === 'ranged' && mode.lens ? lensFor(game, active) : null,
        los: mode.kind === 'ranged' && inList ? { from: active, to: hoveredTarget, via: mode.lens ? lensFor(game, active) : null } : null,
      };
    }
    if (skill) {
      // 2e étape : choisir la case d'arrivée de la cible.
      if (mode.targetId && skill.drainTo) {
        // Étape 2 (Drain mécanique) : l'ennemi drainé porte la pastille rouge n° 1, les alliés qui peuvent recevoir
        // les PV sont en vert, et l'allié survolé montre la pastille verte n° 2 en aperçu.
        const foe = getHero(game, mode.targetId);
        const allies = drainAllyTargets(game, casting(mode).hero, casting(mode).index, mode.targetId);
        const ally = hover && allies.map((id) => getHero(game, id)).find((t) => sameCell(t, hover));
        const pickMarks = [
          ...(foe ? [{ x: foe.x, y: foe.y, n: 1, side: 'foe' }] : []),
          ...(ally ? [{ x: ally.x, y: ally.y, n: 2, side: 'ally', preview: true }] : []),
        ];
        return {
          traps, picked: mode.targetId, pickMarks, heal: new Set(allies), tone: rgbOf(GROUND_COLOR.support),
          range: skillRangeCells(game, casting(mode).hero, casting(mode).index, mode.variant).map((c) => ({ ...c, los: true })),
        };
      }
      if (skill.duneMove && !mode.duneFrom) {
        // Bac à sable, étape 1 : ses dunes, dorées.
        return { traps, move: new Set(skillCellTargets.map((c) => `${c.x},${c.y}`)), path: [] };
      }
      if (skill.duneMove && mode.duneFrom) {
        // Bac à sable, étape 2 : la dune choisie, et les cases où elle peut glisser.
        const to = duneMoveCells(game, casting(mode).hero);
        return { traps, pickedMove: true, pickMarks: [{ x: mode.duneFrom.x, y: mode.duneFrom.y, n: 1, side: 'ally' }], move: new Set(to.map((c) => `${c.x},${c.y}`)), path: hover && to.some((c) => sameCell(c, hover)) ? [hover] : [] };
      }
      if (mode.targetId) {
        // Étape 2 (Purgatoire, Chant envoûtant…) : l'allié ou l'ennemi choisi porte l'anneau doré de l'action choisie,
        // et ses cases d'arrivée sont dorées et cernées (même or que le bouton « Ciblez » de la barre).
        return {
          traps, picked: mode.targetId, pickedMove: true,
          move: new Set(moveTargetOptions.map((c) => `${c.x},${c.y}`)), path: hover && moveTargetOptions.some((c) => sameCell(c, hover)) ? [hover] : [],
        };
      }
      const range = skillRangeCells(sightedGame, previewOff ? sighted(casting(mode).hero) : casting(mode).hero, casting(mode).index, mode.variant);
      // Sprits d'Alfred : chaque case visée en reçoit un, qui explosera sur les 3 × 3 cases autour.
      if (skill.sprits) {
        const placed = mode.sprits ?? [];
        const free = skillCellTargets.filter((c) => !placed.some((p) => sameCell(p, c)));
        const kind = mode.spritKind ?? skill.spritKinds?.[0] ?? 'feu';
        const blast = (c) => areaCells(game, active, { shape: 'square', size: 3 }, c);
        const hoverOk = hover && free.some((c) => sameCell(c, hover));
        return {
          traps, range, cellTargets: free, sprits: placed,
          area: [...placed.flatMap(blast), ...(hoverOk ? blast(hover) : [])],
          tone: rgbOf(kind === 'feu' ? GROUND_COLOR.attack : GROUND_COLOR.support),
        };
      }
      // Fosse d'Oktav : jusqu'à `pits` cases libres à portée, où il veut.
      if (skill.pits) {
        const placed = mode.pits ?? [];
        const free = skillCellTargets.filter((c) => !placed.some((p) => sameCell(p, c)));
        const hoverOk = hover && free.some((c) => sameCell(c, hover));
        // Cases déjà creusées : sol grisé et hachuré, numérotées dans l'ordre (1, 2, 3) ; la case survolée montre la
        // fosse suivante, plus pâle.
        const pitMarks = [...placed.map((c, i) => ({ ...c, n: i + 1 })), ...(hoverOk && placed.length < skill.pits ? [{ ...hover, n: placed.length + 1, preview: true }] : [])];
        // Au-delà de `pit` fosses en jeu, les plus anciennes se comblent : elles sont hachurées de rouge dès que le
        // choix en cours (ou la case survolée, plus pâle) les condamne.
        const mine = game.map.obstacles.filter((o) => o.pit && o.owner === active.id);
        const over = (n) => Math.max(0, Math.min(mine.length, mine.length + n - skill.pit));
        const sure = over(placed.length), maybe = over(pitMarks.length);
        const doomed = mine.slice(0, maybe).map((o, i) => ({ x: o.x, y: o.y, doomed: true, preview: i >= sure }));
        // Pluie de cire (Amanda) : chaque case choisie est le coin d'une zone, dont on montre toutes les cases.
        if (skill.rain) return { traps, range, cellTargets: free, pitMarks, area: rainCells(game, pitMarks, skill.rain), tone: rgbOf(skillGroundColor(skill)) };
        return { traps, range, cellTargets: free, pitMarks: [...doomed, ...pitMarks], tone: rgbOf(skillGroundColor(skill)) };
      }
      // Plusieurs cibles (Venin du boa, Chute de stalactites) : les cibles déjà choisies portent leur numéro.
      if (skill.multi) {
        const picked = mode.picks ?? [];
        const side = (t) => (t.team === active.team ? 'ally' : 'foe');
        const pickMarks = picked.map((id, i) => { const t = getHero(game, id); return { x: t.x, y: t.y, n: i + 1, side: side(t) }; });
        const left = skillHeroTargets.filter((id) => !picked.includes(id));
        // Cible survolée, pas encore choisie : la pastille suivante en aperçu, plus pâle.
        const next = picked.length < skill.multi && hover && left.map((id) => getHero(game, id)).find((t) => sameCell(t, hover));
        if (next) pickMarks.push({ x: next.x, y: next.y, n: picked.length + 1, side: side(next), preview: true });
        return {
          traps, range, pickMarks, tone: rgbOf(skillGroundColor(skill)),
          targets: new Set(left.filter((id) => getHero(game, id).team !== active.team)),
          heal: new Set(left.filter((id) => getHero(game, id).team === active.team)),
        };
      }
      let area = [];
      if (skill.area) {
        if (skill.area.at === 'self' && skill.target === 'self') area = areaCells(game, active, skill.area, null);
        else if (hover && skillCellTargets.some((c) => sameCell(c, hover))) {
          area = skill.area.at === 'self' ? areaCells(game, { ...active, x: hover.x, y: hover.y }, skill.area, null) : clipToRange(active, skill, areaCells(game, active, skill.area, hover));
        } else if (hover && skill.leap === 'toTarget' && hovered && skillHeroTargets.includes(hovered.id)) {
          area = areaCells(game, active, skill.area, hovered);
        }
      }
      // Kosmo : la zone exacte de la compétence (étoiles reliées, trait, future zone d'une étoile qu'on pose).
      if (skill.kosmo) {
        const cells = kosmoPreview(game, active, skill, skill.target === 'self' ? null : hover && skillCellTargets.some((c) => sameCell(c, hover)) ? hover : null);
        if (cells.length || skill.target !== 'self') area = cells;
      }
      // Sort d'étoile (Attraction, Répulsion, Implosion…) : dès le bouton, la zone de chaque étoile qu'on peut viser
      // est montrée, pour choisir l'étoile en voyant qui elle prendrait. L'étoile survolée garde la zone pleine.
      const areaHints = skill.kosmo && skill.starCells === 'star'
        ? skillCellTargets.filter((c) => !(hover && sameCell(c, hover))).map((c) => kosmoPreview(game, active, skill, c)).filter((cells) => cells.length)
        : [];
      if (skill.trap && hover && skillCellTargets.some((c) => sameCell(c, hover))) area = clipToRange(active, skill, areaCells(game, active, skill.area, hover));
      const enemyTargets = skillHeroTargets.filter((id) => getHero(game, id).team !== active.team);
      const allyTargets = skillHeroTargets.filter((id) => getHero(game, id).team === active.team);
      // Saut sur une case (Pas de l'ombre, Vol silencieux…) : on vise une case, pas l'ennemi. Les cases d'arrivée
      // collées à un ennemi (diagonales comprises) portent une cible animée.
      // Un ennemi invisible n'est signalé que par Pas de l'ombre (`unveil`), qui le démasque à l'arrivée.
      const foes = skill.leap === 'cell' ? game.heroes.filter((h) => h.alive && h.placed && h.team !== active.team && (!h.invisible || skill.unveil)) : [];
      const landingMarks = foes.length ? skillCellTargets.filter((c) => foes.some((f) => Math.max(Math.abs(f.x - c.x), Math.abs(f.y - c.y)) === 1)) : [];
      // Drain mécanique, étape 1 : l'ennemi survolé montre la pastille rouge n° 1 en aperçu.
      const drainFoe = skill.drainTo && hovered && enemyTargets.includes(hovered.id) ? hovered : null;
      return {
        traps, range, area, areaHints, areaTrap: !!skill.trap, tone: rgbOf(skillGroundColor(skill)),
        targets: new Set(enemyTargets), heal: new Set(allyTargets),
        cellTargets: skillCellTargets, landingMarks,
        ...(drainFoe ? { pickMarks: [{ x: drainFoe.x, y: drainFoe.y, n: 1, side: 'foe', preview: true }] } : {}),
      };
    }
    const move = runRolling ? new Map() : moveOptions(game);
    // Case retenue (déplacement à valider) : son trajet reste affiché, le survol ne le change plus.
    const locked = moveLock && moveLock.heroId === active.id && moveLock.stamp === game.log.length && move.has(`${moveLock.x},${moveLock.y}`) ? moveLock : null;
    const aim = locked ?? (hover && move.has(`${hover.x},${hover.y}`) ? hover : null);
    const path = aim ? movePath(game, aim.x, aim.y, trailCells) : [];
    const rangedOnly = hoveredTarget && !melee.some((t) => t.id === hoveredTarget.id) && ranged.some((t) => t.id === hoveredTarget.id);
    // Portées (tir, sort, compétences) depuis la case de déplacement survolée, ou depuis le héros.
    const from = path.length ? path.at(-1) : active;
    const reach = rangesOn ? rangesFrom(game, active, from) : null;
    return {
      traps,
      rings: reach?.rings ?? [], ringTargets: reach?.targets, ringFrom: path.length ? from : null,
      move: new Set(move.keys()), path, moveLocked: locked ? { x: locked.x, y: locked.y } : null, ...(locked ? { pickedMove: true } : {}),
      // Dunes de Séí à portée d'attaque : cases cliquables, en rouge.
      ...(duneTargets(game).length ? { cellTargets: duneTargets(game), tone: rgbOf(GROUND_COLOR.attack) } : {}),
      targets: new Set([...melee, ...ranged].map((h) => h.id)),
      los: rangedOnly ? { from: active, to: hoveredTarget } : null,
    };
  };
  // Didacticiel : cases à atteindre (goalMarks) et héros à activer (pointHeroes, tant qu'il n'est pas actif).
  const pointHeroes = game.phase === 'BATTLE' && game.currentPlayer === 'A' ? (guide?.point ?? []).filter((id) => id !== game.activeHeroId) : [];
  // Compétence ou soin en cours de visée : une flèche au-dessus de chaque héros qu'on peut choisir.
  const aimMarks = mode?.kind === 'skill' || mode?.kind === 'heal';
  // Ressac et Maelström : l'arrivée de chaque ennemi de la zone (trait et case), avant de lancer. Mêmes bulles que les
  // zones bordées de blanc : celle qu'on survole, sinon toutes.
  const pullMode = mode ?? previewMode;
  const pullSuck = game.phase === 'BATTLE' && active && pullMode?.kind === 'skill' ? skillDef(casting(pullMode).hero, casting(pullMode).index, pullMode.variant)?.suck : null;
  const pullBubbles = pullSuck ? bubblesOf(game, active) : [];
  const pullOver = pullSuck && !pullSuck.all && hover ? pullBubbles.find((b) => b.cells.some((c) => sameCell(c, hover))) : null;
  const pullIds = (pullOver ? [pullOver] : pullBubbles).map((b) => b.id).join('|');
  const pulls = pullSuck && pullIds ? suckPreview(game, active.id, pullSuck, pullIds.split('|')) : [];
  const highlights = { ...highlightsFor(mode ?? previewMode), pulls, aimMarks, rangeOff: previewOff, ...(guide ? { goalMarks: guide.goals ?? [], pointHeroes } : {}) };

  // Quelle attaque partirait sur l'ennemi survolé ?
  const attackKindOn = (h) => {
    if (!active || !h || h.team === active.team) return null;
    const inMelee = melee.some((t) => t.id === h.id), inRanged = ranged.some((t) => t.id === h.id);
    if (mode?.kind === 'melee') return inMelee ? 'melee' : null;
    if (mode?.kind === 'ranged') return inRanged ? 'ranged' : null;
    if (mode) return null;
    // Les deux possibles (ennemi au contact, pas encore engagé) : l'attaque qui lance le plus de dés
    // (un mage ou un archer frappe à distance plutôt qu'avec son unique dé d'ATT) ; à égalité, le CàC.
    if (inMelee && inRanged) {
      const dice = (kind) => attackPreview(game, h.id, kind)?.att ?? 0;
      return dice('ranged') > dice('melee') ? 'ranged' : 'melee';
    }
    return inMelee ? 'melee' : inRanged ? 'ranged' : null;
  };

  /** Sprits : le genre du prochain Sprit posé (feu ou air). */
  const setSpritKind = (spritKind) => setMode((m) => (m?.kind === 'skill' ? { ...m, spritKind } : m));
  const castSkill = (extra) => dispatch({ type: 'USE_SKILL', index: mode.index, variant: mode.variant, loot: mode.loot, drop: mode.drop, ...extra });

  // Pourquoi ce héros n'est pas une cible de la compétence choisie : le dire, plutôt qu'un « Cible invalide » muet.
  const whyNotTarget = (h, skill) => {
    if (!h) return 'Choisissez un héros';
    const foe = h.team !== active.team;
    if (skill.target === 'enemy' && !foe) return `${h.nom} n'est pas un ennemi`;
    if (skill.target === 'ally' && (foe || h.id === active.id)) return `${h.nom} n'est pas un allié`;
    if (skill.target === 'allyOrSelf' && foe) return `${h.nom} n'est pas un allié`;
    if (h.id === active.id) return `${active.nom} ne peut pas se cibler`;
    if (foe && h.invisible) return `${h.nom} est invisible : on ne peut pas le viser`;
    if (skill.oncePerTarget && (active.surgical ?? []).includes(h.id)) return `Déjà réussi sur ${h.nom} (une fois par partie et par héros)`;
    if (skill.maxPv && h.pv > skill.maxPv) return `${h.nom} a plus de ${skill.maxPv} PV`;
    if (skill.needsCond && !h.conditions.some((c) => c.nom === skill.needsCond)) return `${h.nom} n'est pas ${skill.needsCond.toLowerCase()}`;
    return `${h.nom} est hors de portée ou hors de vue`;
  };
  const onCellClick = (cell) => {
    if (fx.anims.some((a) => performance.now() < a.start + moveDuration(a))) return;
    const { x, y } = cell;
    if (game.phase === 'PLACEMENT') {
      if (toPlace) dispatch({ type: 'PLACE', heroId: toPlace.id, x, y });
      return;
    }
    if (game.phase !== 'BATTLE') return;
    // Courant marin : pendant le choix du sens, un clic sur un des courants le lance.
    if (variantPick !== null && active && skillDef(active, variantPick)?.currentZones) {
      const z = skillDef(active, variantPick).variants.findIndex((_, i) => currentCells(game, active, skillDef(active, variantPick, i)).some((c) => sameCell(c, cell)));
      if (z >= 0) pickCurrent(z);
      return;
    }
    // Rempart de plumes : le clic choisit la case où Kuntur envoie l'allié, rien d'autre.
    if (game.feather) {
      if (!game.feather.pick || (ai && (ai.team === 'both' || ai.team === getHero(game, game.feather.heroId)?.team))) return;
      const ally = getHero(game, game.feather.allyId);
      if (featherCells(game, ally).some((c) => sameCell(c, cell))) dispatch({ type: 'FEATHER_TO', x, y });
      else setError(`Choisissez une case libre en surbrillance, à ${FEATHER_RANGE} cases ou moins de ${ally.nom}.`);
      return;
    }
    const h = seenAt(x, y);
    // Invocation de Félix choisie : un ennemi à son contact est frappé, une case libre la replace ; tout autre clic la lâche.
    if (minion) {
      if (h && minionFoes.some((e) => e.id === h.id)) dispatch({ type: 'MINION_ATTACK', minionId: minion.id, targetId: h.id });
      else if (!h && minionCells.some((c) => sameCell(c, cell))) dispatch({ type: 'MINION_MOVE', minionId: minion.id, x, y });
      else if (h?.minion && h.ownerId === active.id && h.id !== minion.id) { if (h.minion === 'revenant') playSfx('revenant-selection'); setMinionId(h.id); return; }
      else setMinionId(null);
      return;
    }
    // Une invocation du héros actif : la cliquer la choisit.
    if (!mode && h?.minion && active && h.ownerId === active.id) { pickMinion(h.id); return; }

    // Fuite en cours : le clic choisit la case d'arrivée, rien d'autre.
    if (active?.escape) {
      // Le bouton de la compétence a quitté la barre sous la souris : son aperçu ne doit pas revenir après la fuite.
      if (escapeCells(game, active).some((c) => sameCell(c, cell))) { setPreviewSlot(null); dispatch({ type: 'ESCAPE_TO', x, y }); }
      else setError(`Choisissez une case libre en surbrillance, à ${active.escape.range} case(s) ou moins.`);
      return;
    }
    if (skill) {
      if (mode.targetId && skill.drainTo) {
        if (h && drainAllies.includes(h.id)) castSkill({ targetId: mode.targetId, allyId: h.id });
        else setError(skill.allyStrike ? 'Choisissez l\'allié qui frappe cette cible : il doit pouvoir l\'attaquer d\'où il est (Échap pour annuler).' : `Choisissez l'allié qui reçoit les PV, à ${skill.drainTo} cases ou moins (Échap pour annuler).`);
        return;
      }
      // Bac à sable (Séí) : la dune, puis sa case d'arrivée.
      if (skill.duneMove) {
        if (!mode.duneFrom) {
          if (skillCellTargets.some((c) => sameCell(c, cell))) setMode({ ...mode, duneFrom: cell });
          else setError('Choisissez une de ses dunes (Échap pour annuler).');
        } else if (duneMoveCells(game, casting(mode).hero).some((c) => sameCell(c, cell))) castSkill({ cell: mode.duneFrom, cell2: cell });
        else setError(`Choisissez une case libre dorée, à ${skill.duneMove} cases ou moins de ${casting(mode).hero.nom} (Échap pour annuler).`);
        return;
      }
      if (mode.targetId) {
        if (moveTargetOptions.some((c) => sameCell(c, cell))) castSkill({ targetId: mode.targetId, cell2: cell });
        else setError('Choisissez une case dorée, autour du héros choisi (Échap pour annuler).');
        return;
      }
      if (skill.sprits) {
        const placed = mode.sprits ?? [];
        // Un clic sur un Sprit déjà posé le reprend.
        if (placed.some((p) => sameCell(p, cell))) { setMode({ ...mode, sprits: placed.filter((p) => !sameCell(p, cell)) }); return; }
        if (!skillCellTargets.some((c) => sameCell(c, cell))) { setError('Un Sprit se pose sur une case libre, à portée (Échap pour annuler).'); return; }
        const sprits = [...placed, { x, y, kind: mode.spritKind ?? skill.spritKinds?.[0] ?? 'feu' }];
        if (sprits.length >= skill.sprits) castSkill({ sprits });
        else setMode({ ...mode, sprits });
        return;
      }
      if (skill.pits) {
        const placed = mode.pits ?? [];
        // Un clic sur une case déjà choisie la retire.
        if (placed.some((p) => sameCell(p, cell))) { setMode({ ...mode, pits: placed.filter((p) => !sameCell(p, cell)) }); return; }
        if (!skillCellTargets.some((c) => sameCell(c, cell))) {
          setError(`${skill.rain ? 'Une zone part d\'une case' : skill.coral ? 'Un corail se plante sur une case libre,' : skill.dune ? 'Une dune se dresse sur une case libre,' : 'Une fosse se creuse sur une case libre,'} à portée (Échap pour annuler).`); return;
        }
        const pits = [...placed, { x, y }];
        if (pits.length >= skill.pits) castSkill({ cells: pits });
        else setMode({ ...mode, pits });
        return;
      }
      if (skill.multi) {
        const picked = mode.picks ?? [];
        // Un clic sur une cible déjà choisie la retire.
        if (h && picked.includes(h.id)) { setMode({ ...mode, picks: picked.filter((id) => id !== h.id) }); return; }
        if (!h || !skillHeroTargets.includes(h.id)) { setError(`${whyNotTarget(h, skill)} (Entrée pour valider, Échap pour annuler).`); return; }
        // Toutes les cibles choisies : on ne lance qu'en validant (bouton « Lancer » ou Entrée), pour voir les pastilles.
        if (picked.length >= skill.multi) { setError(`Déjà ${skill.multi} cibles : cliquez-en une pour la retirer, ou validez (Entrée).`); return; }
        setMode({ ...mode, picks: [...picked, h.id] });
        return;
      }
      if (['cell', 'freeCell'].includes(skill.target)) {
        if (skillCellTargets.some((c) => sameCell(c, cell))) castSkill({ cell });
        else setError(skill.suck ? 'Cliquez sur une de vos bulles : elle aspire les ennemis de la zone bordée de blanc, les flèches montrent leur arrivée (Échap pour annuler).' : (skillCellTargets.length ? 'Cette case n\'est pas à portée : cliquez une case en surbrillance (Échap pour annuler).' : 'Aucune case à portée d\'ici (Échap pour annuler).'));
        return;
      }
      // Pillage (Korso) : l'ennemi visé ouvre la liste de ce qu'on peut lui voler.
      if (skill.pillage) {
        if (h && skillHeroTargets.includes(h.id)) setMode({ kind: 'skill', index: mode.index, lootFrom: h.id });
        else setError(`${h && h.team !== active.team ? `Rien à voler à ${h.nom} d'ici` : whyNotTarget(h, skill)} (Échap pour annuler).`);
        return;
      }
      if (h && skillHeroTargets.includes(h.id)) {
        if (skill.moveTarget || skill.drainTo) setMode({ ...mode, targetId: h.id });
        else castSkill({ targetId: h.id });
      } else setError(`${whyNotTarget(h, skill)} (Échap pour annuler).`);
      return;
    }
    if (mode?.kind === 'heal') {
      if (h && healTargets(game).some((t) => t.id === h.id)) dispatch({ type: 'HEAL', targetId: h.id });
      else setMode(null);
      return;
    }
    // Héros imposant : un clic sur une dune voisine propose de la casser.
    if (!mode && !h && dunesHere.some((d) => sameCell(d, cell))) { setDunePick(cell); return; }
    if (!mode && !h && cratesHere.some((d) => sameCell(d, cell))) { setCratePick(cell); return; }
    // Sanctuaire des augures : un clic sur une pierre levée (ou l'œuf du Grand nid) ouvre le choix du camp.
    const stone = !mode && !h && game.augure?.awake ? game.map.augure.pylons.find((p) => sameCell(p, cell)) : null;
    if (stone) {
      const n = pylonNames(stone);
      if (game.augure.used.includes(`${stone.x},${stone.y}`)) setError(`${n.nom} : déjà activé${n.e} ce tour.`);
      else if (!active) setError(`Activez d'abord un héros, puis amenez-le au pied ${n.de}.`);
      else if (!pylonsHere.some((p) => sameCell(p, stone))) setError(`${active.nom} doit se tenir juste à côté pour l'activer.`);
      else setAugurePick(stone);
      return;
    }
    // Portail à côté du héros actif : un clic le lui fait prendre.
    if (!mode && !h && portals.some((p) => sameCell(p, cell))) {
      dispatch({ type: 'ENTER_PORTAL', x, y });
      return;
    }
    // Ramassage : un clic sur des orbes à portée (la case du héros actif ou une case voisine) les ramasse. Si un
    // autre héros se tient sur l'orbe, le clic l'attaque (ennemi à portée) ou l'active (allié encore à jouer) ;
    // sinon il ramasse l'orbe sous ses pieds.
    const heroFirst = h && h.id !== active?.id && (h.team === game.currentPlayer
      ? activatable(game).some((x) => x.id === h.id) : !!attackKindOn(h));
    if (!mode && !heroFirst && pickups.some((p) => sameCell(p, cell))) {
      dispatch({ type: 'PICKUP', x, y });
      return;
    }
    // Bannière ou orbes à portée, mais l'équipe n'a plus de PE pour les ramasser : on le dit.
    if (!mode && !heroFirst && pickupNeedsPe(game, x, y)) {
      setError('Plus assez de PE');
      return;
    }
    if (h) {
      // Un clic sur un héros allié ne change de héros que si aucune action n'est en cours : avec une action choisie
      // (attaque, soin…), il l'annule d'abord, sans activer personne.
      if (mode && h.team === game.currentPlayer && h.id !== active?.id) { setMode(null); return; }
      if (h.team === game.currentPlayer) {
        // Wyrn dédoublé : un clic sur l'un ou l'autre corps choisit celui qui se déplace.
        if (active && options?.moveBody && (h.id === active.id || h.ownerId === active.id)) {
          if (!!h.decoy !== (options.moveBody === 'double')) dispatch({ type: 'SELECT_BODY', double: !!h.decoy });
          return;
        }
        // Le double de Wyrn n'est pas un héros à part : le cliquer, c'est cliquer Wyrn (activation, aperçu).
        const own = h.decoy || h.minion ? getHero(game, h.ownerId) ?? h : h;
        if (own.id === active?.id) { setPeekId(null); return; }
        // Déjà joué : on montre sa barre en aperçu au lieu de refuser l'activation.
        if (!activatable(game).some((x) => x.id === own.id)) { setPeekId((id) => (id === own.id ? null : own.id)); return; }
        setPeekId(null);
        dispatch({ type: 'ACTIVATE', heroId: own.id });
        return;
      }
      if (!active) { setError('Activez d\'abord un de vos héros.'); return; }
      const kind = attackKindOn(h);
      if (kind) { dispatch({ type: kind === 'melee' ? 'MELEE' : 'RANGED', targetId: h.id }); return; }
      setError(h.invisible ? `${h.nom} est invisible.` : active.attacked ? `${active.nom} a déjà attaqué.` : 'Cible hors de portée ou hors de vue.');
      return;
    }
    // Dune de Séí à portée d'attaque : le clic l'attaque (elle n'a qu'1 PV).
    if (active && (!mode || mode.kind === 'melee' || mode.kind === 'ranged') && duneTargets(game).some((d) => sameCell(d, cell))) {
      dispatch({ type: 'ATTACK_DUNE', x, y });
      return;
    }
    if (mode) { setMode(null); return; }
    // Dune de Séí, totem de Kaliana (hors de portée d'attaque) ou fosse d'Oktav : sa fiche.
    if (game.map.obstacles.some((o) => (o.dune || o.pit) && o.x === x && o.y === y)) { setObstacleAt({ x, y }); return; }
    // Déplacement : le clic retient la case (trajet figé) ; le bouton « Se déplacer » valide. Recliquer la même case
    // la libère.
    if (active && highlights.move?.has(`${x},${y}`)) {
      setMoveLock(highlights.moveLocked?.x === x && highlights.moveLocked?.y === y ? null : { x, y, heroId: active.id, stamp: game.log.length });
    }
  };

  // Déplacement retenu : le valider (bouton « Se déplacer », bouton « Valider » du panneau, ou Entrée).
  const confirmMove = () => {
    const to = highlights.moveLocked;
    if (!to) return false;
    setMoveLock(null);
    dispatch({ type: 'MOVE', x: to.x, y: to.y, path: movePath(game, to.x, to.y, trailCells) });
    return true;
  };
  const slots = (active && options ? buildSlots(game, active, options, mode, veiled, highlights.moveLocked ?? null) : [])
    .map((sl) => (awakenHold && sl.awaken ? { ...sl, awaken: null } : sl));
  // Barre d'aperçu : les options du héros comme s'il était actif, toutes désactivées (on regarde, on ne joue pas).
  const peekHero = game.phase === 'BATTLE' && peekId && peekId !== active?.id && !hiddenCat(getHero(game, peekId), myTeam) ? getHero(game, peekId) : null;
  const peekOptions = peekHero?.alive ? heroOptions({ ...game, activeHeroId: peekHero.id, currentPlayer: peekHero.team }, peekHero.id) : null;
  const peekSlots = peekOptions
    ? buildSlots({ ...game, activeHeroId: peekHero.id, currentPlayer: peekHero.team }, peekHero, peekOptions, null, [])
      .map((sl) => ({ ...sl, enabled: false, selected: false, awaken: false })) : [];
  // Posture à choisir (Tranchoir courroucé d'Aata) : tant que ce n'est pas fait, la barre ne montre que ce choix.
  const stanceIndex = active && options?.stancePending ? stanceSkill(active) : -1;
  // Pattes collantes (Shinzu) : un ennemi s'est éloigné d'elle, son joueur dit si elle le suit. Rien d'autre avant.
  const sticky = game.sticky ? { g: game.heroes.find((x) => x.id === game.sticky.heroId), e: game.heroes.find((x) => x.id === game.sticky.targetId) } : null;
  const stickyIndex = sticky?.g ? sticky.g.competences.findIndex((c) => c.nom === 'Pattes collantes') : -1;
  // Shinzu jouée par l'IA : la question ne s'affiche pas, l'IA y répond elle-même.
  const stickyAi = !!sticky?.g && !!ai && (ai.team === 'both' || ai.team === sticky.g.team);
  // Rempart de plumes (Kuntur) : un allié va être frappé au corps à corps, son joueur dit s'il intercepte.
  const feather = game.feather ? { g: getHero(game, game.feather.heroId), t: getHero(game, game.feather.allyId), e: getHero(game, game.feather.attackerId), pick: !!game.feather.pick } : null;
  const featherAi = !!feather?.g && !!ai && (ai.team === 'both' || ai.team === feather.g.team);
  const featherIndex = feather?.g ? feather.g.competences.findIndex((c) => c.nom === 'Rempart de plumes') : -1;
  const featherPick = feather?.pick && !featherAi ? feather : null;
  const stanceChoice = stickyAi || featherAi || featherPick ? null : feather?.g ? {
    slot: { name: `${feather.g.nom} · Rempart de plumes`, iconUrl: skillIconUrl(feather.g, featherIndex), icon: '🪶' },
    hint: `${feather.e?.nom ?? 'L\'ennemi'} attaque ${feather.t?.nom ?? 'un allié'} : ${TEAM_LABEL[feather.g.team]}, ${feather.g.nom} intercepte-t-il ?`,
    variants: [
      { label: `${feather.g.nom} intercepte`, detail: `Il prend la place de ${feather.t?.nom ?? 'l\'allié'}, l'envoie à ${FEATHER_RANGE} cases ou moins et subit l'attaque (1 fois par tour)`, art: { icons: ['actions/run'], title: `${feather.g.nom} intercepte`, sub: 'Il subit l\'attaque · 1 fois par tour' } },
      { label: 'Il laisse passer', detail: `${feather.t?.nom ?? 'L\'allié'} subit l'attaque ; le Rempart reste disponible`, art: { icons: ['states/immobilisation'], title: 'Il laisse passer', sub: 'Le Rempart reste disponible' } },
    ],
    onPick: (variant) => dispatch({ type: 'FEATHER_ANSWER', intercept: variant === 0 }),
  } : sticky?.g ? {
    slot: { name: `${sticky.g.nom} · Pattes collantes`, iconUrl: skillIconUrl(sticky.g, stickyIndex), icon: '🪰' },
    hint: `${sticky.e?.nom ?? 'L\'ennemi'} s'éloigne : ${TEAM_LABEL[sticky.g.team]}, la suit-elle ?`,
    variants: [
      { label: `${sticky.g.nom} le suit`, detail: `Elle se pose gratuitement au contact de ${sticky.e?.nom ?? 'l\'ennemi'} (1 fois par tour)`, art: { icons: ['actions/run'], title: `${sticky.g.nom} le suit`, sub: 'Gratuit, au contact · 1 fois par tour' } },
      { label: 'Elle reste', detail: 'Elle ne bouge pas', art: { icons: ['states/immobilisation'], title: 'Elle reste', sub: 'Elle ne bouge pas' } },
    ],
    onPick: (variant) => dispatch({ type: 'STICKY_FOLLOW', follow: variant === 0 }),
  } : stanceIndex >= 0 ? {
    slot: slots.find((sl) => sl.index === stanceIndex),
    variants: skillDef(active, stanceIndex).variants,
    onPick: (variant) => dispatch({ type: 'CHOOSE_STANCE', variant }),
  // Dédoublement de Wyrn : son joueur dit lequel des deux est le vrai, avant toute autre action. Rien ne le montre ensuite.
  } : !active?.doubleChoice ? null : {
    slot: slots.find((sl) => sl.name === 'Dédoublement') ?? slots[0],
    hint: 'Lequel des deux est le vrai ? L\'adversaire détourne les yeux.',
    variants: [
      { label: 'Le vrai reste à sa place', detail: 'Le double est sur la nouvelle case', art: { icons: ['states/immobilisation'], title: 'Le vrai reste', sub: 'Le double est sur la nouvelle case' } },
      { label: 'Le vrai prend la nouvelle case', detail: 'Le double reste à l\'ancienne', art: { icons: ['actions/run'], title: 'Le vrai se déplace', sub: 'Le double reste à l\'ancienne case' } },
    ],
    onPick: (variant) => dispatch({ type: 'CHOOSE_REAL', swap: variant === 1 }),
  };
  // Compétence à variantes (Scarification de Skara…) : le choix se fait dans la barre d'action, comme une posture,
  // avec un bouton pour renoncer. Les totems gardent leur fenêtre (TotemPicker).
  const variantDef = variantPick !== null && active ? skillDef(active, variantPick) : null;
  // Variante sans cible ni zone (Fil rouge, Marchandage) : le choix lance la compétence, sans viser ensuite.
  const pickVariant = (v) => {
    const vd = skillDef(active, variantPick, v);
    if (vd?.target === 'self' && !vd.area && !vd.confirm) dispatch({ type: 'USE_SKILL', index: variantPick, variant: v });
    else setMode({ kind: 'skill', index: variantPick, variant: v });
    setVariantPick(null);
  };
  // Bulle d'air (Onu) : avec deux bulles en jeu, on désigne celle qui disparaît (ou les deux) avant de poser la
  // nouvelle. Survoler un choix met sa bulle en lumière sur le plateau.
  const myBubbles = bubblePick !== null && active ? bubblesOf(game, active) : [];
  const bubbleOptions = myBubbles.length >= 2 ? [
    ...myBubbles.map((b, i) => ({ label: `Bulle ${i + 1}`, detail: `${i ? 'La plus récente' : 'La plus ancienne'} : elle disparaît sans éclater.`, ids: [b.id] })),
    { label: 'Les deux', detail: 'Les deux bulles disparaissent sans éclater.', ids: myBubbles.map((b) => b.id) },
  ] : null;
  const bubbleChoice = bubbleOptions ? {
    slot: slots.find((sl) => sl.index === bubblePick) ?? { name: 'Bulle d\'air' },
    hint: 'Quelle bulle disparaît ?',
    variants: bubbleOptions,
    disabled: () => null,
    onHover: (i) => setBubbleFocus(i == null ? null : bubbleOptions[i].ids),
    onPick: (i) => { setMode({ kind: 'skill', index: bubblePick, drop: bubbleOptions[i].ids }); setBubblePick(null); setBubbleFocus(null); },
    onCancel: () => { setBubblePick(null); setBubbleFocus(null); },
  } : null;
  // Grande envergure (Kuntur) : une zone par bouton, de la couleur de sa zone sur le plateau. Survoler un bouton fait
  // ressortir sa zone ; le clic la valide et lance la compétence.
  const wingChoice = variantDef?.wingZones ? {
    slot: slots.find((sl) => sl.index === variantPick) ?? { name: variantDef.comp.nom },
    hint: variantDef.pickHint,
    variants: variantDef.variants.map((v, z) => ({ ...v, swatch: `rgb(${WING_RGB[z]})` })),
    // Au bord du plateau, une zone peut tomber tout entière dehors : elle ne se choisit pas.
    disabled: (v) => (wingZoneCells(game, active.x, active.y, v.wingZone).length ? null : 'Hors du plateau'),
    onHover: (z) => setWingFocus(z),
    onPick: (z) => { setVariantPick(null); setWingFocus(null); dispatch({ type: 'USE_SKILL', index: variantPick, variant: z }); },
    onCancel: () => { setVariantPick(null); setWingFocus(null); },
  } : null;
  // Courant marin (Nalga) : un sens par bouton, de la couleur de son courant sur le plateau. Survoler un bouton fait
  // ressortir son courant ; le clic (ou un clic sur le courant, au sol) lance la compétence.
  const pickCurrent = (z) => { const index = variantPick; setVariantPick(null); setWingFocus(null); dispatch({ type: 'USE_SKILL', index, variant: z, ...(currentStay.length ? { stay: currentStay } : {}) }); };
  const currentChoice = variantDef?.currentZones ? {
    slot: slots.find((sl) => sl.index === variantPick) ?? { name: variantDef.comp.nom },
    hint: variantDef.pickHint,
    variants: variantDef.variants.map((v, z) => ({ ...v, key: z, label: `Courant ${z + 1}`, detail: undefined, swatchOnly: true, swatch: `rgb(${WING_RGB[z]})` })),
    disabled: (v) => (currentCells(game, active, { ...variantDef, ...v }).length ? null : 'Hors du plateau'),
    onHover: (z) => setWingFocus(z),
    onPick: pickCurrent,
    onCancel: () => { setVariantPick(null); setWingFocus(null); },
  } : null;
  // (Le choix se fait sur des drapeaux, pas sur les objets : ceux-ci portent des gestionnaires qui jouent une action.)
  const hasVariantChoice = !!bubbleOptions || (!!variantDef && !variantDef.totems);
  const variantChoice = bubbleOptions ? bubbleChoice : variantDef?.wingZones ? wingChoice : variantDef?.currentZones ? currentChoice : (variantDef && !variantDef.totems ? {
    slot: slots.find((sl) => sl.index === variantPick) ?? { name: variantDef.comp.nom },
    hint: variantDef.pickHint ?? 'Choisissez l\'effet',
    variants: variantDef.variants,
    disabled: (v) => ((v.totem && totemStanding(game, active, v.totem)) || (v.crate && crateStanding(game, active, v.crate)) ? 'Déjà en jeu' : null),
    onPick: pickVariant,
    onCancel: () => setVariantPick(null),
  } : null);
  // Pillage (Korso) : une fois l'ennemi désigné, le butin se choisit dans la barre d'action. Chaque compétence éveillée
  // de la victime y figure ; celles qu'il ne peut pas voler ou lancer tout de suite sont grisées, avec la raison.
  const lootVictim = skill?.pillage && mode?.lootFrom ? getHero(game, mode.lootFrom) : null;
  const lootChoice = lootVictim ? {
    slot: slots.find((sl) => sl.index === mode.index) ?? { name: 'Pillage' },
    hint: `Que voler à ${lootVictim.nom} ?`,
    variants: lootChoices(game, active, lootVictim).map(({ index, why }) => {
      const def = skillDef(lootVictim, index);
      const view = why ? null : lootHero(game, active, { heroId: lootVictim.id, index });
      const block = why ?? (view ? skillBlocker(game, view.hero, view.index) : 'Impossible à voler.');
      return {
        index, label: def.comp.nom, detail: def.comp.description?.replaceAll('**', ''),
        // PE manquants : la carte le dit par son coût en rouge, sans phrase.
        why: block, noPe: !!block && block.startsWith('Plus assez de PE'),
        // Fiche de la compétence, à gauche de la barre au survol, comme pour les actions de Korso (avec ses dés à lui).
        tip: {
          category: skillCategory(def), iconUrl: skillIconUrl(lootVictim, index), name: def.comp.nom, cost: def.comp.pe,
          dice: view ? skillDice(view.hero, skillDef(view.hero, view.index)) : null, desc: def.comp.description, note: def.note, reason: block,
        },
        art: { skill: { url: skillIconUrl(lootVictim, index), category: skillCategory(def) }, title: def.comp.nom, sub: def.comp.pe },
      };
    }),
    disabled: (v) => v.why,
    onPick: (n) => {
      const loot = { heroId: lootVictim.id, index: lootChoice.variants[n].index }, view = lootHero(game, active, loot);
      if (!view) return;
      // Butin qui ne vise personne (soi, zone autour de soi) : lancé aussitôt ; sinon il reste à le viser.
      if (skillDef(view.hero, view.index).target === 'self') { dispatch({ type: 'USE_SKILL', index: mode.index, loot }); setMode(null); }
      else setMode({ kind: 'skill', index: mode.index, loot });
    },
    onCancel: () => setMode(null),
  } : null;
  // Fuite en cours (Poudre d'escampette de Marama) : la barre montre le dé et attend la case d'arrivée.
  const escapeChoice = !active?.escape ? null : {
    slot: slots.find((sl) => sl.index === active.escape.index),
    range: active.escape.range, max: active.escape.max, nom: active.nom, disengaged: active.escape.disengaged,
  };
  // Invocation de Félix choisie : sa propre barre d'action, avec son attaque et son déplacement (gratuits, une fois
  // par tour de jeu chacun). Cliquer une action ne montre plus que ses cibles ou ses cases sur le plateau.
  const minionSlots = minion ? (() => {
    const d = MINIONS[minion.minion], hit = minion.hitTdj === game.tdj, moved = minion.movedTdj === game.tdj;
    return [
      {
        id: 'minion-attack', act: 'attack', icon: '⚔️', name: MINION_ATTACK_NAME[minion.minion] ?? 'Corps à corps', cost: 'Gratuit', dice: minion.stats.ATT,
        // Icône propre à l'invocation (goule, Charnier) dès qu'elle existe ; sinon la griffe commune.
        category: ACTION_CATEGORY.melee, iconUrl: iconUrl(`necro/invocation-attaque-${minion.minion}`) ?? iconUrl('necro/invocation-attaque'),
        desc: `Attaque un ennemi à **${minion.stats.CAC} case${minion.stats.CAC > 1 ? 's' : ''}** ou moins, à **${minion.stats.ATT} dés**. Gratuite, une fois par tour de jeu.${minion.minion === 'revenant' ? ' Les revenants **frappent ensemble** : tous ceux qui ont la cible à portée l\'attaquent, les autres perdent leur attaque du tour.' : ''}${d.leash ? ` Il frappe aussi avec ${active.nom} quand celui-ci attaque au corps à corps un ennemi à sa portée.` : ''}`,
        used: hit, enabled: !hit && minionAllFoes.length > 0, selected: minionAct === 'attack',
        reason: hit ? `${minion.nom} a déjà frappé ce tour de jeu.` : minionAllFoes.length ? null : 'Aucun ennemi à sa portée.',
      },
      {
        id: 'minion-move', act: 'move', icon: '🏃', name: d.leash ? 'Se replacer' : 'Déplacement', cost: 'Gratuit',
        category: ACTION_CATEGORY.run, iconUrl: iconUrl('necro/invocation-deplacement'),
        desc: d.leash ? `Se replace sur une case libre à **${d.leash} cases** ou moins de ${active.nom}. Gratuit, une fois par tour de jeu.`
          : `Se déplace de **${minion.stats.MOUV} cases**. Gratuit, une fois par tour de jeu.`,
        used: moved, enabled: !moved && minionAllCells.length > 0, selected: minionAct === 'move',
        reason: moved ? `${minion.nom} a déjà bougé ce tour de jeu.` : minionAllCells.length ? null : 'Aucune case libre où aller.',
      },
    ];
  })() : null;
  const onMinionSlot = (s) => { if (s.enabled) setMinionAct((cur) => (cur === s.act ? null : s.act)); };
  const onSlot = (s, { confirmed = false } = {}) => {
    if (stanceChoice || escapeChoice) return;
    // Compétence éveillable : la barre demande deux clics (armer, confirmer) ; au clavier, on ouvre la fiche du héros.
    if (s.awaken) {
      if (confirmed) dispatch({ type: 'AWAKEN', heroId: active.id, index: s.index });
      else setSheetId(active.id);
      return;
    }
    if (!s.enabled) { if (s.reason) setError(s.reason); return; }
    setVariantPick(null);
    // Se déplacer : on quitte l'action en cours, les cases de déplacement reviennent.
    if (s.id === 'move') {
      if (!confirmMove()) { setMode(null); setError('Cliquez d\'abord une case en surbrillance, puis validez ici.'); }
      return;
    }
    if (s.id === 'run') {
      dispatch({ type: 'START_RUN' });
      setRunRolling(true);
      setTimeout(() => setRunRolling(false), window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 0 : DODGE_TIMING.verdict);
    }
    else if (s.id === 'disengage') dispatch({ type: 'DISENGAGE' });
    else if (s.index !== undefined) {
      if (mode?.kind === 'skill' && mode.index === s.index) { if (s.def.confirm && !mode.loot) dispatch({ type: 'USE_SKILL', index: s.index }); setMode(null); return; }
      // Bombardement en attente : le même bouton largue la bombe.
      if (s.bomb === 'ready') { setMode(null); dispatch({ type: 'DROP_BOMB' }); return; }
      // Bulle d'air (Onu) : deux bulles déjà en jeu, on choisit d'abord celle qui disparaît.
      if (s.def.bubble && bubblesOf(game, active).length >= s.def.bubble.max) { setBubblePick(s.index); setMode(null); return; }
      if (s.def.variants) {
        // Courant marin : avant le sens, on demande qui embarque (s'il y a des Nalga alliés dans la zone).
        if (s.def.currentZones) { setCurrentStay([]); setCurrentAsk(currentRiders(game, active, s.def).length > 1); }
        setVariantPick(s.index); setMode(null); return;
      }
      // Compétence à confirmer (Ricochet) : le premier clic montre la zone, le second (ou Entrée) lance.
      if (s.def.target === 'self' && s.def.confirm) setMode({ kind: 'skill', index: s.index });
      else if (s.def.target === 'self') dispatch({ type: 'USE_SKILL', index: s.index });
      // (Sort d'étoile, même avec une seule étoile à portée : il se lance en deux temps, le bouton montre la zone de
      // chaque étoile, puis on désigne l'étoile.)
      else setMode({ kind: 'skill', index: s.index });
    } else if (s.id === 'lens') setMode((m) => (m?.kind === 'ranged' && m.lens ? null : { kind: 'ranged', lens: true }));
    else setMode((m) => (m?.kind === s.id && !m.lens ? null : { kind: s.id }));
  };

  // Fenêtre de début de tour : à sa fermeture, le chrono d'activation repart de zéro.
  // Arène à deux niveaux : si le tour change de niveau, l'annonce suit, et le plateau bascule quand elle se ferme.
  const closeRoundModal = useCallback(() => {
    setRoundModal(null);
    deferredDue.current = true;
    const next = levelOf(game.map, game.tdj);
    if (next !== boardLevel) setLevelModal(next);
    const floor = game.map.lift?.floor;
    if (floor != null && floor !== shownFloor.current) { setLiftModal({ floor, from: shownFloor.current }); shownFloor.current = floor; }
    // Clairière des saisons : la saison du tour et son effet sont annoncés.
    const season = seasonOf(game);
    if (season) setSeasonModal(season.id);
    // Kosmo en jeu : la lune du tour et son effet sont annoncés.
    const moon = moonOf(game);
    if (moon) setMoonModal(moon.id);
    // Arène du bison : la Charge du Bison-Esprit est annoncée ; elle part quand l'annonce se ferme.
    if (game.bisonPending || game.herdPending) setBisonModal(true);
    // Nécropole : l'Étreinte des Trépassés est annoncée ; les mains sortent quand l'annonce se ferme.
    if (game.handsPending) setHandsModal(true);
    if (game.hivePending) setHiveModal(game.hivePending);
    // Lac givré : la Tempête des glaces est annoncée ; les pics tombent quand l'annonce se ferme.
    if (game.stormPending) setStormModal(true);
    // Sanctuaire des augures : le présage est annoncé ; il frappe quand l'annonce se ferme.
    if (game.augurePending) setAugureModal(true);
    setDeadline(Date.now() + TURN_SECONDS * 1000);
  }, [game, boardLevel]);
  // Effets du début de tour (coraux qui éclatent, malus de fin de tour…) : ils ne partent qu'une fois toutes les
  // annonces d'entre-tours fermées (nouveau tour, niveau, monte-charge, saison, bison, mains, tempête, présage),
  // sinon l'annonce de l'arène les masque.
  useEffect(() => {
    if (!deferredDue.current || roundModal || levelModal != null || liftModal || seasonModal || moonModal || bisonModal || handsModal || hiveModal || stormModal || stormAnim || augureModal) return;
    deferredDue.current = false;
    playDeferred();
  }, [roundModal, levelModal, liftModal, seasonModal, moonModal, bisonModal, handsModal, hiveModal, stormModal, stormAnim, augureModal, playDeferred]);
  const closeStormModal = useCallback(() => {
    setStormModal(false);
    dispatch({ type: 'ICE_STORM' });
    // La chute se joue seule sur le plateau : rien d'autre ne s'ouvre avant qu'elle ait fini.
    setStormAnim(true);
    clearTimeout(stormTimer.current);
    stormTimer.current = setTimeout(() => { setStormAnim(false); setDeadline(Date.now() + TURN_SECONDS * 1000); }, STORM_MS + 350);
    setDeadline(Date.now() + TURN_SECONDS * 1000);
  }, [dispatch]);
  useEffect(() => () => clearTimeout(stormTimer.current), []);
  const closeHandsModal = useCallback(() => {
    setHandsModal(false);
    dispatch({ type: 'HANDS_RISE' });
    setDeadline(Date.now() + TURN_SECONDS * 1000);
  }, [dispatch]);
  const closeHiveModal = useCallback(() => {
    setHiveModal(null);
    dispatch({ type: 'HIVE_WAKE' });
    setDeadline(Date.now() + TURN_SECONDS * 1000);
  }, [dispatch]);
  const closeAugureModal = useCallback(() => {
    setAugureModal(false);
    dispatch({ type: 'AUGURE_OMEN' });
    setDeadline(Date.now() + TURN_SECONDS * 1000);
  }, [dispatch]);
  const closeBisonModal = useCallback(() => {
    setBisonModal(false);
    dispatch({ type: herdArena ? 'HERD_RUN' : 'BISON_CHARGE' });
    setDeadline(Date.now() + TURN_SECONDS * 1000);
  }, [dispatch, herdArena]);
  const closeMoonModal = useCallback(() => {
    setMoonModal(null);
    setDeadline(Date.now() + TURN_SECONDS * 1000);
  }, []);
  const closeSeasonModal = useCallback(() => {
    setSeasonModal(null);
    setDeadline(Date.now() + TURN_SECONDS * 1000);
  }, []);
  const closeLiftModal = useCallback(() => {
    setLiftModal(null);
    setDeadline(Date.now() + TURN_SECONDS * 1000);
  }, []);
  const closeLevelModal = useCallback(() => {
    if (levelModal != null) setBoardLevel(levelModal);
    setLevelModal(null);
    // Marécage : la vague (ou le souffle) balaie le plateau quand l'annonce se ferme.
    if (game.tidePending) dispatch({ type: 'TIDE' });
    setDeadline(Date.now() + TURN_SECONDS * 1000);
  }, [levelModal, game.tidePending, dispatch]);

  // Démo : les fenêtres se ferment seules, après le temps de les voir.
  useEffect(() => {
    // Pendant la chute des caisses (ou des pics), la fenêtre suivante n'est pas encore affichée : on ne la ferme pas.
    if (!ai?.demo || stormAnim) return undefined;
    // Dans l'ordre où elles s'affichent : les annonces de l'arène d'abord (saison, tempête, étage…), la lune ensuite.
    const close = roundModal ? closeRoundModal : seasonModal ? closeSeasonModal : stormModal ? closeStormModal : handsModal ? closeHandsModal : hiveModal ? closeHiveModal
      : bisonModal ? closeBisonModal : augureModal ? closeAugureModal : levelModal != null ? closeLevelModal : moonModal ? closeMoonModal
        : bannerModal ? () => setBannerModal(null) : awakened.length ? () => setAwakened((q) => q.slice(1)) : null;
    if (!close) return undefined;
    const t = setTimeout(close, 1400);
    return () => clearTimeout(t);
  }, [ai, stormAnim, roundModal, stormModal, handsModal, hiveModal, closeHiveModal, bisonModal, augureModal, seasonModal, moonModal, levelModal, bannerModal, awakened, closeRoundModal,
    closeStormModal, closeHandsModal, closeBisonModal, closeAugureModal, closeSeasonModal, closeMoonModal, closeLevelModal]);

  const closeJournal = useCallback(() => setJournalOpen(false), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeMapInfo = useCallback(() => setMapInfoOpen(false), []);
  const closeAwakened = useCallback(() => setAwakened((q) => q.slice(1)), []);

  // Maj maintenue : vue dégagée temporaire (relâchée, ou fenêtre quittée → vue normale).
  useEffect(() => {
    const down = (e) => { if (e.key === 'Shift') setXrayHold(true); };
    const up = (e) => { if (e.key === 'Shift') setXrayHold(false); };
    const reset = () => setXrayHold(false);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', reset);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', reset);
    };
  }, []);

  // --- Chrono par activation (optionnel) ------------------------------------
  // Le délai est fixé dans dispatch (changement d'activation) ou à l'activation du chrono.
  const onExpire = useRef(null);
  // Placement : le joueur (pas l'IA) a PLACE_SECONDS pour chaque héros ; le chrono repart à chaque héros posé.
  const humanPlacing = timerOn && game.phase === 'PLACEMENT' && !away(game.currentPlayer);
  useEffect(() => {
    // Temps écoulé : l'activation se termine (on active d'office un héros si besoin). Au placement, l'IA pose le héros.
    onExpire.current = () => {
      if (game.phase === 'PLACEMENT') {
        const acts = aiStep(game, game.currentPlayer, 'normal');
        if (acts) dispatch(...acts);
      } else if (active) dispatch({ type: 'END_ACTIVATION' });
      else {
        const h = activatable(game)[0];
        if (h) dispatch({ type: 'ACTIVATE', heroId: h.id }, { type: 'END_ACTIVATION' });
      }
    };
  });
  const betweenTurns = insectiDraw || !!roundModal || stormAnim || levelModal != null || !!liftModal || !!seasonModal || !!moonModal || bisonModal || handsModal || !!hiveModal || stormModal || augureModal;
  useEffect(() => {
    if (!timerOn || !(game.phase === 'BATTLE' || humanPlacing) || !deadline) return undefined;
    // Annonce d'entre-tours ouverte (nouveau tour et ses statistiques, niveau, saison, bison…) : le chrono du tour ne
    // tourne pas ; il repart entier à la fermeture. La fenêtre du tour a son propre décompte (RoundModal).
    if (betweenTurns) return undefined;
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= deadline) { clearInterval(id); onExpire.current?.(); }
    }, 250);
    return () => clearInterval(id);
  }, [timerOn, game.phase, humanPlacing, deadline, betweenTurns]);
  const remaining = Math.max(0, Math.ceil(((deadline ?? now) - now) / 1000));

  // Les 5 dernières secondes d'un joueur humain : un tic par seconde (pas pendant les tours de l'IA).
  const timerTeam = active?.team ?? game.currentPlayer;
  const humanClock = (timerOn && game.phase === 'BATTLE' && !away(timerTeam)) || humanPlacing;
  const lastTick = useRef(null);
  useEffect(() => {
    if (!humanClock || remaining > 5 || remaining < 1 || lastTick.current === `${deadline}-${remaining}`) return;
    lastTick.current = `${deadline}-${remaining}`;
    playTick(remaining === 1);
  }, [humanClock, remaining, deadline]);

  // Sous 10 s, le chrono passe au rouge et bat (pulsation, halo, chiffre qui grossit) ; sous 5 s, il bat plus vite.
  const timer = (timerOn && game.phase === 'BATTLE') || humanPlacing ? (
    <div key={remaining <= 10 ? `t${remaining}` : 'timer'}
      className={`turn-timer ${remaining <= 10 ? 'low' : ''} ${remaining <= 5 ? 'urgent' : ''}`}
      style={{ '--p': `${(remaining / (game.phase === 'PLACEMENT' ? PLACE_SECONDS : TURN_SECONDS)) * 100}%` }} role="timer" aria-label={`${remaining} secondes`}>
      <span>{remaining}</span>
    </div>
  ) : null;

  /** Le joueur termine son activation (bouton ou Espace) : un souffle le confirme. Pas au chrono écoulé. */
  const endActivation = () => {
    // Posture à choisir ou fuite à terminer d'abord : Espace ne fait pas passer le tour par mégarde.
    if (stanceChoice || escapeChoice) return;
    playSfx('fin-activation'); dispatch({ type: 'END_ACTIVATION' });
  };

  // --- Clavier : 1-9 sorts, Échap annule, Espace fin d'activation, R tourne le plateau -----------
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea') || sheetId || roundModal || levelModal != null || seasonModal || moonModal || bisonModal || augureModal || handsModal || hiveModal || stormModal || journalOpen || rulesOpen || legalOpen || creditsOpen || awakened.length) return;
      // L : le Livre des règles.
      if (e.key === 'l' || e.key === 'L') { setRulesOpen(true); return; }
      if (e.key === 'Escape') { setMode(null); setMoveLock(null); setVariantPick(null); setPeekId(null); setMinionId(null); setMinionAct(null); }
      // Invocation choisie : 1 et 2 sont son attaque et son déplacement, pas les compétences de Félix.
      if (minionSlots && /^[1-9]$/.test(e.key)) { const sl = minionSlots[Number(e.key) - 1]; if (sl) onMinionSlot(sl); return; }
      // Sprits : F feu, A air (avant R, la rotation du plateau, qui reste possible).
      // Sprit gardien des Nécro : P pierre, B boue.
      const spritKey = { f: 'feu', a: 'air', p: 'pierre', b: 'boue' }[e.key.toLowerCase()];
      if (skill?.sprits && (skill.spritKinds ?? ['feu', 'air']).includes(spritKey)) { setSpritKind(spritKey); return; }
      // Déplacement retenu : Entrée le valide.
      if (e.key === 'Enter' && !mode && highlights.moveLocked) { confirmMove(); return; }
      // Fosse : Entrée creuse les cases déjà choisies (moins de 3).
      if (e.key === 'Enter' && skill?.confirm) { castSkill({}); setMode(null); return; }
      if (e.key === 'Enter' && skill?.pits && mode.pits?.length) { castSkill({ cells: mode.pits }); return; }
      // Plusieurs cibles : Entrée lance la compétence sur celles déjà choisies.
      if (e.key === 'Enter' && skill?.multi && mode.picks?.length) { castSkill({ targetIds: mode.picks }); return; }
      if (e.key === 'r' || e.key === 'R') turnBoard(e.shiftKey);
      if (e.code === 'Space' && game.phase === 'BATTLE' && active) {
        e.preventDefault();
        endActivation();
      }
      const n = Number(e.key);
      // Posture à choisir : les touches 1, 2, 3 prennent l'option correspondante.
      if (stanceChoice) { if (n >= 1 && n <= stanceChoice.variants.length) stanceChoice.onPick(n - 1); return; }
      if (escapeChoice) return;
      // Variante à choisir dans la barre : mêmes touches.
      if (variantChoice) { if (n >= 1 && n <= variantChoice.variants.length && !variantChoice.disabled(variantChoice.variants[n - 1])) variantChoice.onPick(n - 1); return; }
      if (lootChoice) { if (n >= 1 && n <= lootChoice.variants.length && !lootChoice.variants[n - 1].why) lootChoice.onPick(n - 1); return; }
      // Touches 1 à 9 : les actions de la barre, dans l'ordre affiché (les passifs n'ont pas de touche).
      const keyed = slots.filter((sl) => !sl.passive);
      if (n >= 1 && n <= 9 && keyed[n - 1]) onSlot(keyed[n - 1]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Héros mis en avant dans les panneaux d'équipe : survolé sur la carte, sinon dans la frise.
  const focusId = hovered?.id ?? inspectId;
  const previewKind = attackKindOn(hovered);
  const preview = previewKind ? attackPreview(game, hovered.id, previewKind) : null;

  // Panneau de pose des Sprits ouvert : il tient lieu d'indication.
  const spritsOpen = !!skill?.sprits && game.phase === 'BATTLE';
  const hint = (() => {
    if (game.phase === 'PLACEMENT') return toPlace && `${TEAM_LABEL[game.currentPlayer]} place ${toPlace.nom}`;
    if (game.phase !== 'BATTLE' || !active) return null;
    if (featherPick) return `Rempart de plumes : cliquez la case libre où ${featherPick.g.nom} envoie ${featherPick.t?.nom ?? 'son allié'} (${FEATHER_RANGE} cases ou moins)`;
    if (active.escape) return `${active.competences[active.escape.index].nom} : cliquez la case libre où ${active.nom} se téléporte (${active.escape.range} case(s) ou moins)`;
    // Déplacement retenu : le même panneau, avec « Valider · Entrée » et « Annuler · Échap ».
    if (!mode && highlights.moveLocked) {
      return { name: 'Se déplacer', iconUrl: slots.find((sl) => sl.id === 'move')?.iconUrl, confirmLabel: 'Valider', onConfirm: confirmMove };
    }
    // Ciblage en cours : panneau avec l'icône, le nom, le coût et le bouton « Annuler · Échap » (TargetPanel).
    if (skill) {
      if (skill.sprits) return null; // panneau de pose des Sprits (SpritPanel)
      // Ce qu'il faut cliquer sur le plateau, dit en clair ; rien à portée : on le dit aussi, en rouge.
      const heroAim = !['cell', 'freeCell', 'self'].includes(skill.target);
      const noTarget = !skill.confirm && (heroAim ? skillHeroTargets.length === 0 && !mode.targetId : skillCellTargets.length === 0);
      const who = { enemy: 'un ennemi', ally: 'un allié', allyOrSelf: 'un allié ou lui-même', other: 'un autre héros' }[skill.target] ?? 'un héros';
      const prompt = skill.confirm ? 'Validez pour lancer'
        : skill.suck ? (noTarget ? 'Aucune bulle en jeu' : 'Cliquez une de vos bulles : les flèches montrent où finit chaque ennemi (vert : pris dans la bulle)')
        : skill.moveTarget && mode.targetId ? 'Cliquez la case dorée où l\'envoyer'
        : skill.drainTo && mode.targetId ? 'Cliquez l\'allié qui reçoit les PV'
        : skill.allyStrike && mode.targetId ? 'Cliquez l\'allié qui frappe'
        : noTarget ? (heroAim ? `Aucune cible à portée (${who})` : 'Aucune case à portée')
        : skill.multi ? `Cliquez jusqu'à ${skill.multi} cibles en surbrillance, puis validez`
        : skill.pits ? 'Cliquez les cases en surbrillance, puis validez'
        : heroAim ? `Cliquez ${who} en surbrillance`
        : skill.target === 'freeCell' ? 'Cliquez une case libre en surbrillance' : 'Cliquez une case en surbrillance';
      const at = (count = null, extra = null) => ({ name: mode.loot ? `Pillage · ${skill.comp.nom}` : skill.comp.nom, cost: skill.pillage ? null : skill.comp.pe, iconUrl: modeIconUrl(mode), count, extra, prompt, none: noTarget });
      if (skill.confirm) return { ...at(), onConfirm: () => { castSkill({}); setMode(null); } };
      if (skill.pits) return at(`${mode.pits?.length ?? 0}/${skill.pits}`, mode.pits?.length ? 'Entrée' : null);
      if (skill.multi) {
        // Les cibles choisies, visage et numéro, à la place du compteur ; un clic sur un visage la retire.
        const picks = (mode.picks ?? []).map((id) => getHero(game, id)).filter(Boolean);
        return {
          ...at(),
          targets: { max: skill.multi, heroes: picks.map((t) => ({ hero: t, side: t.team === active.team ? 'ally' : 'foe' })),
            onRemove: (id) => setMode((m) => ({ ...m, picks: (m.picks ?? []).filter((x) => x !== id) })) },
          onConfirm: picks.length ? () => castSkill({ targetIds: mode.picks }) : null,
        };
      }
      if (skill.drainTo) {
        // Drain mécanique : l'ennemi drainé puis l'allié soigné, en médaillons rouge et vert. Un clic sur l'ennemi
        // revient au choix de l'ennemi ; le clic sur l'allié lance la compétence.
        const foe = mode.targetId && getHero(game, mode.targetId);
        return {
          ...at(),
          targets: { max: 2, heroes: foe ? [{ hero: foe, side: 'foe' }] : [],
            onRemove: () => setMode((m) => ({ ...m, targetId: null })) },
        };
      }
      return at();
    }
    if (mode?.kind === 'melee' || mode?.kind === 'ranged' || mode?.kind === 'heal') {
      const sl = slots.find((x) => x.id === mode.kind);
      return { name: sl?.name ?? 'Action', cost: sl?.cost, iconUrl: sl?.iconUrl, glyph: sl?.icon };
    }
    if (active.moved && active.bonusMove > 0) return `Repli gratuit : ${active.bonusMove} case(s) disponibles`;
    return null;
  })();

  // Outils, en icônes, en haut à droite : chrono, vue dégagée, portées, vue opposée, zoom, son, journal, et la roue
  // dentée du menu de jeu (tous ces réglages expliqués, les volumes, quitter la partie).
  // Le chrono s'active en cours de partie (entre amis), mais ne se coupe plus : la partie reste rythmée.
  const timerLocked = timerOn;
  const timerHint = ai ? `${TURN_SECONDS} s, +${ACTION_BONUS_SECONDS} s par action · toujours actif contre l'IA` : timerOn ? `${TURN_SECONDS} s, +${ACTION_BONUS_SECONDS} s par action · actif jusqu'à la fin` : `${TURN_SECONDS} s, +${ACTION_BONUS_SECONDS} s par action · ne se coupe plus une fois lancé`;
  const toggleTimer = () => {
    if (timerLocked) return;
    setDeadline(Date.now() + TURN_SECONDS * 1000);
    setNow(Date.now());
    setTimerOn(true);
  };
  // Tant que les héros ne sont pas tous placés, seule la roue dentée (menu de jeu, pour quitter la partie) est là.
  const preparing = PREPARATION_PHASES.includes(game.phase);
  // Clic sur un héros (frise ou colonne d'équipe) : l'activer s'il peut jouer ; sinon montrer sa barre d'action en
  // aperçu, grisée ; au placement, le choisir pour le poser.
  const pickHero = (h) => {
    if (game.phase === 'BATTLE' && activatable(game).some((x) => x.id === h.id)) { setPeekId(null); dispatch({ type: 'ACTIVATE', heroId: h.id }); }
    else if (game.phase === 'BATTLE') setPeekId((id) => (id === h.id ? null : h.id));
    else if (game.phase === 'PLACEMENT' && h.team === game.currentPlayer && !h.placed) setPlacingId(h.id);
  };
  const zoomBy = (f) => setZoom((z) => clampZoom(Math.round(z * f * 10) / 10));
  const hudTools = (
    <div className="hud-tools">
      {!preparing && <>
        {/* Vue du plateau : tourner, zoom (− / 100 % / +), tourner, dans une même capsule. */}
        <span className="tool-group view-cap" role="group" aria-label="Vue du plateau">
          <button type="button" className="vc-btn round" onClick={() => turnBoard(true)}
            aria-label="Tourner la vue vers la gauche" title={`${VIEW_NAMES[boardTurn / 90]} : tourner la vue d'un quart de tour vers la gauche (Maj+R)`}>
            <ToolIcon name="turnRight" /></button>
          <span className="vc-zoom">
            <button type="button" className="vc-btn" onClick={() => zoomBy(1 / 1.1)} disabled={zoom <= ZOOM_MIN} aria-label="Dézoomer"><ToolIcon name="minus" size={14} /></button>
            <button type="button" className={`vc-pct ${Math.abs(zoom - 1) < 0.01 ? '' : 'off'}`} onClick={() => setZoom(1)}
              aria-label={`Zoom ${Math.round(zoom * 100)} %, revenir à 100 %`} title="Revenir à 100 % · molette : zoom · glisser : déplacer la vue">
              {Math.round(zoom * 100)}<small>%</small></button>
            <button type="button" className="vc-btn" onClick={() => zoomBy(1.1)} disabled={zoom >= ZOOM_MAX} aria-label="Zoomer"><ToolIcon name="plus" size={14} /></button>
          </span>
          <button type="button" className="vc-btn round" onClick={() => turnBoard()}
            aria-label="Tourner la vue vers la droite" title={`${VIEW_NAMES[boardTurn / 90]} : tourner la vue d'un quart de tour vers la droite (R)`}>
            <ToolIcon name="turnLeft" /></button>
        </span>
        <QuickTools open={toolsOpen} onOpen={setToolsOpen} items={[
          { id: 'chrono', icon: <GameIcon name="ui/chrono" size={18} fallback="⏱" />, label: 'Chrono', hint: timerHint, on: timerOn, locked: timerLocked, onClick: toggleTimer },
          { id: 'xray', icon: <ToolIcon name="xray" />, label: 'Vue dégagée', hint: 'ou maintenir Maj', on: xrayOn, onClick: () => setXrayOn((v) => !v) },
          { id: 'ranges', icon: <ToolIcon name="ranges" />, label: 'Portées', hint: 'depuis la case survolée', on: rangesOn, onClick: () => setRangesOn((v) => !v) },
          { id: 'sound', icon: <ToolIcon name={soundOff ? 'mute' : 'sound'} />, label: 'Son', hint: 'tout couper ou remettre', on: !soundOff, onClick: toggleSound },
          { id: 'journal', icon: <ToolIcon name="journal" />, label: 'Journal', hint: 'la partie et ses jets de dés', action: 'Ouvrir', onClick: () => { setToolsOpen(false); setJournalOpen(true); } },
        ]} />
      </>}
      <button type="button" className={`tool ico ${menuOpen ? 'on' : ''}`} onClick={() => setMenuOpen(true)}
        aria-label="Menu du jeu" title="Menu du jeu : tous les réglages, le son, quitter la partie">
        <ToolIcon name="settings" /></button>
    </div>
  );

  return (
    <div className={`arena arena-${game.map.id} ${mobile ? 'm-app' : ''} turn-${game.currentPlayer ?? 'A'} ${awakenHold ? 'awaken-hold' : ''}`} data-view={boardTurn} style={{ '--arena-bg': arenaBackdrop(game.map, game.tdj) }}>
      <div className={`arena-board ${turning ? 'turning' : ''}`}>
        <ZoneTip game={game} cell={hover} viewer={myTeam ?? game.currentPlayer} />
        <IsoBoard
          map={game.map} heroes={boardHeroes} activeHeroId={game.activeHeroId} moverId={options?.moveBody ? body?.id : null} portalPicks={mode ? [] : portals} closedPortals={game.portalsUsed ?? []}
          // Contre l'IA, l'écran est celui du joueur : ce que l'IA cache (vrai corps de Wyrn…) reste caché, même à son tour.
          revealTeam={myTeam ?? game.phase === 'BATTLE' ? game.currentPlayer : null}
          highlights={highlights} hover={hover} zoom={zoom} auraFocus={auraFocus}
          anims={fx.anims} floaters={fx.floaters} flashes={fx.flashes} heroFx={fx.heroFx}
          onHover={onHover} onCellClick={onCellClick} onZoom={setZoom} sidePanels xray={xrayOn || xrayHold}
          view={boardTurn}
          // Arène à deux niveaux (Nalga) : le niveau bascule à la fermeture de son annonce.
          level={boardLevel}
          augure={game.augure ? { ...game.augure, ready: pickOpen ? [] : pylonsHere.map((p) => `${p.x},${p.y}`), lit: pickOpen ? [] : pylonsLit, split: !!pickOpen } : null}
          dunesReady={duneOpen ? [] : dunesHere.map((d) => `${d.x},${d.y}`)}
          cratesReady={crateOpen ? [] : cratesHere.map((d) => `${d.x},${d.y}`)}
          crateMarks={game.crateTargets?.cells ?? NO_ZONES}
          // Tant que la fenêtre « Tour de jeu n » est affichée, les orbes du tour attendent : elles jaillissent à sa fermeture.
          honey={game.honey ?? null}
          orbField={{ cells: game.map.orbCells ?? [], orbs: roundModal ? [] : game.groundOrbs ?? [], tdj: game.tdj, pickable: mode ? [] : pickups }}
          banners={banners}
        />
      </div>
      {/* Arène à deux niveaux : au niveau -1, le dessous du marais pend en haut de l'écran. */}
      {ceilingUrl(game.map.id) && (
        <img className={`arena-ceiling ${boardLevel ? 'on' : ''}`} src={ceilingUrl(game.map.id)} alt="" aria-hidden="true" draggable={false} />
      )}

      {/* Bord de l'écran du joueur dont c'est le tour : barre lumineuse animée à sa couleur. */}
      {['A', 'B'].map((t) => (
        <div key={t} aria-hidden="true"
          className={`turn-edge ${t === 'A' ? 'left' : 'right'} team-${t} ${game.currentPlayer === t && ['PLACEMENT', 'BATTLE', 'CLEANUP'].includes(game.phase) ? 'on' : ''}`} />
      ))}

      <div className="hud-top">
        {/* Le lieu, et sur la Clairière la saison du tour : un clic ouvre la fiche de l'arène. */}
        {/* Sanctuaire des augures : le présage à disputer dans le badge de l'arène, le rouleau sous la frise des héros. */}
        <div className="hud-map">
          <MapBadge map={game.map} tdj={game.tdj} onOpen={() => setMapInfoOpen(true)}>
            {game.augure?.awake && game.phase !== 'END' && <AugureBadge augure={game.augure} tdj={game.tdj} />}
          </MapBadge>
        </div>
        <Timeline game={seen} onInspect={setInspectId}
          onPick={pickHero}
          below={game.augure?.awake && game.phase !== 'END' ? <AugureScroll augure={game.augure} tdj={game.tdj} onOpen={() => setMapInfoOpen(true)} /> : null} />
        {hudTools}
        {(xrayOn || xrayHold) && !preparing && <BlockLegend map={game.map} banners={Object.values(game.banners ?? {})} />}
      </div>

      {/* Tant que les héros ne sont pas tous placés, ni colonnes d'équipe ni journal : le plateau prend toute la place. */}
      {!PREPARATION_PHASES.includes(game.phase) && !mobile && <>
        <TeamPanel game={seen} team="A" side="left" hoveredId={focusId} onOpen={setSheetId} onPick={pickHero} onOrbs={() => setOrbShop('A')} onAura={setAuraFocus} onCrate={setCrateFocus} minionId={minion?.id} onMinion={pickMinion} />
        <TeamPanel game={seen} team="B" side="right" hoveredId={focusId} onOpen={setSheetId} onPick={pickHero} onOrbs={() => setOrbShop('B')} onAura={setAuraFocus} onCrate={setCrateFocus} minionId={minion?.id} onMinion={pickMinion} />
      </>}
      {/* Vue mobile : deux pastilles sous la frise ; l'équipe choisie s'ouvre en pleine page. */}
      {!PREPARATION_PHASES.includes(game.phase) && mobile && (
        <div className="m-teams">
          <TeamChip game={seen} team="A" onOpen={() => setTeamPage('A')} />
          <TeamChip game={seen} team="B" onOpen={() => setTeamPage('B')} />
        </div>
      )}
      {mobile && teamPage && !PREPARATION_PHASES.includes(game.phase) && (
        <MobilePage title={TEAM_LABEL[teamPage]} onClose={() => setTeamPage(null)}>
          {teamPage === 'A'
            ? <TeamPanel game={seen} team="A" side="left" hoveredId={focusId} onOpen={(id) => { setTeamPage(null); setSheetId(id); }} onPick={pickHero} onOrbs={() => { setTeamPage(null); setOrbShop('A'); }} onAura={setAuraFocus} onCrate={setCrateFocus} minionId={minion?.id} onMinion={pickMinion} />
            : <TeamPanel game={seen} team="B" side="right" hoveredId={focusId} onOpen={(id) => { setTeamPage(null); setSheetId(id); }} onPick={pickHero} onOrbs={() => { setTeamPage(null); setOrbShop('B'); }} onAura={setAuraFocus} onCrate={setCrateFocus} minionId={minion?.id} onMinion={pickMinion} />}
        </MobilePage>
      )}
      <AttackPreview preview={preview} target={hiddenCat(hovered, myTeam) ? catView(hovered) : hovered} />

      {/* Résultats de combat toujours en haut : la frise des héros s'efface le temps de les lire (gameui.css). */}
      <DicePanel game={seenNow} dock="top" />
      {spritsOpen ? (
        <SpritPanel name={skill.comp.nom} cost={skill.comp.pe} iconUrl={modeIconUrl(mode)}
          total={skill.sprits} kinds={skill.spritKinds} placed={mode.sprits ?? []} kind={mode.spritKind ?? skill.spritKinds?.[0] ?? 'feu'} onKind={setSpritKind}
          onRemove={(sp) => setMode((m) => ({ ...m, sprits: (m.sprits ?? []).filter((p) => !sameCell(p, sp)) }))}
          onCancel={() => setMode(null)} />
      ) : null}
      <div className="hud-bottom">
        {/* Alerte (action refusée) : au-dessus de l'indication ou de la légende des portées, jamais par-dessus. */}
        {error && <div className="hud-toast">{error}</div>}
        {/* Indication du moment (ou légende des portées) : posée juste au-dessus de la barre, quelle que soit sa hauteur. */}
        {spritsOpen ? null : hint?.name ? <TargetPanel {...hint} onCancel={() => { setMode(null); setMoveLock(null); }} />
          : hint ? <div className="hud-hint">{hint}</div> : highlights.rings?.length > 0 && (
          <div className="hud-hint range-legend">
            <span>{highlights.ringFrom ? 'Portées depuis cette case' : 'Portées'} :</span>
            {highlights.rings.map((r) => (
              <span key={r.radius} className="rl-item" style={{ '--rl': r.color }}>
                <i aria-hidden />{r.labels.join(' · ')} <b>{r.radius}</b>
              </span>
            ))}
          </div>
        )}
        <ActionBar
          // Tour adverse d'un chat gris : son portrait gris, sans nom ni compétences.
          game={game} hero={minionSlots ? minion : peekOptions ? peekHero : game.phase === 'BATTLE' ? (hiddenCat(active, myTeam) ? catView(active) : active) : null}
          options={minionSlots ? {} : peekOptions ?? (hiddenCat(active, myTeam) ? {} : options)} slots={minionSlots ?? (peekOptions ? peekSlots : hiddenCat(active, myTeam) ? [] : slots)}
          peek={minionSlots ? { live: true, back: active.nom, note: 'Invocation · Échap', onClose: () => setMinionId(null) }
            : peekOptions ? { activated: peekHero.activated, back: active?.nom, onClose: () => setPeekId(null) } : null}
          onSlot={minionSlots ? onMinionSlot : peekOptions ? () => {} : onSlot} timer={timer}
          // Tour de l'IA : pas de bouton « Fin d'activation ».
          onEnd={away(game.currentPlayer) ? null : endActivation}
          stance={peekOptions || minionSlots ? null : stanceChoice} variant={peekOptions || minionSlots ? null : hasVariantChoice ? variantChoice : lootChoice} escape={peekOptions || minionSlots ? null : escapeChoice}
          onPreview={(s) => setPreviewSlot(s && active ? { ...s, heroId: active.id } : null)}
          placement={game.phase === 'PLACEMENT' ? {
            heroes: teamHeroes(game, game.currentPlayer), selectedId: toPlace?.id, onSelect: setPlacingId,
          } : null}
        />
      </div>

      {insectiDraw && <InsectiDrawModal game={game} auto={ai?.team === 'both'} onClose={() => setInsectiSeen(true)} />}
      {(game.phase !== 'END' || endShown) && <PhaseOverlay game={game} dispatch={dispatch} onExit={onExit} feats={newFeats} aiTeam={ai?.team ?? (net ? (net.team === 'A' ? 'B' : 'A') : null)} online={!!net} solo={!!guide} />}
      <LeaveGuard onLeave={onExit} />
      {currentAsk && variantDef?.currentZones && active && (
        <div className="modal-back" role="presentation">
          <div className="modal-box current-ask" role="dialog" aria-modal="true" aria-label="Courant marin : qui emmener ?">
            <h2>Courant marin</h2>
            <p>{active.nom} part avec le courant. Qui emmène-t-il ?</p>
            <ul>
              {currentRiders(game, active, variantDef).filter((o) => o.id !== active.id).map((o) => {
                const goes = !currentStay.includes(o.id);
                return (
                  <li key={o.id}>
                    <Portrait hero={o} size={48} />
                    <b>{o.nom}</b>
                    <span className="ca-choice" role="group" aria-label={`Emmener ${o.nom}`}>
                      <button type="button" className={goes ? 'on' : ''} aria-pressed={goes} onClick={() => setCurrentStay((l) => l.filter((id) => id !== o.id))}>Oui</button>
                      <button type="button" className={goes ? '' : 'on no'} aria-pressed={!goes} onClick={() => setCurrentStay((l) => (l.includes(o.id) ? l : [...l, o.id]))}>Non</button>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="ca-actions">
              <button type="button" className="btn" onClick={() => { setCurrentAsk(false); setVariantPick(null); setWingFocus(null); }}>Annuler</button>
              <button type="button" className="btn primary" autoFocus onClick={() => setCurrentAsk(false)}>Choisir le sens</button>
            </p>
          </div>
        </div>
      )}
      {rotate && (
        <div className="m-rotate" role="alertdialog" aria-modal="true" aria-label="Basculez en paysage pour jouer">
          <span className="m-rotate-phone" aria-hidden="true" />
          <b>Basculez en paysage pour jouer</b>
          <small>Le combat se joue téléphone à l'horizontale.</small>
        </div>
      )}
      {sheetId && !hiddenCat(getHero(game, sheetId), myTeam) && (
        <HeroSheet hero={getHero(game, sheetId)} onClose={() => setSheetId(null)}
          onAwaken={['BATTLE', 'CLEANUP'].includes(game.phase)
            // Éveil confirmé dans l'arbre : la fiche se ferme et la fenêtre d'éveil prend le relais.
            ? (index) => { setSheetId(null); dispatch({ type: 'AWAKEN', heroId: sheetId, index }); } : null} />
      )}
      {(() => {
        const o = obstacleAt && game.map.obstacles.find((d) => (d.dune || d.pit) && d.x === obstacleAt.x && d.y === obstacleAt.y);
        return o ? <ObstacleCard game={game} obstacle={o} onClose={() => setObstacleAt(null)} /> : null;
      })()}
      {/* Planté totémique : le choix du totem dans une fenêtre, qu'on ne quitte qu'en choisissant ou en annulant. */}
      {variantPick !== null && active && skillDef(active, variantPick)?.totems && (
        <TotemPicker def={skillDef(active, variantPick)}
          disabled={(v) => (totemStanding(game, active, v.totem) ? 'Déjà en jeu' : null)}
          onPick={(v) => { setMode({ kind: 'skill', index: variantPick, variant: v }); setVariantPick(null); }}
          onCancel={() => setVariantPick(null)} />
      )}
      {orbShop && game.phase === 'BATTLE' && game.currentPlayer === orbShop && (
        <OrbShop game={game} team={orbShop} dispatch={dispatch} onClose={() => setOrbShop(null)} />
      )}
      {roundModal && <RoundModal game={game} tdj={roundModal} onClose={closeRoundModal} />}
      {journalOpen && <JournalModal game={seenNow} onClose={closeJournal} />}
      {rulesOpen && <RulesModal onClose={() => setRulesOpen(false)} />}
      {legalOpen && <LegalPage onClose={() => setLegalOpen(false)} />}
      {creditsOpen && <CreditsPage back="Retour" onClose={() => setCreditsOpen(false)} />}
      {mapInfoOpen && <MapInfoModal map={game.map} tdj={game.tdj} augure={game.augure} onClose={closeMapInfo} />}
      {menuOpen && (
        <GameMenu onClose={closeMenu} timer={timerOn} onTimer={toggleTimer} timerLocked={timerLocked} timerHint={timerHint}
          xray={xrayOn} onXray={setXrayOn} ranges={rangesOn} onRanges={setRangesOn} turned={!!boardTurn} onTurn={() => turnBoard()}
          zoom={zoom} onZoom={setZoom} onJournal={() => { setMenuOpen(false); setJournalOpen(true); }}
          onRules={() => { setMenuOpen(false); setRulesOpen(true); }} onLegal={() => { setMenuOpen(false); setLegalOpen(true); }} onCredits={() => { setMenuOpen(false); setCreditsOpen(true); }} onExit={onExit} />
      )}
      {levelModal != null && !roundModal && <LevelModal level={levelModal} tide={game.tidePending ?? null} tdj={game.tdj} onClose={closeLevelModal} />}
      {liftModal && !roundModal && <LevelModal lift={liftModal} tdj={game.tdj} onClose={closeLiftModal} />}
      {bannerModal && <BannerModal key={`${bannerModal.team}-${bannerModal.banner}`} capture={bannerModal} onClose={() => setBannerModal(null)} />}
      {stormModal && !roundModal && !seasonModal && <StormModal key={`storm-${game.tdj}`} tdj={game.tdj} meteor={!!game.map.meteors} crates={!!game.map.crates} onClose={closeStormModal} />}
      {hiveModal && !roundModal && !seasonModal && <HiveModal key={`hive-${game.tdj}`} kind={hiveModal} tdj={game.tdj} onClose={closeHiveModal} />}
      {handsModal && !roundModal && !seasonModal && <HandsModal key={`hands-${game.tdj}`} tdj={game.tdj} onClose={closeHandsModal} />}
      {bisonModal && !roundModal && !seasonModal && (herdArena
        ? <HerdModal key={`herd-${game.tdj}`} tdj={game.tdj} arena={game.map.nom} onClose={closeBisonModal} />
        : <BisonModal key={`bison-${game.tdj}`} tdj={game.tdj} onClose={closeBisonModal} />)}
      {crateOpen && (
        <CrateOpenModal hero={active} cost={CRATE_OPEN_COST} onClose={() => setCratePick(null)}
          onOpen={() => { setCrateReveal({ heroId: active.id, wait: true }); setTimeout(() => setCrateReveal((r) => (r ? { ...r, wait: false } : r)), CRATE_OPEN_MS); dispatch({ type: 'OPEN_CRATE', x: crateOpen.x, y: crateOpen.y }); setCratePick(null); }} />
      )}
      {revealItem && <CrateRevealModal hero={getHero(game, crateReveal.heroId)} item={itemById(revealItem)} onClose={() => setCrateReveal(null)} />}
      {duneOpen && (
        <DuneBreakModal hero={active} cost={DUNE_BREAK_COST} onBreak={() => { dispatch({ type: 'BREAK_DUNE', x: duneOpen.x, y: duneOpen.y }); setDunePick(null); }} onClose={() => setDunePick(null)} />
      )}
      {pickOpen && game.augure && (
        <AugurePushModal augure={game.augure} team={active.team} tdj={game.tdj} stone={pylonNames(pickOpen).nom}
          onPush={pushAugure} onClose={() => setAugurePick(null)} />
      )}
      {augureModal && !roundModal && game.augure && <AugureModal key={`augure-${game.tdj}`} tdj={game.tdj} augure={game.augure} onClose={closeAugureModal} />}
      {/* La lune des Kosmo (annonce de faction) passe après tout ce qui vient de l'arène : saison, étage ou marée,
          ascenseur, tempête, Étreinte, bison, présage. Jamais deux fenêtres à la fois. */}
      {moonModal && !arenaModalOpen && !roundModal && <MoonModal key={`moon-${game.tdj}`} moon={moonModal} tdj={game.tdj} onClose={closeMoonModal} />}
      {seasonModal && !roundModal && <SeasonModal key={`${game.tdj}-${seasonModal}`} season={seasonModal} tdj={game.tdj} onClose={closeSeasonModal} />}
      {/* Éveil : après l'animation d'arène et les autres fenêtres (tour, saison, arène, bannière), jamais par-dessus. */}
      {awakened[0] && getHero(game, awakened[0].heroId) && !arenaBusy && !roundModal && !seasonModal && !moonModal && levelModal == null && !liftModal
        && !stormModal && !stormAnim && !handsModal && !hiveModal && !bisonModal && !augureModal && !bannerModal && (
        <AwakenModal key={awakened[0].key} hero={getHero(game, awakened[0].heroId)} index={awakened[0].index}
          auto={awakened[0].auto} more={awakened.length - 1} onClose={closeAwakened} />
      )}
    </div>
  );
}
