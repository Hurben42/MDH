/**
 * Animations procédurales des héros sur le plateau (les images sont fixes : on anime la pose).
 *
 * Deux familles, toutes deux en fonctions pures de l'heure `now` (ms, performance.now()) :
 * - déplacement : { heroId, path: [{x,y}] (départ inclus), start, kind } → position interpolée ;
 * - effet       : { heroId, kind, start, dx, dy } → décalage, saut, rotation, éclair de couleur.
 *   (dx, dy) est la direction de l'effet sur la grille : vers la cible pour une attaque,
 *   à l'opposé de l'attaquant pour un coup reçu, sur le côté pour une esquive.
 *
 * Unités : décalages au sol en cases, hauteur (`lift`) et secousse (`sx`) en largeurs de case.
 */

/** Durée d'une case de marche. */
export const STEP_MS = 130;

/** Marche dessinée (planche de 5 pas) : durée de chaque image, en boucle tant que le héros marche. */
export const WALK_FRAME_MS = 95;
export const WALK_FRAMES = 5;
/** Pas de marche à afficher `t` ms après le départ : « walk1 » à « walk5 ». */
export const walkFrame = (t) => `walk${1 + (Math.floor(Math.max(0, t) / WALK_FRAME_MS) % WALK_FRAMES)}`;

/**
 * Animation de compétence dessinée (docs/prompts-animations-competences.md) : durée de chacune des cinq images
 * (départ, élan, apogée, relâchement, retour au calme). L'apogée commence SKILL_PEAK_MS après le début : c'est là
 * que l'effet au sol part, ou que le coup porte quand la compétence est une attaque.
 */
export const SKILL_STEP_MS = [130, 170, 420, 260, 300];
export const SKILL_PEAK_MS = SKILL_STEP_MS[0] + SKILL_STEP_MS[1];

/** Durée de chaque effet (ms) et, pour une attaque, instant où le coup porte (ms après son début). */
export const FX = {
  lunge: { ms: 440, impact: 190 }, // attaque au corps à corps : recul, fente, retour
  shoot: { ms: 420, impact: 170 }, // tir : visée, recul de l'arme, retour
  cast: { ms: 380 }, // compétence : petit bond
  skill: { ms: SKILL_STEP_MS.reduce((a, b) => a + b, 0) }, // compétence dessinée : ses cinq images
  hit: { ms: 460 }, // coup reçu : recul et éclair rouge
  block: { ms: 280 }, // coup paré : léger recul, éclair blanc
  dodge: { ms: 460 }, // esquive : pas de côté
  heal: { ms: 600 }, // soin : lueur verte
  ko: { ms: 950 }, // mise hors de combat : chute puis disparition
};

/**
 * Poses dessinées (planches de poses, docs/prompts-personnages.md § 6) affichées pendant les effets, par priorité
 * croissante : préparation d'attaque, frappe, coup reçu, K.O. Sans pose (null), le héros garde son image de repos.
 */
const FRAME_RANK = { prep: 1, strike: 2, hurt: 3, ko: 4 };
/** L'arme se lève un peu avant le début de l'attaque ; la frappe s'affiche juste avant l'impact et dure jusqu'au retour sur la case. */
const PREP_LEAD_MS = 320, STRIKE_BEFORE_MS = 50;
/** K.O. : le héros encaisse encore un instant avant de s'effondrer. */
const KO_DROP = 0.14;

const FLASH = { white: '#ffffff', red: '#ff4040', green: '#7dffb0', gold: '#ffe08a', ash: '#2a2d35' };

const clamp01 = (t) => Math.min(1, Math.max(0, t));
const easeOut = (t) => 1 - (1 - t) ** 3;
const easeIn = (t) => t ** 3;
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
/** Monte de 0 à 1 pendant `rise`, puis redescend à 0 jusqu'à la fin. */
const outAndBack = (p, rise) => (p < rise ? easeOut(p / rise) : 1 - easeInOut((p - rise) / (1 - rise)));

/** Direction unitaire de `from` vers `to` sur la grille ({0,0} si même case). */
export function unitDir(from, to) {
  const dx = to.x - from.x, dy = to.y - from.y, d = Math.hypot(dx, dy);
  return d ? { dx: dx / d, dy: dy / d } : { dx: 0, dy: 0 };
}

/** Instant de début d'une attaque pour que le coup porte à `impactAt`. */
export const attackStart = (kind, impactAt) => impactAt - FX[kind].impact;

export const fxEnd = (e) => e.start + (FX[e.kind]?.ms ?? 0);

// ---------------------------------------------------------------------------
// Déplacements
// ---------------------------------------------------------------------------

/** Glissades subies (poussée, attraction, déplacement forcé) : pas de pas, pas de demi-tour. */
const isSlide = (kind) => kind === 'push' || kind === 'pull' || kind === 'forced';

const pathLength = (path) => {
  let d = 0;
  for (let i = 1; i < path.length; i++) d += Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y);
  return d;
};

/** Téléportation (Pas spectral, Téléportation majeure) : le héros s'efface sur sa case et réapparaît à l'arrivée. */
export const TELEPORT_MS = 520;

/** Durée d'un déplacement : au pas pour la marche, selon la distance pour un bond ou une poussée. */
export function moveDuration(a) {
  const n = a.path.length - 1;
  if (n < 1) return 0;
  if (!a.kind || a.kind === 'walk') return n * STEP_MS;
  if (a.kind === 'teleport') return TELEPORT_MS;
  const d = pathLength(a.path);
  if (a.kind === 'leap') return Math.max(320, d * 95);
  return Math.max(200, d * (isSlide(a.kind) ? 75 : 110));
}

/**
 * Position d'un héros en cours de déplacement, ou null s'il est arrivé.
 * Avant `start` (déplacement qui attend la fin d'un jet de dés), le héros patiente sur sa case de départ.
 * Renvoie { x, y, lift, dx, dy, slide, fade?, gait?, cells? } : (dx, dy) = sens de la marche, `slide` = glissade subie,
 * `fade` = opacité pendant une téléportation, `gait` = 'marche' | 'course' à pied, `cells` = cases déjà parcourues.
 */
export function movePose(a, now) {
  const n = a.path.length - 1, ms = moveDuration(a);
  if (n < 1 || now >= a.start + ms) return null;
  const p = clamp01((now - a.start) / ms);
  if (a.kind === 'teleport') {
    const at = p < 0.5 ? a.path[0] : a.path[n], to = a.path[n], from = a.path[0];
    // `fade` : opacité du héros, 1 → 0 au départ puis 0 → 1 à l'arrivée.
    return { x: at.x, y: at.y, lift: 0, dx: to.x - from.x, dy: to.y - from.y, slide: false, fade: Math.abs(1 - p * 2) };
  }
  const slide = isSlide(a.kind);
  const t = (slide ? easeOut(p) : p) * n;
  const i = Math.min(n - 1, Math.floor(t)), f = t - i;
  const from = a.path[i], to = a.path[i + 1];
  let lift = 0;
  if (a.kind === 'leap') lift = Math.sin(Math.PI * p) * Math.min(0.9, 0.3 + 0.12 * pathLength(a.path));
  else if (!slide) lift = Math.sin(Math.PI * f) * 0.07; // un petit pas sauté par case
  return {
    x: lerp(from.x, to.x, f), y: lerp(from.y, to.y, f), lift,
    dx: to.x - from.x, dy: to.y - from.y, slide,
    // Marche ou course à pied : allure à dessiner et cases déjà parcourues (pour caler le cycle d'images).
    ...(!a.kind || a.kind === 'walk' ? { gait: a.run ? 'course' : 'marche', cells: t } : {}),
  };
}

// ---------------------------------------------------------------------------
// Effets (attaque, coup reçu, esquive, K.O.…)
// ---------------------------------------------------------------------------

/** Décalage le long de la direction de l'effet (en cases) : recul, fente, retour. */
function lungeAlong(p) {
  const hit = FX.lunge.impact / FX.lunge.ms;
  if (p < 0.25) return -0.14 * easeOut(p / 0.25);
  if (p < hit) return lerp(-0.14, 0.42, easeIn((p - 0.25) / (hit - 0.25)));
  return 0.42 * (1 - easeOut((p - hit) / (1 - hit)));
}

function shootAlong(p) {
  const fire = FX.shoot.impact / FX.shoot.ms, kick = fire + 0.12;
  if (p < fire) return 0.07 * easeOut(p / fire);
  if (p < kick) return lerp(0.07, -0.16, easeOut((p - fire) / (kick - fire)));
  return -0.16 * (1 - easeOut((p - kick) / (1 - kick)));
}

/** Éclair d'impact : blanc très bref, puis rouge qui s'estompe. */
const hitFlash = (p) => (p < 0.15
  ? { color: FLASH.white, alpha: 0.85 }
  : { color: FLASH.red, alpha: 0.6 * (1 - (p - 0.15) / 0.85) });

/**
 * Pose d'un héros à l'instant `now`, somme de ses effets en cours.
 * - ox, oy : décalage au sol (cases) ; sx : secousse horizontale à l'écran ; lift : hauteur du saut
 * - rot : rotation autour des pieds (rad) ; alpha : opacité ; flash : { color, alpha } ou null
 * - face : { dx, dy } vers où regarder (attaque en cours ou qui se prépare), ou null
 * - frame : pose dessinée à afficher (« prep », « strike », « hurt », « ko »), ou null pour l'image de repos ;
 *   avec la pose « ko » le héros est dessiné à terre, sans la rotation `rot` (qui sert aux héros sans poses)
 * - skill : { name, step } pendant une animation de compétence dessinée (image `step` de 1 à 5, à la place de la pose),
 *   sauf si le héros encaisse un coup ou tombe ; null sinon
 * - busy : un effet est en cours ou à venir ; dying : la chute a commencé ; gone : le héros a disparu
 */
export function heroPose(effects, now) {
  const pose = {
    ox: 0, oy: 0, sx: 0, lift: 0, rot: 0, alpha: 1, flash: null, face: null, frame: null, skill: null, busy: false, dying: false, gone: false,
  };
  const flash = (f) => { if (f.alpha > (pose.flash?.alpha ?? 0)) pose.flash = f; };
  const frame = (f) => { if (FRAME_RANK[f] > (FRAME_RANK[pose.frame] ?? 0)) pose.frame = f; };
  const isAttack = (e) => e.kind === 'lunge' || e.kind === 'shoot';
  // Une compétence dessinée à venir ou en cours fait elle-même le geste de l'attaque qu'elle porte.
  const drawnSkill = effects.some((e) => e.kind === 'skill' && now < fxEnd(e));
  for (const e of effects) {
    const spec = FX[e.kind];
    if (!spec) continue;
    const p = (now - e.start) / spec.ms;
    if (p >= 1) { if (e.kind === 'ko') pose.gone = true; continue; }
    pose.busy = true;
    // L'attaquant se tourne vers sa cible dès que les dés roulent.
    if (isAttack(e) && (e.dx || e.dy)) pose.face = { dx: e.dx, dy: e.dy };
    if (isAttack(e) && !drawnSkill) {
      const t = now - e.start;
      if (t >= -PREP_LEAD_MS && t < spec.impact - STRIKE_BEFORE_MS) frame('prep');
      else if (t >= 0) frame('strike');
    }
    if (p < 0) continue;

    let along = 0;
    switch (e.kind) {
      case 'lunge':
        along = lungeAlong(p);
        pose.lift += 0.05 * Math.sin(Math.PI * clamp01((p - 0.25) / 0.4));
        break;
      case 'shoot': along = shootAlong(p); break;
      case 'cast':
        pose.lift += 0.16 * Math.sin(Math.PI * p);
        flash({ color: FLASH.gold, alpha: 0.35 * Math.sin(Math.PI * p) });
        // Compétence : l'élan, puis le geste ; si elle porte une attaque, le geste viendra avec le coup.
        frame(p < 0.45 || effects.some((o) => isAttack(o) && o.start > now) ? 'prep' : 'strike');
        break;
      case 'skill': {
        // Le dessin fait tout le geste : ni bond ni éclair, juste l'image du moment.
        let t = now - e.start, step = 0;
        while (step < SKILL_STEP_MS.length - 1 && t >= SKILL_STEP_MS[step]) t -= SKILL_STEP_MS[step++];
        pose.skill = { name: e.skill, step: step + 1 };
        if (e.dx || e.dy) pose.face = { dx: e.dx, dy: e.dy };
        break;
      }
      case 'hit':
        if (e.dx || e.dy) along = 0.22 * outAndBack(p, 0.15);
        else pose.sx += 0.06 * Math.sin(p * 8 * Math.PI) * (1 - p); // dégâts sans attaquant (poison, piège) : tremblement
        flash(hitFlash(p));
        if (p < 0.8) frame('hurt');
        break;
      case 'block':
        along = 0.08 * outAndBack(p, 0.25);
        flash({ color: FLASH.white, alpha: 0.55 * (1 - p) });
        break;
      case 'dodge':
        along = 0.4 * outAndBack(p, 0.3);
        pose.lift += 0.1 * Math.sin(Math.PI * clamp01(p / 0.6));
        break;
      case 'heal':
        pose.lift += 0.04 * Math.sin(Math.PI * p);
        flash({ color: FLASH.green, alpha: 0.5 * Math.sin(Math.PI * p) });
        break;
      case 'ko': {
        pose.dying = true;
        frame(p < KO_DROP ? 'hurt' : 'ko');
        // Tombe du côté opposé à l'attaquant (à l'écran, +x et −y vont vers la droite).
        const side = e.dx - e.dy >= 0 ? 1 : -1;
        const fall = easeIn(clamp01(p / 0.5));
        const bounce = 0.08 * Math.sin(Math.PI * clamp01((p - 0.5) / 0.2));
        pose.rot += side * (1.45 * fall - bounce);
        pose.alpha *= 1 - easeIn(clamp01((p - 0.55) / 0.45));
        // Pas de second éclair blanc : celui du coup reçu vient de passer, le héros vire à la cendre.
        flash({ color: FLASH.ash, alpha: 0.55 * clamp01(p / 0.5) });
        break;
      }
      default:
    }
    pose.ox += (e.dx ?? 0) * along;
    pose.oy += (e.dy ?? 0) * along;
  }
  // Coup reçu ou chute pendant la compétence : la pose dessinée de l'encaisse l'emporte.
  if (pose.frame === 'hurt' || pose.frame === 'ko') pose.skill = null;
  return pose;
}

/** Vrai tant qu'un K.O. de ce héros est annoncé ou en cours : il reste dessiné jusqu'à la fin de sa chute. */
export const koShowing = (effects, now) => effects.some((e) => e.kind === 'ko' && now < fxEnd(e));
