/**
 * Prépare une animation signature (docs/prompts-personnages.md § 7) et la range au bon endroit, sans toucher au
 * dessin. Deux façons de l'utiliser :
 *
 * A. Une image par pose (recommandé : chaque pose garde la netteté de la référence) :
 *   node scripts/signature-sheet.mjs <pose1> <pose2> … <poseN> <faction> <héros> [options]
 *   ex. node scripts/signature-sheet.mjs ~/Downloads/honur-{1,2,3,4,5,6}.png devian honur --ms 140 --tenir 4:3
 *
 * B. Une planche déjà assemblée (une rangée de N images de même largeur) :
 *   node scripts/signature-sheet.mjs <planche> <faction> <héros> --images N [options]
 *   (si le nom suit `<nom>-selection-<N>[-<ms>ms]`, N et la durée en sont lus)
 *
 * Options :
 *   --ms 140        durée d'une image (ms), 140 par défaut
 *   --tenir 4:3     garde la pose 4 trois fois plus longtemps (l'image est répétée) ; répétable : --tenir 4:3 --tenir 1:2
 *   --decale 3:0:-60  point d'appui de la pose 3 déplacé (px) : quand le bas de la silhouette n'est pas les pieds
 *                   (cercle au sol, cape qui traîne), on le remonte jusqu'aux pieds
 *   --echelle 3:0.95  corrige la taille d'une pose dessinée un peu trop grande ou trop petite par le générateur
 *   --hauteur 1024  hauteur maximale d'une image (px), 1024 par défaut (la référence `-se` fait ~840 px)
 *   --qualite 90    qualité WebP, 90 par défaut (net, sans bavure visible sur les aplats et les arêtes)
 *   --competence "Nom"  au lieu d'une animation signature, écrit les 5 poses comme ANIMATION DE COMPÉTENCE (comme
 *                   skill-sheet.py) : src/assets/heroes/<faction>/skills/<héros>-<compétence>-1…5.png et l'entrée de
 *                   skills.json ({ sheet, ref, frames: [{ ax, ay } × 5] }) ; --ms et --tenir sont alors ignorés
 *   --sans-rose     héros sans rose ni violet (Scribs aux plumes blanches…) : la teinte rosée que le fond magenta laisse
 *                   dans le dessin (plumes, fourrure claire) est ramenée à une couleur neutre, comme pose-sheet.py
 *
 * Ce que fait le script :
 *   1. détourage : un fond uni magenta (#FF00FF) relié au bord de l'image devient transparent, et le liseré rose
 *      laissé sur les contours est retiré (une image déjà transparente est gardée telle quelle) ;
 *   2. alignement : chaque pose est calée sur ses pieds (milieu du bas de la silhouette), pour que le héros ne
 *      glisse pas d'une image à l'autre ; la pose 1 sert de repère ;
 *   3. rognage commun au plus juste (même cadre pour toutes les images), pixels invisibles vidés ;
 *   4. hauteur plafonnée, puis WebP avec transparence (effort maximal).
 * Résultat : src/assets/heroes/<faction>/anim/<héros>-selection-<N>-<ms>ms.webp (les anciennes planches du héros
 * sont remplacées). Le script affiche les dimensions, le poids et la mémoire une fois décodée.
 */
import { readFileSync, writeFileSync, readdirSync, unlinkSync, mkdirSync, statSync } from 'node:fs';
import { join, basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const USAGE = `Usage :
  node scripts/signature-sheet.mjs <pose1> … <poseN> <faction> <héros> [--ms 140] [--tenir 4:3] [--echelle 3:0.95] [--hauteur 1024] [--qualite 90]
  node scripts/signature-sheet.mjs <planche> <faction> <héros> --images N [--ms 140] [--hauteur 1024] [--qualite 90]`;

// --- Arguments ----------------------------------------------------------------------------------------------
const args = process.argv.slice(2);
const opts = { tenir: [], echelle: [], decale: [] };
for (let i = 0; i < args.length;) {
  if (!args[i].startsWith('--')) { i++; continue; }
  if (args[i] === '--sans-rose') { opts.sansRose = true; args.splice(i, 1); continue; }
  // --avec-rose : héros au rose vif (Amanda), planche sur fond vert déjà détourée par fond-vert.py : pas de nettoyage du magenta.
  if (args[i] === '--avec-rose') { opts.avecRose = true; args.splice(i, 1); continue; }
  if (args[i] === '--competence') { opts.competence = args[i + 1]; args.splice(i, 2); continue; }
  const name = args[i].slice(2), value = args[i + 1];
  if (value === undefined) { console.error(`${args[i]} : valeur manquante.\n${USAGE}`); process.exit(1); }
  if (name === 'tenir' || name === 'echelle' || name === 'decale') opts[name].push(value.split(':').map(Number));
  else opts[name] = Number(value);
  args.splice(i, 2);
}
if (args.length < 3) { console.error(USAGE); process.exit(1); }
const hero = args.pop(), faction = args.pop(), inputs = args;
const maxH = opts.hauteur ?? 1024;
const quality = opts.qualite ?? 90;

// --- Lecture ------------------------------------------------------------------------------------------------
/** Image en pixels RGBA : { data, w, h }. */
async function readRgba(file) {
  const { data, info } = await sharp(readFileSync(file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height };
}
/** Découpe une rangée de `n` images de même largeur (planche déjà assemblée, ex. l'ancienne planche de 30 images). */
function splitStrip(img, n) {
  const fw = img.w / n;
  return Array.from({ length: n }, (_, i) => {
    const xs = Math.round(i * fw), w = Math.round((i + 1) * fw) - xs;
    const data = Buffer.alloc(w * img.h * 4);
    for (let y = 0; y < img.h; y++) img.data.copy(data, y * w * 4, (y * img.w + xs) * 4, (y * img.w + xs + w) * 4);
    return { data, w, h: img.h };
  });
}

let ms = opts.ms ?? 140;
let poses, planche = null;
if (inputs.length === 1) {
  const named = basename(inputs[0]).match(/-selection-(\d+)(?:-(\d+)ms)?\./);
  const n = opts.images ?? (named ? Number(named[1]) : null);
  if (!n) { console.error(`Une seule image : c'est une planche, ajoutez --images N.\n${USAGE}`); process.exit(1); }
  if (opts.ms == null && named?.[2]) ms = Number(named[2]);
  planche = { img: await readRgba(inputs[0]), n };
} else {
  poses = await Promise.all(inputs.map(readRgba));
}

// --- 1. Détourage du fond magenta -----------------------------------------------------------------------------
/** « Magenta-ité » d'un pixel : rouge et bleu forts, vert faible (0 = pas du tout). */
const magenta = (d, i) => Math.max(0, Math.min(d[i], d[i + 2]) - d[i + 1]);
function removeMagenta(img) {
  const { data: d, w, h } = img;
  // Image déjà transparente (bords transparents) : rien à faire.
  let clearEdge = 0, edge = 0;
  for (let x = 0; x < w; x++) for (const y of [0, h - 1]) { edge++; if (d[(y * w + x) * 4 + 3] < 16) clearEdge++; }
  if (clearEdge > edge * 0.6) return false;
  // Fond = pixels magenta reliés au bord, plus les trous de fond fermés (entre un bras et le corps…) repérés par
  // leur magenta pur (#FF00FF, absent du dessin). Le violet ou le rose du héros, moins saturés, ne sont pas touchés.
  const bg = new Uint8Array(w * h), queue = [];
  const push = (x, y) => {
    const p = y * w + x;
    if (bg[p] || magenta(d, p * 4) < 110) return;
    bg[p] = 1; queue.push(p);
  };
  const pure = (i) => d[i] > 200 && d[i + 2] > 200 && d[i + 1] < 70;
  for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
  for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
  for (let p = 0; p < w * h; p++) if (pure(p * 4)) push(p % w, Math.floor(p / w));
  while (queue.length) {
    const p = queue.pop(), x = p % w, y = (p - x) / w;
    if (x > 0) push(x - 1, y); if (x < w - 1) push(x + 1, y);
    if (y > 0) push(x, y - 1); if (y < h - 1) push(x, y + 1);
  }
  // Contour : les pixels à 1 ou 2 px du fond (le lissage du générateur mélange le héros et le magenta sur ~2 px).
  const near = new Uint8Array(w * h);
  for (let pass = 0; pass < 2; pass++) {
    const src = pass ? near.slice() : bg;
    for (let p = 0; p < w * h; p++) {
      if (bg[p] || near[p]) continue;
      const x = p % w;
      if ((x > 0 && src[p - 1]) || (x < w - 1 && src[p + 1]) || (p >= w && src[p - w]) || (p < w * (h - 1) && src[p + w])) near[p] = 1;
    }
  }
  for (let p = 0; p < w * h; p++) {
    const i = p * 4;
    if (bg[p]) { d[i] = d[i + 1] = d[i + 2] = d[i + 3] = 0; continue; }
    if (!near[p]) continue;
    // Transparence partielle selon le reste de magenta, puis le rose est retiré (rouge et bleu ramenés au vert).
    const m = magenta(d, i);
    if (m > 12) {
      d[i + 3] = Math.round(d[i + 3] * Math.max(0, Math.min(1, (150 - m) / 130)));
      d[i] -= m; d[i + 2] -= m;
    }
  }
  return true;
}

// --- 2. Mesures : silhouette et point d'appui (pieds) ---------------------------------------------------------
function measure(img) {
  const { data: d, w, h } = img;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (d[(y * w + x) * 4 + 3] > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (x1 < 0) return null;
  // Pieds : milieu des pixels opaques dans la bande du bas (6 % de la hauteur de la silhouette).
  const band = Math.max(2, Math.round((y1 - y0 + 1) * 0.06));
  let sx = 0, n = 0;
  for (let y = y1 - band + 1; y <= y1; y++) for (let x = x0; x <= x1; x++) if (d[(y * w + x) * 4 + 3] > 24) { sx += x; n++; }
  return { x0, y0, x1, y1, fx: sx / n, fy: y1 };
}

/**
 * Découpe une planche générée : les poses sont séparées par des colonnes vides (écarts irréguliers). On garde les
 * `n` blocs de colonnes occupées, en recollant les morceaux d'une même pose (bout d'arme, mèche) séparés par un
 * petit écart. Si les poses se touchent, découpe en `n` parts égales (avec un avertissement).
 */
/**
 * Découpe par silhouettes : chaque pose est un ensemble de pixels d'un seul tenant. Les n plus grandes taches sont
 * les poses ; les petits morceaux détachés (pointe de plume, flamme, ruban) rejoignent la pose la plus proche. Les armes
 * qui se croisent en colonnes sans se toucher restent ainsi à la bonne pose. Renvoie null si les poses se touchent.
 */
function splitByShapes(img, n) {
  const { data: d, w, h } = img;
  const label = new Int32Array(w * h).fill(-1);
  const comps = [];
  const stack = [];
  for (let p0 = 0; p0 < w * h; p0++) {
    if (label[p0] >= 0 || d[p0 * 4 + 3] <= 24) continue;
    const c = { id: comps.length, n: 0, x0: w, y0: h, x1: -1, y1: -1 };
    label[p0] = c.id; stack.push(p0);
    while (stack.length) {
      const p = stack.pop(), x = p % w, y = (p - x) / w;
      c.n++; if (x < c.x0) c.x0 = x; if (x > c.x1) c.x1 = x; if (y < c.y0) c.y0 = y; if (y > c.y1) c.y1 = y;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const q = ny * w + nx;
        if (label[q] < 0 && d[q * 4 + 3] > 24) { label[q] = c.id; stack.push(q); }
      }
    }
    comps.push(c);
  }
  const big = [...comps].sort((a, b) => b.n - a.n).slice(0, n);
  // Les n plus grandes taches doivent être des corps entiers, pas un morceau : la n-ième doit peser au moins 25 % de
  // la plus grande (sinon deux poses se touchent et forment une seule tache).
  if (big.length < n || big[n - 1].n < big[0].n * 0.25) return null;
  big.sort((a, b) => a.x0 - b.x0);
  const owner = new Int32Array(comps.length).fill(-1);
  big.forEach((c, i) => { owner[c.id] = i; });
  // Morceaux détachés : vers la pose dont le cadre est le plus proche.
  const gap = (c, b) => Math.max(0, b.x0 - c.x1, c.x0 - b.x1) + Math.max(0, b.y0 - c.y1, c.y0 - b.y1);
  for (const c of comps) {
    if (owner[c.id] >= 0) continue;
    let best = 0;
    big.forEach((b, i) => { if (gap(c, b) < gap(c, big[best])) best = i; });
    owner[c.id] = best;
    const b = big[best];
    b.x0 = Math.min(b.x0, c.x0); b.x1 = Math.max(b.x1, c.x1); b.y0 = Math.min(b.y0, c.y0); b.y1 = Math.max(b.y1, c.y1);
  }
  return big.map((b, i) => {
    const xs = Math.max(0, b.x0 - 2), cw = Math.min(w - 1, b.x1 + 2) - xs + 1;
    const data = Buffer.alloc(cw * h * 4);
    for (let y = 0; y < h; y++) for (let x = xs; x < xs + cw; x++) {
      const p = y * w + x;
      if (label[p] >= 0 && owner[label[p]] === i) d.copy(data, (y * cw + x - xs) * 4, p * 4, p * 4 + 4);
    }
    return { data, w: cw, h };
  });
}

function splitSheet(img, n) {
  const shapes = splitByShapes(img, n);
  if (shapes) return shapes;
  const { data: d, w, h } = img;
  const used = new Uint8Array(w);
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (d[(y * w + x) * 4 + 3] > 24) { used[x] = 1; break; }
  const runs = [];
  for (let x = 0; x < w; x++) {
    if (!used[x]) continue;
    if (runs.length && x - runs.at(-1).b <= 3) runs.at(-1).b = x; else runs.push({ a: x, b: x });
  }
  while (runs.length > n) {
    // Recolle les deux blocs voisins séparés par le plus petit écart.
    let best = 0;
    for (let i = 1; i < runs.length - 1; i++) if (runs[i + 1].a - runs[i].b < runs[best + 1].a - runs[best].b) best = i;
    runs.splice(best, 2, { a: runs[best].a, b: runs[best + 1].b });
  }
  // Poses qui se touchent (une cape, une aile) : on coupe le bloc le plus large là où la silhouette est la plus
  // fine (colonne la moins remplie, dans le tiers central du bloc).
  if (runs.length < n) {
    const fill = new Uint32Array(w);
    for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (d[(y * w + x) * 4 + 3] > 24) fill[x]++;
    while (runs.length < n) {
      const i = runs.reduce((best, r, j) => (r.b - r.a > runs[best].b - runs[best].a ? j : best), 0);
      const { a, b } = runs[i];
      const lo = a + Math.round((b - a) / 3), hi = b - Math.round((b - a) / 3);
      let cut = lo;
      for (let x = lo; x <= hi; x++) if (fill[x] < fill[cut]) cut = x;
      runs.splice(i, 1, { a, b: cut }, { a: cut + 1, b });
      console.warn(`Attention : deux poses se touchent ; coupure à x = ${cut} (${fill[cut]} px de haut). Vérifiez le résultat.`);
    }
  }
  return runs.map(({ a, b }) => {
    const xs = Math.max(0, a - 2), cw = Math.min(w - 1, b + 2) - xs + 1;
    const data = Buffer.alloc(cw * h * 4);
    for (let y = 0; y < h; y++) d.copy(data, y * cw * 4, (y * w + xs) * 4, (y * w + xs + cw) * 4);
    return { data, w: cw, h };
  });
}

// Planche : détourée en entier d'abord (c'est le fond qui sépare les poses), puis découpée.
let plancheDetouree = false;
if (planche) {
  plancheDetouree = removeMagenta(planche.img);
  poses = splitSheet(planche.img, planche.n);
}
const detoured = poses.map(removeMagenta).filter(Boolean).length;

/**
 * Restes de fond dans le dessin (même règle que pose-sheet.py) : un pixel franchement magenta n'appartient à aucun
 * personnage (il devient transparent) ; avec --sans-rose, une teinte rosée restante est ramenée au neutre.
 */
let despilled = 0;
for (const { data: d } of opts.avecRose ? [] : poses) {
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const low = Math.min(d[i], d[i + 2]);
    if (low > 130 && low - d[i + 1] > 80) { d[i] = d[i + 1] = d[i + 2] = d[i + 3] = 0; despilled++; }
    // Teinte rosée : marquée (comme pose-sheet.py), ou légère sur une couleur claire (plumes ou fourrure blanches).
    else if (opts.sansRose && Math.abs(d[i] - d[i + 2]) < 90
      && ((low > 110 && low - d[i + 1] > 40) || (low > 160 && low - d[i + 1] > 8))) {
      d[i + 1] = (d[i] + d[i + 2]) >> 1; despilled++;
    }
  }
}
// Taille corrigée à la main (--echelle pose:facteur).
for (const [i, k] of opts.echelle) {
  const p = poses[i - 1];
  if (!p || !(k > 0)) continue;
  const w = Math.max(1, Math.round(p.w * k)), h = Math.max(1, Math.round(p.h * k));
  const data = await sharp(p.data, { raw: { width: p.w, height: p.h, channels: 4 } }).resize(w, h, { kernel: 'lanczos3' }).raw().toBuffer();
  poses[i - 1] = { data, w, h };
}
const boxes = poses.map(measure);
if (boxes.some((b) => !b)) { console.error('Une pose est vide (aucun pixel opaque) : vérifiez le fond.'); process.exit(1); }
// Point d'appui corrigé à la main (--decale pose:dx:dy, en px de la pose) : quand le bas de la silhouette n'est pas les
// pieds (cercle de runes au sol, cape qui traîne…), on remonte le point d'appui de dy px (dy négatif) jusqu'aux pieds.
for (const [i, dx = 0, dy = 0] of opts.decale) { const b = boxes[i - 1]; if (b) { b.fx += dx; b.fy += dy; } }
// Avertit si une pose semble dessinée à une autre échelle (largeur des pieds très différente de la pose 1).
const ref = boxes[0], refH = ref.y1 - ref.y0 + 1;
boxes.forEach((b, i) => {
  const ratio = (b.y1 - b.y0 + 1) / refH;
  if (i && (ratio < 0.75 || ratio > 1.35)) console.warn(`Attention : la pose ${i + 1} fait ${Math.round(ratio * 100)} % de la hauteur de la pose 1 (pose différente, ou échelle à corriger avec --echelle ${i + 1}:…).`);
});

// --- 3. Calage sur les pieds, cadre commun ---------------------------------------------------------------------
// Chaque pose est placée pour que ses pieds tombent au même point (0, 0) ; le cadre commun englobe toutes les poses.
const PAD = 4;
const left = Math.min(...boxes.map((b) => b.x0 - b.fx)) - PAD, right = Math.max(...boxes.map((b) => b.x1 - b.fx)) + PAD;
const top = Math.min(...boxes.map((b) => b.y0 - b.fy)) - PAD, bottom = Math.max(0, ...boxes.map((b) => b.y1 - b.fy)) + PAD;
const fw = Math.ceil(right - left) + 1, fh = Math.ceil(bottom - top) + 1;

// Ordre de lecture : chaque pose, répétée si on la tient plus longtemps (--tenir pose:fois).
const hold = new Map(opts.tenir.map(([i, k]) => [i - 1, Math.max(1, Math.round(k))]));
const order = poses.flatMap((_, i) => Array(hold.get(i) ?? 1).fill(i));
const frames = order.length;

const sheet = Buffer.alloc(fw * frames * fh * 4);
order.forEach((pi, slot) => {
  const p = poses[pi], b = boxes[pi];
  const ox = Math.round(-left - b.fx), oy = Math.round(-top - b.fy); // position de l'image source dans la case
  for (let y = b.y0; y <= b.y1; y++) {
    const ty = y + oy;
    if (ty < 0 || ty >= fh) continue;
    for (let x = b.x0; x <= b.x1; x++) {
      const tx = x + ox;
      if (tx < 0 || tx >= fw) continue;
      const s = (y * p.w + x) * 4;
      if (p.data[s + 3] === 0) continue; // transparent : reste à zéro, sans couleur cachée
      const t = (ty * fw * frames + slot * fw + tx) * 4;
      p.data.copy(sheet, t, s, s + 4);
    }
  }
});

// --- 4 bis. Mode compétence : les 5 poses deviennent l'animation d'une compétence (format de skill-sheet.py) -------
/** Exactement `slug` de src/components/sprites.js (et de skill-sheet.py). */
const slugify = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/** Hauteur du plus gros morceau opaque (le corps : un ruban ou un oiseau détaché ne compte pas), comme skill-sheet.py. */
function bodyHeight(p) {
  const { data: d, w, h } = p, seen = new Uint8Array(w * h);
  let best = { n: 0, y0: 0, y1: 0 };
  for (let p0 = 0; p0 < w * h; p0++) {
    if (seen[p0] || d[p0 * 4 + 3] <= 60) continue;
    const c = { n: 0, y0: h, y1: -1 }, stack = [p0];
    seen[p0] = 1;
    while (stack.length) {
      const q = stack.pop(), x = q % w, y = (q - x) / w;
      c.n++; if (y < c.y0) c.y0 = y; if (y > c.y1) c.y1 = y;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy, r = ny * w + nx;
        if (nx >= 0 && ny >= 0 && nx < w && ny < h && !seen[r] && d[r * 4 + 3] > 60) { seen[r] = 1; stack.push(r); }
      }
    }
    if (c.n > best.n) best = c;
  }
  return best.y1 - best.y0 + 1;
}
if (opts.competence) {
  if (poses.length !== 5) { console.error(`Une animation de compétence a 5 images : ${poses.length} pose(s) trouvée(s).`); process.exit(1); }
  const k = Math.min(1, maxH / fh);
  const outH = Math.round(fh * k), outW = Math.max(1, Math.round(fw * k));
  const dir = join(ROOT, 'src/assets/heroes', faction, 'skills');
  mkdirSync(dir, { recursive: true });
  const base = `${hero}-${slugify(opts.competence)}`;
  for (let pi = 0; pi < 5; pi++) {
    const p = poses[pi], b = boxes[pi];
    const buf = Buffer.alloc(fw * fh * 4);
    const ox = Math.round(-left - b.fx), oy = Math.round(-top - b.fy);
    for (let y = b.y0; y <= b.y1; y++) {
      const ty = y + oy;
      if (ty < 0 || ty >= fh) continue;
      for (let x = b.x0; x <= b.x1; x++) {
        const tx = x + ox, si = (y * p.w + x) * 4;
        if (tx < 0 || tx >= fw || !p.data[si + 3]) continue;
        p.data.copy(buf, (ty * fw + tx) * 4, si, si + 4);
      }
    }
    let im = sharp(buf, { raw: { width: fw, height: fh, channels: 4 } });
    if (k < 1) im = im.resize({ width: outW, height: outH, fit: 'fill', kernel: 'lanczos3' });
    writeFileSync(join(dir, `${base}-${pi + 1}.png`), await im.png({ compressionLevel: 9 }).toBuffer());
  }
  // Pieds : même point dans les 5 images (elles sont calées dessus).
  const at = { ax: Math.round(-left * k), ay: Math.round(-top * k) };
  const jsonPath = join(dir, 'skills.json');
  let json = {};
  try { json = JSON.parse(readFileSync(jsonPath, 'utf8')); } catch { /* premier fichier de la faction */ }
  json[hero] = { ...(json[hero] ?? {}), [opts.competence]: { frames: Array.from({ length: 5 }, () => ({ ...at })), ref: Math.round(bodyHeight(poses[0]) * k), sheet: basename(inputs[0]) } };
  writeFileSync(jsonPath, `${JSON.stringify(json, null, 2)}\n`);
  console.log(`${base}-1…5.png + skills.json (${hero} : ${opts.competence})`);
  console.log(`  image : ${outW}×${outH} px · pieds (${at.ax}, ${at.ay}) · corps de la pose 1 : ${json[hero][opts.competence].ref} px`);
  process.exit(0);
}

// --- 4. Hauteur plafonnée, encodage -----------------------------------------------------------------------------
const k = Math.min(1, maxH / fh);
const outH = Math.round(fh * k), outFw = Math.max(1, Math.round(fw * k));
let img = sharp(sheet, { raw: { width: fw * frames, height: fh, channels: 4 } });
if (k < 1) img = img.resize({ width: outFw * frames, height: outH, fit: 'fill', kernel: 'lanczos3' });
const webp = await img.webp({ quality, alphaQuality: 100, effort: 6, smartSubsample: true }).toBuffer();

const dir = join(ROOT, 'src/assets/heroes', faction, 'anim');
mkdirSync(dir, { recursive: true });
const name = `${hero}-selection-${frames}-${ms}ms.webp`;
for (const f of readdirSync(dir)) if (f.startsWith(`${hero}-selection-`) && f !== name) unlinkSync(join(dir, f));
writeFileSync(join(dir, name), webp);

const kb = (n) => `${Math.round(n / 1024)} Ko`;
const inputSize = inputs.reduce((n, f) => n + statSync(f).size, 0);
console.log(name);
console.log(`  ${poses.length} poses → ${frames} images (${order.map((i) => i + 1).join(' ')}) · ${ms} ms · ${(frames * ms / 1000).toFixed(2)} s`);
if (plancheDetouree) console.log('  fond magenta retiré (planche)');
else if (detoured) console.log(`  fond magenta retiré sur ${detoured} pose(s)`);
if (despilled) console.log(`  ${despilled} pixel(s) de reste de fond corrigé(s)${opts.sansRose ? ' (sans rose)' : ''}`);
console.log(`  image : ${outFw}×${outH} px${k < 1 ? ` (réduite à ${Math.round(k * 100)} %)` : ''} · héros de la pose 1 : ${Math.round(refH * k)} px de haut`);
console.log(`  poids : ${kb(inputSize)} en entrée → ${kb(webp.length)} (qualité ${quality})`);
console.log(`  mémoire une fois décodée : ${((outFw * frames * outH * 4) / 1048576).toFixed(1)} Mo`);
