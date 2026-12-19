/**
 * Images isométriques des héros (voir docs/prompts-personnages.md).
 *
 * Fichiers : src/assets/heroes/<faction>/<nom>-se.png (vue de face, tournée vers le bas-droite)
 *            src/assets/heroes/<faction>/<nom>-ne.png (vue de dos, tournée vers le haut-droite, optionnelle)
 * Les deux autres directions sont obtenues par miroir horizontal. Sans image, le plateau garde le médaillon.
 */

// Liste connue à la compilation : aucune requête pour les héros sans image, et ajout à chaud en dev.
const FILES = import.meta.glob('../assets/heroes/*/*.{png,webp,jpg,jpeg}', { eager: true, query: '?url', import: 'default' });
const URLS = Object.fromEntries(
  Object.entries(FILES).map(([path, url]) => [path.replace('../assets/heroes/', '').replace(/\.\w+$/, ''), url]),
);

// Décors des arènes : src/assets/tiles/<arène>/<nom>.png (planche découpée par scripts/slice-sheet.py).
const TILE_FILES = import.meta.glob('../assets/tiles/*/*.{png,webp}', { eager: true, query: '?url', import: 'default' });
const TILE_URLS = Object.fromEntries(
  Object.entries(TILE_FILES).map(([path, url]) => [path.replace('../assets/tiles/', '').replace(/\.\w+$/, ''), url]),
);

/** Image de décor d'une arène (`floor-1`, `statue`, `decor-fleurs`…) prête à dessiner, ou null (→ rendu dessiné à la main). */
/**
 * Variante saisonnière d'une image d'arène (Clairière des saisons) : `<nom>-<saison>` si elle est installée, sinon
 * `<nom>`. Le printemps est l'image de base (arbre.png…) ; l'été, l'automne et l'hiver ont leurs variantes.
 */
export const seasonalTile = (arena, name, season) => (season && name && TILE_URLS[`${arena}/${name}-${season}`] ? `${name}-${season}` : name);

/** URL d'une image d'arène (tiles/<arène>/<nom>), ou undefined. */
export const tileUrl = (arena, name) => TILE_URLS[`${arena}/${name}`];

export function tileSprite(arena, name, onReady) {
  const url = TILE_URLS[`${arena}/${name}`];
  return url ? load(url, onReady) : null;
}

// Tuiles animées : src/assets/tiles/<arène>/anim-<nom>.png (bande d'images, écrite par scripts/fx-sheet.py --tuiles)
// et anim.json ({ 'anim-<nom>': { frames, w, h, ax, ay, rx } }).
const ANIM_META = import.meta.glob('../assets/tiles/*/anim.json', { eager: true, import: 'default' });
const ANIM_IMAGES = new Map();

// Socle rocheux sous le plateau : src/assets/tiles/<arène>/socle.png et socle.json (scripts/socle-sheet.py).
// Chargé en pleine résolution : il est dessiné aussi large que le plateau.
const SOCLE_META = import.meta.glob('../assets/tiles/*/socle.json', { eager: true, import: 'default' });
const SOCLE_IMAGES = new Map();

/** L'arène a-t-elle un socle (connu sans attendre le chargement de l'image) ? */
export const hasSocle = (arena) => !!SOCLE_META[`../assets/tiles/${arena}/socle.json`];

/** Socle d'une arène : { img, w, h, left, mid, right } (pointes du V en pixels de l'image), ou null. */
export function socleSprite(arena, onReady) {
  const url = TILE_URLS[`${arena}/socle`], meta = SOCLE_META[`../assets/tiles/${arena}/socle.json`];
  if (!url || !meta) return null;
  let img = SOCLE_IMAGES.get(url);
  if (!img) {
    img = new Image();
    img.onload = onReady;
    img.src = url;
    SOCLE_IMAGES.set(url, img);
  }
  return img.complete && img.naturalWidth ? { img, ...meta } : null;
}

// Plateau peint d'un seul tenant (dessus du plateau, étiré sur toute la grille, épaisseur et socle) : src/assets/tiles/<arène>/plateau.webp (ou .png) et
// plateau.json (scripts/plateau-sheet.py). Il remplace les dalles, le petit décor et le socle de l'arène.
const PLATEAU_META = import.meta.glob('../assets/tiles/*/plateau*.json', { eager: true, import: 'default' });
const PLATEAU_IMAGES = new Map();

/** L'arène a-t-elle un plateau peint (connu sans attendre le chargement de l'image) ? */
export const hasPlateau = (arena) => !!PLATEAU_META[`../assets/tiles/${arena}/plateau.json`];

/** L'arène a-t-elle la variante peinte `plateau-<variant>` (étage du monte-charge…) ? */
export const hasPlateauVariant = (arena, variant) => !!PLATEAU_META[`../assets/tiles/${arena}/plateau-${variant}.json`];

/** L'arène a-t-elle un plateau peint pour la vue opposée (plateau-180.png et plateau-180.json) ? */
export const hasPlateau180 = (arena) => !!PLATEAU_META[`../assets/tiles/${arena}/plateau-180.json`] && !!TILE_URLS[`${arena}/plateau-180`];

/** Image du plateau peint de l'arène (illustration de l'écran d'initiative, fiche de l'arène), ou undefined. Avec une
 * saison : sa variante (plateau-ete…) si elle existe. */
export const plateauUrl = (arena, season) => (season && TILE_URLS[`${arena}/plateau-${season}`]) || TILE_URLS[`${arena}/plateau`];

/** Plafond des profondeurs (plafond.png, détouré par scripts/detoure.py) : affiché en haut de l'écran au niveau -1. */
export const ceilingUrl = (arena) => TILE_URLS[`${arena}/plafond`];

/** Fond peint de l'écran (fond-<variante>.webp, sinon fond.webp), ou undefined : le dégradé du thème le remplace. */
export const backdropUrl = (arena, variant) => (variant && TILE_URLS[`${arena}/fond-${variant}`]) || TILE_URLS[`${arena}/fond`];

/** L'arène a-t-elle un niveau -1 peint (plateau-bas.png et plateau-bas.json : arène à deux niveaux, Nalga) ? */
export const hasPlateauBas = (arena) => !!PLATEAU_META[`../assets/tiles/${arena}/plateau-bas.json`] && !!TILE_URLS[`${arena}/plateau-bas`];

/**
 * Plateau peint : { img, w, h, top, left, right, turn } (coins du dessus du plateau en pixels de l'image), ou null.
 * Vue tournée (`view` 90, 180 ou 270) : plateau-<angle>.png s'il existe ; sinon le plateau de face, avec `turn` (nombre
 * de quarts de tour dont le dessin tourne alors le sol des cases).
 * `depth` 1 : le niveau -1 (plateau-bas.png, et plateau-bas-180.png pour la vue opposée s'il existe) ; `depth` texte :
 * la saison (plateau-<saison>.webp), sinon le plateau ordinaire.
 */
export function plateauSprite(arena, onReady, view = 0, depth = 0) {
  // `depth` texte : variante saisonnière (plateau-ete.webp…, Clairière des saisons), si elle est installée.
  const variant = typeof depth === 'string' && PLATEAU_META[`../assets/tiles/${arena}/plateau-${depth}.json`] && TILE_URLS[`${arena}/plateau-${depth}`];
  const base = variant ? `plateau-${depth}` : depth === 1 && hasPlateauBas(arena) ? 'plateau-bas' : 'plateau';
  const hasView = view && !!PLATEAU_META[`../assets/tiles/${arena}/${base}-${view}.json`] && !!TILE_URLS[`${arena}/${base}-${view}`];
  const name = hasView ? `${base}-${view}` : base;
  const url = TILE_URLS[`${arena}/${name}`], meta = PLATEAU_META[`../assets/tiles/${arena}/${name}.json`];
  if (!url || !meta) return null;
  // En développement, l'URL d'une image remplacée ne change pas : le navigateur garderait l'ancienne en mémoire
  // alors que plateau.json décrit déjà la nouvelle. Sa taille dans l'URL force le rechargement.
  const src = import.meta.env.DEV ? `${url}${url.includes('?') ? '&' : '?'}v=${meta.w}x${meta.h}` : url;
  let img = PLATEAU_IMAGES.get(src);
  if (!img) {
    img = new Image();
    img.onload = onReady;
    img.src = src;
    PLATEAU_IMAGES.set(src, img);
  }
  return img.complete && img.naturalWidth ? { img, ...meta, turn: name === base ? Math.round(view / 90) % 4 : 0 } : null;
}

/** Bande d'une tuile animée : { img, frames, w, h, ax, ay, rx }, ou null (→ animation dessinée à la main). */
export function animTileSprite(arena, name, onReady) {
  const url = TILE_URLS[`${arena}/${name}`], meta = ANIM_META[`../assets/tiles/${arena}/anim.json`]?.[name];
  if (!url || !meta) return null;
  let img = ANIM_IMAGES.get(url);
  if (!img) {
    img = new Image();
    img.onload = () => onReady?.();
    img.src = url;
    ANIM_IMAGES.set(url, img);
  }
  return img.complete && img.naturalWidth ? { img, ...meta } : null;
}

/** « Dévian » → « devian », « Gramd'ah » → « gramdah », « Nerdaël » → « nerdael ». */
export const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * Nom des images du héros. Elyth a deux apparences : sous sa face de nuit (`hero.face === 'nuit'`), ses images portent
 * le suffixe `-nuit` (elyth-nuit-se.png, poses et animations « elyth-nuit »).
 */
// `skin` : variante d'apparence d'une même unité (les trois revenants de Félix : revenant, revenant-2, revenant-3).
// `artAs` : dessin d'un autre héros prêté (chat gris des Shado), le nom affiché restant le sien.
const artName = (hero) => slug(hero.artAs ?? hero.nom) + (hero.face === 'nuit' ? '-nuit' : '') + (hero.skin ? `-${hero.skin}` : '');

/**
 * Nom des images d'une animation de compétence. Crépuscule retourne la face d'Elyth : quand l'animation se joue, il
 * porte déjà sa nouvelle face, alors que la transformation est dessinée sur la planche de la face qu'il quitte.
 */
const skillArtName = (hero, skill) => (skill === 'Crépuscule' && hero.competences?.some((c) => c.face)
  ? slug(hero.nom) + (hero.face === 'nuit' ? '' : '-nuit')
  : artName(hero));

export const spritePath = (hero, view) => `src/assets/heroes/${slug(hero.faction)}/${slug(hero.nom)}-${view}.png`;

/**
 * Taille des héros à l'écran, en multiple de la taille de base.
 * - Faction : les colosses plus grands, les petits peuples plus petits.
 * - Héros : correction ponctuelle (pose accroupie…) pour les images faites une par une.
 */
// Nains : images très larges (carrure massive), réduites pour tenir dans leur case.
// Dévian : géants du nord. La hauteur de base de leur planche est celle de Hönur AVEC la bannière qui dépasse
// dans son dos (son corps n'en fait que les quatre cinquièmes) ; Frigg garde ainsi sa taille d'avant.
// Gnomes : le plus petit peuple ; Berim (mi-homme) reste le plus grand de sa planche.
// Scribs : petit peuple chétif, de la taille des Gnomes et des Nains. La hauteur de base de leur planche est
// celle de Sukel AVEC les écritures enflammées au-dessus de son bâton (son corps n'en fait que les trois quarts).
// Shado : chats de l'ombre, 10 % sous la taille de base.
const FACTION_SCALE = { devian: 1.08, nain: 0.644, gnome: 0.425, scribs: 0.79, shado: 0.9 };
// Elyth : à quatre pattes et très large (cape, lianes), dispensé du plafond de largeur ; ses deux images (jour, nuit) partagent la même planche dans sizes.json pour garder la même carrure. Nahuk : un peu sous Gramdah, sans plafond de largeur (WIDE_HEROES). Ernest : de la taille d'un nain (0,644). Ymir : aussi grand que Vanatü (1.125 / 1.08 de la faction). Mouza : tout petit, comme Kraama. Azrok : réduit de 30 % puis encore de 10 % (0,82), sans plafond de largeur à cause de ses ailes d'encre. Kito (serval) : de la taille de Kraama. Takouba : réduite de 30 % ; Dzata : de 30 % puis encore 15 %. Vivécorce : plus grand que Malfuri (le plus grand des Elfes). Vanatü : monstre des mers, le plus grand des Nalga ; Kraama, petit serpent des mers ; Aata réduit de 15 %.
// Zefyn : seul sur sa planche, et son ballon fait les 2/5 de son image ; agrandi pour que le gnome lui-même ait la carrure de Groum.
// Kuntur : le condor, géant des Scribs, d'une tête de plus qu'Oka et bien plus large (ailes ouvertes).
// Skara : seule sur sa planche et très large (coiffe d'ara, cheveux, bâton), réduite pour ne pas dominer les autres Scribs.
// Rumi (Qomirs) : réduit sur le plateau (moitié, puis +15 %). Tuta et Wayra : -10 %.
// Nains : tous à la même hauteur à l'écran (1,08 × l'échelle de la faction, soit Frym réduit de 10 %) ; les échelles
// compensent la hauteur de chacun sur sa planche (sizes.json). Baldur : 15 % plus petit que les autres (1,378 × 0,85).
const HERO_SCALE = { 'qomirs/rumi': 0.575, 'qomirs/tuta': 0.9, 'qomirs/wayra': 0.9, 'necro/amanda': 0.85, 'drakko/azrok': 0.82, 'kawap/komoh': 0.8, 'gnome/zefyn': 1.55, 'gnome/brumin': 2, 'gnome/groum': 1.2, 'nalga/vanatu': 1.125, 'nalga/kraama': 0.675, 'nalga/aata': 0.85, 'nalga/onu': 0.8, 'necro/philipp': 0.86, 'nain/frym': 1.08, 'nain/thorak': 1.08, 'nain/brenna': 1.08, 'nain/korso': 1.08, 'nain/bromm': 1.218, 'nain/faria': 1.218, 'nain/baldur': 1.171, 'drakko/kalha': 1.25, 'drakko/flink': 0.95, 'nain/merlo': 1.204, 'necro/oktav': 0.86, 'elfe/vivecorce': 1.15, 'elfe/malfuri': 1.1, 'drakko/mouza': 0.42, 'devian/ymir': 1.04, 'devian/grim': 0.9, 'necro/ernest': 0.65, 'kawap/nahuk': 0.92, 'nalga/toa': 0.48, 'elfe/elyth': 0.76, 'zamba/kito': 0.675, 'zamba/dzata': 0.595, 'zamba/takouba': 0.7, 'scribs/skara': 0.82, 'scribs/kuntur': 1.3, 'zamba/bogo': 0.9, 'zamba/kifaru': 1.1, 'devian/snaer': 0.85 };
// Héros larges (lance, queue) dispensés du plafond de largeur sans être agrandis pour autant.
const WIDE_HEROES = new Set(['drakko/azrok', 'kawap/nahuk', 'kawap/komoh', 'elfe/elyth', 'hexapoda/kumado', 'hexapoda/mitsuki']);

// Hauteur de chaque héros sur sa planche (écrite par scripts/slice-sheet.py) : `{ "<nom>-se": { sheet, h } }`.
const SIZE_FILES = import.meta.glob('../assets/heroes/*/sizes.json', { eager: true, import: 'default' });

/**
 * Échelle et, si le héros vient d'une planche, la hauteur du plus grand héros de cette planche (pixels source) :
 * tous les héros d'une même planche partagent alors la même échelle et gardent leurs proportions.
 */
export function heroSize(hero) {
  const f = slug(hero.faction), n = slug(hero.artAs ?? hero.nom);
  const scale = (FACTION_SCALE[f] ?? 1) * (HERO_SCALE[`${f}/${n}`] ?? 1);
  const sizes = SIZE_FILES[`../assets/heroes/${f}/sizes.json`] ?? {};
  const me = sizes[`${artName(hero)}-se`] ?? sizes[`${n}-se`];
  // `wide` : héros volontairement hors gabarit (échelle propre), dispensé du plafond de largeur du plateau.
  const wide = (HERO_SCALE[`${f}/${n}`] ?? 1) > 1 || WIDE_HEROES.has(`${f}/${n}`);
  if (!me) return { scale, sheetH: null, wide, body: scale };
  const sheetH = Math.max(...Object.values(sizes).filter((s) => s.sheet === me.sheet).map((s) => s.h));
  // `body` : taille réelle du héros à l'écran (un petit héros d'une planche est plus bas que son échelle).
  return { scale, sheetH, wide, body: scale * (me.h / sheetH) };
}

// Poses d'animation (docs/prompts-personnages.md § 6, découpées et calées par scripts/pose-sheet.py) :
// src/assets/heroes/<faction>/poses/<nom>-<pose>.png et poses.json ({ <nom>: { ref, scale?, rest?, frames: { <pose>: { ax, ay } } } }).
const POSE_FILES = import.meta.glob('../assets/heroes/*/poses/*.{png,webp}', { eager: true, query: '?url', import: 'default' });
const POSE_URLS = Object.fromEntries(
  Object.entries(POSE_FILES).map(([path, url]) => [path.replace('../assets/heroes/', '').replace('/poses/', '/').replace(/\.\w+$/, ''), url]),
);
/** Image d'une pose par son nom de fichier : « devian/virgil-ko ». */
export const poseUrl = (key) => POSE_URLS[key];
const POSE_META = import.meta.glob('../assets/heroes/*/poses/poses.json', { eager: true, import: 'default' });

/**
 * Pose dessinée du héros pour le plateau : « idle » (repos), « prep », « strike », « hurt », « ko » ou un pas de
 * marche « walk1 » à « walk5 » (planche de marche, scripts/pose-sheet.py --marche).
 * Renvoie { img…, flip, frame, ax, ay, rel } ou null si le héros n'a pas de poses, ou s'il garde son image `-se` au repos
 * (`rest: "se"` dans poses.json) : l'image `-se` est alors dessinée, animée à la main.
 * - frame : la pose renvoyée (celle de repos tant que la pose demandée manque ou n'est pas chargée) ;
 * - (ax, ay) : point d'appui dans l'image d'origine, à poser au centre de la case ;
 * - rel : pixels de la planche de faction par pixel de la planche de poses (le repos fait la taille de l'image `-se`).
 */
export function heroPoseSprite(hero, frame, dir, onReady) {
  const f = slug(hero.faction), n = artName(hero);
  const meta = POSE_META[`../assets/heroes/${f}/poses/poses.json`]?.[n];
  const se = SIZE_FILES[`../assets/heroes/${f}/sizes.json`]?.[`${n}-se`];
  if (!meta || !se) return null;
  const flip = dir === 'sw' || dir === 'nw';
  const rel = (se.h / meta.ref) * (meta.scale ?? 1);
  let found = null;
  // Toutes les poses du héros sont chargées d'avance : pas d'image manquante au premier coup porté.
  for (const [name, at] of Object.entries(meta.frames)) {
    const url = POSE_URLS[`${f}/${n}-${name}`];
    const s = url && load(url, onReady);
    // `k` : pose tirée d'une autre planche (marche), ramenée à la taille du repos.
    if (s && (name === frame || (name === 'idle' && !found))) found = { ...s, flip, frame: name, ax: at.ax, ay: at.ay, rel: rel * (at.k ?? 1) };
  }
  // « rest: "se" » : au repos, le héros garde son illustration `-se` (poses trop petites pour servir d'image fixe).
  if (found?.frame === 'idle' && meta.rest === 'se') return null;
  return found;
}

/** Pose « ko » du héros (étendu au sol) pour sa fiche, avec la hauteur de référence de sa planche, ou null. */
export function heroKoPose(hero) {
  const f = slug(hero.faction), n = slug(hero.nom);
  const meta = POSE_META[`../assets/heroes/${f}/poses/poses.json`]?.[n];
  const url = POSE_URLS[`${f}/${n}-ko`];
  return meta && url ? { url, ref: meta.ref * (meta.scale ?? 1) } : null;
}

// Animations de compétence (docs/prompts-animations-competences.md, découpées et calées par scripts/skill-sheet.py) :
// src/assets/heroes/<faction>/skills/<nom>-<compétence>-1…5.png et skills.json
// ({ <nom>: { <compétence>: { ref, scale?, frames: [{ ax, ay } × 5] } } }).
const SKILL_FILES = import.meta.glob('../assets/heroes/*/skills/*.png', { eager: true, query: '?url', import: 'default' });
const SKILL_URLS = Object.fromEntries(
  Object.entries(SKILL_FILES).map(([path, url]) => [path.replace('../assets/heroes/', '').replace('/skills/', '/').replace(/\.\w+$/, ''), url]),
);
const SKILL_META = import.meta.glob('../assets/heroes/*/skills/skills.json', { eager: true, import: 'default' });
const skillMeta = (hero, skill) => SKILL_META[`../assets/heroes/${slug(hero.faction)}/skills/skills.json`]?.[skillArtName(hero, skill)]?.[skill];

/** Les images (1 à 5) d'une animation de compétence, par leur nom de fichier : « elfe/nerdael-eau-de-source ». */
export const skillFrameUrls = (key) => [1, 2, 3, 4, 5].map((i) => SKILL_URLS[`${key}-${i}`]).filter(Boolean);

/** Le héros a-t-il une animation dessinée pour cette compétence ? */
export const hasSkillAnim = (hero, skill) => !!(hero && skillMeta(hero, skill));

/**
 * Image `step` (1 à 5) de l'animation de compétence du héros, au format de heroPoseSprite (frame : « skill »), ou null
 * (pas d'animation, ou image pas encore chargée : la pose ordinaire s'affiche). Les cinq images sont chargées ensemble.
 */
// Nombre d'images d'une bande (5 pour une compétence ; l'animation d'attente peut en avoir 6).
export function skillAnimLength(hero, skill) {
  return skillMeta(hero, skill)?.frames.length ?? 0;
}

export function heroSkillSprite(hero, skill, step, dir, onReady) {
  const f = slug(hero.faction), n = skillArtName(hero, skill);
  const meta = skillMeta(hero, skill);
  const se = SIZE_FILES[`../assets/heroes/${f}/sizes.json`]?.[`${n}-se`];
  if (!meta || !se) return null;
  const rel = (se.h / meta.ref) * (meta.scale ?? 1);
  let found = null;
  meta.frames.forEach((at, i) => {
    const url = SKILL_URLS[`${f}/${n}-${slug(skill)}-${i + 1}`];
    const s = url && load(url, onReady);
    if (s && i + 1 === step) found = { ...s, flip: dir === 'sw' || dir === 'nw', frame: 'skill', ax: at.ax, ay: at.ay, rel };
  });
  return found;
}

/** Charge d'avance les animations de compétence du héros (aucune image ne manque au premier lancement). */
export function preloadSkillAnims(hero, onReady) {
  const f = slug(hero.faction), n = artName(hero);
  // Les deux faces d'Elyth sont chargées : il en change en cours de partie.
  const base = slug(hero.nom);
  for (const name of new Set([n, base, `${base}-nuit`])) {
    const all = SKILL_META[`../assets/heroes/${f}/skills/skills.json`]?.[name];
    for (const skill of Object.keys(all ?? {})) {
      for (let i = 1; i <= 5; i++) {
        const url = SKILL_URLS[`${f}/${name}-${slug(skill)}-${i}`];
        if (url) load(url, onReady);
      }
    }
  }
}

// Cycles de marche et de course (docs/prompts-animations-course.md, découpés et calés par scripts/skill-sheet.py) :
// src/assets/heroes/<faction>/run/<nom>-<allure>-1…5.png et run.json ({ <nom>: { <allure>: { ref, scale?, frames } } }),
// allure = 'marche' | 'course'. Un héros qui n'a que la course la joue aussi en marchant.
const GAIT_FILES = import.meta.glob('../assets/heroes/*/run/*.png', { eager: true, query: '?url', import: 'default' });
const GAIT_URLS = Object.fromEntries(
  Object.entries(GAIT_FILES).map(([path, url]) => [path.replace('../assets/heroes/', '').replace('/run/', '/').replace(/\.\w+$/, ''), url]),
);
const GAIT_META = import.meta.glob('../assets/heroes/*/run/run.json', { eager: true, import: 'default' });
/** Allure dessinée à jouer ('marche' | 'course'), ou null si le héros n'a pas de cycle. */
export function heroGait(hero, gait) {
  const all = hero && GAIT_META[`../assets/heroes/${slug(hero.faction)}/run/run.json`]?.[artName(hero)];
  if (!all) return null;
  return all[gait] ? gait : all.course ? 'course' : all.marche ? 'marche' : null;
}

/**
 * Image `step` (1 à 5) du cycle de marche ou de course du héros, au format de heroPoseSprite (frame : « gait »),
 * ou null (pas de cycle, ou images pas encore chargées). Les cinq images sont chargées ensemble.
 */
export function heroGaitSprite(hero, gait, step, dir, onReady) {
  const f = slug(hero.faction), n = artName(hero);
  const meta = GAIT_META[`../assets/heroes/${f}/run/run.json`]?.[n]?.[gait];
  const se = SIZE_FILES[`../assets/heroes/${f}/sizes.json`]?.[`${n}-se`];
  if (!meta || !se) return null;
  const rel = (se.h / meta.ref) * (meta.scale ?? 1);
  let found = null;
  meta.frames.forEach((at, i) => {
    const url = GAIT_URLS[`${f}/${n}-${gait}-${i + 1}`];
    const s = url && load(url, onReady);
    if (s && i + 1 === step) found = { ...s, flip: dir === 'sw' || dir === 'nw', frame: 'gait', ax: at.ax, ay: at.ay, rel };
  });
  return found;
}

// Effets au sol des compétences (docs/prompts-personnages.md § 7, découpés par scripts/fx-sheet.py) :
// src/assets/fx/<effet>.png (les images de l'animation côte à côte) et fx.json ({ <effet>: { frames, w, h, ax, ay, rx } }).
const FX_FILES = import.meta.glob('../assets/fx/*.png', { eager: true, query: '?url', import: 'default' });
const FX_META = Object.values(import.meta.glob('../assets/fx/fx.json', { eager: true, import: 'default' }))[0] ?? {};
const FX_IMAGES = new Map();

/**
 * Bande d'animation d'un effet, prête à dessiner : { img, frames, w, h, ax, ay, rx }, ou null (effet inconnu ou
 * image pas encore chargée : `onReady` au chargement). (ax, ay) : centre de la zone au sol dans une image ;
 * rx : demi-largeur de l'effet à son apogée.
 */
export function fxSprite(name, onReady) {
  const url = FX_FILES[`../assets/fx/${name}.png`], meta = FX_META[name];
  if (!url || !meta) return null;
  let img = FX_IMAGES.get(url);
  if (!img) {
    img = new Image();
    img.onload = () => onReady?.();
    // En développement, une bande redécoupée garde son adresse : sans ce suffixe, le navigateur ressert l'ancienne
    // image avec les nouvelles mesures, et l'animation glisse d'une image sur l'autre.
    img.src = import.meta.env.DEV ? `${url}${url.includes('?') ? '&' : '?'}v=${meta.frames}x${meta.w}x${meta.h}` : url;
    FX_IMAGES.set(url, img);
  }
  // Une bande qui ne fait pas la largeur annoncée (image et mesures désaccordées) ne se dessine pas.
  return img.complete && img.naturalWidth === meta.w * meta.frames ? { img, ...meta } : null;
}
/** Un effet a-t-il sa bande d'images (src/assets/fx/<nom>.png) ? */
export const hasFx = (name) => !!(FX_FILES[`../assets/fx/${name}.png`] && FX_META[name]);

// Sprits d'Alfred (docs/prompts-necro.md, étape 3) : src/assets/fx/sprits/sprit-<feu|air>.png.
const SPRIT_FILES = import.meta.glob('../assets/fx/sprits/*.{png,webp}', { eager: true, query: '?url', import: 'default' });
const SPRIT_IMAGES = new Map();
/** Adresse de l'image du Sprit `kind` ('feu' | 'air'), ou undefined. */
export const spritUrl = (kind) => Object.entries(SPRIT_FILES).find(([path]) => path.includes(`/sprit-${kind}.`))?.[1];

/** Image du Sprit `kind` ('feu' | 'air'), ou null (le plateau le dessine alors à la main). */
export function spritSprite(kind, onReady) {
  const url = Object.entries(SPRIT_FILES).find(([path]) => path.includes(`/sprit-${kind}.`))?.[1];
  if (!url) return null;
  let img = SPRIT_IMAGES.get(url);
  if (!img) {
    img = new Image();
    img.onload = () => onReady?.();
    img.src = url;
    SPRIT_IMAGES.set(url, img);
  }
  return img.complete && img.naturalWidth ? img : null;
}

// Stalagmites d'Ymir (docs/prompts-zones.md) : trois dessins, src/assets/fx/devian/stalagmite-<1..3>.png, alternés
// d'une case à l'autre.
const SPIKE_FILES = import.meta.glob('../assets/fx/devian/stalagmite-*.png', { eager: true, query: '?url', import: 'default' });
const SPIKE_IMAGES = new Map();
/** Image de la stalagmite de la case (x, y), ou null si elle n'est pas peinte ou pas encore chargée. */
export function stalagmiteSprite(x, y, onReady) {
  const urls = Object.keys(SPIKE_FILES).sort().map((k) => SPIKE_FILES[k]);
  if (!urls.length) return null;
  // x + 2y : deux cases voisines (côte à côte ou l'une sous l'autre) n'ont jamais le même dessin.
  const url = urls[(x + 2 * y) % urls.length];
  let img = SPIKE_IMAGES.get(url);
  if (!img) {
    img = new Image();
    img.onload = () => onReady?.();
    img.src = url;
    SPIKE_IMAGES.set(url, img);
  }
  return img.complete && img.naturalWidth ? img : null;
}

// Étoiles des Kosmo posées sur le plateau (docs/prompts-kosmo.md, § 12) : src/assets/fx/kosmo/etoile-<héros>.png.
const STAR_FILES = import.meta.glob('../assets/fx/kosmo/etoile-*.png', { eager: true, query: '?url', import: 'default' });
const STAR_IMAGES = new Map();
/** Image du jeton d'étoile du héros `nom` (« Altaïr » → etoile-altair), ou null tant qu'elle n'est pas chargée. */
export function starSprite(nom, onReady) {
  const slug = nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const url = STAR_FILES[`../assets/fx/kosmo/etoile-${slug}.png`];
  if (!url) return null;
  let img = STAR_IMAGES.get(url);
  if (!img) {
    img = new Image();
    img.onload = () => onReady?.();
    img.src = url;
    STAR_IMAGES.set(url, img);
  }
  return img.complete && img.naturalWidth ? img : null;
}

/** Charge d'avance toutes les bandes d'effets : pas d'image manquante au premier sort lancé. */
export const preloadFx = (onReady) => Object.keys(FX_META).forEach((name) => fxSprite(name, onReady));

// Décors de faction (fond des cartes d'équipe et de la fiche héros) : src/assets/factions/<faction>.<ext>.
const FACTION_FILES = import.meta.glob('../assets/factions/*.{webp,jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' });
const FACTION_URLS = Object.fromEntries(
  Object.entries(FACTION_FILES).map(([path, url]) => [path.replace('../assets/factions/', '').replace(/\.\w+$/, ''), url]),
);
/** Décor de la faction du héros (ou de { faction }), ou undefined. */
export const factionBgUrl = (hero) => FACTION_URLS[slug(hero.faction)];

// Fonds de cadre de faction (docs/prompts-cadres.md) : src/assets/ui/cadres/<faction>.<ext>.
const FRAME_FILES = import.meta.glob('../assets/ui/cadres/*.{webp,jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' });
const FRAME_URLS = Object.fromEntries(
  Object.entries(FRAME_FILES).map(([path, url]) => [path.replace('../assets/ui/cadres/', '').replace(/\.\w+$/, ''), url]),
);
/** Fond de cadre de la faction du héros : sa matière peinte si elle existe, sinon le décor de la faction. */
export const factionFrameUrl = (hero) => FRAME_URLS[slug(hero.faction)] ?? factionBgUrl(hero);
/** La faction a-t-elle son propre fond de cadre (une plaque déjà sombre au centre), ou le repli sur son décor ? */
export const hasFactionFrame = (hero) => !!FRAME_URLS[slug(hero.faction)];

// Logo du jeu (docs/prompts-logo.md) : src/assets/ui/logo.<ext>, facultatif.
const LOGO_FILES = import.meta.glob('../assets/ui/logo.{png,webp}', { eager: true, query: '?url', import: 'default' });
/** Image du logo, ou undefined tant qu'elle n'est pas générée (la page d'accueil compose alors le titre). */
export const logoUrl = Object.values(LOGO_FILES)[0];

// Emblèmes de faction (docs/prompts-emblemes.md) : src/assets/factions/emblems/<faction>.png.
const EMBLEM_FILES = import.meta.glob('../assets/factions/emblems/*.{png,webp}', { eager: true, query: '?url', import: 'default' });
const EMBLEM_URLS = Object.fromEntries(
  Object.entries(EMBLEM_FILES).map(([path, url]) => [path.replace('../assets/factions/emblems/', '').replace(/\.\w+$/, ''), url]),
);
// Bannières (capture de bannière). Le cadre suit l'arène, l'emblème la faction de l'équipe, la couleur le joueur :
// src/assets/banners/<arène>/<faction>-bleu.png et -rouge.png (et -portee), sinon la bannière générique de la faction
// src/assets/banners/<faction>-bleu.png, sinon le jeu la dessine.
const BANNER_FILES = import.meta.glob('../assets/banners/**/*.{png,webp}', { eager: true, query: '?url', import: 'default' });
const BANNER_URLS = Object.fromEntries(
  Object.entries(BANNER_FILES).map(([path, url]) => [path.replace('../assets/banners/', '').replace(/\.\w+$/, ''), url]),
);
const LOOSE_IMAGES = new Map();
/** Image chargée pour `url` (null tant qu'elle n'est pas prête ; `onReady` est appelé à son arrivée). */
function looseImage(url, onReady) {
  if (!url) return null;
  let img = LOOSE_IMAGES.get(url);
  if (!img) {
    img = new Image();
    img.onload = () => onReady?.();
    img.src = url;
    LOOSE_IMAGES.set(url, img);
  }
  return img.complete && img.naturalWidth ? img : null;
}
const bannerUrl = (arena, faction, team, suffix = '') => {
  const name = `${slug(faction ?? '')}-${team === 'A' ? 'bleu' : 'rouge'}${suffix}`;
  return BANNER_URLS[`${arena}/${name}`] ?? BANNER_URLS[name];
};
/** URL de la bannière plantée d'une équipe (A : bleu, B : rouge), ou undefined : annonce de capture. */
export const bannerTeamUrl = (arena, faction, team) => bannerUrl(arena, faction, team);
/** URL de la bannière (bleue) d'une faction sur une arène : vignette de la fiche de l'arène. */
export const bannerArtUrl = (arena, faction) => bannerUrl(arena, faction, 'A');
/** Image de la bannière plantée d'une équipe (A : bleu, B : rouge) sur l'arène `arena`, ou null : le jeu la dessine. */
export const bannerImage = (faction, team, onReady, arena) => looseImage(bannerUrl(arena, faction, team), onReady);
/** Image de la même bannière portée dans le dos (-portee), ou null. */
export const carriedBannerImage = (faction, team, onReady, arena) => looseImage(bannerUrl(arena, faction, team, '-portee'), onReady);
/** Image de l'emblème d'une faction, pour le dessiner sur le plateau (bannière dessinée à la main), ou null. */
export const emblemImage = (faction, onReady) => looseImage(EMBLEM_URLS[slug(faction ?? '')], onReady);

/** Emblème de la faction (clé de HerosData, ex. « dévian »), ou undefined. */
export const factionEmblemUrl = (faction) => EMBLEM_URLS[slug(faction)];

/**
 * Hauteur du héros relativement au plus imposant de sa faction (1 si inconnue) : garde hors du plateau les proportions
 * du plateau, échelle propre au héros comprise (HERO_SCALE).
 */
/**
 * Taille d'un héros dans la rangée de l'écran des factions seulement (le plateau n'en tient pas compte) :
 * Akito, le colosse, domine les Hexapoda ; Shinzu et Hotaru, plus frêles ; Jindo et Wagu un peu plus massifs.
 */
const STAND_SCALE = { 'hexapoda/akito': 1.5, 'hexapoda/shinzu': 0.8, 'hexapoda/hotaru': 0.8, 'hexapoda/jindo': 1.2, 'hexapoda/wagu': 1.1, 'nalga/onu': 1.25, 'devian/grim': 1 / 0.9 };
/** Zoom après coup, sans rapetisser le reste de la faction : le héros grandit depuis ses pieds et déborde de sa place. */
const STAND_BOOST = { 'gnome/brumin': 2, 'kawap/bawal': 1.6, 'kawap/gramdah': 1.2, 'kawap/krimah': 0.85, 'kawap/nahuk': 1.2, 'drakko/kalha': 2, 'nalga/vanatu': 2, 'elfe/wyrn': 2, 'elfe/vivecorce': 2.64, 'necro/philipp': 0.8, 'necro/herni': 2, 'hexapoda/akito': 1.6, 'devian/honur': 1.2 };

export function heroSheetRatio(hero) {
  const f = slug(hero.faction);
  const sizes = SIZE_FILES[`../assets/heroes/${f}/sizes.json`] ?? {};
  if (!sizes[`${slug(hero.nom)}-se`]) return 1;
  const sheetMax = (sheet) => Math.max(...Object.values(sizes).filter((s) => s.sheet === sheet).map((s) => s.h));
  const tall = (key) => {
    const n = `${f}/${key.replace(/-se$/, '')}`;
    return (sizes[key].h / sheetMax(sizes[key].sheet)) * (HERO_SCALE[n] ?? 1) * (STAND_SCALE[n] ?? 1);
  };
  return tall(`${slug(hero.nom)}-se`) / Math.max(...Object.keys(sizes).map(tall));
}

// Héros qui volent : hauteur des pieds au-dessus du sol, en part de la hauteur du héros (socle des fiches) ; le plateau
// s'en sert aussi (IsoBoard, drawHero). Zefyn pend sous son ballon et ne touche jamais le sol.
// Les Kosmo n'ont pas de jambes : ils flottent tous un peu au-dessus du sol.
const KOSMO_FLOAT = 0.05;
const HERO_FLOAT = {
  'gnome/zefyn': 0.13,
  // Mitsuki vole : ses pattes pendent au-dessus du sol.
  'hexapoda/mitsuki': 0.13,
  ...Object.fromEntries(['vega', 'altair', 'rigel', 'sirius', 'mira', 'deneb', 'algol', 'wezen'].map((n) => [`kosmo/${n}`, KOSMO_FLOAT])),
};
export const heroFloat = (hero) => HERO_FLOAT[`${slug(hero.faction)}/${slug(hero.nom)}`] ?? 0;

/** Zoom d'un héros dans la rangée de l'écran des factions, appliqué à ce qui s'affiche (voir STAND_BOOST). */
export const heroStandBoost = (hero) => STAND_BOOST[`${slug(hero.faction)}/${slug(hero.nom)}`] ?? 1;

/**
 * Où se trouve le visage dans l'image `-se` des héros dont la tête n'est pas en haut au centre (machine, monstre,
 * silhouette penchée) : x, y en % de l'image, zoom = largeur de l'image en largeurs de cadre.
 * Sans entrée, le portrait garde le cadrage par défaut (haut du corps, centré).
 */
const FACE_FOCUS = {
  'gnome/brumin': { x: 59, y: 40, zoom: 2.6 },
  // Brenna : le visage, à droite du bâton et de la chevelure.
  'nain/brenna': { x: 58, y: 34, zoom: 2.4 },
  // Mitsuki : la tête sous la couronne, entre les ailes et le bouclier.
  'hexapoda/mitsuki': { x: 60, y: 21, zoom: 2.4 },
  // Invocations de Félix (médaillons du Cortège) ; les trois revenants ont chacun leur image.
  'necro/revenant': { x: 68, y: 15, zoom: 2.6 },
  'necro/revenant-2': { x: 61, y: 10, zoom: 2.6 },
  'necro/revenant-3': { x: 82, y: 13, zoom: 2.6 },
  'necro/goule': { x: 77, y: 23, zoom: 2.4 },
  'necro/charnier': { x: 70, y: 20, zoom: 2.6 },
  'gnome/groum': { x: 58, y: 27, zoom: 1.7 },
  'gnome/zefyn': { x: 58, y: 49, zoom: 2.6 },
  'nalga/kraama': { x: 72, y: 21, zoom: 1.7 },
  'nalga/vanatu': { x: 80, y: 40, zoom: 2.1 },
  'kawap/krimah': { x: 64, y: 11, zoom: 2 },
  'kawap/sei': { x: 60, y: 14, zoom: 2.3 },
  'devian/ulf': { x: 68, y: 17, zoom: 2.4 }, 'devian/stig': { x: 38, y: 19, zoom: 2.8 },
  'drakko/azrok': { x: 63, y: 17, zoom: 2.6 }, 'drakko/kalha': { x: 55, y: 35, zoom: 2.4 }, 'drakko/mouza': { x: 68, y: 33, zoom: 2.4 }, 'drakko/flink': { x: 73, y: 39, zoom: 2.6 },
  'elfe/wyrn': { x: 66, y: 32, zoom: 2.2 }, 'elfe/elowen': { x: 62, y: 26, zoom: 2.4 },
  'scribs/blac': { x: 68, y: 40, zoom: 2.4 },
  'scribs/oka': { x: 70, y: 16, zoom: 2.6 },
  'nain/frym': { x: 47, y: 38, zoom: 2.6 },
  'nain/merlo': { x: 52, y: 26, zoom: 2.4 },
  'necro/philipp': { x: 52, y: 11, zoom: 2 },
  'necro/oktav': { x: 31, y: 43, zoom: 2.6 },
  // Ratés de la détection automatique (scripts/face-focus.swift), repris à la main.
  'devian/honur': { x: 64, y: 30, zoom: 2.2 }, 'devian/ymir': { x: 67, y: 14, zoom: 2.4 },
  'drakko/jikh': { x: 69, y: 19, zoom: 2.4 }, 'kawap/bawal': { x: 72, y: 18, zoom: 2.4 },
  'nalga/aata': { x: 30, y: 19, zoom: 2.2 }, 'necro/alfred': { x: 52, y: 29, zoom: 2.2 },
};
/** Visage repéré automatiquement (scripts/face-focus.swift) : { "<faction>/<nom>": { x, y } }. */
const FACE_AUTO = import.meta.glob('../assets/heroes/face-focus.json', { eager: true, import: 'default' })['../assets/heroes/face-focus.json'] ?? {};
const AUTO_ZOOM = 2.2;
/**
 * Props à poser sur l'<img> d'un portrait recadré (classe `face-focus` et variables CSS), ou {} pour le cadrage par
 * défaut. `auto` : à défaut de réglage manuel, centre sur le visage repéré par scripts/face-focus.swift.
 */
export function faceFocus(hero, className = '', auto = false) {
  const key = `${slug(hero.faction)}/${slug(hero.artAs ?? hero.nom)}`;
  const a = auto && FACE_AUTO[key];
  const f = (hero.skin && FACE_FOCUS[`${key}-${hero.skin}`]) ?? FACE_FOCUS[key] ?? (a ? { ...a, zoom: AUTO_ZOOM } : null);
  if (!f) return { className };
  return { className: `${className} face-focus`.trim(), style: { '--fx': `${f.x}%`, '--fy': `${f.y}%`, '--fz': f.zoom } };
}

/** Image de face du héros pour l'interface (cartes, fiche), ou undefined. */
export const heroImageUrl = (hero) => urlFor(hero, 'se');


// Icônes des actions et compétences (docs/prompts-icones.md) : src/assets/icons/<faction>/<héros>-<n>.png, actions/<id>.png.
const ICON_FILES = import.meta.glob('../assets/icons/*/*.{png,webp}', { eager: true, query: '?url', import: 'default' });
const ICON_URLS = Object.fromEntries(
  Object.entries(ICON_FILES).map(([path, url]) => [path.replace('../assets/icons/', '').replace(/\.\w+$/, ''), url]),
);
/** Icône de la n-ième compétence (0-based) du héros, ou undefined. */
// Objet de caisse (Hangar à vapeur) : son icône de la planche du hangar (icons/hangar/<objet>).
// Compétence de faction (Courant marin, Plaque de givre, Sprit gardien) : une icône pour toute la faction (`icon`).
export const skillIconUrl = (hero, index) => (hero.competences?.[index]?.icon ? ICON_URLS[hero.competences[index].icon]
  : hero.competences?.[index]?.objet
  ? ICON_URLS[`hangar/${hero.competences[index].objet}`]
  : ICON_URLS[`${slug(hero.faction)}/${slug(hero.nom)}-${index + 1}`]);
/** Icône d'une action de base (melee, ranged, run, disengage, heal), ou undefined. */
/** L'attaque magique, sans icône d'action peinte à elle, prend l'orbe du SORT (icons/stats/sort). */
export const actionIconUrl = (id) => ICON_URLS[`actions/${id}`] ?? (id === 'magic' ? ICON_URLS['stats/sort'] : undefined);
/** Icône de jeu par chemin : « states/poison », « ui/ko », « ui/capitaine »… (docs/prompts-icones.md), ou undefined. */
export const iconUrl = (path) => ICON_URLS[path];
/** Icône d'un trait inné : la sienne (`icon`, ex. roles/tank pour un passif de rôle) ou icons/<faction>/<héros>-<id>. */
export const innateIconUrl = (hero, p) => ICON_URLS[p.icon ?? `${slug(hero.faction)}/${slug(hero.nom)}-${p.id}`];

/** La même icône prête à dessiner sur le plateau (image chargée à la demande, `onReady` au chargement), ou null. */
const ICON_IMAGES = new Map();
export function iconImage(path, onReady) {
  const url = ICON_URLS[path];
  if (!url) return null;
  let img = ICON_IMAGES.get(url);
  if (!img) {
    img = new Image();
    img.onload = () => onReady?.();
    img.src = url;
    ICON_IMAGES.set(url, img);
  }
  return img.complete && img.naturalWidth ? img : null;
}

/** Symbole d'une face de dé (hit-melee, hit-ranged, crit, def, def-crit), ou undefined. */
export const diceIconUrl = (face) => ICON_URLS[`dice/${face}`];
/** Icône d'une statistique (pv, armure, att, def, mouv, cac, dist, sort, pe, xp), ou undefined. */
export const statIconUrl = (stat) => ICON_URLS[`stats/${stat.toLowerCase()}`];

const urlFor = (hero, view) => URLS[`${slug(hero.faction)}/${artName(hero)}-${view}`] ?? URLS[`${slug(hero.faction)}/${slug(hero.artAs ?? hero.nom)}-${view}`];

// url → { img, box } une fois chargée et mesurée ; 'loading' ; ou null si l'image est illisible.
const cache = new Map();

/** Taille de travail : bien assez pour l'affichage, et rapide à détourer. */
const WORK_SIZE = 640;

/**
 * Prépare l'image : réduction, puis suppression du fond si elle n'a pas de vraie transparence
 * (les IA livrent souvent un fond blanc, gris ou un faux damier dessiné dans l'image).
 */
function prepare(img) {
  const k = Math.min(1, WORK_SIZE / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, w, h);
  const image = ctx.getImageData(0, 0, w, h);
  if (removeBackground(image.data, w, h)) ctx.putImageData(image, 0, 0);
  return c;
}

/** Couleurs dominantes du bord de l'image (fond uni ou cases d'un damier). */
function borderColors(d, w, h) {
  const bins = new Map();
  let total = 0;
  const add = (x, y) => {
    const i = (y * w + x) * 4;
    const key = `${d[i] >> 4},${d[i + 1] >> 4},${d[i + 2] >> 4}`;
    const b = bins.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
    b.n++; b.r += d[i]; b.g += d[i + 1]; b.b += d[i + 2];
    bins.set(key, b); total++;
  };
  for (let x = 0; x < w; x++) { add(x, 0); add(x, h - 1); }
  for (let y = 1; y < h - 1; y++) { add(0, y); add(w - 1, y); }
  return [...bins.values()].filter((b) => b.n >= total * 0.04).map((b) => [b.r / b.n, b.g / b.n, b.b / b.n]);
}

/** Rend transparent le fond relié au bord, et les trous de fond enclavés assez grands. Modifie `d`. */
function removeBackground(d, w, h) {
  const n = w * h;
  let opaqueBorder = 0, border = 0;
  for (let x = 0; x < w; x++) { border += 2; opaqueBorder += (d[x * 4 + 3] > 250) + (d[((h - 1) * w + x) * 4 + 3] > 250); }
  if (opaqueBorder < border * 0.9) return false; // vraie transparence : rien à faire

  const refs = borderColors(d, w, h);
  const TOL = 22;
  const dist = (p) => {
    let best = Infinity;
    for (const [r, g, b] of refs) best = Math.min(best, Math.max(Math.abs(d[p * 4] - r), Math.abs(d[p * 4 + 1] - g), Math.abs(d[p * 4 + 2] - b)));
    return best;
  };
  const isBg = new Uint8Array(n);
  for (let p = 0; p < n; p++) isBg[p] = dist(p) <= TOL ? 1 : 0;

  // Composantes connexes de fond : celles qui touchent le bord, ou les grands trous (ex. entre un bâton et le corps).
  const clear = new Uint8Array(n), seen = new Uint8Array(n);
  const stack = new Int32Array(n);
  const minHole = n * 0.0008;
  for (let s = 0; s < n; s++) {
    if (!isBg[s] || seen[s]) continue;
    let top = 0, size = 0, touches = false;
    stack[top++] = s; seen[s] = 1;
    const members = [];
    while (top) {
      const p = stack[--top];
      members.push(p); size++;
      const x = p % w, y = (p - x) / w;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) touches = true;
      if (x > 0 && isBg[p - 1] && !seen[p - 1]) { seen[p - 1] = 1; stack[top++] = p - 1; }
      if (x < w - 1 && isBg[p + 1] && !seen[p + 1]) { seen[p + 1] = 1; stack[top++] = p + 1; }
      if (y > 0 && isBg[p - w] && !seen[p - w]) { seen[p - w] = 1; stack[top++] = p - w; }
      if (y < h - 1 && isBg[p + w] && !seen[p + w]) { seen[p + w] = 1; stack[top++] = p + w; }
    }
    if (touches || size >= minHole) for (const p of members) clear[p] = 1;
  }

  for (let p = 0; p < n; p++) {
    if (clear[p]) { d[p * 4 + 3] = 0; continue; }
    // Bord adouci : un pixel de contour proche du fond devient semi-transparent (pas de liseré blanc).
    const x = p % w;
    const nearClear = (x > 0 && clear[p - 1]) || (x < w - 1 && clear[p + 1]) || (p >= w && clear[p - w]) || (p < n - w && clear[p + w]);
    if (nearClear) {
      const a = Math.min(1, dist(p) / (TOL * 3));
      d[p * 4 + 3] = Math.round(d[p * 4 + 3] * a);
    }
  }
  return true;
}

/** Boîte des pixels visibles (fractions de l'image) : on s'affranchit des marges laissées par l'IA. */
function measure(img) {
  const S = 256;
  const k = S / Math.max(img.width, img.height);
  const w = Math.max(1, Math.round(img.width * k)), h = Math.max(1, Math.round(img.height * k));
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 24) {
        if (x < x0) x0 = x; if (x > x1) x1 = x;
        if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
    }
  }
  if (x1 < 0) return { x: 0, y: 0, w: 1, h: 1 };
  // Socle : le bas du dessin (15 % de sa hauteur), son centre et sa largeur. Les décors posés sur un socle (pylône,
  // pierre levée, nid) s'y calent plutôt que sur tout le dessin, que des ailes ou des rubans décentrent.
  let fx0 = w, fx1 = -1;
  for (let y = Math.round(y1 - (y1 - y0) * 0.15); y <= y1; y++) {
    for (let x = x0; x <= x1; x++) if (data[(y * w + x) * 4 + 3] > 24) { if (x < fx0) fx0 = x; if (x > fx1) fx1 = x; }
  }
  return { x: x0 / w, y: y0 / h, w: (x1 - x0 + 1) / w, h: (y1 - y0 + 1) / h, foot: { cx: (fx0 + fx1 + 1) / 2 / w, w: (fx1 - fx0 + 1) / w } };
}

function load(url, onReady) {
  const hit = cache.get(url);
  if (hit !== undefined) return hit === 'loading' ? null : hit;
  cache.set(url, 'loading');
  const img = new Image();
  img.onload = () => {
    let sprite;
    try {
      const canvas = prepare(img);
      // s0 : pixels de travail par pixel source (l'image est réduite à WORK_SIZE).
      sprite = { img: canvas, w: canvas.width, h: canvas.height, s0: canvas.width / img.naturalWidth, box: measure(canvas), sizes: new Map() };
    } catch {
      sprite = { img, w: img.naturalWidth, h: img.naturalHeight, s0: 1, box: { x: 0, y: 0, w: 1, h: 1 }, sizes: new Map() };
    }
    cache.set(url, sprite);
    onReady();
  };
  img.onerror = () => cache.set(url, null);
  img.src = url;
  return null;
}

/** Force du renforcement de netteté des images réduites (0 : aucun). */
const SHARPEN = 0.4;

/**
 * Masque flou (renforcement de netteté) en croix, sur les pixels opaques seulement : les bords translucides du
 * détourage ne prennent pas de liseré.
 */
function sharpen(ctx, w, h, amount) {
  if (amount <= 0 || w < 3 || h < 3) return;
  const image = ctx.getImageData(0, 0, w, h);
  const d = image.data, s = new Uint8ClampedArray(d);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = (y * w + x) * 4;
      const up = i - w * 4, dn = i + w * 4, lf = i - 4, rt = i + 4;
      if (s[i + 3] < 250 || s[up + 3] < 250 || s[dn + 3] < 250 || s[lf + 3] < 250 || s[rt + 3] < 250) continue;
      for (let k = 0; k < 3; k++) {
        d[i + k] = s[i + k] + amount * (4 * s[i + k] - s[up + k] - s[dn + k] - s[lf + k] - s[rt + k]);
      }
    }
  }
  ctx.putImageData(image, 0, 0);
}

/**
 * Version de l'image déjà réduite à `heightPx` pixels réels (arrondi à 4 px), mise en cache :
 * le plateau se redessine en continu, on évite de refaire une réduction de qualité à chaque image.
 */
export function spriteAtHeight(sprite, heightPx) {
  const hPx = Math.max(8, Math.round(heightPx / 4) * 4);
  let c = sprite.sizes.get(hPx);
  if (!c) {
    c = document.createElement('canvas');
    c.height = hPx;
    c.width = Math.max(1, Math.round((sprite.w * hPx) / sprite.h));
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    // Forte réduction : par moitiés successives, plus fidèle qu'un seul passage.
    let src = sprite.img;
    while (src.height > c.height * 2.2) {
      const half = document.createElement('canvas');
      half.width = Math.max(1, Math.round(src.width / 2)); half.height = Math.max(1, Math.round(src.height / 2));
      const hc = half.getContext('2d');
      hc.imageSmoothingEnabled = true; hc.imageSmoothingQuality = 'high';
      hc.drawImage(src, 0, 0, half.width, half.height);
      src = half;
    }
    ctx.drawImage(src, 0, 0, c.width, c.height);
    // Réduite, une image peinte perd ses contours et ses détails (héros, décors) : on lui rend du piqué.
    if (c.height < sprite.h * 0.9) sharpen(ctx, c.width, c.height, SHARPEN);
    if (sprite.sizes.size >= 8) sprite.sizes.delete(sprite.sizes.keys().next().value);
    sprite.sizes.set(hPx, c);
  }
  return c;
}

/**
 * Orientation à l'écran : 'se' (bas-droite, +x), 'sw' (bas-gauche, +y), 'ne' (haut-droite, −y), 'nw' (haut-gauche, −x).
 */
export function dirFrom(dx, dy) {
  if (!dx && !dy) return null;
  if (Math.abs(dx) >= Math.abs(dy)) return dx > 0 ? 'se' : 'nw';
  return dy > 0 ? 'sw' : 'ne';
}

/**
 * Un héros immobile regarde l'ennemi vivant le plus proche. Un ennemi invisible (Tapi dans l'ombre)
 * passe inaperçu : personne ne se tourne vers lui, même s'il vient se placer tout près.
 */
export function idleDir(hero, heroes) {
  let best = null, bd = Infinity;
  for (const o of heroes) {
    if (!o.alive || !o.placed || o.team === hero.team || o.invisible) continue;
    const d = Math.abs(o.x - hero.x) + Math.abs(o.y - hero.y);
    if (d < bd) { bd = d; best = o; }
  }
  return (best && dirFrom(best.x - hero.x, best.y - hero.y)) ?? (hero.team === 'A' ? 'se' : 'nw');
}

/**
 * Image à dessiner pour ce héros dans cette direction : { img, box, flip } ou null (→ médaillon).
 * Sans vue de dos, on garde la vue de face en conservant le côté gauche/droite.
 */
export function heroSprite(hero, dir, onReady) {
  const front = urlFor(hero, 'se'), back = urlFor(hero, 'ne');
  const wantBack = dir === 'ne' || dir === 'nw';
  const flip = dir === 'sw' || dir === 'nw';
  const url = wantBack ? (back ?? front) : (front ?? back);
  if (!url) return null;
  const s = load(url, onReady);
  return s && { ...s, flip };
}

/**
 * Socle d'orbe d'une arène (docs/prompts-orbes.md) : `tiles/<arène>/orbe.png`, 2 vignettes carrées côte à côte
 * (vide, puis chargée), alvéole au centre de chaque vignette (socle entier centré). Ou null.
 */
const ORB_CELL_URLS = import.meta.glob('../assets/tiles/*/orbe.png', { eager: true, import: 'default' });
const ORB_CELL_IMAGES = new Map();
/** URL de la planche du socle d'orbe d'une arène, ou undefined. */
export const orbCellUrl = (arena) => ORB_CELL_URLS[`../assets/tiles/${arena}/orbe.png`];
export function orbCellSheet(arena, onReady) {
  const url = ORB_CELL_URLS[`../assets/tiles/${arena}/orbe.png`];
  if (!url) return null;
  let img = ORB_CELL_IMAGES.get(url);
  if (!img) { img = new Image(); img.onload = () => onReady?.(); img.src = url; ORB_CELL_IMAGES.set(url, img); }
  return img.complete && img.naturalWidth ? img : null;
}

/**
 * Portail debout d'une arène (docs/prompts-portails.md) : `tiles/<arène>/portail.png`, 5 images × 2 lignes (paire
 * turquoise A-B, puis paire rose C-D), et ses mesures dans tiles/portails.json ({ frames, w, h, ax, ay, hole }) :
 * (ax, ay) est le centre du dessus du socle, `hole` le cadre de l'ouverture. Ou null.
 */
const PORTAL_URLS = import.meta.glob('../assets/tiles/*/portail*.png', { eager: true, import: 'default' });
const PORTAL_META = Object.values(import.meta.glob('../assets/tiles/portails.json', { eager: true, import: 'default' }))[0] ?? {};
const PORTAL_IMAGES = new Map();
/** Portail d'une arène pour la fiche : { url, frames, w, h } (sa variante de saison si elle existe), ou null. */
export function portalArt(arena, season) {
  const sea = season && PORTAL_URLS[`../assets/tiles/${arena}/portail-${season}.png`] && PORTAL_META[`${arena}-${season}`];
  const url = PORTAL_URLS[`../assets/tiles/${arena}/portail${sea ? `-${season}` : ''}.png`], meta = PORTAL_META[sea ? `${arena}-${season}` : arena];
  return url && meta ? { url, ...meta } : null;
}
export function portalSprite(arena, onReady, season, view = 0) {
  // Saison (Clairière) : portail-<saison>.png et son entrée `<arène>-<saison>` dans portails.json, s'ils existent.
  const sea = season && PORTAL_URLS[`../assets/tiles/${arena}/portail-${season}.png`] && PORTAL_META[`${arena}-${season}`];
  // Vue tournée (90, 180, 270) : portail[-<saison>]-<angle>.png et son entrée `<arène>[-<saison>]-<angle>`, s'ils
  // existent (la porte vue de côté ou de dos) ; sinon la porte de face.
  const base = `portail${sea ? `-${season}` : ''}`, key = sea ? `${arena}-${season}` : arena;
  const turned = view && PORTAL_URLS[`../assets/tiles/${arena}/${base}-${view}.png`] && PORTAL_META[`${key}-${view}`];
  const url = PORTAL_URLS[`../assets/tiles/${arena}/${base}${turned ? `-${view}` : ''}.png`], meta = PORTAL_META[turned ? `${key}-${view}` : key];
  if (!url || !meta) return null;
  let img = PORTAL_IMAGES.get(url);
  if (!img) { img = new Image(); img.onload = () => onReady?.(); img.src = url; PORTAL_IMAGES.set(url, img); }
  return img.complete && img.naturalWidth ? { img, ...meta } : null;
}

// Socles de l'écran de sélection (docs/prompts-cadres.md, « Socles de faction ») : src/assets/ui/socles/<faction>.webp.
const SOCLE_FILES = import.meta.glob('../assets/ui/socles/*.{webp,png}', { eager: true, query: '?url', import: 'default' });
const SOCLE_URLS = Object.fromEntries(
  Object.entries(SOCLE_FILES).map(([path, url]) => [path.replace('../assets/ui/socles/', '').replace(/\.\w+$/, ''), url]),
);
/** Hauteur des pieds du héros au-dessus du bas du socle, en part de sa largeur (le milieu du plateau, un peu en avant). */
const SOCLE_FEET = {
  devian: 0.31, drakko: 0.31, elfe: 0.32, gnome: 0.33, hexapoda: 0.33, kawap: 0.32, nain: 0.33, nalga: 0.34, necro: 0.31, scribs: 0.31, zamba: 0.32, kosmo: 0.41, qomirs: 0.3, shado: 0.33,
  'elfe-nuit': 0.37,
};
/** Socle peint de la faction du héros ({ url, feet }), s'il existe (sinon l'écran dessine un disque). */
export const factionSocle = (hero) => {
  // Héros de nuit (Elyth) : le socle de nuit de sa faction (<faction>-nuit.webp), s'il existe.
  const f = slug(hero.faction), key = hero.face === 'nuit' && SOCLE_URLS[`${f}-nuit`] ? `${f}-nuit` : f;
  return SOCLE_URLS[key] && { url: SOCLE_URLS[key], feet: SOCLE_FEET[key] ?? 0.2 };
};

// Cadres de l'arbre des talents et anneau des caractéristiques, propres à chaque faction (docs/prompts-cadres.md,
// « Cadres de talents ») : src/assets/ui/talents/<faction>-losange.webp, -rond.webp, -roue.webp. Sans fichier, les
// cadres dorés communs (src/assets/ui/selection) servent.
const TALENT_FILES = import.meta.glob('../assets/ui/talents/*.webp', { eager: true, query: '?url', import: 'default' });
const TALENT_URLS = Object.fromEntries(
  Object.entries(TALENT_FILES).map(([path, url]) => [path.replace('../assets/ui/talents/', '').replace(/\.\w+$/, ''), url]),
);
/** { losange, rond, roue } de la faction du héros (chacun undefined s'il manque). */
export const talentFrames = (hero) => {
  const f = slug(hero.faction);
  return { losange: TALENT_URLS[`${f}-losange`], rond: TALENT_URLS[`${f}-rond`], roue: TALENT_URLS[`${f}-roue`] };
};

// Taille du héros en présentation (sélection, fiche) : 1 = toute la place au-dessus du socle. Les petits peuples
// (Gnomes, Scribs, Nains) y sont plus petits, sans l'écart du plateau (racine de la taille réelle, plancher 0,62) ;
// PRESENT_SCALE corrige un héros dont l'image remplit mal la place (trop large, trop haut).
// Kumado : plus large que haut (réservoirs, éventail, flamme), réduit pour tenir entier dans la colonne.
// Kosmo : Mira, Rigel, Sirius et Vega, tout en hauteur, paraissaient trop grands.
const PRESENT_SCALE = {
  'hexapoda/akito': 0.82, 'drakko/kalha': 0.88, 'hexapoda/kumado': 0.72,
  'kosmo/mira': 0.9, 'kosmo/rigel': 0.97, 'kosmo/sirius': 0.97, 'kosmo/vega': 0.9,
};
export function presentScale(hero) {
  if (!hero?.faction) return 1;
  const k = `${slug(hero.faction)}/${slug(hero.nom)}`;
  if (PRESENT_SCALE[k]) return PRESENT_SCALE[k];
  return Math.max(0.62, Math.min(1, Math.sqrt(heroSize(hero).body)));
}

/**
 * Images d'une cinématique de héros (écran des factions) : ses poses de combat et ses animations de compétence,
 * chacune avec son point d'appui (ax, ay) et sa hauteur de référence (ref), pour les caler sur un même sol.
 * { poses: { idle, prep, strike }, skills: [{ name, ref, frames: [{ url, ax, ay }] }] }.
 */
export function heroCinematic(hero) {
  const f = slug(hero.faction), n = slug(hero.nom);
  const pm = POSE_META[`../assets/heroes/${f}/poses/poses.json`]?.[n];
  const poses = {};
  for (const name of ['idle', 'prep', 'strike']) {
    const url = POSE_URLS[`${f}/${n}-${name}`], at = pm?.frames?.[name];
    if (url && at) poses[name] = { url, ax: at.ax, ay: at.ay, ref: pm.ref };
  }
  const all = SKILL_META[`../assets/heroes/${f}/skills/skills.json`]?.[n] ?? {};
  const skills = Object.entries(all).map(([name, m]) => ({
    name, ref: m.ref,
    frames: m.frames.map((at, i) => ({ url: SKILL_URLS[`${f}/${n}-${slug(name)}-${i + 1}`], ax: at.ax, ay: at.ay })).filter((fr) => fr.url),
  })).filter((s) => s.frames.length === 5);
  return { poses, skills };
}

/** Le héros a-t-il une animation pour cette compétence (nom tel que dans HerosData) ? */

// Animation de sélection (scripts/signature-sheet.mjs) : src/assets/heroes/<faction>/anim/<nom>-selection-<images>-<ms>ms.webp,
// une rangée d'images de même largeur, le héros calé sur ses pieds d'une image à l'autre.
const SELECTION_ANIMS = Object.fromEntries(
  Object.entries(import.meta.glob('../assets/heroes/*/anim/*-selection-*.webp', { eager: true, query: '?url', import: 'default' }))
    .map(([path, url]) => {
      const m = path.match(/heroes\/([^/]+)\/anim\/(.+)-selection-(\d+)(?:-(\d+)ms)?\.webp$/);
      return m && [`${m[1]}/${m[2]}`, { url, frames: Number(m[3]), ms: Number(m[4] ?? 170) }];
    }).filter(Boolean),
);
/** Animation de sélection du héros ({ url, frames, ms }), ou undefined. */
export const heroSelectionAnim = (hero) => hero && SELECTION_ANIMS[`${slug(hero.faction)}/${artName(hero)}`];

/** Vrai si le héros a de quoi remplir sa cinématique de présentation : une vidéo, des poses ou une animation de sort. */
export function hasPresentation(hero) {
  if (!hero) return false;
  if (VIDEO_URLS[`${slug(hero.faction)}/${slug(hero.nom)}`]) return true;
  if (heroSelectionAnim(hero)) return true;
  const c = heroCinematic(hero);
  return c.skills.length > 0 || Object.keys(c.poses).length > 0;
}
/** Le héros a-t-il ses poses d'élan et de frappe (l'enchaînement de combat de sa présentation) ? */
export const hasFightPoses = (hero) => { const { poses } = heroCinematic(hero); return !!(poses.prep && poses.strike); };
export const hasCinematic = (hero, name) => !!hero && heroCinematic(hero).skills.some((s) => s.name === name);

// Vidéo d'un héros (facultative) : src/assets/heroes/<faction>/videos/<nom>.mp4|webm. Elle remplace la cinématique.
const VIDEO_FILES = import.meta.glob('../assets/heroes/*/videos/*.{mp4,webm}', { eager: true, query: '?url', import: 'default' });
const VIDEO_URLS = Object.fromEntries(
  Object.entries(VIDEO_FILES).map(([path, url]) => [path.replace('../assets/heroes/', '').replace('/videos/', '/').replace(/\.\w+$/, ''), url]),
);
export const heroVideoUrl = (hero) => VIDEO_URLS[`${slug(hero.faction)}/${slug(hero.nom)}`];

/** Illustration de l'événement propre à une arène (bison esprit, mains des trépassés, tempête, grande vague), sinon
 *  l'emblème de sa faction. Ce sont les mêmes peintures que les fenêtres d'annonce de ces événements. */
const EVENT_ART = import.meta.glob('../assets/tiles/{kawap/bison-esprit,necro/mains-mortes,devian/tempete,nalga/vague,zamba/migration-annonce,kosmo/meteorites-annonce,qomirs/offrande-annonce}.{png,webp}', { eager: true, query: '?url', import: 'default' });
const eventArt = (name) => Object.entries(EVENT_ART).find(([k]) => k.includes(`/${name}.`))?.[1];
const ARENA_EVENT_ART = [['meteors', 'meteorites-annonce'], ['offrande', 'offrande-annonce'], ['migration', 'migration-annonce'], ['bison', 'bison-esprit'], ['hands', 'mains-mortes'], ['iceStorm', 'tempete'], ['depths', 'vague']];
export const arenaIconUrl = (map) => {
  if (!map) return null;
  const hit = ARENA_EVENT_ART.find(([flag, name]) => map[flag] && eventArt(name));
  return hit ? eventArt(hit[1]) : factionEmblemUrl(map.faction);
};
/** Vrai quand l'arène a une illustration d'événement (à afficher en peinture recadrée, pas en emblème). */
export const hasArenaArt = (map) => !!map && ARENA_EVENT_ART.some(([flag, name]) => map[flag] && eventArt(name));
