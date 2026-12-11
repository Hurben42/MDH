/**
 * Gabarit de la Clairière des saisons (Elfes) : la grille 18 × 18 au centre d'une clairière ronde, bordée d'un bois
 * circulaire ; un ruisseau en anneau autour de l'îlot du chêne ancestral, quatre gués de pierres plates
 * (docs/prompts-arenes.md). Une seule peinture par saison sert aux quatre vues : le ruisseau est identique d'un quart
 * de tour à l'autre ; tout ce qui se dresse (chêne, arbres, rochers, statue, buissons, portails, bases) est posé par
 * le jeu, en 4 vues.
 *
 *     node scripts/arene-clairiere-gabarit.mjs
 *
 * Écrit docs/gabarits/plateau-elfe.png, 1536 × 1536, sur fond magenta, et ses coins dans plateau-elfe.json (à
 * remesurer sur l'image peinte). Code couleur :
 *   - damier vert-gris : l'herbe de la clairière (rien qui se dresse) ;
 *   - cyan : le ruisseau · beige : les gués (pierres plates, franchissables) ;
 *   - vert vif : pied d'un décor posé par le jeu (arbre, rocher, statue, buisson, portail, base) · bleu : le chêne (2 × 2) ;
 *   - vert pâle : l'herbe de la clairière autour de la grille ;
 *   - vert sombre : le bois, haut à l'arrière (haut de l'image) · olive : le bois bas à l'avant (fougères, souches) ;
 *   - brun : l'épaisseur du sol et la motte de terre et de racines dessous.
 */
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { arenaById } from '../src/engine/maps.js';

const arena = arenaById('elfe');
const N = arena.width;
const S = 1536, TW = 56, TH = TW / 2, SIDE = 36;
const CENTER = [S / 2, 640];
const iso = (x, y) => [CENTER[0] + ((x - y) * TW) / 2, CENTER[1] + ((x + y - N) * TH) / 2];
/** Cercle de rayon `r` (en cases) autour du centre de la grille, vu en isométrie (une ellipse). */
const circle = (r, dy = 0, n = 96) => Array.from({ length: n }, (_, k) => {
  const a = (2 * Math.PI * k) / n, [px, py] = iso(N / 2 + r * Math.cos(a), N / 2 + r * Math.sin(a));
  return [px, py + dy];
});
const poly = (pts, fill, stroke = 'none') => `<polygon points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`;

const R_CLEAR = (N / 2) * Math.SQRT2 + 1.2; // bord de la clairière : juste au-delà des coins de la grille
const R_WOOD = R_CLEAR + 3.2;               // bord extérieur du bois
const outer = circle(R_WOOD);
const xs = outer.map((p) => p[0]);
const minX = Math.min(...xs), maxX = Math.max(...xs);
const parts = [];
// Masse sous le bois : l'épaisseur du sol, puis une motte de terre et de racines qui s'amenuise.
parts.push(poly([[minX, CENTER[1] + SIDE], [minX + 170, 1080], [S / 2, 1220], [maxX - 170, 1080], [maxX, CENTER[1] + SIDE]], 'rgb(112,84,60)'));
parts.push(poly(circle(R_WOOD, SIDE), 'rgb(92,66,46)'));
// Le bois : bas à l'avant (fougères, souches), haut à l'arrière (moitié du haut de l'image) pour ne rien cacher.
parts.push(poly(outer, 'rgb(120,140,60)'));
const back = outer.filter((p) => p[1] <= CENTER[1]).sort((a, b) => a[0] - b[0]);
parts.push(poly([...back, [back.at(-1)[0], CENTER[1]], [back[0][0], CENTER[1]]], 'rgb(34,84,46)'));
// La clairière : herbe autour de la grille.
parts.push(poly(circle(R_CLEAR), 'rgb(176,206,140)'));
// Grille : damier, ruisseau, gués, pieds de décors.
const cells = new Map();
const k = (x, y) => `${x},${y}`;
for (const o of arena.obstacles) cells.set(k(o.x, o.y), o.kind === 'ruisseau' ? 'rgb(64,200,230)' : o.kind === 'chene' ? 'rgb(40,96,220)' : 'rgb(24,170,60)');
for (const p of [...(arena.portals ?? []), ...(arena.bases ?? [])]) cells.set(k(p.x, p.y), 'rgb(24,170,60)');
// Gués : les cases d'herbe sur l'anneau du ruisseau, de part et d'autre de chaque axe.
const c = (N - 1) / 2;
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
  const d = Math.hypot(x - c, y - c);
  if (d >= 4.3 && d < 5.35 && !cells.has(k(x, y))) cells.set(k(x, y), 'rgb(214,196,150)');
}
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
  const fill = cells.get(k(x, y)) ?? ((x + y) % 2 ? 'rgb(150,162,132)' : 'rgb(130,142,114)');
  parts.push(poly([iso(x, y), iso(x + 1, y), iso(x + 1, y + 1), iso(x, y + 1)], fill, 'rgb(60,66,54)'));
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}"><rect width="100%" height="100%" fill="#ff00ff"/>${parts.join('')}</svg>`;
const out = new URL('../docs/gabarits/plateau-elfe.png', import.meta.url).pathname;
await sharp(Buffer.from(svg)).png().toFile(out);
const corners = { top: iso(0, 0), left: iso(0, N), right: iso(N, 0), bottom: iso(N, N) };
writeFileSync(out.replace('.png', '.json'), JSON.stringify(Object.fromEntries(Object.entries(corners).map(([n, p]) => [n, p.map((v) => Math.round(v * 10) / 10)])), null, 1));
console.log(out, corners);
