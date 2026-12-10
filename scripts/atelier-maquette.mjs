#!/usr/bin/env node
/**
 * Maquette d'un étage de l'Atelier à vapeur (docs/prompts-atelier.md) : le volume exact à peindre, en 3D isométrique.
 *
 *     node scripts/atelier-maquette.mjs <étage> [<vue>]      (étage 0, 1, 2 ou 3 ; vue 90, 180 ou 270)
 *
 * <vue> : la maquette vue sous un autre angle (bouton « Tourner » du jeu) ; écrit atelier-etage-<n>-<vue>.png.
 *
 * Écrit docs/gabarits/atelier-etage-<n>.png (1536 × 1536, fond magenta) : un bloc, comme une maquette en pâte à
 * modeler, dont le dessus est exactement l'étage (grille 17 × 17, mêmes formules que le jeu). Code couleur :
 *   - **case jouable = dalle de bois**, une par case, joints sombres entre les dalles (bois clair / bois foncé en
 *     alternance) : le joueur doit voir chaque case ;
 *   - liseré doré : le pourtour de la plate-forme du monte-charge (11 × 11 au centre) ;
 *   - disques orange : grilles à vapeur ;
 *   - **non jouable = tôle grise** : une bordure de métal tout autour, entre les cases et le garde-corps ;
 *   - bande claire : le garde-corps, sur le bord extérieur de la tôle ;
 *   - dessous : le bloc de la tour (faces avant), droit ; au toit, seulement l'épaisseur du pont.
 * Un générateur d'images suit bien mieux un volume qu'un dessin à plat : il n'a qu'à l'habiller.
 */
import { writeFileSync } from 'node:fs';
import { deflateSync, crc32 } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { liftZone } from '../src/engine/maps.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const floor = Number(process.argv[2]);
if (![0, 1, 2, 3].includes(floor)) { console.error('usage : node scripts/atelier-maquette.mjs <0|1|2|3>'); process.exit(1); }

const N = 17, SIZE = 1536, TOP = [768, 140], BOARD_W = 1280;
const tw = BOARD_W / N, th = tw / 2;
const DEPTH = floor === 3 ? 70 : 300; // hauteur du bloc sous le dessus (px) ; au toit, l'épaisseur du pont seule
const RAIL = 22; // hauteur du garde-corps (px)
const RIM = 0.45; // largeur de la bordure de tôle, en cases
const TURN = Math.round(Number(process.argv[3] ?? 0) / 90) % 4;
// Vue tournée : une case (x, y) du jeu est dessinée là où le jeu l'affiche (IsoBoard, toView).
const toView = (x, y) => (TURN === 1 ? [N - 1 - y, x] : TURN === 2 ? [N - 1 - x, N - 1 - y] : TURN === 3 ? [y, N - 1 - x] : [x, y]);
const VENTS = [[6, 5], [10, 11]].map(([x, y]) => toView(x, y));
// Case de la vue (x, y) → case du jeu (IsoBoard, fromView) : l'étage 1, en long, se couche d'un quart de tour à l'autre.
const fromView = (a, b) => (TURN === 1 ? [b, N - 1 - a] : TURN === 2 ? [N - 1 - a, N - 1 - b] : TURN === 3 ? [N - 1 - b, a] : [a, b]);
const zone = (x, y) => liftZone(...fromView(x, y), N);
const present = (x, y) => x >= 0 && y >= 0 && x < N && y < N && zone(x, y) <= floor;
const cellAt = (X, Y) => { const u = (X - TOP[0]) / (tw / 2), v = (Y - TOP[1]) / (th / 2); return { x: (u + v) / 2, y: (v - u) / 2 }; };
const scr = (x, y) => [TOP[0] + ((x - y) * tw) / 2, TOP[1] + ((x + y) * th) / 2];
/** Le point (gx, gy) de la grille est-il sur le pont : une case présente, ou la bordure de tôle à moins de RIM d'elle ? */
const onDeck = (gx, gy) => {
  for (let cx = Math.floor(gx - RIM); cx <= Math.floor(gx + RIM); cx++) {
    for (let cy = Math.floor(gy - RIM); cy <= Math.floor(gy + RIM); cy++) {
      if (!present(cx, cy)) continue;
      const dx = Math.max(cx - gx, 0, gx - cx - 1), dy = Math.max(cy - gy, 0, gy - cy - 1);
      if (Math.max(dx, dy) <= RIM) return true;
    }
  }
  return false;
};

const MAGENTA = [255, 0, 255];
const RAIL_C = [200, 170, 120], RAIL_TOP = [230, 190, 80];
const px = new Uint8Array(SIZE * SIZE * 4);
const put = (X, Y, c) => { if (X >= 0 && Y >= 0 && X < SIZE && Y < SIZE) px.set([...c, 255], (Y * SIZE + X) * 4); };
const deckAt = (X, Y) => { const p = cellAt(X, Y); return onDeck(p.x, p.y); };

for (let Y = 0; Y < SIZE; Y++) {
  for (let X = 0; X < SIZE; X++) {
    let c = MAGENTA;
    const p = cellAt(X, Y), cx = Math.floor(p.x), cy = Math.floor(p.y);
    if (present(cx, cy)) {
      const fx = p.x - cx, fy = p.y - cy;
      // Dalle de bois, une par case, joints sombres.
      c = Math.min(fx, 1 - fx, fy, 1 - fy) < 0.05 ? [70, 40, 22] : (cx + cy) % 2 ? [186, 124, 66] : [146, 92, 48];
      // Liseré doré autour de la plate-forme.
      const ring = (cx === 3 && fx < 0.1 && zone(cx - 1, cy) !== 0) || (cx === 13 && fx > 0.9) || (cy === 3 && fy < 0.1) || (cy === 13 && fy > 0.9);
      if (zone(cx, cy) === 0 && ring) c = [220, 176, 60];
      const v = VENTS.find(([vx, vy]) => Math.hypot(p.x - vx - 0.5, p.y - vy - 0.5) < 0.42);
      if (v) c = Math.hypot(p.x - v[0] - 0.5, p.y - v[1] - 0.5) < 0.34 ? [255, 130, 0] : [190, 150, 70];
    } else if (onDeck(p.x, p.y)) {
      c = [118, 122, 128]; // bordure de tôle, non jouable
    } else {
      // Garde-corps derrière : au-dessus du bord arrière du pont.
      for (let d = 1; d <= RAIL; d++) if (deckAt(X, Y + d)) { c = d > RAIL - 4 ? RAIL_TOP : RAIL_C; break; }
      // Faces du bloc : sous le premier point du pont rencontré en remontant.
      if (c === MAGENTA) {
        for (let d = 1; d <= DEPTH; d++) {
          if (!deckAt(X, Y - d)) continue;
          // Face avant gauche ou droite : selon que le pont continue en haut à gauche ou en haut à droite.
          const left = deckAt(X + 3, Y - d - 1) && !deckAt(X - 3, Y - d + 1);
          const right = deckAt(X - 3, Y - d - 1) && !deckAt(X + 3, Y - d + 1);
          const base = left && !right ? [150, 78, 60] : right && !left ? [118, 60, 46] : X < scr(cellAt(X, Y - d).x, cellAt(X, Y - d).y)[0] ? [150, 78, 60] : [118, 60, 46];
          c = d < 16 ? base.map((k) => Math.round(k * 0.8)) : base;
          break;
        }
      }
    }
    put(X, Y, c);
  }
}

// Garde-corps devant : sur les bords avant du pont (premier pixel hors du pont sous un pixel du pont).
for (let X = 0; X < SIZE; X++) {
  for (let Y = 1; Y < SIZE; Y++) {
    if (deckAt(X, Y - 1) && !deckAt(X, Y)) for (let d = 1; d <= RAIL; d++) put(X, Y - d, d > RAIL - 4 ? RAIL_TOP : RAIL_C);
  }
}

function png(w, h, rgba) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) Buffer.from(rgba.buffer, y * w * 4, w * 4).copy(raw, y * (w * 4 + 1) + 1);
  const chunk = (t, d) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(d.length);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([Buffer.from(t), d])));
    return Buffer.concat([len, Buffer.from(t), d, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const out = join(HERE, '..', 'docs', 'gabarits', `atelier-etage-${floor}${TURN ? `-${TURN * 90}` : ''}.png`);
writeFileSync(out, png(SIZE, SIZE, px));
console.log(`${out} : coins de la grille 17 × 17 — haut ${scr(0, 0)}, gauche ${scr(0, N)}, droite ${scr(N, 0)}`);
