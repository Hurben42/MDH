import { useEffect, useMemo, useRef, useState } from 'react';
import { clampZoom } from '../ui/settings';
import { roleIcon, CONDITION_STYLE, CRATE_STYLE, POLARITY_COLOR } from '../ui/constants';
import { modIconKey, STAR_RGB } from '../ui/heroUi';
import { hpTier } from '../ui/health';
import {
  heroSprite, heroPoseSprite, heroSkillSprite, hasSkillAnim, skillAnimLength, preloadSkillAnims, heroGait, heroGaitSprite, heroSize, heroFloat, tileSprite, animTileSprite, seasonalTile, socleSprite, hasSocle, plateauSprite, hasPlateau, hasPlateauVariant, bannerImage, carriedBannerImage, orbCellSheet, portalSprite, emblemImage, idleDir, dirFrom, spriteAtHeight, iconImage, fxSprite, preloadFx, spritSprite, starSprite, stalagmiteSprite,
} from './sprites';
import PLATEAUX from '../data/plateaux.json';

/** Plateau peint sans animation prévue. */
const NO_PLAN = { anims: {} };
import { BLOCK_CODES } from '../ui/blockCodes';
import { heroPose, koShowing, movePose, walkFrame } from '../ui/heroAnim';
import { FX_STYLE, fxFrame } from '../ui/skillFx';
import { loopBase, loopFrame, PALE_ALPHA, zoneAbove, zoneBox, zoneLoop, ZONE_ALT, ZONE_CENTER, ZONE_SCALE } from '../ui/zoneLoops';
import { arenaTheme, tileAnimProgress, mistAt } from '../ui/arenaThemes';
import { awakenOptions } from '../engine/ranks';
import { seasonOf } from '../engine/core';

/**
 * Plateau isométrique (canvas).
 * - Redessiné à chaque rendu React ; la boucle d'animation tourne tant qu'un héros est sur le plateau
 *   (respiration au repos, déplacements, attaques, textes flottants).
 * - Glisser pour déplacer la caméra, molette pour zoomer.
 *
 * highlights = {
 *   move: Set<"x,y">, path: [{x,y}], zone: [{x,y}], zoneTeam,
 *   rangeOff: la portée est montrée pour mémoire (action impossible), grise et rayée ;
 *   range: [{x,y,los}], tone: « r, g, b » couleur de l'action (portée, zone ; bleu par défaut), targets: Set<heroId>, heal: Set<heroId>, los: {from,to}|null,
 *   rings: [{cells, color}] (contours de portée, voir ui/rangePreview.js), ringTargets: Map<heroId, color>,
 * }
 * anim = { heroId, path: [{x,y}] (départ inclus), start, kind }
 * heroFx = [{ heroId, kind, start, dx, dy }] : attaque, coup reçu, esquive, K.O.… (voir ui/heroAnim.js)
 * floaters = [{ id, x, y, text, color, start, big? }]
 */

/** Part de la largeur d'une case qu'occupe la boucle peinte d'un piège, pour que ses coins restent dans le losange. */
const TRAP_FIT = 0.72;

/**
 * Animation de secours d'un piège tant que sa bande manque : petites flammes vacillantes (feu) ou flaque verte et
 * bulles qui montent et éclatent (traquenard), case par case.
 */
function drawTrapFallback(ctx, loop, cells, toScreen, tw, th, now, seed) {
  ctx.save();
  for (const cell of cells) {
    const { px, py } = toScreen(cell.x, cell.y);
    const cy = py + th / 2;
    const k = hash(cell.x, cell.y, seed);
    if (loop.startsWith('nappe-ombre')) {
      // Nappe d'ombre (Shado) : une flaque d'encre aux bords irréguliers, qui ne remplit pas la case, piquée de
      // reflets jaune fluo qui battent lentement.
      const pale = loop.endsWith('-pale') ? 0.55 : 1;
      ctx.fillStyle = `rgba(8, 6, 14, ${0.82 * pale})`;
      for (let i = 0; i < 5; i++) {
        const a = hash(cell.x, cell.y, 11 + i) * Math.PI * 2, d = i ? 0.16 + hash(cell.x, cell.y, 21 + i) * 0.1 : 0;
        const rx = tw * (i ? 0.12 + hash(cell.x, cell.y, 31 + i) * 0.08 : 0.3), ry = th * (i ? 0.12 + hash(cell.x, cell.y, 41 + i) * 0.08 : 0.3);
        ctx.beginPath(); ctx.ellipse(px + Math.cos(a) * tw * d, cy + Math.sin(a) * th * d, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 3; i++) {
        const pulse = Math.sin(now / 700 + k * 9 + i * 2.1) * 0.5 + 0.5;
        const a = hash(cell.x, cell.y, 51 + i) * Math.PI * 2, d = 0.06 + hash(cell.x, cell.y, 61 + i) * 0.12;
        ctx.fillStyle = `rgba(232, 255, 58, ${(0.25 + pulse * 0.6) * pale})`;
        ctx.beginPath(); ctx.ellipse(px + Math.cos(a) * tw * d, cy + Math.sin(a) * th * d, tw * 0.05, th * 0.028, -0.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    } else if (loop === 'sceau-lumiere' || loop === 'piege-sceau') {
      // Sceau doré au sol (Bromm) : anneau qui pulse et rayons.
      const pulse = Math.sin(now / 420 + k * 6) * 0.5 + 0.5;
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = `rgba(255, 210, 90, ${0.16 + pulse * 0.12})`;
      ctx.beginPath(); ctx.ellipse(px, cy, tw * 0.4, th * 0.4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = `rgba(255, 220, 120, ${0.6 + pulse * 0.35})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(px, cy, tw * 0.3, th * 0.3, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(px, cy, tw * 0.17, th * 0.17, 0, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + now / 2400;
        ctx.beginPath();
        ctx.moveTo(px + Math.cos(a) * tw * 0.18, cy + Math.sin(a) * th * 0.18);
        ctx.lineTo(px + Math.cos(a) * tw * 0.29, cy + Math.sin(a) * th * 0.29);
        ctx.stroke();
      }
    } else if (loop === 'cible-bombe') {
      // Bombardement (Zefyn) : la case est marquée, un losange d'alerte en pointillés qui bat et une croix de visée.
      const pulse = Math.sin(now / 300 + seed) * 0.5 + 0.5;
      const edge = (r) => { ctx.beginPath(); ctx.moveTo(px, cy - th * r); ctx.lineTo(px + tw * r, cy); ctx.lineTo(px, cy + th * r); ctx.lineTo(px - tw * r, cy); ctx.closePath(); };
      edge(0.46); ctx.fillStyle = `rgba(220, 60, 30, ${0.16 + pulse * 0.14})`; ctx.fill();
      ctx.setLineDash([tw * 0.08, tw * 0.06]); ctx.lineDashOffset = -now / 60;
      edge(0.4); ctx.strokeStyle = `rgba(255, 170, 60, ${0.7 + pulse * 0.3})`; ctx.lineWidth = 2; ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(255, 225, 160, 0.85)'; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(px - tw * 0.1, cy); ctx.lineTo(px + tw * 0.1, cy);
      ctx.moveTo(px, cy - th * 0.1); ctx.lineTo(px, cy + th * 0.1);
      ctx.stroke();
    } else if (loop.startsWith('aura-')) {
      // Aura d'une caisse de Zefyn : la case où le bonus s'applique, à la couleur de la caisse, qui respire.
      const rgb = CRATE_STYLE[loop.slice(5)].rgb, pulse = Math.sin(now / 520 + seed) * 0.5 + 0.5;
      const edge = (r) => { ctx.beginPath(); ctx.moveTo(px, cy - th * r); ctx.lineTo(px + tw * r, cy); ctx.lineTo(px, cy + th * r); ctx.lineTo(px - tw * r, cy); ctx.closePath(); };
      edge(0.47); ctx.fillStyle = `rgba(${rgb}, ${0.2 + pulse * 0.1})`; ctx.fill();
      edge(0.43); ctx.strokeStyle = `rgba(${rgb}, ${0.75 + pulse * 0.25})`; ctx.lineWidth = 2; ctx.stroke();
    } else if (loop === 'fumee') {
      // Fumée de Fenka : nappes grises qui roulent lentement.
      for (let i = 0; i < 3; i++) {
        const u = ((now / 2600) + k + i / 3) % 1;
        const bx = px + Math.sin((u + i) * Math.PI * 2) * tw * 0.12, by = cy - th * 0.1 - u * th * 0.35;
        ctx.fillStyle = `rgba(200, 200, 205, ${0.42 * (1 - u * 0.7)})`;
        ctx.beginPath(); ctx.ellipse(bx, by, tw * (0.22 + u * 0.12), th * (0.24 + u * 0.1), 0, 0, Math.PI * 2); ctx.fill();
      }
    } else if (loop === 'piege-vent') {
      // Collet du vent (Nahuk) : tourbillon pâle.
      ctx.strokeStyle = 'rgba(220, 240, 255, 0.75)'; ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        const a0 = now / 380 + i * 2.1 + k * 6;
        ctx.beginPath(); ctx.ellipse(px, cy - th * 0.05 * i, tw * (0.32 - i * 0.07), th * (0.3 - i * 0.07), 0, a0, a0 + 3.6); ctx.stroke();
      }
    } else if (loop === 'piege-feu') {
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = 'rgba(255, 110, 20, 0.22)';
      ctx.beginPath(); ctx.ellipse(px, cy, tw * 0.36, th * 0.36, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      // 5 petites flammes par case, disposées comme le 5 d'un dé (4 coins du losange + le centre), un peu décalées
      // au hasard ; dessinées de l'arrière vers l'avant pour bien se recouvrir.
      const flames = [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]].map(([a, b], i) => {
        const u = a * 0.27 + (hash(cell.x, cell.y, i) - 0.5) * 0.12;
        const v = b * 0.27 + (hash(cell.x, cell.y, i + 9) - 0.5) * 0.12;
        return { i, fx: px + ((u - v) * tw) / 2, fy: cy + ((u + v) * th) / 2 };
      }).sort((a, b) => a.fy - b.fy);
      for (const { i, fx, fy } of flames) {
        const flick = Math.sin(now / 110 + (k + i) * 7) * 0.5 + 0.5;
        const h = th * (0.16 + 0.16 * flick), w = tw * 0.035;
        const lean = Math.sin(now / 230 + i + k * 5) * w * 0.6;
        for (const [scale, color] of [[1, '#e2461b'], [0.6, '#ff9f1c'], [0.3, '#ffe066']]) {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.moveTo(fx - w * scale, fy);
          ctx.lineTo(fx + lean * scale, fy - h * scale);
          ctx.lineTo(fx + w * scale, fy);
          ctx.closePath(); ctx.fill();
        }
      }
    } else {
      ctx.fillStyle = 'rgba(132, 204, 22, 0.32)';
      ctx.beginPath(); ctx.ellipse(px + (k - 0.5) * tw * 0.1, cy, tw * 0.3, th * 0.28, 0, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 2; i++) {
        const u = ((now / 1300) + k + i * 0.5) % 1;
        const bx = px + (hash(cell.x, cell.y, i + 5) - 0.5) * tw * 0.4;
        const by = cy - u * th * 0.5;
        const r = th * 0.07 * (u < 0.85 ? 0.6 + u : (1 - u) * 8);
        ctx.fillStyle = `rgba(190, 242, 100, ${0.85 * (1 - u * 0.6)})`;
        ctx.beginPath(); ctx.arc(bx, by, Math.max(0.5, r), 0, Math.PI * 2); ctx.fill();
      }
    }
  }
  ctx.restore();
}

/**
 * Caisse larguée (Zefyn) : une caisse de bois cerclée de cuivre, resserrée au centre de sa case. `diamond` et `faces`
 * sont les aides du plateau (le dessus et les deux côtés visibles d'un bloc).
 */
function drawCrate(ctx, px, py, tw, th, diamond, faces) {
  const k = 0.62, lift = (th * 0.95) / k;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath(); ctx.ellipse(px, py + th * 0.58, tw * 0.3, th * 0.28, 0, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.translate(px, py + th / 2); ctx.scale(k, k); ctx.translate(-px, -(py + th / 2));
  faces(px, py, lift, 0, '#9a6a3a', '#6f4724');
  diamond(px, py, lift);
  ctx.fillStyle = '#c08a4e'; ctx.fill();
  ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 2.5; ctx.stroke();
  // Cerclage de cuivre : les arêtes verticales et le bas des deux côtés.
  ctx.strokeStyle = '#b87333'; ctx.lineWidth = 2;
  ctx.beginPath();
  for (const dx of [-tw / 2, 0, tw / 2]) { const y = py + th / 2 + (dx ? 0 : th / 2); ctx.moveTo(px + dx, y - lift); ctx.lineTo(px + dx, y); }
  ctx.moveTo(px - tw / 2, py + th / 2); ctx.lineTo(px, py + th); ctx.lineTo(px + tw / 2, py + th / 2);
  ctx.stroke();
  ctx.restore();
}

/** Stalagmite de glace (Ymir) : une grande pointe et deux petites, facettes claires et sombres. */
function drawStalagmite(ctx, px, cy, tw, seed) {
  const spikes = [[-0.17, 0.42, 0.1], [0.16, 0.5, 0.09], [0, 0.78, 0.14]].map(([dx, h, w], i) => ({
    x: px + (dx + (hash(seed, i, 3) - 0.5) * 0.04) * tw, h: h * tw, w: w * tw,
  }));
  for (const sp of spikes) {
    ctx.fillStyle = '#7fb6d9';
    ctx.beginPath(); ctx.moveTo(sp.x - sp.w, cy); ctx.lineTo(sp.x, cy - sp.h); ctx.lineTo(sp.x, cy + sp.w * 0.25); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d8f0ff';
    ctx.beginPath(); ctx.moveTo(sp.x + sp.w, cy); ctx.lineTo(sp.x, cy - sp.h); ctx.lineTo(sp.x, cy + sp.w * 0.25); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(30, 70, 110, 0.6)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(sp.x - sp.w, cy); ctx.lineTo(sp.x, cy - sp.h); ctx.lineTo(sp.x + sp.w, cy); ctx.stroke();
  }
}

/** Corail au repos (tour de sa pose) : réduit de 30 %, puis encore de 15 % (0,7 × 0,85). */
const CORAL_REST_SCALE = 0.595;
/** Planche `corail` : milieu et pied du dessin de chaque image (px, mesurés). L'ancre commune de la planche décalait
 *  le corail de sa case, et les deux images de l'état armé sautaient l'une par rapport à l'autre. */
const CORAL_AX = [138, 134.5, 135, 135, 132], CORAL_FOOT = [377, 379, 377, 377, 379];

/**
 * Corail de Toa : un buisson de cinq branches à facettes (corail et saumon, pointes turquoise), en attendant son image.
 * `armed` : au second tour de jeu, ses pointes rougeoient (il éclatera si un ennemi s'approche).
 */
function drawCoral(ctx, px, cy, tw, seed, armed, glow) {
  const branches = [[-0.2, 0.34, -0.5], [-0.09, 0.56, -0.2], [0.02, 0.7, 0.04], [0.13, 0.52, 0.28], [0.22, 0.32, 0.55]];
  branches.forEach(([dx, h, lean], i) => {
    const x0 = px + dx * tw * 0.6, hh = (h + (hash(seed, i, 5) - 0.5) * 0.08) * tw, w = tw * 0.055;
    const x1 = x0 + lean * hh * 0.35, y1 = cy - hh;
    ctx.fillStyle = '#c9553f';
    ctx.beginPath(); ctx.moveTo(x0 - w, cy); ctx.lineTo(x1 - w * 0.6, y1); ctx.lineTo(x1, y1 - w); ctx.lineTo(x0, cy + w * 0.4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f08a6b';
    ctx.beginPath(); ctx.moveTo(x0 + w, cy); ctx.lineTo(x1 + w * 0.6, y1); ctx.lineTo(x1, y1 - w); ctx.lineTo(x0, cy + w * 0.4); ctx.closePath(); ctx.fill();
    // Pointe : turquoise au repos, rouge vif qui pulse une fois armé.
    ctx.fillStyle = armed ? `rgba(255, ${Math.round(70 + 90 * glow)}, 60, 1)` : '#5fd0c4';
    ctx.beginPath(); ctx.arc(x1, y1 - w * 0.4, w * (armed ? 1.1 + 0.35 * glow : 1), 0, Math.PI * 2); ctx.fill();
  });
}

/** Ordre de dessin à profondeur égale : le décor (et les portes), puis le voile de la vue dégagée, puis le reste. */
const LAYER_RANK = (o) => (o.layer === 'obstacle' || o.layer === 'portal' ? 0 : o.layer === 'veil' ? 1 : 2);

/** Part de la largeur de la zone que couvre un effet au sol à son apogée. */
const FX_COVER = 1.1;
// Caisse larguée (Zefyn) : sa chute depuis le ballon, après le geste du lanceur.
const CRATE_DROP_DELAY_MS = 260, CRATE_FALL_MS = 380, CRATE_SQUASH_MS = 170;
const crateKey = (o) => `${o.owner}|${o.crate}|${o.x},${o.y}|${o.tdj}`;
// Caisse qui éclate : l'image intacte (1re de la bande) a la taille et la place de la caisse posée sur sa case.
const CRATE_W = 0.66;
// Animation d'attente : 5 ou 6 images de 260 ms ; chaque héros qui en a une la joue toutes les 8 à 15 s environ (l'écart est
// partagé entre les héros au repos), jamais deux à la fois.
// Coupée le 17 décembre (rendu jugé laid) : les héros gardent leur nouvelle pose de repos, sans la jouer.
const FIDGET_ON = false;
const FIDGET_FRAME_MS = 260, FIDGET_FIRST_MS = 4000, FIDGET_MIN_GAP_MS = 1800, FIDGET_EVERY_MS = [8000, 15000];
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const C = {
  grass: ['#86b35a', '#7daa52'], dirt: ['#c3a06c', '#b8955f'],
  edgeTop: '#5d7f3a', soilL: '#7a5a36', soilR: '#5e4429', soilDark: '#3f2d1b',
  grid: 'rgba(30, 45, 15, 0.28)',
  move: 'rgba(250, 204, 21, 0.42)', path: 'rgba(255, 236, 120, 0.85)',
  range: 'rgba(70, 130, 230, 0.5)', rangeNoLos: 'rgba(70, 130, 230, 0.18)',
  zoneA: 'rgba(59, 130, 246, 0.6)', zoneB: 'rgba(239, 68, 68, 0.6)',
  target: 'rgba(235, 60, 60, 0.7)', heal: 'rgba(34, 197, 94, 0.7)',
  area: 'rgba(255, 150, 40, 0.65)', trapPreview: 'rgba(251, 146, 60, 0.45)',
  teamA: '#3b82f6', teamB: '#ef4444', gold: '#ffd54a',
};

const FLOAT_MS = 1400;
/** Durée de l'annonce d'un gain d'XP sur le héros. */
const XP_FLOAT_MS = 1900;

const hash = (x, y, s = 0) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453;
  return n - Math.floor(n);
};

/**
 * Terrain décoratif généré à partir des coordonnées (stable d'une partie à l'autre), aux couleurs de l'arène.
 * Chaque case : son sol (`floor`, `alt` = dans une tache), un éventuel petit décor (`decor`) et, pour les
 * TUILES ANIMÉES, `anim` (une entrée de `theme.animated`, voir src/ui/arenaThemes.js).
 */
function buildTerrain(map, theme, plan = null) {
  // Cases vides (angles d'une arène en croix) : ni sol, ni grille, ni surbrillance.
  const voids = new Set(map.obstacles.filter((o) => o.void).map((o) => `${o.x},${o.y}`));
  // Plateau peint : le sol est dans l'image ; seules les animations restent, aux positions du plan
  // (src/data/plateaux.json) : une case entière, ou une position fractionnaire mesurée sur l'image peinte
  // (3.45, 5.65 = entre deux cases), pour tomber pile sur le motif peint.
  if (plan) {
    const spots = Object.entries(plan.anims ?? {}).flatMap(([name, list]) => {
      const look = (theme.animated ?? []).find((a) => a.name === name) ?? { name, width: 0.6 };
      return list.map(([x, y]) => ({ x, y, anim: look, seed: hash(Math.round(x * 10), Math.round(y * 10), 13) }));
    });
    // Petits décors : ceux du plan (`map.decor`, cactus, crânes…) au milieu de leur case, à l'allure du thème (`decor`) ;
    // puis, semés au hasard (`scatter` : touffes d'herbe, cailloux), seulement sur le sable libre — ni obstacle, ni case
    // de départ, d'orbe, de bannière ou de portail, ni animation.
    const key = (c) => `${c.x},${c.y}`;
    const planDecor = new Map((map.decor ?? []).map((d) => [key(d), d.tile]));
    // Terres de lave, centre ouvert : les pics abaissés, au ras du sol.
    if (map.gate?.open && theme.gateDecor) map.gate.spikes.forEach((c) => planDecor.set(key(c), theme.gateDecor.tile));
    const looks = Object.fromEntries([...(theme.decor ?? []), ...(theme.gateDecor ? [theme.gateDecor] : [])].map((d) => [d.tile, d]));
    const busy = new Set([
      ...map.obstacles, ...(map.orbCells ?? []), ...(map.bases ?? []), ...(map.portals ?? []),
      ...Object.values(map.startZones ?? {}).flat(), ...spots.map((s) => ({ x: Math.round(s.x), y: Math.round(s.y) })),
    ].map(key));
    const scatter = (r) => {
      let acc = 0;
      for (const item of theme.scatter ?? []) { acc += item.chance; if (r < acc) return item; }
      return null;
    };
    const cells = [];
    // Longues passerelles (Terres de lave) : pas sur la peinture, le jeu les pose (voir le sol, plus bas).
    const longBridges = new Map((map.bridges ?? []).filter((b) => b.long).map((b) => [key(b), b]));
    const hasLong = (x, y) => longBridges.has(`${x},${y}`);
    for (let x = 0; x < map.width; x++) {
      for (let y = 0; y < map.height; y++) {
        const k = `${x},${y}`, tile = planDecor.get(k);
        const decor = tile ? { width: 0.45, ...looks[tile], tile } : busy.has(k) ? null : scatter(hash(x, y, 5));
        const long = longBridges.has(k) ? { bridge: true, longBridge: true, along: hasLong(x + 1, y) || hasLong(x - 1, y) ? 'x' : 'y' } : {};
        cells.push({ x, y, alt: false, r: tile ? 0.5 : hash(x, y, 3), floor: null, decor: long.bridge ? null : decor, anim: null, seed: hash(x, y, 13), ...long });
      }
    }
    // Une animation posée sur une case vide (palier absent de l'Atelier) ne se dessine pas.
    return { cells: cells.filter((c) => !voids.has(`${c.x},${c.y}`)), spots: spots.filter((p) => !voids.has(`${Math.round(p.x)},${Math.round(p.y)}`)), obstacles: buildTerrain(map, theme).obstacles };
  }
  const blocked = new Set(map.obstacles.map((o) => `${o.x},${o.y}`));
  // Cases de pont (aire des augures) : planches, sans petit décor ni tuile animée.
  const bridges = new Set((map.bridges ?? []).map((c) => `${c.x},${c.y}`));
  // Sens d'un pont : l'axe le long duquel il relie deux pitons (au bout de ses planches, de part et d'autre, du rocher).
  const land = (x, y) => x >= 0 && y >= 0 && x < map.width && y < map.height && !voids.has(`${x},${y}`);
  const reaches = (x, y, dx, dy) => {
    while (bridges.has(`${x},${y}`)) { x += dx; y += dy; }
    return land(x, y);
  };
  const vents = new Set((map.vents ?? []).map((c) => `${c.x},${c.y}`));
  const ventLook = (theme.animated ?? []).find((a) => a.on === 'vent') ?? null;
  const bridgeAxis = (x, y) => (reaches(x, y, 1, 0) && reaches(x, y, -1, 0) ? 'x' : 'y');
  const pick = (list, r) => {
    let acc = 0;
    for (const item of list ?? []) { acc += item.chance; if (r < acc) return item; }
    return null;
  };
  // Étendue des taches du sol : seuils du cœur et du bord (bruit de 0 à 1), rareté des cases de bord isolées.
  const mix = { core: 0.33, edge: 0.43, stray: 0.84, ...theme.floorMix };
  const cells = [];
  for (let x = 0; x < map.width; x++) {
    for (let y = 0; y < map.height; y++) {
      const n = (hash(x, y) + hash(x + 1, y) + hash(x, y + 1) + hash(x - 1, y) + hash(x, y - 1)) / 5;
      const r = hash(x, y, 3);
      // Sol courant par défaut, taches (cœur `floor-2`, bord `floor-1`), quelques cases de bord isolées.
      const alt = n < mix.edge - 0.07;
      const floor = n < mix.core ? 'floor-2' : n < mix.edge || r > mix.stray ? 'floor-1' : 'floor-3';
      if (bridges.has(`${x},${y}`)) {
        cells.push({ x, y, alt: false, r, floor: 'pont', bridge: true, along: bridgeAxis(x, y), decor: null, anim: null, seed: hash(x, y, 13) });
        continue;
      }
      const free = !blocked.has(`${x},${y}`);
      // Grille à vapeur du plan (Atelier) : toujours l'animation de grille du thème.
      if (vents.has(`${x},${y}`)) { cells.push({ x, y, alt, r, floor, decor: null, anim: ventLook, seed: hash(x, y, 13) }); continue; }
      const anim = free ? pick((theme.animated ?? []).filter((a) => a.on === 'any' || (a.on !== 'vent' && (a.on === 'alt') === alt)), hash(x, y, 11)) : null;
      const lowered = map.gate?.open && theme.gateDecor && map.gate.spikes.some((c) => c.x === x && c.y === y);
      const decor = lowered ? theme.gateDecor : free && !anim ? pick(theme.decor, hash(x, y, 5)) : null;
      cells.push({ x, y, alt, r, floor, decor, anim, seed: hash(x, y, 13) });
    }
  }
  // Décors : un par case, sauf les grands (`props`), dessinés une seule fois au milieu de leurs cases.
  const kinds = Object.keys(theme.obstacles);
  const obstacles = [
    ...map.obstacles.filter((o) => !o.part && !o.void).map((o) => ({ ...o, size: 1, kind: o.kind ?? kinds[Math.floor(hash(o.x, o.y, 9) * kinds.length)] })),
    // Un grand décor peut être rectangulaire (`w` × `h`, la barrière de 2 × 1) : son emprise à l'écran est aussi large
    // qu'un carré de (w + h) / 2 cases.
    ...(map.props ?? []).map((p) => {
      const w = p.w ?? p.size, h = p.h ?? p.size;
      return {
        ...p, size: (w + h) / 2, x: p.x + (w - 1) / 2, y: p.y + (h - 1) / 2,
        cells: map.obstacles.filter((o) => o.part && o.kind === p.kind && o.x >= p.x && o.x < p.x + w && o.y >= p.y && o.y < p.y + h),
      };
    }),
  ];
  return { cells: cells.filter((c) => !voids.has(`${c.x},${c.y}`)), spots: [], obstacles };
}

// Planches du bison esprit (scripts/bison-sheet.py) : bison-galop.webp (8 images) et bison-impact.webp (4 images).
const BISON_URLS = import.meta.glob('../assets/tiles/kawap/bison-{galop,impact}.webp', { eager: true, query: '?url', import: 'default' });
const BISON_META = import.meta.glob('../assets/tiles/kawap/bison-anim.json', { eager: true, import: 'default' })['../assets/tiles/kawap/bison-anim.json'];
const BISON_SHEETS = Object.fromEntries(['galop', 'impact'].map((name) => {
  const url = BISON_URLS[`../assets/tiles/kawap/bison-${name}.webp`], meta = BISON_META?.[name];
  if (!url || !meta || typeof Image === 'undefined') return [name, null];
  const img = new Image();
  img.src = url;
  return [name, { img, ...meta }];
}));
// Troupeau de zébus de la grande migration (Savane du grand acacia) : zebus-galop.webp (8 images en boucle, trois zébus
// en file tournés vers la droite) et zebus-poussiere.webp (4 images).
const HERD_URLS = import.meta.glob('../assets/tiles/zamba/zebus-{galop,poussiere}.webp', { eager: true, query: '?url', import: 'default' });
const HERD_META = import.meta.glob('../assets/tiles/zamba/zebus-anim.json', { eager: true, import: 'default' })['../assets/tiles/zamba/zebus-anim.json'];
const HERD_SHEETS = Object.fromEntries(['galop', 'poussiere'].map((name) => {
  const url = HERD_URLS[`../assets/tiles/zamba/zebus-${name}.webp`], meta = HERD_META?.[name];
  if (!url || !meta || typeof Image === 'undefined') return [name, null];
  const img = new Image();
  img.src = url;
  return [name, { img, ...meta }];
}));
// Météorite de la Verrière des constellations : meteorite-chute.webp (4 images en boucle, la pointe du rocher en bas à
// gauche, la traîne vers le haut à droite) et meteorite-impact.webp (6 images, ancrées sur le point d'impact au sol).
const METEOR_URLS = import.meta.glob('../assets/tiles/kosmo/meteorite-{chute,impact}.webp', { eager: true, query: '?url', import: 'default' });
const METEOR_META = import.meta.glob('../assets/tiles/kosmo/meteorite-anim.json', { eager: true, import: 'default' })['../assets/tiles/kosmo/meteorite-anim.json'];
const METEOR_SHEETS = Object.fromEntries(['chute', 'impact'].map((name) => {
  const url = METEOR_URLS[`../assets/tiles/kosmo/meteorite-${name}.webp`], meta = METEOR_META?.[name];
  if (!url || !meta || typeof Image === 'undefined') return [name, null];
  const img = new Image();
  img.src = url;
  return [name, { img, ...meta }];
}));
/** Largeur, dans la planche d'impact, de l'onde à son plus large : elle couvre la zone visée. */
const METEOR_RING = 295;
// Part de la course où il frappe (au milieu de l'arène, quand les dégâts tombent) : planche d'impact.
const BISON_STOMP = [0.42, 0.6];

// L'augure (Sanctuaire des augures, scripts/augure-sheet.mjs) : augure-vol.webp (8 images en boucle) et augure-cri.webp
// (4 images, quand un pylône le pousse).
const AUGURE_URLS = import.meta.glob('../assets/tiles/scribs/augure-{vol,cri}.webp', { eager: true, query: '?url', import: 'default' });
const AUGURE_META = import.meta.glob('../assets/tiles/scribs/augure-anim.json', { eager: true, import: 'default' })['../assets/tiles/scribs/augure-anim.json'];
const AUGURE_SHEETS = Object.fromEntries(['vol', 'cri'].map((name) => {
  const url = AUGURE_URLS[`../assets/tiles/scribs/augure-${name}.webp`], meta = AUGURE_META?.[name];
  if (!url || !meta || typeof Image === 'undefined') return [name, null];
  const img = new Image();
  img.src = url;
  return [name, { img, ...meta }];
}));
/** Glyphes peints de la voie (crans 1, 2, 3) : leur place, en part de la demi-largeur du plateau depuis le centre. */
const AUGURE_GLYPHS = [0, 0.19, 0.38, 0.58];
/** Durée du glissement de l'augure d'un glyphe à l'autre, et de son cri. */
const AUGURE_GLIDE_MS = 1100;

/** Bison esprit dessiné (avant que ses images existent) : corps, bosse, tête basse, cornes et pattes au galop. */
function drawBisonShape(ctx, x, y, tw, flip, ang, now) {
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  ctx.rotate(flip === 1 ? ang * 0.35 : -(Math.PI - ang) * 0.35);
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = 'rgba(153, 246, 228, 0.85)';
  ctx.strokeStyle = 'rgba(240, 253, 250, 0.95)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(0, 0, tw * 0.42, tw * 0.24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(tw * 0.08, -tw * 0.14, tw * 0.24, tw * 0.17, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(tw * 0.42, tw * 0.04, tw * 0.15, tw * 0.12, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#f0fdfa'; ctx.lineWidth = Math.max(2, tw * 0.05); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(tw * 0.46, -tw * 0.04); ctx.quadraticCurveTo(tw * 0.6, -tw * 0.14, tw * 0.56, -tw * 0.24); ctx.stroke();
  const leg = Math.sin(now / 45) * tw * 0.08;
  ctx.strokeStyle = 'rgba(153, 246, 228, 0.9)'; ctx.lineWidth = Math.max(2, tw * 0.06);
  for (const [lx, s] of [[-0.25, 1], [-0.1, -1], [0.18, 1], [0.3, -1]]) {
    ctx.beginPath(); ctx.moveTo(tw * lx, tw * 0.16); ctx.lineTo(tw * lx + leg * s, tw * 0.36); ctx.stroke();
  }
}

/**
 * Nécropole : coins à l'écran d'une zone de 3 × 3 cases (les quatre coins extérieurs de ses cases), pour la tracer.
 * `corner(x, y)` donne le point écran du coin haut de la case (x, y) dans la vue courante.
 */
/**
 * Nappe de miel (Ruche d'ambre) sur une zone carrée : une seule flaque aux bords ondulés, qui ne remplit pas la
 * zone et laisse voir le plateau dans les coins ; `grow` (0 à 1) la fait s'étaler.
 */
function drawHoney(ctx, cells, toScreen, tw, th, grow = 1, now = 0, sprite = null) {
  const pts = cells.map((c) => toScreen(c.x, c.y));
  const cx = pts.reduce((a, p) => a + p.px, 0) / pts.length, cy = pts.reduce((a, p) => a + p.py, 0) / pts.length + th / 2;
  if (sprite) {
    // Nappe peinte (src/assets/fx/nappe-miel.png) : quatre images, de la goutte à la flaque étalée. Elle couvre les
    // deux tiers de la largeur de la zone ; une ombre brune la détache du plateau, lui aussi couleur de miel.
    const frame = Math.min(sprite.frames - 1, Math.floor(grow * sprite.frames));
    const k = (Math.sqrt(cells.length) * tw * 0.66) / (2 * sprite.rx);
    ctx.save();
    ctx.shadowColor = 'rgba(69, 26, 3, 0.85)'; ctx.shadowBlur = tw * 0.12; ctx.shadowOffsetY = tw * 0.03;
    ctx.drawImage(sprite.img, frame * sprite.w, 0, sprite.w, sprite.h, cx - sprite.ax * k, cy - sprite.ay * k, sprite.w * k, sprite.h * k);
    ctx.restore();
    return;
  }
  const side = Math.sqrt(cells.length), seed = cells[0].x * 7 + cells[0].y * 13;
  const rx = tw * side * 0.36 * grow, ry = th * side * 0.36 * grow;
  const edge = (k) => 1 + 0.13 * Math.sin(k * 3 + seed) + 0.08 * Math.sin(k * 5 + seed * 1.7) + 0.02 * Math.sin(now / 600 + k * 2);
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= 48; i++) {
    const k = (i / 48) * Math.PI * 2, r = edge(k);
    const x = cx + Math.cos(k) * rx * r, y = cy + Math.sin(k) * ry * r;
    if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
  }
  ctx.closePath();
  const g = ctx.createRadialGradient(cx - rx * 0.25, cy - ry * 0.3, ry * 0.1, cx, cy, rx * 1.15);
  g.addColorStop(0, 'rgba(255, 214, 102, 0.78)'); g.addColorStop(0.6, 'rgba(245, 158, 11, 0.66)'); g.addColorStop(1, 'rgba(180, 83, 9, 0.6)');
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(120, 53, 15, 0.8)'; ctx.lineWidth = Math.max(1.5, tw * 0.03); ctx.lineJoin = 'round'; ctx.stroke();
  // Reflets : deux traits clairs, et deux gouttes détachées sur le bord.
  ctx.strokeStyle = 'rgba(255, 247, 214, 0.7)'; ctx.lineWidth = Math.max(1.5, tw * 0.035); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(cx - rx * 0.3, cy - ry * 0.3, rx * 0.34, ry * 0.3, 0, Math.PI * 1.05, Math.PI * 1.55); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx + rx * 0.25, cy + ry * 0.2, rx * 0.2, ry * 0.18, 0, Math.PI * 1.1, Math.PI * 1.5); ctx.stroke();
  ctx.fillStyle = 'rgba(245, 158, 11, 0.7)';
  for (const [dx, dy, r] of [[1.22, 0.35, 0.09], [-1.15, -0.5, 0.07]]) {
    ctx.beginPath(); ctx.ellipse(cx + rx * dx, cy + ry * dy, rx * r, ry * r, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function zonePath(ctx, cells, toScreen, tw, th) {
  // Bord d'une zone carrée : on relie les sommets extrêmes des cases à l'écran (haut, droite, bas, gauche).
  const pts = cells.map((c) => toScreen(c.x, c.y));
  const top = pts.reduce((a, p) => (p.py < a.py ? p : a)), bot = pts.reduce((a, p) => (p.py > a.py ? p : a));
  const left = pts.reduce((a, p) => (p.px < a.px ? p : a)), right = pts.reduce((a, p) => (p.px > a.px ? p : a));
  ctx.beginPath();
  ctx.moveTo(top.px, top.py); ctx.lineTo(right.px + tw / 2, right.py + th / 2);
  ctx.lineTo(bot.px, bot.py + th); ctx.lineTo(left.px - tw / 2, left.py + th / 2); ctx.closePath();
}

// Marécage : planches de la crête de la vague et de la rafale du souffle (scripts/necro-sheets.py planche), 6 images.
const TIDE_URLS = import.meta.glob('../assets/tiles/nalga/{vague-crete,souffle-rafale}.webp', { eager: true, query: '?url', import: 'default' });
const TIDE_METAS = import.meta.glob('../assets/tiles/nalga/{vague-crete,souffle-rafale}.json', { eager: true, import: 'default' });
const TIDE_SHEETS = Object.fromEntries(['vague-crete', 'souffle-rafale'].map((n) => {
  const url = TIDE_URLS[`../assets/tiles/nalga/${n}.webp`], meta = TIDE_METAS[`../assets/tiles/nalga/${n}.json`];
  return [n, url && meta && typeof Image !== 'undefined' ? { img: Object.assign(new Image(), { src: url }), ...meta } : null];
}));

// Planche des mains (scripts/necro-sheets.py) : 6 images, une main qui sort de terre puis y retourne ; `ay` : le trou.
const HANDS_URL = Object.values(import.meta.glob('../assets/tiles/necro/mains-sortie.webp', { eager: true, query: '?url', import: 'default' }))[0];
const HANDS_META = Object.values(import.meta.glob('../assets/tiles/necro/mains-sortie.json', { eager: true, import: 'default' }))[0];
const HANDS_SHEET = HANDS_URL && HANDS_META && typeof Image !== 'undefined' ? Object.assign(new Image(), { src: HANDS_URL }) : null;

// Planche de la Tempête des glaces (scripts/tempete-pic.py) : un pic qui tombe, se plante et vole en éclats ; `ax`,
// `ay` : centre de la case dans le cadre, `tw` : largeur de la case dans le cadre.
const STORM_URL = Object.values(import.meta.glob('../assets/tiles/devian/tempete-pic.webp', { eager: true, query: '?url', import: 'default' }))[0];
const STORM_META = Object.values(import.meta.glob('../assets/tiles/devian/tempete-pic.json', { eager: true, import: 'default' }))[0];
const STORM_SHEET = STORM_URL && STORM_META && typeof Image !== 'undefined' ? Object.assign(new Image(), { src: STORM_URL }) : null;

/** Pic de glace de la planche au centre (x, y) d'une case large de `tw` px ; `p` de 0 à 1. Faux si la planche n'est pas prête. */
function drawStormSprite(ctx, x, y, tw, p, flip) {
  if (!STORM_SHEET?.complete || !STORM_SHEET.naturalWidth) return false;
  const { w: fw, h: fh, frames, ax, ay, tw: ftw } = STORM_META;
  const i = Math.min(frames - 1, Math.floor(p * frames)), k = (tw * 1.25) / ftw;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  ctx.globalAlpha = i === frames - 1 ? Math.max(0, 1 - (p * frames - i)) : 1;  // la dernière image s'efface
  ctx.drawImage(STORM_SHEET, i * fw, 0, fw, fh, -fw * ax * k, -fh * ay * k, fw * k, fh * k);
  ctx.restore();
  return true;
}

/** Main de la planche en (x, y) (pied de la case), large de `w` px ; `u` de 0 à 1. Faux si la planche n'est pas prête. */
function drawHandSprite(ctx, x, y, w, u, flip) {
  if (!HANDS_SHEET?.complete || !HANDS_SHEET.naturalWidth) return false;
  const { w: fw, h: fh, frames, ay } = HANDS_META;
  const i = Math.min(frames - 1, Math.floor(u * frames)), k = w / fw;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  ctx.drawImage(HANDS_SHEET, i * fw, 0, fw, fh, -w / 2, -fh * ay * k, w, fh * k);
  ctx.restore();
  return true;
}

/** Une main décharnée qui sort de terre en (x, y) (pied de la case), haute de `h` px ; `u` de 0 à 1 : sortie, prise, retour. */
function drawDeadHand(ctx, x, y, h, u, flip) {
  const rise = u < 0.35 ? u / 0.35 : u > 0.8 ? 1 - (u - 0.8) / 0.2 : 1;
  const grip = u > 0.35 && u < 0.8 ? Math.sin(((u - 0.35) / 0.45) * Math.PI) : 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  // Terre soulevée.
  ctx.fillStyle = 'rgba(40, 30, 26, 0.75)';
  ctx.beginPath(); ctx.ellipse(0, 0, h * 0.42, h * 0.13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.rect(-h, -h * 1.6, h * 2, h * 1.6); ctx.clip();
  ctx.translate(0, h * (1 - rise));
  ctx.rotate(-0.12 + grip * 0.1);
  const k = h / 100;
  ctx.fillStyle = '#d8d0ba'; ctx.strokeStyle = '#3b2f4a'; ctx.lineWidth = Math.max(1, 2.2 * k); ctx.lineJoin = 'round';
  ctx.beginPath();
  // Avant-bras, paume, puis quatre doigts qui se referment avec `grip`.
  ctx.moveTo(-9 * k, 10 * k); ctx.lineTo(-8 * k, -40 * k);
  ctx.lineTo(-20 * k, -62 * k + grip * 10 * k);
  ctx.lineTo(-13 * k, -66 * k + grip * 8 * k); ctx.lineTo(-5 * k, -55 * k);
  ctx.lineTo(-7 * k, -88 * k + grip * 22 * k); ctx.lineTo(0, -88 * k + grip * 22 * k); ctx.lineTo(1 * k, -58 * k);
  ctx.lineTo(4 * k, -94 * k + grip * 26 * k); ctx.lineTo(11 * k, -93 * k + grip * 26 * k); ctx.lineTo(10 * k, -58 * k);
  ctx.lineTo(15 * k, -86 * k + grip * 22 * k); ctx.lineTo(21 * k, -84 * k + grip * 22 * k); ctx.lineTo(17 * k, -52 * k);
  ctx.lineTo(16 * k, -36 * k); ctx.lineTo(14 * k, 10 * k); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.restore();
}

/**
 * Silhouette d'une image (même forme, couleur unie) : décor ou héros qui masque la zone visée.
 * Mise en cache par image et par couleur.
 */
const SILHOUETTES = new WeakMap();
function tinted(img, color) {
  let byColor = SILHOUETTES.get(img);
  if (!byColor) { byColor = new Map(); SILHOUETTES.set(img, byColor); }
  let c = byColor.get(color);
  if (!c) {
    c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const g = c.getContext('2d');
    g.drawImage(img, 0, 0);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = color; g.fillRect(0, 0, c.width, c.height);
    byColor.set(color, c);
  }
  return c;
}
/**
 * Sol adouci (thème `floorTone` : { sat, light }) : couleurs désaturées et assombries, calculées une fois par image.
 * Sur les arènes au sol chargé (mine, atelier), le plateau s'efface ainsi derrière les obstacles et les héros.
 */
const TONED = new WeakMap();
function toned(img, tone) {
  let c = TONED.get(img);
  if (!c) {
    c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const g = c.getContext('2d');
    g.drawImage(img, 0, 0);
    const data = g.getImageData(0, 0, c.width, c.height), d = data.data;
    for (let i = 0; i < d.length; i += 4) {
      const l = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
      for (let k = 0; k < 3; k++) d[i + k] = (l + (d[i + k] - l) * tone.sat) * tone.light;
    }
    g.putImageData(data, 0, 0);
    TONED.set(img, c);
  }
  return c;
}
/** Plateau sans case à orbes (cartes de test, aperçus). */
/** Durée du fondu entre la surface et le niveau -1 (arène à deux niveaux). */
const LEVEL_FADE_MS = 1400;
/** Tapis de plumes (Grande envergure de Kuntur) : plumes par case, durée de chute d'une plume, étalement des départs. */
const FEATHERS_PER_CELL = 4, FEATHER_FALL_MS = 900, FEATHER_STAGGER_MS = 700;
/** Durée d'une image de la planche du tapis de plumes pendant la chute (ms). */
const FEATHER_FRAME_MS = 200;
const NO_ORBS = { cells: [], orbs: [], tdj: 0, pickable: [] };
/** Durée du jaillissement d'une orbe qui apparaît sur sa case (ms). */
const ORB_POP_MS = 750;

/** Socle d'orbe : largeur du socle sur la case (en largeurs de case) et part de la vignette qu'il occupe. */
// Socle d'orbe (src/assets/tiles/<arène>/orbe.png, scripts/orb-sheet.py) : un losange de la largeur de la case
// (`size`), qui fait `w` de la largeur de son image ; le centre de l'image est le centre de son dessus.
const ORB_SEAL = { size: 0.8, w: 220 / 256 };

/**
 * Case à orbes : le socle de l'arène, à plat sur la case. Vide, il sommeille (lueur à peine visible) ; avec une orbe
 * (`charged`), son image allumée respire par-dessus et un halo violet rayonne. `sheet` : ses 2 vignettes (vide,
 * chargée) ; sans elle, un double cercle violet pâle. (cx, cy) : centre de la case.
 */
function drawOrbCell(ctx, cx, cy, tw, now, seed, sheet, charged) {
  const pulse = now ? 0.5 + 0.5 * Math.sin(now / (charged ? 380 : 900) + seed * 6.28) : 0.5;
  ctx.save();
  if (sheet) {
    const f = sheet.naturalHeight, w = (tw * ORB_SEAL.size) / ORB_SEAL.w;
    // Une seule vignette : le socle vide ne doit pas transparaître sous le socle allumé.
    ctx.drawImage(sheet, charged ? f : 0, 0, f, f, cx - w / 2, cy - w / 2, w, w);
    // Lueur ajoutée par le jeu (l'image n'a que des formes nettes) : vive sous une orbe, à peine visible sinon.
    const glow = charged ? 0.3 + 0.25 * pulse : 0.05 + 0.06 * pulse, gr = tw * (charged ? 0.5 : 0.3);
    ctx.translate(cx, cy); ctx.scale(1, 0.5);
    const g = ctx.createRadialGradient(0, 0, gr * 0.15, 0, 0, gr);
    g.addColorStop(0, `rgba(190, 150, 255, ${glow})`); g.addColorStop(1, 'rgba(190, 150, 255, 0)');
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, gr, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    return;
  }
  ctx.lineWidth = Math.max(1.5, tw * 0.03);
  ctx.strokeStyle = `rgba(196, 161, 255, ${0.55 + 0.25 * pulse})`;
  ctx.fillStyle = `rgba(150, 110, 240, ${0.1 + 0.08 * pulse})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, tw * 0.3, tw * 0.15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = `rgba(239, 229, 255, ${0.35 + 0.2 * pulse})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, tw * 0.19, tw * 0.095, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

/**
 * Les `n` orbes posées sur une case : l'icône d'orbe (ou un disque dessiné) qui flotte au-dessus du sol.
 * `age` : ms depuis leur apparition ; pendant ORB_POP_MS elles jaillissent (grossissement, anneau, étincelles).
 */
function drawGroundOrbs(ctx, cx, cy, tw, n, icon, now, age, seed) {
  const t = Math.min(1, age / ORB_POP_MS);
  // Grossissement avec dépassement (0 → 1,25 → 1).
  const grow = t >= 1 ? 1 : 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2;
  const size = tw * 0.25 * Math.max(0, grow);
  ctx.save();
  if (t < 1) {
    // Anneau qui s'élargit au sol et étincelles qui partent en couronne.
    ctx.globalAlpha = 1 - t;
    ctx.strokeStyle = '#efe5ff';
    ctx.lineWidth = Math.max(1.5, tw * 0.04) * (1 - t);
    ctx.beginPath(); ctx.ellipse(cx, cy, tw * (0.15 + 0.5 * t), tw * (0.075 + 0.25 * t), 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#c4a1ff';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + seed * 6.28, d = tw * (0.12 + 0.55 * t);
      const r = Math.max(0.6, tw * 0.035 * (1 - t));
      ctx.beginPath(); ctx.arc(cx + Math.cos(a) * d, cy - tw * 0.3 * Math.sin(Math.PI * t) + Math.sin(a) * d * 0.5, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  for (let i = 0; i < n; i++) {
    const bob = now ? Math.sin(now / 520 + seed * 6.28 + i * 1.7) * tw * 0.035 : 0;
    const ox = (i - (n - 1) / 2) * size * 0.7, oy = cy - tw * 0.2 - bob - (i % 2) * size * 0.16;
    // Ombre au sol.
    ctx.fillStyle = 'rgba(20, 8, 40, 0.3)';
    ctx.beginPath(); ctx.ellipse(cx + ox, cy, size * 0.36, size * 0.16, 0, 0, Math.PI * 2); ctx.fill();
    if (icon?.complete && icon.naturalWidth) {
      ctx.drawImage(icon, cx + ox - size / 2, oy - size / 2, size, size);
    } else {
      ctx.fillStyle = '#b38cff'; ctx.strokeStyle = '#efe5ff'; ctx.lineWidth = Math.max(1, size * 0.08);
      ctx.beginPath(); ctx.arc(cx + ox, oy, size * 0.42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  }
  ctx.restore();
}

/** Arène sans bannière. */
const NO_BANNERS = [];
/** Couleur des équipes (« r, g, b ») : joueur 1 bleu, joueur 2 rouge. */
const TEAM_RGB = { A: '59, 130, 246', B: '224, 73, 60' };

/** Base de bannière : un socle rond de pierre à plat sur la case, cerclé de la couleur de l'équipe. */
function drawBannerBase(ctx, cx, cy, tw, rgb) {
  ctx.save();
  ctx.fillStyle = 'rgba(70, 60, 50, 0.55)';
  ctx.beginPath(); ctx.ellipse(cx, cy, tw * 0.34, tw * 0.17, 0, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = Math.max(2, tw * 0.045);
  ctx.strokeStyle = `rgba(${rgb}, 0.95)`;
  ctx.beginPath(); ctx.ellipse(cx, cy, tw * 0.34, tw * 0.17, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = Math.max(1, tw * 0.02);
  ctx.strokeStyle = 'rgba(255, 240, 210, 0.7)';
  ctx.beginPath(); ctx.ellipse(cx, cy, tw * 0.2, tw * 0.1, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

/**
 * Bannière d'une équipe, pied en (x, footY). `art.img` : son image (src/assets/banners), sinon elle est dessinée,
 * sans hampe : une traverse et une étoffe à deux pointes de la couleur de l'équipe, frappée de l'emblème de sa
 * faction (`art.emblem`), qui flotte au-dessus de la case. `tilt` : inclinaison en radians (bannière tombée au sol,
 * ou penchée dans le dos de son porteur) ; `scale` : taille.
 */
/** Part de la hauteur de l'image entre son bord bas et le centre du socle peint. */
const BANNER_FOOT = 0.06;

function drawBanner(ctx, x, footY, tw, team, art, { tilt = 0, scale = 1 } = {}) {
  const H = tw * 1.25 * scale;
  ctx.save();
  ctx.translate(x, footY);
  if (tilt) ctx.rotate(tilt);
  if (art?.img) {
    // L'image est étroite (étoffe, traverse et pied) : un peu plus haute que le dessin de secours.
    const h = H * 1.2, w = h * (art.img.naturalWidth / art.img.naturalHeight);
    // Le socle peint a de l'épaisseur : c'est son centre, pas son bord bas, qui se pose au milieu de la case.
    ctx.drawImage(art.img, -w / 2, -h * (1 - BANNER_FOOT), w, h);
    ctx.restore();
    return;
  }
  const rgb = TEAM_RGB[team], w = H * 0.42, clothTop = -H * 0.92, clothH = H * 0.62;
  // Traverse dorée, sans hampe : l'étoffe flotte.
  ctx.strokeStyle = '#e2b33a'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2, H * 0.04);
  ctx.beginPath(); ctx.moveTo(-w * 0.62, clothTop); ctx.lineTo(w * 0.62, clothTop); ctx.stroke();
  // Étoffe à deux pointes.
  ctx.fillStyle = `rgb(${rgb})`; ctx.strokeStyle = 'rgba(20, 12, 6, 0.75)'; ctx.lineWidth = Math.max(1, H * 0.015); ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-w / 2, clothTop); ctx.lineTo(w / 2, clothTop); ctx.lineTo(w / 2, clothTop + clothH);
  ctx.lineTo(0, clothTop + clothH * 0.8); ctx.lineTo(-w / 2, clothTop + clothH); ctx.closePath();
  ctx.fill(); ctx.stroke();
  // Liseré clair et emblème.
  ctx.strokeStyle = 'rgba(255, 236, 190, 0.85)'; ctx.lineWidth = Math.max(1, H * 0.012);
  ctx.beginPath(); ctx.moveTo(-w / 2 + H * 0.02, clothTop + H * 0.02); ctx.lineTo(w / 2 - H * 0.02, clothTop + H * 0.02); ctx.stroke();
  const e = w * 0.78;
  if (art?.emblem) {
    const eh = e * (art.emblem.naturalHeight / art.emblem.naturalWidth);
    ctx.drawImage(art.emblem, -e / 2, clothTop + clothH * 0.4 - eh / 2, e, eh);
  } else {
    ctx.fillStyle = 'rgba(255, 236, 190, 0.9)';
    ctx.beginPath(); ctx.moveTo(0, clothTop + clothH * 0.18); ctx.lineTo(e * 0.3, clothTop + clothH * 0.4); ctx.lineTo(0, clothTop + clothH * 0.62); ctx.lineTo(-e * 0.3, clothTop + clothH * 0.4); ctx.closePath(); ctx.fill();
  }
  // Embouts dorés de la traverse.
  ctx.fillStyle = '#ffd54a';
  for (const ex of [-w * 0.62, w * 0.62]) { ctx.beginPath(); ctx.arc(ex, clothTop, Math.max(1.5, H * 0.03), 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}

/** Couleur des portails (« r, g, b ») : une par paire, A et B en turquoise, C et D en rose. */
const PORTAL_COLORS = { A: '45, 212, 191', B: '45, 212, 191', C: '244, 114, 182', D: '244, 114, 182' };

/** Médaillon au-dessus d'une porte payante (Terres de lave) : « 1 → 2 », moitié de sa couleur, moitié de celle de sa destination. */
function drawDoorBadge(ctx, cx, cy, tw, text, rgb, to, lit) {
  const h = Math.max(12, tw * 0.3), w = h * (text.length > 6 ? 4.2 : 2.5);
  ctx.save();
  const g = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
  g.addColorStop(0, `rgba(${rgb}, ${lit ? 0.95 : 0.75})`); g.addColorStop(1, `rgba(${to}, ${lit ? 0.95 : 0.75})`);
  ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2);
  ctx.fillStyle = 'rgba(16, 10, 8, 0.85)'; ctx.fill();
  ctx.lineWidth = lit ? 2.2 : 1.4; ctx.strokeStyle = g; ctx.stroke();
  if (lit) { ctx.shadowColor = `rgba(${to}, 0.9)`; ctx.shadowBlur = h * 0.8; }
  ctx.fillStyle = '#fff'; ctx.font = `700 ${Math.round(h * 0.62)}px system-ui, sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 0.5);
  ctx.restore();
}

/** Arc lumineux d'une porte vers sa destination : pointillés qui filent vers l'arrivée, flèche au bout. */
function drawDoorArc(ctx, a, b, tw, now, rgb, to, alpha) {
  const mx = (a.x + b.x) / 2, my = Math.min(a.y, b.y) - Math.hypot(b.x - a.x, b.y - a.y) * 0.28;
  const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
  g.addColorStop(0, `rgba(${rgb}, ${alpha})`); g.addColorStop(1, `rgba(${to}, ${alpha})`);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.shadowColor = `rgba(${to}, ${alpha})`; ctx.shadowBlur = tw * 0.25;
  ctx.strokeStyle = g; ctx.lineWidth = Math.max(2, tw * 0.07);
  ctx.setLineDash([tw * 0.22, tw * 0.14]); ctx.lineDashOffset = -now / 25;
  ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(mx, my, b.x, b.y); ctx.stroke();
  // Flèche : dans l'axe de la courbe à son arrivée.
  const ang = Math.atan2(b.y - my, b.x - mx), L = tw * 0.32;
  ctx.setLineDash([]);
  ctx.fillStyle = `rgba(${to}, ${Math.min(1, alpha + 0.2)})`;
  ctx.beginPath(); ctx.moveTo(b.x, b.y);
  ctx.lineTo(b.x - L * Math.cos(ang - 0.45), b.y - L * Math.sin(ang - 0.45));
  ctx.lineTo(b.x - L * Math.cos(ang + 0.45), b.y - L * Math.sin(ang + 0.45));
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

/** Largeur d'une porte de portail, en largeurs de case, et durée d'une image de son tourbillon. */
const PORTAL_WIDTH = 0.92, PORTAL_FRAME_MS = 130;

/** Lueur au sol sous une porte de portail, de la couleur de sa paire ; plus vive si le portail (ou son jumeau) est survolé. */
/**
 * Gloire de la victoire sous une bannière capturée : rayons dorés qui tournent lentement, anneau qui pulse au sol,
 * étincelles qui montent. (cx, cy) : centre de la case.
 */
function drawVictoryGlow(ctx, cx, cy, tw, now, seed) {
  const t = now / 1000, pulse = now ? 0.5 + 0.5 * Math.sin(t * 2.2) : 0.6;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  // Rayons, en éventail derrière la bannière.
  const R = tw * 1.15, base = cy - tw * 0.55;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + t * 0.35, w = 0.09;
    const g = ctx.createLinearGradient(cx, base, cx + Math.cos(a) * R, base + Math.sin(a) * R * 0.8);
    g.addColorStop(0, `rgba(255, 214, 90, ${0.32 + 0.18 * pulse})`); g.addColorStop(1, 'rgba(255, 214, 90, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(cx, base);
    ctx.lineTo(cx + Math.cos(a - w) * R, base + Math.sin(a - w) * R * 0.8);
    ctx.lineTo(cx + Math.cos(a + w) * R, base + Math.sin(a + w) * R * 0.8);
    ctx.closePath(); ctx.fill();
  }
  // Halo et anneau au sol.
  ctx.save(); ctx.translate(cx, cy); ctx.scale(1, 0.5);
  const halo = ctx.createRadialGradient(0, 0, tw * 0.05, 0, 0, tw * 0.75);
  halo.addColorStop(0, `rgba(255, 230, 140, ${0.55 + 0.25 * pulse})`); halo.addColorStop(1, 'rgba(255, 200, 60, 0)');
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(0, 0, tw * 0.75, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = `rgba(255, 220, 110, ${0.5 + 0.4 * pulse})`; ctx.lineWidth = Math.max(2, tw * 0.035);
  ctx.beginPath(); ctx.arc(0, 0, tw * (0.42 + 0.06 * pulse), 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  // Étincelles qui montent.
  for (let i = 0; i < 9; i++) {
    const p = ((t * 0.45 + i / 9 + seed) % 1), ang = (i * 2.399 + seed * 6.28);
    const x = cx + Math.cos(ang) * tw * 0.32 * (1 - p * 0.4), y = cy - p * tw * 1.4 + Math.sin(ang) * tw * 0.08;
    ctx.fillStyle = `rgba(255, 240, 170, ${0.9 * (1 - p)})`;
    ctx.beginPath(); ctx.arc(x, y, Math.max(1.2, tw * 0.022 * (1 - p * 0.5)), 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

/** Direction à l'écran d'un héros qui regarde vers `d`, pour chaque quart de tour de la vue (1, 2, 3). */
const SCREEN_DIRS = [null,
  { se: 'sw', sw: 'nw', nw: 'ne', ne: 'se' },
  { se: 'nw', nw: 'se', sw: 'ne', ne: 'sw' },
  { se: 'ne', ne: 'nw', nw: 'sw', sw: 'se' }];

function drawPortalGlow(ctx, cx, cy, tw, now, rgb, lit, seed) {
  const pulse = now ? 0.5 + 0.5 * Math.sin(now / 500 + seed * 6.28) : 0.5;
  ctx.save();
  ctx.translate(cx, cy); ctx.scale(1, 0.5);
  const r = tw * (lit ? 0.75 : 0.6), g = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r);
  g.addColorStop(0, `rgba(${rgb}, ${(lit ? 0.6 : 0.32) + 0.12 * pulse})`); g.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/**
 * Portail : un disque sombre à plat sur la case, deux arcs qui tournent en sens inverse et quelques étincelles qui
 * montent. `lit` : survolé (lui ou son jumeau), il s'avive. (cx, cy) : centre de la case ; `rgb` : sa couleur.
 */
function drawPortal(ctx, cx, cy, tw, now, rgb, lit, seed) {
  const rx = tw * 0.36, ry = tw * 0.18, turn = now / 700 + seed * 6.28;
  ctx.save();
  ctx.fillStyle = `rgba(12, 10, 24, ${lit ? 0.72 : 0.55})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = `rgba(${rgb}, ${lit ? 0.38 : 0.2})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.62, ry * 0.62, 0, 0, Math.PI * 2); ctx.fill();
  ctx.lineCap = 'round';
  [[1, 1, 0.95], [0.72, -1.4, 0.75], [0.42, 2.1, 0.6]].forEach(([k, speed, alpha], i) => {
    ctx.strokeStyle = `rgba(${rgb}, ${lit ? 1 : alpha})`;
    ctx.lineWidth = Math.max(1.5, tw * (lit ? 0.05 : 0.036)) * (1 - i * 0.2);
    const a0 = turn * speed + i * 2.1;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx * k, ry * k, 0, a0, a0 + Math.PI * 1.25); ctx.stroke();
  });
  // Étincelles qui montent du tourbillon.
  ctx.fillStyle = `rgba(${rgb}, 0.9)`;
  for (let i = 0; i < 5; i++) {
    const u = now ? ((now / 1500 + seed + i / 5) % 1) : (i + 1) / 6;
    const a = seed * 6.28 + i * 2.4;
    ctx.globalAlpha = (1 - u) * (lit ? 1 : 0.75);
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rx * 0.55, cy + Math.sin(a) * ry * 0.55 - u * tw * 0.55, Math.max(0.8, tw * 0.022 * (1 - u * 0.5)), 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

/**
 * Curseur « ramasser » : une main ouverte, doigts tendus, au survol d'orbes à ramasser.
 * Point actif au centre (16, 16).
 */
const PICK_CURSOR = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'>
<path d='M10 17 V8 a1.9 1.9 0 0 1 3.8 0 V14.5 V5.6 a1.9 1.9 0 0 1 3.8 0 V14.5 V6.6 a1.9 1.9 0 0 1 3.8 0 V15 V9.6 a1.9 1.9 0 0 1 3.8 0 V19.5 Q25.2 27.4 18 29 Q11.3 29.6 8.6 24.6 L5.4 18.8 a2 2 0 0 1 3.3 -2.2 Z' fill='#f4c890' stroke='#3a2208' stroke-width='1.7' stroke-linejoin='round'/>
<path d='M13.8 14.5 V17 M17.6 14.5 V17 M21.4 15 V17.5' stroke='#3a2208' stroke-width='1.3' stroke-linecap='round'/>
<path d='M11.5 24 Q13.5 26.8 17 27' fill='none' stroke='#fff3dc' stroke-width='1.3' stroke-linecap='round' opacity='.8'/>
</svg>`)}") 16 16, pointer`;

/**
 * Curseurs de la bannière : une petite bannière dorée sur sa hampe, avec un « + » vert pour la prendre ou un « − »
 * rouge pour la planter sur sa base. Point actif au pied de la hampe (10, 30).
 */
const bannerCursor = (sign) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'>
<path d='M10 3 V30' stroke='#3a2208' stroke-width='3.4' stroke-linecap='round'/>
<path d='M10 3 V29.5' stroke='#c9a15a' stroke-width='1.6' stroke-linecap='round'/>
<path d='M11 4 H23 V16 L17 13.5 L11 16 Z' fill='#ffd54a' stroke='#3a2208' stroke-width='1.5' stroke-linejoin='round'/>
<circle cx='23.5' cy='23.5' r='7' fill='${sign === '+' ? '#22c55e' : '#ef4444'}' stroke='#14210f' stroke-width='1.6'/>
<path d='M19.8 23.5 H27.2${sign === '+' ? ' M23.5 19.8 V27.2' : ''}' stroke='#fff' stroke-width='2.6' stroke-linecap='round'/>
</svg>`)}") 10 30, pointer`;
const BANNER_TAKE_CURSOR = bannerCursor('+'), PLANT_CURSOR = bannerCursor('-');

/**
 * Curseur « portail » : une porte en arche entrouverte, un tourbillon turquoise dans l'ouverture, au survol d'un
 * portail que le héros actif peut prendre. Point actif au centre (16, 16).
 */
const PORTAL_CURSOR = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'>
<path d='M6 30 V13 Q6 3 16 3 Q26 3 26 13 V30 Z' fill='#5b3a1e' stroke='#2a1608' stroke-width='1.8' stroke-linejoin='round'/>
<path d='M9.5 28 V14 Q9.5 6.5 16 6.5 Q22.5 6.5 22.5 14 V28 Z' fill='#0e3b3a'/>
<path d='M16 11 Q20.5 11.5 20 16.5 Q19.5 21 15 20.5 Q11.8 20 12.3 17 Q12.8 14.6 15.4 15 Q17.4 15.4 17 17.2' fill='none' stroke='#5eead4' stroke-width='1.9' stroke-linecap='round'/>
<path d='M22.5 28 V14 Q22.5 6.5 16 6.5 L19.5 8.2 Q24.8 11 24.8 15 V29.4 Z' fill='#8a5a2b' stroke='#2a1608' stroke-width='1.2' stroke-linejoin='round'/>
<circle cx='22.6' cy='19' r='1' fill='#ffd54a'/>
</svg>`)}") 16 16, pointer`;

/** Petite porte en arche (secours de l'icône du portail), centrée en (mx, my), de rayon `r`. */
function drawDoorGlyph(ctx, mx, my, r) {
  ctx.save();
  ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.5, r * 0.12);
  ctx.beginPath();
  ctx.moveTo(mx - r * 0.42, my + r * 0.55); ctx.lineTo(mx - r * 0.42, my - r * 0.1);
  ctx.arc(mx, my - r * 0.1, r * 0.42, Math.PI, 0);
  ctx.lineTo(mx + r * 0.42, my + r * 0.55); ctx.closePath();
  ctx.fillStyle = '#0e3b3a'; ctx.fill(); ctx.strokeStyle = '#ffe9a8'; ctx.stroke();
  ctx.beginPath();
  ctx.arc(mx, my + r * 0.1, r * 0.2, 0, Math.PI * 1.5);
  ctx.strokeStyle = '#5eead4'; ctx.stroke();
  ctx.restore();
}

/**
 * Cible d'atterrissage, à plat sur le sol au centre (cx, cy) d'une case : deux anneaux et un point jaune foncé
 * (#a16207, comme les chevrons du chemin) cerclés de clair. `now` anime une onde qui part du centre et s'efface
 * en atteignant le bord ; null (mouvement réduit) : cible fixe.
 */
function drawLandingMark(ctx, cx, cy, tw, th, now) {
  // Rayon 10 % sous celui qui touche les coins de la case (0,36) : la cible reste bien à l'intérieur.
  const rx = tw * 0.324, ry = th * 0.324;
  const ring = (k, width, alpha) => {
    ctx.beginPath(); ctx.ellipse(cx, cy, rx * k, ry * k, 0, 0, Math.PI * 2);
    ctx.lineWidth = width + 2.5; ctx.strokeStyle = `rgba(255, 248, 205, ${0.85 * alpha})`; ctx.stroke();
    ctx.lineWidth = width; ctx.strokeStyle = `rgba(161, 98, 7, ${alpha})`; ctx.stroke();
  };
  ctx.save();
  const pulse = now == null ? 0 : (Math.sin(now / 260) + 1) / 2;
  ring(1, 2.5, 0.95);
  ring(0.55 + pulse * 0.06, 2, 0.95);
  ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.14, ry * 0.14, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#a16207'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255, 248, 205, 0.9)'; ctx.stroke();
  // Deux ondes décalées : elles naissent au centre et s'éteignent juste avant l'anneau extérieur.
  if (now != null) {
    for (const shift of [0, 0.5]) {
      const u = ((now / 1300) + shift) % 1;
      ring(0.18 + u * 0.8, 2, (1 - u) * 0.8);
    }
  }
  ctx.restore();
}

/**
 * Ce que le héros actif peut ramasser : un anneau doré qui bat sur la case ; sous la souris (`over`), un médaillon
 * « ramasser » au-dessus de l'objet (icône ui/ramasser, sinon une main dessinée : paume ouverte sous une flèche).
 */
function drawPickupHint(ctx, cx, cy, tw, now, over, icon, { door = false, lift = 0.95 } = {}) {
  const pulse = now ? 0.5 + 0.5 * Math.sin(now / 260) : 1;
  ctx.save();
  ctx.strokeStyle = `rgba(255, 213, 74, ${over ? 1 : 0.55 + 0.35 * pulse})`;
  ctx.lineWidth = Math.max(2, tw * (over ? 0.05 : 0.035));
  ctx.beginPath(); ctx.ellipse(cx, cy, tw * (0.36 + 0.02 * pulse), tw * (0.18 + 0.01 * pulse), 0, 0, Math.PI * 2); ctx.stroke();
  if (over) {
    const r = tw * 0.24, mx = cx, my = cy - tw * lift - (now ? Math.sin(now / 300) * tw * 0.02 : 0);
    ctx.fillStyle = 'rgba(21, 13, 8, 0.9)'; ctx.strokeStyle = '#ffd54a'; ctx.lineWidth = Math.max(2, tw * 0.035);
    ctx.beginPath(); ctx.arc(mx, my, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Petite pointe vers l'objet.
    ctx.fillStyle = '#ffd54a';
    ctx.beginPath(); ctx.moveTo(mx - r * 0.3, my + r * 0.95); ctx.lineTo(mx + r * 0.3, my + r * 0.95); ctx.lineTo(mx, my + r * 1.4); ctx.closePath(); ctx.fill();
    if (door) drawDoorGlyph(ctx, mx, my, r);
    else if (icon?.complete && icon.naturalWidth) {
      const s = r * 1.45;
      ctx.drawImage(icon, mx - s / 2, my - s / 2, s, s);
    } else {
      // Secours : une flèche qui monte au-dessus d'une paume en coupe.
      ctx.strokeStyle = '#ffe9a8'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(2, r * 0.17);
      ctx.beginPath(); ctx.moveTo(mx, my + r * 0.15); ctx.lineTo(mx, my - r * 0.55);
      ctx.moveTo(mx - r * 0.3, my - r * 0.25); ctx.lineTo(mx, my - r * 0.58); ctx.lineTo(mx + r * 0.3, my - r * 0.25); ctx.stroke();
      ctx.beginPath(); ctx.arc(mx, my + r * 0.12, r * 0.52, Math.PI * 0.12, Math.PI * 0.88); ctx.stroke();
    }
  }
  ctx.restore();
}

/**
 * Bulle « cliquez ici » au-dessus d'un élément du décor à activer (pierre levée du Sanctuaire des augures) : un rond
 * sombre cerclé d'or, une pointe vers l'élément, et un doigt qui tapote, avec une petite onde au bout.
 */
function drawClickBadge(ctx, mx, my0, tw, now, over) {
  const r = tw * (over ? 0.27 : 0.23), bob = now ? Math.sin(now / 300) * tw * 0.03 : 0, my = my0 + bob;
  const tap = now ? (now % 1100) / 1100 : 0.3;
  ctx.save();
  ctx.fillStyle = 'rgba(21, 13, 8, 0.92)'; ctx.strokeStyle = '#ffd54a'; ctx.lineWidth = Math.max(2, tw * 0.035);
  ctx.shadowColor = 'rgba(255, 213, 74, .7)'; ctx.shadowBlur = tw * 0.12;
  ctx.beginPath(); ctx.arc(mx, my, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ffd54a';
  ctx.beginPath(); ctx.moveTo(mx - r * 0.3, my + r * 0.95); ctx.lineTo(mx + r * 0.3, my + r * 0.95); ctx.lineTo(mx, my + r * 1.4); ctx.closePath(); ctx.fill();
  // Le doigt : index tendu, trois doigts repliés en dessous ; il s'enfonce un peu à chaque tapotement.
  const press = tap < 0.18 ? Math.sin((tap / 0.18) * Math.PI) : 0, s = r / 10;
  ctx.translate(mx + s * 0.6, my + s * (1 + press * 1.2));
  ctx.fillStyle = '#fff1c9'; ctx.strokeStyle = '#3a2410'; ctx.lineWidth = Math.max(1.2, s * 0.7); ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-1.6 * s, 3.5 * s); ctx.lineTo(-1.6 * s, -5.2 * s);
  ctx.arc(-0.3 * s, -5.2 * s, 1.3 * s, Math.PI, 0);
  ctx.lineTo(1 * s, -1.2 * s);
  ctx.quadraticCurveTo(4.6 * s, -1.6 * s, 4.4 * s, 1.4 * s);
  ctx.lineTo(4 * s, 4.2 * s);
  ctx.quadraticCurveTo(3.6 * s, 6.6 * s, 1 * s, 6.6 * s);
  ctx.lineTo(-1.2 * s, 6.6 * s);
  ctx.quadraticCurveTo(-3.6 * s, 6.4 * s, -4.2 * s, 3.6 * s);
  ctx.lineTo(-4.6 * s, 1.4 * s);
  ctx.quadraticCurveTo(-4.4 * s, 0.2 * s, -3.2 * s, 0.8 * s);
  ctx.lineTo(-1.6 * s, 3.5 * s);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1 * s, -0.2 * s); ctx.lineTo(1 * s, 1.6 * s); ctx.moveTo(2.8 * s, 0.2 * s); ctx.lineTo(2.8 * s, 1.8 * s); ctx.stroke();
  // L'onde du clic, au bout de l'index.
  if (tap < 0.5) {
    const k = tap / 0.5;
    ctx.strokeStyle = `rgba(255, 213, 74, ${1 - k})`; ctx.lineWidth = Math.max(1, s * 0.6);
    ctx.beginPath(); ctx.arc(-0.3 * s, -6.2 * s, s * (1.5 + 3 * k), Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  }
  ctx.restore();
}

/** Couleurs des silhouettes : gris pour le décor, couleur d'équipe pour les héros. */
const GHOST = { obstacle: '#a9b1bb', A: '#4f8fe0', B: '#e0493c', alpha: 0.42 };
/** Objet haut sur le bord de devant (il cacherait le rebord) : à demi effacé. */
const RIM_ALPHA = 0.5;

const NO_ZONES = [];

/** Lentille de Wezen : la couleur (braise) des cases et du trait qui passent par son trou noir. */
const LENS_RGB = '255, 122, 26';

/** Jetons d'étoile plus larges que leur socle : largeur de l'image rapportée à celle du socle. */
const STAR_WIDE = { Wezen: 1.22 };

const NO_DUNES = [];

export default function IsoBoard({
  map, heroes, activeHeroId, moverId = null, portalPicks = [], closedPortals = [], revealTeam = null, highlights = {}, hover, zoom = 1, anims = [], floaters = [], flashes = [], heroFx = [],
  onCellClick, onHover, onZoom, onView, sidePanels = false, xray = false, view = 0, orbField = NO_ORBS, banners = NO_BANNERS,
  level = 0, augure = null, auraFocus = null, honey = null, dunesReady = NO_DUNES, cratesReady = NO_DUNES, crateMarks = NO_DUNES,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const drag = useRef(null);
  const activeSince = useRef({ id: null, at: 0 }); // début de l'activation en cours (petit sursaut du héros)
  const fidget = useRef({ id: null, start: 0, next: 0 }); // animation d'attente en cours (un seul héros à la fois)
  const crateBorn = useRef(null); // caisses de Zefyn : instant où chacune est apparue (pour sa chute du ballon)
  const featherBorn = useRef(new Map()); // tapis de plumes : instant où chaque zone est apparue (pour la chute)
  const levelFade = useRef({ level: null, from: null, at: -Infinity }); // niveau affiché (0 surface, 1 niveau -1) et fondu en cours
  const orbSeen = useRef({ tdj: null, at: new Map() }); // quand chaque orbe posée sur le plateau est apparue
  const augureMove = useRef({ pos: null, from: 0, at: -Infinity }); // dernier glissement de l'augure
  const [, setSpritesLoaded] = useState(0);
  const onSpriteReady = () => setSpritesLoaded((n) => n + 1);
  // Clairière des saisons : le ciel, les particules et la brume suivent la saison du tour.
  const seasonId = seasonOf({ map, tdj: orbField.tdj })?.id;
  const theme = arenaTheme(map, seasonId);
  // Plateau peint affiché : le niveau (Nalga) ou la saison (Clairière) ; on passe de l'un à l'autre en fondu.
  // Variante d'images : la saison (Clairière), ou l'étage du monte-charge (Atelier : plateau-etage-2, caisse-etage-2…).
  // Marécage (`depths`) : dans les profondeurs, chaque décor prend son visage d'en bas (<image>-bas) et le plateau aussi.
  const skin = seasonId ?? (map.lift ? `etage-${map.lift.floor}` : map.depths && level === 1 ? 'bas' : null);
  const layer = skin ?? level;
  // Atelier : un étage sans sa peinture (l'étage 0 est le plateau ordinaire) se joue en dalles, sans quoi ses paliers
  // n'auraient pas de sol.
  const painted = !map.unpainted && hasPlateau(map.id) && (!map.lift || map.lift.floor === 0 || hasPlateauVariant(map.id, skin));
  const plan = painted ? PLATEAUX[map.id] ?? NO_PLAN : null;
  const terrain = useMemo(() => buildTerrain(map, theme, plan), [map, theme, plan]);
  useEffect(() => { preloadFx(); }, []);

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  // Zoom à 100 % → caméra recentrée.
  useEffect(() => { if (zoom === 1) setPan({ x: 0, y: 0 }); }, [zoom]);

  const W = map.width, H = map.height;
  // Vue opposée (view = 180) : le plateau est vu depuis le coin d'en face. La case (x, y) s'affiche à la place de
  // (W-1-x, H-1-y) ; `project` place une position de la vue, `toScreen` une case du jeu, `depth` donne l'ordre de dessin.
  // Quatre vues (view = 0, 90, 180, 270) : le plateau tourne d'un quart de tour à chaque fois. La case (x, y) s'affiche
  // à la position de vue `toView(x, y)` ; un plateau qui n'est pas carré ne connaît que la vue de face et l'opposée.
  const turn = W === H ? Math.round(view / 90) % 4 : view === 180 ? 2 : 0;
  const toView = (x, y) => (turn === 1 ? { x: H - 1 - y, y: x } : turn === 2 ? { x: W - 1 - x, y: H - 1 - y } : turn === 3 ? { x: y, y: W - 1 - x } : { x, y });
  const fromView = (a, b) => (turn === 1 ? { x: b, y: H - 1 - a } : turn === 2 ? { x: W - 1 - a, y: H - 1 - b } : turn === 3 ? { x: W - 1 - b, y: a } : { x: a, y: b });
  // Étendue à l'écran des cases jouables, en demi-cases : u = x - y (horizontale), v = x + y (verticale). Une arène
  // en croix (Désert aride) ou à trous n'occupe qu'une partie de son carré : la caméra cadre ce qui se joue, pas les
  // angles vides. Pour un plateau plein, c'est le carré entier (u de -H à W, v de 0 à W + H).
  const extent = useMemo(() => {
    // Atelier : la caméra cadre toujours la tour entière (17 × 17) ; on voit la plate-forme grandir et rétrécir.
    const voids = new Set(map.obstacles.filter((o) => o.void && !o.lift).map((o) => `${o.x},${o.y}`));
    let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    for (let x = 0; x < W; x++) {
      for (let y = 0; y < H; y++) {
        if (voids.has(`${x},${y}`)) continue;
        const { x: ax, y: ay } = toView(x, y);
        u0 = Math.min(u0, ax - ay - 1); u1 = Math.max(u1, ax - ay + 1);
        v0 = Math.min(v0, ax + ay); v1 = Math.max(v1, ax + ay + 2);
      }
    }
    return { u0, u1, v0, v1 };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- toView ne dépend que de turn, W et H
  }, [map, W, H, turn]);
  // Avec les panneaux d'équipe sur les côtés, le plateau tient dans l'espace entre eux (cf. teams.css).
  const side = sidePanels ? (size.w > 1000 ? 236 : 94) : 0;
  const spanU = extent.u1 - extent.u0, spanV = extent.v1 - extent.v0;
  const fit = Math.min(((size.w - 2 * side) * 0.96 * 2) / spanU, (size.h * 0.78 * 4) / spanV);
  const tw = Math.max(20, fit * zoom), th = tw / 2;
  const originX = size.w / 2 - ((extent.u0 + extent.u1) * tw) / 4 + pan.x;
  // Une arène qui a son socle rocheux remonte un peu : on voit davantage l'île sous le plateau.
  const lift = hasSocle(map.id) || plan ? size.h * 0.07 : 0;
  const originY = size.h / 2 - ((extent.v0 + extent.v1) * th) / 4 + th * 0.5 - lift + pan.y;
  const project = (x, y) => ({ px: originX + ((x - y) * tw) / 2, py: originY + ((x + y) * th) / 2 });
  const toScreen = (x, y) => { const v = toView(x, y); return project(v.x, v.y); };
  // Démo (?demo) : la bande-annonce retrouve où se passe chaque geste à l'écran (Arena.jsx, demoLog).
  if (canvasRef.current) canvasRef.current.__toScreen = toScreen;
  const depth = (x, y) => { const v = toView(x, y); return v.x + v.y; };
  /** Direction du héros à l'écran (se = vers +x, sw = vers +y) : un quart de tour fait voir +x comme +y, etc. */
  const screenDir = (d) => (turn && d ? SCREEN_DIRS[turn][d] : d);
  // L'interface autour du plateau suit la vue (zoom, caméra) : elle range le panneau de dés à l'écart du duel.
  useEffect(() => { onView?.({ oy: originY, tw, h: size.h }); }, [onView, originY, tw, size.h]);

  // Position affichée d'un héros (interpolée pendant un déplacement).
  const heroPos = (h, now) => {
    const anim = anims.find((a) => a.heroId === h.id);
    const m = anim && movePose(anim, now);
    // Poussé ou attiré, un héros glisse sans se retourner ; sinon il regarde où il va.
    if (!m) return { x: h.x, y: h.y, moving: false, lift: 0 };
    // Cycle de marche ou de course dessiné (dossier run/) : l'image suit la distance parcourue (une foulée complète =
    // GAIT_CELLS cases), et le dessin fait lui-même le rebond, sans le petit saut par case.
    const name = m.gait && heroGait(h, m.gait);
    const gait = name ? { name, step: (Math.floor((m.cells * 5) / GAIT_CELLS) % 5) + 1 } : null;
    // Sinon, marche à pied : les pas de la planche de poses défilent (s'il y en a) ; bond, glissade et téléportation
    // gardent la pose.
    const walking = !gait && (!anim.kind || anim.kind === 'walk') && now >= anim.start;
    return {
      x: m.x, y: m.y, moving: true, lift: gait ? 0 : m.lift, dir: m.slide ? null : dirFrom(m.dx, m.dy), fade: m.fade,
      gait, step: walking ? walkFrame(now - anim.start) : null,
    };
  };

  const draw = (now) => {
    const canvas = canvasRef.current;
    if (!canvas || !size.w) return false;
    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(size.w * dpr) || canvas.height !== Math.round(size.h * dpr)) {
      canvas.width = Math.round(size.w * dpr);
      canvas.height = Math.round(size.h * dpr);
      canvas.style.width = `${size.w}px`;
      canvas.style.height = `${size.h}px`;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size.w, size.h);
    let busy = false;

    // Effets au sol des compétences en cours (séisme, explosion, flammes…) : où ils en sont, et où les poser.
    const playing = [];
    let shake = 0;
    for (const f of flashes) {
      const step = f.fx ? fxFrame(now - f.fxStart) : null;
      if (f.fx && now < f.fxStart) busy = true;
      if (!step) continue;
      busy = true;
      const pts = (f.fxCells ?? f.cells).map((c) => toScreen(c.x, c.y));
      const xs = pts.map((p) => p.px), ys = pts.map((p) => p.py);
      const style = FX_STYLE[f.fx] ?? {};
      playing.push({
        name: f.fx, step, style,
        cx: (Math.min(...xs) + Math.max(...xs)) / 2, cy: (Math.min(...ys) + Math.max(...ys)) / 2 + th / 2,
        // L'effet couvre la zone ; sous une cible seule, il déborde un peu de sa case.
        width: Math.max(Math.max(...xs) - Math.min(...xs) + tw, tw * 2.2),
      });
      shake = Math.max(shake, (style.shake ?? 0) * step.shake);
    }
    // Secousse du plateau : tout le dessin tremble de quelques pixels, de moins en moins fort.
    if (shake && !reducedMotion()) {
      ctx.translate(Math.sin(now / 17) * shake * tw, Math.cos(now / 23) * shake * tw * 0.6);
    }
    // Les images de départ et de fin (fissures, braises, flaques) sont à plat : sous les héros. Entre les deux,
    // l'effet a du volume : sa moitié arrière passe derrière les héros, sa moitié avant devant eux (ou tout
    // l'effet devant, pour ce qui tombe du ciel ou éclate).
    const drawFx = (front) => {
      for (const e of playing) {
        const s = fxSprite(e.name, onSpriteReady);
        if (!s) continue;
        const flat = e.step.index === 0 || e.step.index === s.frames - 1;
        const cut = Math.round(s.ay);
        const [top, bottom] = flat ? [0, front ? 0 : s.h]
          : e.style.over ? [0, front ? s.h : 0]
            : front ? [cut, s.h] : [0, cut];
        if (bottom <= top) continue;
        let k = ((e.width * FX_COVER) / (2 * s.rx)) * e.step.scale;
        let x = e.cx - s.ax * k, y = e.cy - (s.ay - top) * k;
        if (s.box) {
          // Éclat de caisse : calé sur la caisse posée (même largeur, même coin avant), sans grossir.
          const cw = tw * CRATE_W;
          k = cw / (s.box[2] - s.box[0]);
          x = e.cx - cw * 0.49 - s.box[0] * k;
          y = e.cy - th / 2 + th * 0.84 + cw * 0.031 - (s.box[3] - top) * k;
        }
        const blit = () => ctx.drawImage(s.img, e.step.index * s.w, top, s.w, bottom - top, x, y, s.w * k, (bottom - top) * k);
        ctx.save();
        ctx.globalAlpha = e.step.alpha;
        blit();
        if (e.style.glow) {
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = e.step.alpha * e.style.glow;
          blit();
        }
        ctx.restore();
      }
    };

    const {
      move = new Set(), path = [], zone = [], zoneTeam, range = [], targets = new Set(), heal = new Set(), los, lens,
      area = [], areaTrap = false, traps = [], cellTargets = [], landingMarks = [], rings = [], ringTargets, tone: rawTone, pitMarks = [], pickMarks = [],
      pickedMove = false, goalMarks = [], pointHeroes = [], aimMarks = false, rangeOff = false, areaHints = [], pulls = [],
    } = highlights;
    // Teinte de l'action, remplacée par celle de l'arène quand elle se perd dans son sol (jaune sur le désert).
    const tone = theme.tones?.[rawTone] ?? rawTone;
    const areaSet = new Set(area.map((c) => `${c.x},${c.y}`));
    // Zones possibles d'un sort d'étoile (une par étoile qu'on peut viser) : plus pâles que la zone visée.
    const hintSet = new Set(areaHints.flat().map((c) => `${c.x},${c.y}`));
    const cellTargetSet = new Set(cellTargets.map((c) => `${c.x},${c.y}`));
    const trapCells = new Map();
    // Zones d'aura (ciel étoilé des Kosmo) : un voile de couleur, pas des hachures de piège.
    const auraCells = new Map();
    // Vue dégagée : le tapis de plumes (Grande envergure) montre sa zone en hachures, comme un piège posé.
    if (xray) traps.forEach((t) => { if (t.feathers) t.cells.forEach((c) => trapCells.set(`${c.x},${c.y}`, t.team)); });
    // `ground` (nappes d'ombre) : rien sous la flaque, le plateau reste visible autour.
    traps.forEach((t) => t.cells.forEach((c) => (t.aura ? auraCells.set(`${c.x},${c.y}`, t) : t.link || t.ground ? null : trapCells.set(`${c.x},${c.y}`, t.team))));
    const zoneSet = new Set(zone.map((c) => `${c.x},${c.y}`));
    const pathSet = new Set(path.map((c) => `${c.x},${c.y}`));
    const rangeMap = new Map(range.map((c) => [`${c.x},${c.y}`, c]));
    const living = heroes.filter((h) => h.alive && h.placed);
    const heroCell = new Map(living.map((h) => [`${h.x},${h.y}`, h]));
    const obstacleSet = new Set(map.obstacles.map((o) => `${o.x},${o.y}`));
    // Vue dégagée : chaque case bloquante selon ce qu'elle bloque (code couleur de BLOCK_CODES, légende en jeu).
    const blockKind = new Map();
    if (xray) {
      for (const o of map.obstacles) blockKind.set(`${o.x},${o.y}`, o.kind === 'ruisseau' ? 'water' : o.void ? 'void' : o.low ? 'pass' : 'both');
      for (const p of map.portals ?? []) blockKind.set(`${p.x},${p.y}`, 'pass');
      for (const b of banners) if (b.state === 'base' || b.state === 'captured') blockKind.set(`${b.x},${b.y}`, 'pass');
    }
    const calm = reducedMotion();

    const diamond = (px, py, lift = 0, inset = 0) => {
      const w = tw / 2 - inset * 2, hh = th / 2 - inset;
      ctx.beginPath();
      ctx.moveTo(px, py - lift + inset);
      ctx.lineTo(px + w, py + th / 2 - lift);
      ctx.lineTo(px, py + th - lift - inset);
      ctx.lineTo(px - w, py + th / 2 - lift);
      ctx.closePath();
      return hh;
    };
    const faces = (px, py, top, bottom, colL, colR) => {
      ctx.beginPath();
      ctx.moveTo(px - tw / 2, py + th / 2 - top); ctx.lineTo(px, py + th - top);
      ctx.lineTo(px, py + th + bottom); ctx.lineTo(px - tw / 2, py + th / 2 + bottom);
      ctx.closePath(); ctx.fillStyle = colL; ctx.fill();
      ctx.beginPath();
      ctx.moveTo(px + tw / 2, py + th / 2 - top); ctx.lineTo(px, py + th - top);
      ctx.lineTo(px, py + th + bottom); ctx.lineTo(px + tw / 2, py + th / 2 + bottom);
      ctx.closePath(); ctx.fillStyle = colR; ctx.fill();
    };

    // --- 1. Socle rocheux sous le plateau : l'île de l'arène, dont le V du haut épouse les deux bords avant.
    // Le V de l'image est souvent moins pentu que celui du plateau : chaque moitié est cisaillée verticalement
    // (les colonnes glissent, les verticales restent droites) pour que ses pointes tombent sur les coins.
    // Plateau peint : une seule image, posée par transformation affine (ses trois coins du haut sur ceux du plateau).
    // Arène à deux niveaux (Nalga) : la surface ou le niveau -1 selon le tour ; au changement, le nouveau niveau
    // apparaît en fondu par-dessus l'ancien.
    const lv = levelFade.current;
    if (lv.level === null) { lv.level = lv.from = layer; }
    if (lv.level !== layer) { lv.from = lv.level; lv.level = layer; lv.at = now; }
    const fadeT = Math.min(1, (now - lv.at) / LEVEL_FADE_MS);
    if (fadeT < 1) busy = true;
    const plateau = plan && plateauSprite(map.id, onSpriteReady, turn * 90, layer);
    // Vue tournée peinte pour elle (lac vide) : les décors peints sur l'image de face (`painted`) n'y sont pas, le jeu les pose.
    const bareView = !!(plan && turn && plateau && !plateau.turn);
    const plateauFrom = plan && fadeT < 1 && lv.from !== layer ? plateauSprite(map.id, onSpriteReady, turn * 90, lv.from) : null;
    let frontRim = null;
    // Pas de socle sous un monte-charge (sa taille change à chaque étage).
    const socle = !plan && !map.lift && !map.unpainted && socleSprite(map.id, onSpriteReady);
    if (plateau) {
      const T = project(0, 0), Rc = project(W, 0), Lc = project(0, H);
      const ax = plateau.right[0] - plateau.top[0], ay = plateau.right[1] - plateau.top[1];
      const bx = plateau.left[0] - plateau.top[0], by = plateau.left[1] - plateau.top[1];
      const ex = Rc.px - T.px, ey = Rc.py - T.py, fx = Lc.px - T.px, fy = Lc.py - T.py;
      const det = ax * by - ay * bx;
      // M · (a, b) = (e, f) : M = [e f] · [a b]⁻¹
      const m11 = (ex * by - fx * ay) / det, m21 = (fx * ax - ex * bx) / det;
      const m12 = (ey * by - fy * ay) / det, m22 = (fy * ax - ey * bx) / det;
      // Bordure de devant : la partie de l'image sous les deux bords avant de la grille, redessinée par-dessus un
      // grand décor posé sur une case du bord (porte de portail) pour qu'il passe derrière le muret.
      const Bc = project(W, H), far = Bc.py + tw * 40;
      frontRim = () => {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(Lc.px - tw * 40, Lc.py); ctx.lineTo(Lc.px, Lc.py); ctx.lineTo(Bc.px, Bc.py); ctx.lineTo(Rc.px, Rc.py);
        ctx.lineTo(Rc.px + tw * 40, Rc.py); ctx.lineTo(Rc.px + tw * 40, far); ctx.lineTo(Lc.px - tw * 40, far); ctx.closePath();
        ctx.clip();
        ctx.transform(m11, m12, m21, m22, T.px - m11 * plateau.top[0] - m21 * plateau.top[1], T.py - m12 * plateau.top[0] - m22 * plateau.top[1]);
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(plateau.img, 0, 0, plateau.w, plateau.h);
        ctx.restore();
      };
      const drawPlateau = (pl, alpha) => {
        const ax = pl.right[0] - pl.top[0], ay = pl.right[1] - pl.top[1];
        const bx = pl.left[0] - pl.top[0], by = pl.left[1] - pl.top[1];
        const det = ax * by - ay * bx;
        const n11 = (ex * by - fx * ay) / det, n21 = (fx * ax - ex * bx) / det;
        const n12 = (ey * by - fy * ay) / det, n22 = (fy * ax - ey * bx) / det;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.transform(n11, n12, n21, n22, T.px - n11 * pl.top[0] - n21 * pl.top[1], T.py - n12 * pl.top[0] - n22 * pl.top[1]);
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(pl.img, 0, 0, pl.w, pl.h);
        // Vue tournée sans plateau peint pour elle : le sol des cases jouables, pris dans l'image de face et tourné
        // d'un ou plusieurs quarts de tour (le sol vu depuis un autre coin) ; bordure, épaisseur et socle restent ceux
        // de l'image. En coordonnées de l'image, la case (x, y) est en top + G·(x, y), G = [ (droite-haut)/W  (gauche-haut)/H ].
        if (pl.turn) {
          const [tx, ty] = pl.top;
          const g11 = (pl.right[0] - tx) / W, g21 = (pl.right[1] - ty) / W, g12 = (pl.left[0] - tx) / H, g22 = (pl.left[1] - ty) / H;
          const at = (x, y) => [tx + g11 * x + g12 * y, ty + g21 * x + g22 * y];
          ctx.beginPath();
          for (const c of terrain.cells) {
            const v = toView(c.x, c.y), q = [at(v.x, v.y), at(v.x + 1, v.y), at(v.x + 1, v.y + 1), at(v.x, v.y + 1)];
            ctx.moveTo(...q[0]); ctx.lineTo(...q[1]); ctx.lineTo(...q[2]); ctx.lineTo(...q[3]); ctx.closePath();
          }
          ctx.clip();
          // Rotation de la grille (coins de cases) : (x, y) → vue ; dans l'image : L = G·R·G⁻¹, décalage top + G·t − L·top.
          const [r11, r12, r21, r22, t1, t2] = pl.turn === 1 ? [0, -1, 1, 0, H, 0] : pl.turn === 2 ? [-1, 0, 0, -1, W, H] : [0, 1, -1, 0, 0, W];
          const det = g11 * g22 - g12 * g21, i11 = g22 / det, i12 = -g12 / det, i21 = -g21 / det, i22 = g11 / det;
          const a11 = g11 * r11 + g12 * r21, a12 = g11 * r12 + g12 * r22, a21 = g21 * r11 + g22 * r21, a22 = g21 * r12 + g22 * r22;
          const l11 = a11 * i11 + a12 * i21, l12 = a11 * i12 + a12 * i22, l21 = a21 * i11 + a22 * i21, l22 = a21 * i12 + a22 * i22;
          const ox = tx + g11 * t1 + g12 * t2 - (l11 * tx + l12 * ty), oy = ty + g21 * t1 + g22 * t2 - (l21 * tx + l22 * ty);
          ctx.transform(l11, l21, l12, l22, ox, oy);
          ctx.drawImage(pl.img, 0, 0, pl.w, pl.h);
        }
        ctx.restore();
      };
      if (plateauFrom) drawPlateau(plateauFrom, 1);
      drawPlateau(plateau, plateauFrom ? fadeT * fadeT * (3 - 2 * fadeT) : 1);
    } else if (socle && !map.gate) {
      const lip = th * 0.1; // le haut du socle passe sous l'épaisseur des dalles
      const L = project(0, H - 1), B = project(W - 1, H - 1), R = project(W - 1, 0);
      const left = { x: L.px - tw / 2, y: L.py + th / 2 + lip }, mid = { x: B.px, y: B.py + th + lip }, right = { x: R.px + tw / 2, y: R.py + th / 2 + lip };
      const s = (right.x - left.x) / (socle.right[0] - socle.left[0]);
      for (const [tip, from, to] of [[left, socle.left, -1], [right, socle.right, 1]]) {
        const shear = ((tip.y - mid.y) - s * (from[1] - socle.mid[1])) / (from[0] - socle.mid[0]);
        ctx.save();
        ctx.beginPath();
        ctx.rect(to < 0 ? 0 : mid.x - 0.5, 0, to < 0 ? mid.x + 0.5 : size.w - mid.x + 0.5, size.h);
        ctx.clip();
        ctx.transform(s, shear, 0, s, mid.x - s * socle.mid[0], mid.y - shear * socle.mid[0] - s * socle.mid[1]);
        ctx.drawImage(socle.img, 0, 0, socle.w, socle.h);
        ctx.restore();
      }
    } else if (!plan && (map.gate || !terrain.cells.some((c) => tileSprite(map.id, c.floor, onSpriteReady))) && map.obstacles.some((o) => o.void)) {
      // Plateau à trous (pitons au-dessus des nuages) : l'épaisseur sous chaque case dont le voisin de devant (à
      // l'écran) manque ; plus mince sous un pont.
      const thick = th * 0.75;
      const at = (c) => { const v = toView(c.x, c.y); return `${v.x},${v.y}`; };
      const here = new Set(terrain.cells.map(at));
      for (const c of [...terrain.cells].sort((a, b) => depth(a.x, a.y) - depth(b.x, b.y))) {
        const { px, py } = toScreen(c.x, c.y);
        const t = c.bridge ? thick * 0.3 : thick;
        const v = toView(c.x, c.y);
        if (!here.has(`${v.x},${v.y + 1}`)) faces(px, py, 0, t, C.soilL, 'transparent');
        if (!here.has(`${v.x + 1},${v.y}`)) faces(px, py, 0, t, 'transparent', C.soilR);
      }
    } else if (!plan && !terrain.cells.some((c) => tileSprite(map.id, c.floor, onSpriteReady))) {
      const thick = th * 0.75;
      for (let i = 0; i < W; i++) {
        const { px, py } = project(i, H - 1);
        faces(px, py, 0, thick, C.soilL, C.soilL);
      }
      for (let j = 0; j < H; j++) {
        const { px, py } = project(W - 1, j);
        faces(px, py, 0, thick, C.soilR, C.soilR);
      }
    }

    /** Image de décor : largeur visible `width` (bornée par `maxHeight`), centrée sur cx, calée par son haut ou sa base. */
    // Décor vu sous l'angle de la vue : <image>-90/-180/-270.png s'il existe ; un côté manquant (90 ou 270) se déduit
    // du côté opposé en miroir ; sinon l'image de face (docs/prompts-vues.md). `ref` : l'image de face, qui donne
    // l'échelle (les vues sont découpées à la même échelle de pixels qu'elle, scripts/vues-sheet.py).
    // `face` : quarts de tour propres au décor (un pylône tourné vers sa direction), ajoutés à ceux de la vue.
    const viewTile = (name, flat = false, face = 0) => {
      const front = tileSprite(map.id, name, onSpriteReady);
      const q = (turn + face) % 4;
      if (!q || flat || !front) return { sprite: front, mirror: false, ref: null };
      const own = tileSprite(map.id, `${name}-${q * 90}`, onSpriteReady);
      if (own) return { sprite: own, mirror: false, ref: front };
      const other = q !== 2 && tileSprite(map.id, `${name}-${q === 1 ? 270 : 90}`, onSpriteReady);
      return other ? { sprite: other, mirror: true, ref: front } : { sprite: front, mirror: false, ref: null };
    };
    /** Retourne le dessin qui suit en miroir autour de l'axe vertical x = cx (à appeler entre save et restore). */
    const mirrorAround = (cx) => { ctx.translate(cx, 0); ctx.scale(-1, 1); ctx.translate(-cx, 0); };
    // `footY` (au lieu de baseY) : centre de la case ; le socle du dessin y est centré, en largeur comme en profondeur.
    const drawFit = (sprite, cx, { width, maxHeight = Infinity, topY, baseY, footY, tint, tone, ref }) => {
      const { box, w: iw, h: ih } = sprite;
      // Avec `ref` (image de face d'un décor vu sous un autre angle) : l'échelle est celle de l'image de face.
      const r = ref ?? sprite;
      // (s0 : réduction de l'image chargée ; la même échelle de pixels d'origine pour la vue et l'image de face.)
      const s = Math.min(width / (r.box.w * r.w), maxHeight / (r.box.h * r.h)) * ((r.s0 ?? 1) / (sprite.s0 ?? 1));
      const base = spriteAtHeight(sprite, ih * s * dpr);
      const img = tint ? tinted(base, tint) : tone ? toned(base, tone) : base;
      const foot = footY !== undefined && box.foot;
      // Socle rond de largeur d à l'écran : en perspective, son point le plus bas est d / 4 sous le centre de la case.
      const bottom = foot ? footY + (box.foot.w * iw * s) / 4 : baseY;
      const dy = topY !== undefined ? topY - box.y * ih * s : bottom - (box.y + box.h) * ih * s;
      ctx.drawImage(img, cx - (foot ? box.foot.cx : box.x + box.w / 2) * iw * s, dy, iw * s, ih * s);
    };

    /** Dalle posée à plat (pics) : le centre de son dessus (`plate.cx`, `plate.cy`) sur (cx, cy), sa largeur sur `width`. */
    const drawPlate = (sprite, cx, cy, width, plate, tint) => {
      const { w: iw, h: ih } = sprite;
      const s = width / (plate.w * iw);
      const base = spriteAtHeight(sprite, ih * s * dpr);
      ctx.drawImage(tint ? tinted(base, tint) : base, cx - plate.cx * iw * s, cy - plate.cy * ih * s, iw * s, ih * s);
    };

    // Longues passerelles (Terres de lave) : leurs images, passerelle-droite (elle descend vers la droite de l'écran) et
    // passerelle-gauche. Chaque image est un tronçon d'environ 2,75 × 1 cases : trois tronçons à la file couvrent une
    // passerelle de 7 cases (un peu plus étroite que la case).
    const walkwaySprites = plateau && (map.bridges ?? []).some((b) => b.long)
      ? { droite: tileSprite(map.id, 'passerelle-droite', onSpriteReady), gauche: tileSprite(map.id, 'passerelle-gauche', onSpriteReady) }
      : null;
    const walkwayReady = walkwaySprites && walkwaySprites.droite && walkwaySprites.gauche ? walkwaySprites : null;

    // --- 2. Sol (de l'arrière vers l'avant : l'épaisseur d'une tile passe sous ses voisines) ---
    const cellsBackToFront = turn ? [...terrain.cells].sort((a, b) => depth(a.x, a.y) - depth(b.x, b.y)) : terrain.cells;
    for (const cell of cellsBackToFront) {
      const { x, y } = cell;
      const { px, py } = toScreen(x, y);
      const floor = cell.floor && tileSprite(map.id, cell.floor, onSpriteReady);
      // Longue passerelle sur un plateau peint : dessinée en entier plus bas (walkways) ; des planches tant que ses images
      // manquent.
      if (plateau && cell.longBridge && walkwayReady) continue;
      if (floor) drawFit(floor, px, { width: tw * 1.01, topY: py - 0.5, tone: theme.floorTone });
      else if (!plateau || cell.longBridge) {
        diamond(px, py);
        ctx.fillStyle = ((cell.bridge && theme.bridge) || (cell.alt ? theme.alt : theme.ground))[(x + y) % 2];
        ctx.fill();
        // Pont : trois joints de planches en travers du pont (parallèles à ses bords).
        if (cell.bridge) {
          ctx.strokeStyle = 'rgba(40, 24, 10, 0.55)'; ctx.lineWidth = Math.max(1, tw * 0.012);
          const alongX = cell.along === 'x';
          // Pont le long de x (à l'écran : vers le bas à droite, ou l'inverse vu d'en face) : joints parallèles aux bords en y.
          const sx = alongX ? 1 : -1;
          for (const f of [0.25, 0.5, 0.75]) {
            const x0 = px + sx * f * tw / 2, y0 = py + f * th / 2;
            ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 - sx * tw / 2, y0 + th / 2); ctx.stroke();
          }
        }
      }
      // Petit décor au sol (image seulement : rien n'est dessiné à sa place tant qu'elle manque).
      const dv = cell.decor ? viewTile(seasonalTile(map.id, cell.decor.tile, skin), !!cell.decor.plate) : null, decor = dv?.sprite;
      if (decor) {
        const w = cell.decor.width ?? 0.45, dx = cell.decor.plate ? px : px + (cell.r - 0.5) * tw * 0.3;
        ctx.save();
        if (dv.mirror) mirrorAround(dx);
        if (cell.decor.plate) drawPlate(decor, px, py + th / 2, tw * w, cell.decor.plate);
        else drawFit(decor, dx, { width: tw * w, baseY: py + th * (0.55 + (cell.r - 0.5) * 0.2), ref: dv.ref });
        ctx.restore();
      }
      // Tuile animée : sa bande d'images, ou l'animation dessinée à la main tant qu'elle manque.
      if (cell.anim) {
        const u = calm ? null : tileAnimProgress(cell.anim, now, cell.seed);
        drawTileAnim(ctx, cell.anim, u, animTileSprite(map.id, seasonalTile(map.id, cell.anim.name, skin), onSpriteReady), px, py + th / 2, tw, cell.seed);
      }
    }

    if (walkwayReady) {
      // Une passerelle = les cases longues voisines sur le même axe ; ses tronçons de l'arrière vers l'avant.
      const longs = terrain.cells.filter((c) => c.longBridge), seen = new Set(), pieces = [];
      for (const c of longs) {
        if (seen.has(`${c.x},${c.y}`)) continue;
        const dx = c.along === 'x' ? 1 : 0, dy = 1 - dx, run = [];
        let k = 0;
        while (longs.some((o) => o.x === c.x + k * dx && o.y === c.y + k * dy)) { run.push({ x: c.x + k * dx, y: c.y + k * dy }); seen.add(`${c.x + k * dx},${c.y + k * dy}`); k++; }
        k = -1;
        while (longs.some((o) => o.x === c.x + k * dx && o.y === c.y + k * dy)) { run.unshift({ x: c.x + k * dx, y: c.y + k * dy }); seen.add(`${c.x + k * dx},${c.y + k * dy}`); k--; }
        const n = Math.max(1, Math.round(run.length / 2.4)), len = run.length / n;
        for (let i = 0; i < n; i++) {
          const t = (i + 0.5) * len - 0.5;
          pieces.push({ x: run[0].x + t * dx, y: run[0].y + t * dy, dx, dy, len });
        }
      }
      for (const p of pieces.sort((a, b) => depth(a.x, a.y) - depth(b.x, b.y))) {
        const a = toScreen(p.x, p.y), b = toScreen(p.x + p.dx, p.y + p.dy);
        const sprite = (b.px - a.px > 0) === (b.py - a.py > 0) ? walkwayReady.droite : walkwayReady.gauche;
        // Largeur à l'écran du tronçon : (longueur + largeur) × demi-case ; centre du tablier à 47 % de la hauteur.
        const w = (p.len + 0.85) * tw / 2, k = w / (sprite.box.w * sprite.w), h = sprite.box.h * sprite.h * k;
        const img = spriteAtHeight(sprite, sprite.h * k * dpr);
        ctx.drawImage(img, a.px - (sprite.box.x * sprite.w * k) - w / 2, a.py + th / 2 - (sprite.box.y * sprite.h * k) - h * 0.47, sprite.w * k, sprite.h * k);
      }
    }

    // Animations d'un plateau peint, à leurs positions mesurées (centre de case = coordonnée entière).
    for (const spot of terrain.spots) {
      const { px, py } = toScreen(spot.x, spot.y);
      const u = calm ? null : tileAnimProgress(spot.anim, now, spot.seed);
      drawTileAnim(ctx, spot.anim, u, animTileSprite(map.id, seasonalTile(map.id, spot.anim.name, skin), onSpriteReady), px, py + th / 2, tw, spot.seed);
    }

    // --- 3. Surbrillances et grille, par-dessus tout le sol -------------------
    for (const cell of terrain.cells) {
      const { x, y } = cell;
      const k = `${x},${y}`;
      const { px, py } = toScreen(x, y);
      let overlay = null;
      if (zoneSet.has(k)) overlay = zoneTeam === 'B' ? theme.zoneB ?? C.zoneB : theme.zoneA ?? C.zoneA;
      const rc = rangeMap.get(k);
      // Couleur de l'action (`tone`, « r, g, b ») : attaque rouge, magie violette, soin vert, état de la compétence…
      // Portée d'une action impossible pour l'instant (`rangeOff`) : grise, et rayée plus bas.
      // Lentille (Wezen) : les cases vues seulement depuis le trou noir sont en orange braise.
      if (rc?.lens && rc.los && !rangeOff) overlay = `rgba(${LENS_RGB}, 0.42)`;
      else if (rc) overlay = rangeOff ? `rgba(150, 156, 168, ${rc.los ? 0.34 : 0.14})` : tone ? `rgba(${tone}, ${rc.los ? 0.4 : 0.14})` : rc.los ? C.range : C.rangeNoLos;
      if (cellTargetSet.has(k)) overlay = tone ? `rgba(${tone}, 0.5)` : C.range;
      if (hintSet.has(k)) overlay = `rgba(${tone ?? '255, 140, 40'}, 0.6)`;
      if (areaSet.has(k)) overlay = tone ? `rgba(${tone}, 0.72)` : areaTrap ? C.trapPreview : C.area;
      // Case d'arrivée d'un bond ou d'une fuite (pickedMove) : jaune, ou la teinte de déplacement de l'arène quand le
      // jaune se perd dans son sol (sable).
      if (move.has(k)) overlay = pickedMove ? (pathSet.has(k) ? theme.path ?? 'rgba(255, 236, 150, 0.85)' : theme.move ?? 'rgba(255, 196, 64, 0.5)')
        : pathSet.has(k) ? theme.path ?? C.path : theme.move ?? C.move;
      const h = heroCell.get(k);
      if (h && heal.has(h.id)) overlay = C.heal;
      if (h && targets.has(h.id)) overlay = C.target;
      if (overlay) {
        diamond(px, py, 0, 1);
        ctx.fillStyle = overlay; ctx.fill();
      }
      // Vue dégagée : cases bloquantes, hachurées, colorées selon ce qu'elles bloquent (BLOCK_CODES).
      const block = xray && BLOCK_CODES[blockKind.get(k)];
      if (block) {
        ctx.save();
        diamond(px, py, 0, 1); ctx.fillStyle = block.fill; ctx.fill();
        diamond(px, py, 0, 2); ctx.clip();
        ctx.strokeStyle = block.hatch;
        ctx.lineWidth = 2;
        for (let i = -tw; i < tw; i += 7) { ctx.beginPath(); ctx.moveTo(px + i, py); ctx.lineTo(px + i + th, py + th); ctx.stroke(); }
        ctx.restore();
        if (block.edge) { diamond(px, py, 0, 1.5); ctx.lineWidth = 2; ctx.strokeStyle = block.edge; ctx.stroke(); }
      }
      // Portée montrée pour mémoire (action impossible : aveuglé, engagé, plus de PE…) : rayée de gris.
      if (rangeOff && rc) {
        ctx.save();
        diamond(px, py, 0, 2); ctx.clip();
        ctx.strokeStyle = `rgba(30, 34, 44, ${rc.los ? 0.6 : 0.3})`;
        ctx.lineWidth = 2;
        for (let i = -tw; i < tw; i += 7) { ctx.beginPath(); ctx.moveTo(px + i, py); ctx.lineTo(px + i + th, py + th); ctx.stroke(); }
        ctx.restore();
      }
      // Pièges posés : hachures orange.
      const trapTeam = trapCells.get(k);
      if (trapTeam) {
        ctx.save();
        diamond(px, py, 0, 2); ctx.clip();
        ctx.strokeStyle = trapTeam === 'A' ? 'rgba(96, 165, 250, 0.75)' : 'rgba(251, 146, 60, 0.8)';
        ctx.lineWidth = 2;
        for (let i = -tw; i < tw; i += 7) { ctx.beginPath(); ctx.moveTo(px + i, py); ctx.lineTo(px + i + th, py + th); ctx.stroke(); }
        ctx.restore();
      }
      diamond(px, py);
      ctx.lineWidth = 1; ctx.strokeStyle = theme.grid ?? C.grid; ctx.stroke();
    }
    // Ciel étoilé des Kosmo : seul le contour de la zone, discret ; survolée (étoile, trait, pastille), elle se remplit
    // d'un voile léger et son contour s'affirme. Ni hachures ni bulles : les étoiles et leurs traits suffisent.
    for (const [k, zone] of auraCells) {
      const [x, y] = k.split(',').map(Number), { px, py } = toScreen(x, y);
      // `rgb` : couleur propre à la zone (les quatre zones de Grande envergure) ; `strong` : celle qu'on survole.
      const strong = zone.aura === 'strong';
      const rgb = zone.rgb ?? (zone.team === 'A' ? '120, 180, 255' : '255, 160, 90'), lit = zone.aura === 'lit' || strong;
      if (lit) { diamond(px, py, 0, 1); ctx.fillStyle = `rgba(${rgb}, ${strong ? 0.6 : zone.rgb ? 0.36 : 0.12})`; ctx.fill(); }
      const corners = [[px, py], [px + tw / 2, py + th / 2], [px, py + th], [px - tw / 2, py + th / 2]];
      // `edge` : contour d'une autre couleur, plus net (zone d'aspiration du Ressac, en blanc sur les bulles bleues).
      ctx.strokeStyle = zone.edge ? `rgba(${zone.edge}, .95)` : `rgba(${rgb}, ${lit ? 0.85 : 0.4})`; ctx.lineWidth = zone.edge ? 2.5 : strong ? 3 : lit ? 2 : 1.25;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const side = auraCells.get(`${x + dx},${y + dy}`);
        if (zone.rgb ? side?.id === zone.id : side?.team === zone.team) continue;
        const n = toScreen(x + dx, y + dy), mx = (px + n.px) / 2, my = (py + n.py) / 2 + th / 2;
        const [p, q] = [...corners].sort((u, v) => Math.hypot(u[0] - mx, u[1] - my) - Math.hypot(v[0] - mx, v[1] - my));
        ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
      }
    }
    // Zones numérotées (Grande envergure) : leur numéro au centre de la zone, de sa couleur.
    for (const t of traps) {
      if (!t.tag || !t.cells.length) continue;
      const pts = t.cells.map((c) => toScreen(c.x, c.y));
      const cx = pts.reduce((n, q) => n + q.px, 0) / pts.length, cy = pts.reduce((n, q) => n + q.py, 0) / pts.length + th / 2;
      ctx.save();
      ctx.font = `900 ${Math.round(th * 0.9)}px Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(20, 12, 6, .85)'; ctx.strokeText(t.tag, cx, cy);
      ctx.fillStyle = `rgb(${t.rgb})`; ctx.fillText(t.tag, cx, cy);
      ctx.restore();
    }
    // Tapis de plumes (Grande envergure de Kuntur) : des plumes de condor éparses sur la zone couverte, noires et
    // blanches, qui laissent voir le plateau. À l'ouverture des ailes, elles tombent une à une et se posent.
    // Caisses de Zefyn : la première fois qu'on les voit (celles déjà là à l'ouverture du plateau ne tombent pas).
    {
      const crates = map.obstacles.filter((o) => o.kind === 'caisse');
      if (!crateBorn.current) crateBorn.current = new Map(crates.map((o) => [crateKey(o), -Infinity]));
      const keys = new Set(crates.map(crateKey));
      for (const k of keys) if (!crateBorn.current.has(k)) crateBorn.current.set(k, now);
      for (const k of crateBorn.current.keys()) if (!keys.has(k)) crateBorn.current.delete(k);
    }
    const seenFeathers = new Set();
    for (const t of traps) {
      if (!t.feathers) continue;
      seenFeathers.add(t.id);
      if (!featherBorn.current.has(t.id)) featherBorn.current.set(t.id, now);
      const age = calm ? Infinity : now - featherBorn.current.get(t.id);
      if (age < FEATHER_FALL_MS + FEATHER_STAGGER_MS) busy = true;
      // Planche peinte (docs/prompts-zones-au-sol.md) : une touffe de plumes par case, retournée une fois sur deux ;
      // les images 1 à 3 sont la chute, la dernière le tapis posé, qui reste. Sans planche : plumes dessinées à la main.
      const carpet = fxSprite('tapis-plumes', onSpriteReady);
      if (carpet) {
        if (xray) ctx.globalAlpha = 0.35; // les plumes s'effacent devant les hachures
        const scale = (tw * 0.56) / carpet.rx;
        t.cells.forEach((c, ci) => {
          const { px, py } = toScreen(c.x, c.y);
          const f = Math.min(carpet.frames - 1, Math.floor((age - ci * 90) / FEATHER_FRAME_MS));
          if (f < 0) return;
          const flip = hash(c.x, c.y, 7) < 0.5 ? -1 : 1;
          ctx.save();
          ctx.translate(px, py + th / 2); ctx.scale(flip, 1);
          ctx.drawImage(carpet.img, f * carpet.w, 0, carpet.w, carpet.h, -carpet.ax * scale, -carpet.ay * scale, carpet.w * scale, carpet.h * scale);
          ctx.restore();
        });
        ctx.globalAlpha = 1;
        continue;
      }
      t.cells.forEach((c, ci) => {
        const { px, py } = toScreen(c.x, c.y);
        for (let i = 0; i < FEATHERS_PER_CELL; i++) {
          // Tirage stable par case et par plume : le tapis ne bouge pas d'une image à l'autre.
          const r = (k) => { const v = Math.sin((c.x * 73.1 + c.y * 191.7 + i * 37.3 + k * 11.9) * 12.9898) * 43758.5453; return v - Math.floor(v); };
          const fx = px + (r(1) - 0.5) * tw * 0.62 * (1 - Math.abs(r(2) - 0.5)), fy = py + th / 2 + (r(2) - 0.5) * th * 0.62;
          const delay = (ci * 0.6 + i + r(3) * 2) / (t.cells.length * 0.6 + FEATHERS_PER_CELL + 2) * FEATHER_STAGGER_MS;
          const k = Math.max(0, Math.min(1, (age - delay) / FEATHER_FALL_MS));
          if (k <= 0) continue;
          const ease = 1 - (1 - k) ** 2, drop = (1 - ease) * th * 4.5, sway = Math.sin(k * Math.PI * 3 + r(4) * 6) * (1 - k) * tw * 0.14;
          const len = tw * (0.3 + r(5) * 0.14), rot = r(6) * Math.PI * 2 + (1 - k) * 2.2, flat = 0.5 + (1 - k) * 0.5;
          const white = r(7) < 0.55;
          ctx.save();
          ctx.globalAlpha = Math.min(1, k * 2.2) * 0.95;
          if (k >= 1) { ctx.beginPath(); ctx.ellipse(fx + 1, fy + 2, len * 0.5, len * 0.16, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0, 0, 0, .28)'; ctx.fill(); }
          ctx.translate(fx + sway, fy - drop); ctx.scale(1, flat); ctx.rotate(rot);
          // La barbe : une lame effilée, plus large vers la pointe ; puis le rachis, clair, et le calamus qui dépasse.
          ctx.beginPath();
          ctx.moveTo(-len / 2, 0);
          ctx.quadraticCurveTo(-len * 0.1, -len * 0.26, len / 2, 0);
          ctx.quadraticCurveTo(-len * 0.1, len * 0.26, -len / 2, 0);
          ctx.fillStyle = white ? '#efe6d4' : '#2b2327'; ctx.fill();
          ctx.lineWidth = 1; ctx.strokeStyle = white ? 'rgba(90, 74, 58, .8)' : 'rgba(10, 6, 8, .85)'; ctx.stroke();
          if (!white && r(8) < 0.5) { ctx.beginPath(); ctx.moveTo(len * 0.12, -len * 0.1); ctx.quadraticCurveTo(len * 0.34, 0, len * 0.12, len * 0.1); ctx.lineTo(len / 2, 0); ctx.closePath(); ctx.fillStyle = '#e9dfcb'; ctx.fill(); }
          ctx.beginPath(); ctx.moveTo(-len * 0.62, 0); ctx.lineTo(len * 0.46, 0);
          ctx.lineWidth = 1.2; ctx.strokeStyle = white ? '#b9a98c' : '#8d7f78'; ctx.stroke();
          ctx.restore();
        }
      });
    }
    for (const id of featherBorn.current.keys()) if (!seenFeathers.has(id)) featherBorn.current.delete(id);
    // Vue dégagée : le ruisseau (peint sur le plateau, sans case de sol) retrouve son quadrillage, en gris rayé,
    // pour qu'on voie d'un coup d'œil qu'on ne le traverse qu'aux gués.
    if (xray) {
      const w = BLOCK_CODES.water;
      for (const o of map.obstacles) {
        if (o.kind !== 'ruisseau') continue;
        const { px, py } = toScreen(o.x, o.y);
        ctx.save();
        diamond(px, py, 0, 1); ctx.fillStyle = w.fill; ctx.fill();
        diamond(px, py, 0, 2); ctx.clip();
        ctx.strokeStyle = w.hatch; ctx.lineWidth = 2;
        for (let i = -tw; i < tw; i += 7) { ctx.beginPath(); ctx.moveTo(px + i, py); ctx.lineTo(px + i + th, py + th); ctx.stroke(); }
        ctx.restore();
        diamond(px, py); ctx.lineWidth = 1; ctx.strokeStyle = w.grid; ctx.stroke();
      }
    }

    // Cibles d'atterrissage (saut sur une case voisine d'un ennemi) : anneaux jaune foncé, couleur des chevrons
    // de déplacement, qu'une onde parcourt du centre vers le bord.
    for (const c of landingMarks) {
      const { px, py } = toScreen(c.x, c.y);
      drawLandingMark(ctx, px, py + th / 2, tw, th, calm ? null : now + (c.x * 7 + c.y * 13) * 40);
    }

    // Didacticiel : cases à rejoindre ou à regarder, dorées, qui pulsent.
    for (const c of goalMarks) {
      const { px, py } = toScreen(c.x, c.y);
      const pulse = calm ? 1 : 0.6 + 0.4 * Math.sin(now / 260);
      ctx.save();
      diamond(px, py, 0, 1); ctx.fillStyle = `rgba(255, 196, 64, ${0.22 + 0.18 * pulse})`; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = `rgba(255, 214, 102, ${0.65 + 0.35 * pulse})`; ctx.stroke();
      diamond(px, py, 0, 6); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255, 245, 200, 0.8)'; ctx.stroke();
      // Flèche dorée qui flotte au-dessus de la case : on la repère même sur un sol clair.
      const bob = calm ? 0 : Math.sin(now / 240) * th * 0.12;
      const ax = px, ay = py - th * 0.35 + bob, aw = tw * 0.16, ah = th * 0.42;
      ctx.beginPath(); ctx.moveTo(ax - aw, ay - ah); ctx.lineTo(ax + aw, ay - ah); ctx.lineTo(ax, ay); ctx.closePath();
      ctx.fillStyle = '#ffc940'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#5a3a08'; ctx.stroke();
      ctx.restore();
    }

    // Fosses d'Oktav en cours de choix : sol grisé et hachuré (on creuse ici), numéro d'ordre au centre (1, 2, 3).
    // La fosse survolée (preview) est plus pâle.
    for (const c of pitMarks) {
      const { px, py } = toScreen(c.x, c.y);
      // Fosse la plus ancienne, qui se comblera si l'on creuse celle-ci : rouge hachuré, barrée d'une croix.
      if (c.doomed) {
        ctx.save();
        ctx.globalAlpha = c.preview ? 0.6 : 1;
        diamond(px, py, 0, 1); ctx.fillStyle = 'rgba(190, 30, 24, 0.5)'; ctx.fill();
        ctx.save();
        diamond(px, py, 0, 2); ctx.clip();
        ctx.strokeStyle = 'rgba(255, 96, 80, 0.95)'; ctx.lineWidth = 3;
        for (let i = -tw; i < tw; i += 9) { ctx.beginPath(); ctx.moveTo(px + i, py); ctx.lineTo(px + i + th, py + th); ctx.stroke(); }
        ctx.restore();
        diamond(px, py, 0, 1); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255, 80, 64, 1)'; ctx.stroke();
        const cx = px, cy = py + th / 2, rr = Math.max(8, th * 0.26), k = rr * 0.42;
        ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx.fillStyle = '#5a0f0b'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#ffb4a8'; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - k, cy - k); ctx.lineTo(cx + k, cy + k); ctx.moveTo(cx + k, cy - k); ctx.lineTo(cx - k, cy + k);
        ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.stroke();
        ctx.restore();
        continue;
      }
      ctx.save();
      ctx.globalAlpha = c.preview ? 0.55 : 1;
      diamond(px, py, 0, 1); ctx.fillStyle = 'rgba(30, 28, 26, 0.68)'; ctx.fill();
      diamond(px, py, 0, 2); ctx.clip();
      ctx.strokeStyle = 'rgba(160, 155, 150, 0.75)'; ctx.lineWidth = 2;
      for (let i = -tw; i < tw; i += 7) { ctx.beginPath(); ctx.moveTo(px + i, py); ctx.lineTo(px + i + th, py + th); ctx.stroke(); }
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = c.preview ? 0.6 : 1;
      diamond(px, py, 0, 1); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(220, 214, 205, 0.9)'; ctx.stroke();
      const cx = px, cy = py + th / 2, rr = Math.max(8, th * 0.26);
      ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.fillStyle = '#1b1714'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#e8e2d6'; ctx.stroke();
      ctx.font = `800 ${Math.round(rr * 1.25)}px system-ui, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff'; ctx.fillText(String(c.n), cx, cy + 1);
      ctx.restore();
    }

    // Cibles déjà choisies d'une compétence à plusieurs cibles (Venin du boa, Chute de stalactites) : contour doré au
    // sol ; leur numéro d'ordre (le 1er dé va à la 1re cible…) est une pastille au-dessus de la barre de PV (drawHero).
    // Contour de la couleur du camp (rouge : ennemi, vert : allié), qui pulse ; l'aperçu (case survolée) en pointillés.
    for (const c of pickMarks) {
      const { px, py } = toScreen(c.x, c.y);
      const rgb = c.side === 'ally' ? '90, 220, 120' : '255, 80, 70';
      const pulse = 0.75 + 0.25 * Math.sin(now / 180);
      ctx.save();
      diamond(px, py, 0, 1);
      ctx.fillStyle = `rgba(${rgb}, ${c.preview ? 0.12 : 0.22 * pulse})`; ctx.fill();
      if (c.preview) ctx.setLineDash([tw * 0.08, tw * 0.06]);
      ctx.lineWidth = Math.max(2.5, tw * 0.045); ctx.strokeStyle = `rgba(${rgb}, ${c.preview ? 0.7 : 0.95})`;
      ctx.shadowColor = `rgba(${rgb}, 0.9)`; ctx.shadowBlur = c.preview ? 0 : tw * 0.18 * pulse;
      ctx.stroke();
      ctx.restore();
    }
    if (pickMarks.some((c) => !c.preview)) busy = true;
    if (aimMarks && (targets.size || heal.size)) busy = true;

    // Bases de bannière : un socle rond aux couleurs de l'équipe. Les bannières elles-mêmes se dessinent plus bas,
    // par-dessus les décors et les héros, pour qu'un décor voisin ne les cache jamais.
    for (const b of map.bases ?? []) {
      const { px, py } = toScreen(b.x, b.y);
      drawBannerBase(ctx, px, py + th / 2, tw, TEAM_RGB[b.team]);
    }

    // Portails : un tourbillon à plat sur la case, de la couleur de sa paire. Survolé, un portail s'avive, et son
    // jumeau avec lui : on voit où l'on ressort.
    // Avec l'image de l'arène, le portail est une porte debout, dessinée plus loin avec les décors (profondeur).
    const portalArt = portalSprite(map.id, onSpriteReady, seasonId, turn * 90);
    const portalLit = (p) => !!hover && (map.portals ?? []).some((q) => q.x === hover.x && q.y === hover.y && (q.id === p.id || q.to === p.id));
    for (const p of map.portals ?? []) {
      const { px, py } = toScreen(p.x, p.y);
      // Porte fermée pour ce tour (Terres de lave : elle a déjà servi) : pas de lueur au sol.
      if (closedPortals.includes(p.id)) continue;
      if (portalArt) { drawPortalGlow(ctx, px, py + th / 2, tw, calm ? 0 : now, PORTAL_COLORS[p.id] ?? PORTAL_COLORS.A, portalLit(p), hash(p.x, p.y, 13)); continue; }
      drawPortal(ctx, px, py + th / 2, tw, calm ? 0 : now, PORTAL_COLORS[p.id] ?? PORTAL_COLORS.A, portalLit(p), hash(p.x, p.y, 13));
    }

    // Cases à orbes : un cercle au sol sur chaque case, et les orbes posées dessus pour ce tour de jeu. Une orbe
    // qui vient d'apparaître jaillit (anneau, étincelles), puis flotte. Une orbe ramassée reste affichée jusqu'à
    // l'arrivée du héros sur la case (son médaillon « +n » démarre à ce moment-là).
    if (orbField.cells.length) {
      const seen = orbSeen.current;
      if (seen.tdj !== orbField.tdj) { seen.tdj = orbField.tdj; seen.at.clear(); }
      const live = new Set(orbField.orbs.map((o) => `${o.x},${o.y}`));
      for (const k of [...seen.at.keys()]) if (!live.has(k)) seen.at.delete(k);
      for (const k of live) if (!seen.at.has(k)) seen.at.set(k, now);
      const orbIcon = iconImage('ui/orbe', onSpriteReady);
      for (const c of orbField.cells) {
        // Socle d'un palier absent à cet étage (Atelier) : rien à dessiner.
        if (map.lift && map.obstacles.some((o) => o.lift && o.x === c.x && o.y === c.y)) continue;
        const { px, py } = toScreen(c.x, c.y);
        const charged = orbField.orbs.some((o) => o.x === c.x && o.y === c.y);
        drawOrbCell(ctx, px, py + th / 2, tw, calm ? 0 : now, hash(c.x, c.y, 5), orbCellSheet(map.id, onSpriteReady), charged);
      }
      const pending = floaters.filter((f) => f.pickup && now < f.start).map((f) => ({ x: f.x, y: f.y, n: f.amount ?? 1 }));
      for (const o of [...orbField.orbs, ...pending]) {
        const { px, py } = toScreen(o.x, o.y);
        const born = seen.at.get(`${o.x},${o.y}`);
        const age = born == null || calm ? Infinity : now - born;
        if (age < ORB_POP_MS) busy = true;
        drawGroundOrbs(ctx, px, py + th / 2, tw, o.n, orbIcon, calm ? 0 : now, age, hash(o.x, o.y, 9));
      }
      // À portée du héros actif : la case s'entoure d'or ; survolée, elle montre l'icône « ramasser » (« planter » sur
      // sa base pour le porteur de la bannière adverse, l'icône « ramasser » tant qu'elle n'existe pas).
      for (const o of orbField.pickable ?? []) {
        const { px, py } = toScreen(o.x, o.y);
        const over = hover && hover.x === o.x && hover.y === o.y;
        const icon = (o.kind === 'plant' && iconImage('ui/planter', onSpriteReady)) || iconImage('ui/ramasser', onSpriteReady);
        drawPickupHint(ctx, px, py + th / 2, tw, calm ? 0 : now, over, icon);
      }
    }

    // Zones posées (pièges, sceaux, fumée) : leur animation en boucle sur toute la zone, tant qu'elles sont actives
    // (bande de la planche des boucles, src/ui/zoneLoops.js ; sinon flammes ou bulles dessinées à la main). Celles qui
    // masquent (fumée) se dessinent par-dessus les héros, plus bas ; les autres ici, au sol.
    const drawZone = (trap) => {
      if (!trap.cells?.length) return;
      const loop = zoneLoop(trap);
      const seed = hash(trap.cells[0].x, trap.cells[0].y, 3) * 10;
      // Boucle « -pale » (nappe d'ombre à son dernier tour) : la boucle de base, à demi effacée.
      const base = loopBase(loop), fade = base === loop ? 1 : PALE_ALPHA;
      const sprite0 = fxSprite(base, onSpriteReady), sprite = sprite0;
      // Variante « -b » en damier (Plaque de givre, Nappe d'ombre), si sa bande existe.
      const alt = ZONE_ALT.has(base) ? fxSprite(`${base}-b`, onSpriteReady) : null;
      if (sprite) {
        // Une boucle par case, de l'arrière vers l'avant : l'animation reste exactement sur les cases de la zone, même
        // rognée par un décor, le bord du plateau ou la portée. La bande est un rectangle alors que la case est un
        // losange : jouée à la largeur de la case, ses coins déborderaient chez les voisines, d'où TRAP_FIT.
        // La fumée, elle, doit tout masquer : une seule nappe sur l'emprise de la zone.
        const box = zoneBox(trap.cells);
        const spots = zoneAbove(trap) ? [{ x: box.cx, y: box.cy, size: (box.nx + box.ny) / 2, seed }]
          : [...trap.cells].sort((a, b) => toScreen(a.x, a.y).py - toScreen(b.x, b.y).py)
            .map((c) => ({ x: c.x, y: c.y, size: TRAP_FIT, seed: seed + hash(c.x, c.y, 5) * 10 }));
        ctx.save();
        for (const spot of spots) {
          const c = toScreen(spot.x, spot.y);
          const cy = c.py + th / 2;
          const sprite = alt && (spot.x + spot.y) % 2 ? alt : sprite0;
          const scale = (spot.size * (ZONE_SCALE[base] ?? 1) * (tw / 2)) / sprite.rx;
          // Nappe d'ombre : le milieu de l'image au milieu de la case.
          const ax = ZONE_CENTER.has(base) ? sprite.w / 2 : sprite.ax, ay = ZONE_CENTER.has(base) ? sprite.h / 2 : sprite.ay;
          const { frame, next, mix } = calm ? { frame: 0, next: 0, mix: 0 } : loopFrame(sprite.frames, now, spot.seed);
          const blit = (f, alpha) => {
            if (alpha <= 0) return;
            ctx.globalAlpha = alpha * fade;
            ctx.drawImage(sprite.img, f * sprite.w, 0, sprite.w, sprite.h,
              c.px - ax * scale, cy - ay * scale, sprite.w * scale, sprite.h * scale);
          };
          blit(frame, 1 - mix * 0.5);
          blit(next, mix);
        }
        ctx.restore();
      } else {
        drawTrapFallback(ctx, loop, trap.cells, toScreen, tw, th, calm ? 0 : now, seed);
      }
    };
    for (const trap of traps) if (!zoneAbove(trap) && !trap.aura && !trap.link) drawZone(trap);

    // Aperçu des portées : contour de chaque portée (bords entre une case dedans et une case dehors),
    // et les ennemis atteignables cerclés de la couleur de leur portée. Les coins se calculent en coordonnées
    // de plateau (toScreen est linéaire), ce qui marche aussi en vue opposée.
    const corner = (x, y) => { const p = toScreen(x, y); return [p.px, p.py + th / 2]; };
    const edges = [[1, 0, 0.5, -0.5, 0.5, 0.5], [-1, 0, -0.5, -0.5, -0.5, 0.5], [0, 1, -0.5, 0.5, 0.5, 0.5], [0, -1, -0.5, -0.5, 0.5, -0.5]];
    /** Trace (sans le peindre) le contour d'un groupe de cases, avec un retrait `inset` vers l'intérieur. */
    const outline = (cells, inset = 0) => {
      const inside = new Set(cells.map((c) => `${c.x},${c.y}`));
      ctx.beginPath();
      for (const c of cells) {
        for (const [dx, dy, ax, ay, bx, by] of edges) {
          if (inside.has(`${c.x + dx},${c.y + dy}`)) continue;
          const sx = dx !== 0 ? -dx * inset : 0, sy = dy !== 0 ? -dy * inset : 0;
          ctx.moveTo(...corner(c.x + ax + sx, c.y + ay + sy));
          ctx.lineTo(...corner(c.x + bx + sx, c.y + by + sy));
        }
      }
    };
    // Zone de déploiement (ou zone d'équipe) : cernée d'un trait à la couleur de l'équipe, sur un liseré sombre, pour
    // rester lisible sur tous les sols (glace bleue, lave rouge…).
    if (zone.length) {
      ctx.save();
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      outline(zone, 0.03);
      ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)'; ctx.stroke();
      ctx.lineWidth = 2.5; ctx.strokeStyle = zoneTeam === 'B' ? '#ff6b5e' : '#6aa8ff'; ctx.stroke();
      ctx.restore();
    }
    // Arène au sol proche du jaune : la zone de déplacement est aussi cernée d'un trait.
    if ((theme.moveEdge || pickedMove) && move.size) {
      ctx.save();
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      outline([...move].map((k) => { const [x, y] = k.split(',').map(Number); return { x, y }; }), 0.03);
      ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)'; ctx.stroke();
      ctx.lineWidth = 2.5; ctx.strokeStyle = pickedMove ? '#ffd76a' : theme.moveEdge; ctx.stroke();
      ctx.restore();
    }
    // Aperçu d'un courant (Ressac, Maelström) : de chaque ennemi à sa case d'arrivée, un trait fléché et la case
    // cerclée ; vert s'il finit dans la bulle (pris), orange s'il s'arrête avant, croix grise s'il ne bouge pas.
    for (const p of pulls) {
      const a = toScreen(p.from.x, p.from.y), b = toScreen(p.to.x, p.to.y);
      const ax = a.px, ay = a.py + th / 2, bx = b.px, by = b.py + th / 2;
      const col = p.fixed ? '200, 200, 200' : p.caught ? '120, 230, 130' : '255, 170, 70';
      ctx.save();
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (p.fixed || (ax === bx && ay === by)) {
        if (!p.caught) { // ne bouge pas et reste dehors : une croix
          const r = tw * 0.12;
          ctx.beginPath(); ctx.moveTo(ax - r, ay - r / 2); ctx.lineTo(ax + r, ay + r / 2); ctx.moveTo(ax + r, ay - r / 2); ctx.lineTo(ax - r, ay + r / 2);
          ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0, 0, 0, .55)'; ctx.stroke();
          ctx.lineWidth = 2.5; ctx.strokeStyle = `rgb(${col})`; ctx.stroke();
        }
      } else {
        const ang = Math.atan2(by - ay, bx - ax), head = tw * 0.16;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by);
        ctx.moveTo(bx - head * Math.cos(ang - 0.5), by - head * Math.sin(ang - 0.5)); ctx.lineTo(bx, by);
        ctx.lineTo(bx - head * Math.cos(ang + 0.5), by - head * Math.sin(ang + 0.5));
        ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(0, 0, 0, .55)'; ctx.stroke();
        ctx.lineWidth = 3; ctx.strokeStyle = `rgb(${col})`; ctx.stroke();
      }
      if (p.caught || !(ax === bx && ay === by)) {
        diamond(b.px, b.py, 0, 4);
        ctx.fillStyle = `rgba(${col}, .28)`; ctx.fill();
        ctx.lineWidth = 2.5; ctx.strokeStyle = `rgba(${col}, .95)`; ctx.stroke();
      }
      ctx.restore();
    }
    if (rings.length) {
      ctx.save();
      ctx.lineCap = 'round';
      rings.forEach((ring, i) => {
        // Contours emboîtés de même tracé : un léger retrait vers l'intérieur les garde lisibles.
        outline(ring.cells, 0.06 * i);
        ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.stroke();
        ctx.lineWidth = 2.5; ctx.strokeStyle = ring.color; ctx.stroke();
      });
      if (ringTargets) {
        for (const [id, color] of ringTargets) {
          const t = living.find((h) => h.id === id);
          if (!t) continue;
          const { px, py } = toScreen(t.x, t.y);
          diamond(px, py, 0, 3);
          ctx.setLineDash([5, 3]); ctx.lineWidth = 2.5; ctx.strokeStyle = color; ctx.stroke();
          ctx.setLineDash([]);
        }
      }
      ctx.restore();
    }

    // Zones d'une action, à sa couleur et cernées de blanc : sa portée, puis la zone visée avant le clic (piège,
    // explosion, souffle, aura…), d'un trait plus épais pour voir d'un coup d'œil sa taille et ce qu'elle couvre.
    const whiteEdge = (cells, width) => {
      outline(cells, 0.03);
      ctx.lineWidth = width * 2; ctx.strokeStyle = 'rgba(0, 0, 0, 0.55)'; ctx.stroke();
      ctx.lineWidth = width; ctx.strokeStyle = '#fff4d6'; ctx.stroke();
    };
    if (area.length || areaHints.length || (tone && range.length && !rangeOff)) {
      ctx.save();
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (tone && range.length && !rangeOff) whiteEdge(range, 2);
      for (const cells of areaHints) whiteEdge(cells, 2);
      if (area.length) whiteEdge(area, 3);
      ctx.restore();
    }

    // Éclair des zones qui viennent d'être lancées.
    for (const f of flashes) {
      const t = (now - f.start) / 900;
      if (t < 0 || t >= 1 || f.quiet) continue;
      busy = true;
      for (const c of f.cells) {
        const { px, py } = toScreen(c.x, c.y);
        diamond(px, py, 0, 1);
        ctx.fillStyle = `rgba(${f.tone ?? '255, 140, 40'}, ${0.75 * (1 - t)})`; ctx.fill();
      }
    }
    drawFx(false);

    // Traits des Kosmo : leur ombre au sol, qui dit par quelles cases passe chaque trait (l'arc lui-même est dessiné
    // plus bas, par-dessus le décor et derrière les héros).
    for (const t of traps) {
      if (!t.link) continue;
      const [ga, gb] = t.link.map((c) => { const p = toScreen(c.x, c.y); return [p.px, p.py + th / 2]; });
      ctx.save();
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(ga[0], ga[1]); ctx.lineTo(gb[0], gb[1]);
      ctx.lineWidth = tw * 0.05; ctx.strokeStyle = 'rgba(8, 12, 30, 0.35)'; ctx.stroke();
      ctx.restore();
    }

    // Chemin de déplacement : un chevron par case, pointé vers la case suivante (dessiné à plat sur le sol, en
    // coordonnées de plateau, donc juste aussi en vue opposée). La dernière case porte le nombre de cases.
    if (path.length > 1) {
      const at = (x, y) => { const p = toScreen(x, y); return [p.px, p.py + th / 2]; };
      ctx.save();
      ctx.lineJoin = 'round';
      for (let i = 0; i < path.length - 1; i++) {
        const a = path[i], b = path[i + 1];
        const dx = Math.sign(b.x - a.x), dy = Math.sign(b.y - a.y);
        const px = -dy, py = dx; // perpendiculaire, dans le plan du sol
        const pt = (f, g) => at(a.x + dx * f + px * g, a.y + dy * f + py * g);
        ctx.beginPath();
        ctx.moveTo(...pt(0.3, 0));
        ctx.lineTo(...pt(-0.08, 0.26));
        ctx.lineTo(...pt(0.02, 0));
        ctx.lineTo(...pt(-0.08, -0.26));
        ctx.closePath();
        ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255, 248, 205, 0.95)'; ctx.stroke();
        ctx.fillStyle = '#a16207'; ctx.fill();
      }
      ctx.restore();
    }

    // Case survolée + coût en cases du chemin.
    if (hover && !obstacleSet.has(`${hover.x},${hover.y}`)) {
      const { px, py } = toScreen(hover.x, hover.y);
      diamond(px, py, 0, 1);
      ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.stroke();
      if (path.length && move.has(`${hover.x},${hover.y}`)) {
        ctx.font = `800 ${Math.round(th * 0.55)}px system-ui, sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,0.6)';
        ctx.strokeText(String(path.length), px, py + th / 2);
        ctx.fillStyle = '#fff'; ctx.fillText(String(path.length), px, py + th / 2);
      }
    }

    // --- 3. Ligne de vue vers la cible survolée ----------------------------
    // Lentille (Wezen) : un anneau qui bat autour du trou noir d'où la portée s'étend aussi.
    if (lens) {
      const o = toScreen(lens.x, lens.y), beat = calm ? 0.5 : (Math.sin(now / 260) + 1) / 2;
      ctx.save();
      ctx.strokeStyle = `rgba(${LENS_RGB}, ${0.55 + beat * 0.4})`; ctx.lineWidth = Math.max(2, tw * 0.04);
      ctx.beginPath(); ctx.ellipse(o.px, o.py + th / 2, tw * (0.46 + beat * 0.08), th * (0.46 + beat * 0.08), 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      if (!calm) busy = true;
    }
    if (los) {
      const a = toScreen(los.from.x, los.from.y), b = toScreen(los.to.x, los.to.y);
      ctx.save();
      ctx.setLineDash([6, 5]); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath(); ctx.moveTo(a.px, a.py + th / 2);
      // Le tir passe par le trou noir : du tireur au trou noir, puis du trou noir à la cible, en orange.
      if (los.via) {
        const v = toScreen(los.via.x, los.via.y);
        ctx.strokeStyle = `rgba(${LENS_RGB}, 0.95)`; ctx.lineWidth = 2.5;
        ctx.lineTo(v.px, v.py + th / 2);
      }
      ctx.lineTo(b.px, b.py + th / 2); ctx.stroke();
      ctx.restore();
    }

    // --- 3 ter. Nécropole : les quatre zones maudites tracées au sol (tant que le plateau n'est pas peint). Leur
    // réveil ne se montre qu'entre les tours, par l'animation des mains (HandsModal).
    if (map.hands && !painted) {
      ctx.save();
      for (const [z, cells] of Object.entries(map.hands)) {
        zonePath(ctx, cells, toScreen, tw, th);
        ctx.fillStyle = 'rgba(88, 28, 135, 0.16)'; ctx.fill();
        ctx.setLineDash([tw * 0.18, tw * 0.12]); ctx.strokeStyle = 'rgba(167, 139, 250, 0.75)'; ctx.lineWidth = Math.max(1.5, tw * 0.035); ctx.stroke();
        ctx.setLineDash([]);
        const mid = toScreen(cells[4].x, cells[4].y);
        ctx.fillStyle = 'rgba(221, 214, 254, 0.55)'; ctx.font = `700 ${Math.round(tw * 0.5)}px Georgia, serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(z, mid.px, mid.py + th / 2);
      }
      ctx.restore();
    }
    // Zone frappée par un événement d'arène, marquée au sol le temps de son animation : voile coloré, bandes obliques
    // qui défilent et bordure lumineuse. `glow` (0 à 1) la fait apparaître puis s'effacer. Couleurs en « r, g, b ».
    const zoneVeil = (cells, glow, fill, stripe, edge) => {
      ctx.save();
      zonePath(ctx, cells, toScreen, tw, th);
      ctx.fillStyle = `rgba(${fill}, ${0.3 * glow})`; ctx.fill();
      ctx.save();
      ctx.shadowColor = `rgba(${edge}, 0.9)`; ctx.shadowBlur = tw * 0.3 * glow;
      ctx.strokeStyle = `rgba(${edge}, ${0.9 * glow})`; ctx.lineWidth = Math.max(2, tw * 0.045); ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();
      ctx.clip();
      let bx0 = Infinity, bx1 = -Infinity, by0 = Infinity, by1 = -Infinity;
      for (const c of cells) {
        const { px, py } = toScreen(c.x, c.y);
        bx0 = Math.min(bx0, px - tw / 2); bx1 = Math.max(bx1, px + tw / 2); by0 = Math.min(by0, py); by1 = Math.max(by1, py + th);
      }
      const gap = tw * 0.22, shift = (now / 25) % gap, span = by1 - by0;
      ctx.strokeStyle = `rgba(${stripe}, ${0.6 * glow})`; ctx.lineWidth = tw * 0.07;
      ctx.beginPath();
      for (let x = bx0 - span - gap + shift; x < bx1 + gap; x += gap) { ctx.moveTo(x, by1); ctx.lineTo(x + span, by0); }
      ctx.stroke();
      ctx.restore();
    };
    const cratesFalling = flashes.some((f) => f.storm?.crates && now >= f.start && now <= f.until);
    // --- 3 ter. Hangar à vapeur : les trappes où tomberont les prochaines caisses, voyant rouge qui clignote au sol.
    const hatch = crateMarks.length ? animTileSprite('hangar', 'anim-trappe', onSpriteReady) : null;
    for (const c of crateMarks) {
      const { px, py } = toScreen(c.x, c.y), pulse = calm ? 1 : 0.5 + 0.5 * Math.sin(now / 220);
      if (hatch) {
        // La trappe peinte (planche anim-trappe) : son voyant rouge clignote, posée à plat sur la case.
        const k = tw / (2 * hatch.rx), i = calm ? 3 : Math.floor(now / 160) % hatch.frames;
        ctx.drawImage(hatch.img, i * hatch.w, 0, hatch.w, hatch.h, px - hatch.ax * k, py + th / 2 - hatch.ay * k, hatch.w * k, hatch.h * k);
      }
      ctx.save();
      diamond(px, py, 0, 2); ctx.fillStyle = `rgba(220, 38, 38, ${0.18 + 0.2 * pulse})`; ctx.fill();
      ctx.setLineDash([tw * 0.1, tw * 0.07]); ctx.strokeStyle = `rgba(255, 90, 60, ${0.6 + 0.4 * pulse})`; ctx.lineWidth = Math.max(2, tw * 0.04); ctx.stroke();
      ctx.restore();
      if (!calm) busy = true;
    }
    // --- 3 ter bis. Ruche d'ambre : les nappes de miel du tour, posées au sol sous les héros. Pendant l'animation de
    // la coulée, elles s'étalent ; ensuite elles restent jusqu'à la fin du tour de jeu (`honey`).
    {
      const pool = honey || flashes.some((f) => f.hive) ? fxSprite('nappe-miel', onSpriteReady) : null;
      // Vue dégagée : la zone exacte de chaque nappe (3 × 3 cases), en brun miel cerné de tirets clairs, sous une nappe
      // estompée ; c'est elle qui dit quelles cases sont prises.
      const shownZones = honey ?? flashes.find((f) => f.hive?.kind === 'miel' && now >= f.start && now <= f.until)?.hive.zones ?? [];
      if (xray) {
        for (const cells of shownZones) {
          ctx.save();
          for (const c of cells) {
            const { px, py } = toScreen(c.x, c.y);
            diamond(px, py, 0, 1); ctx.fillStyle = 'rgba(92, 40, 8, 0.42)'; ctx.fill();
            ctx.strokeStyle = 'rgba(255, 236, 179, 0.45)'; ctx.lineWidth = 1; ctx.stroke();
          }
          zonePath(ctx, cells, toScreen, tw, th);
          ctx.setLineDash([tw * 0.16, tw * 0.1]); ctx.strokeStyle = 'rgba(255, 247, 214, 1)'; ctx.lineWidth = Math.max(2.5, tw * 0.06); ctx.lineJoin = 'round'; ctx.stroke();
          ctx.restore();
        }
        ctx.save(); ctx.globalAlpha = 0.45;
      }
      const pouring = flashes.find((f) => f.hive?.kind === 'miel' && now >= f.start && now <= f.until);
      if (pouring) {
        busy = true;
        const grow = Math.min(1, (now - pouring.start) / ((pouring.until - pouring.start) * 0.55));
        for (const cells of pouring.hive.zones) drawHoney(ctx, cells, toScreen, tw, th, pool ? grow : 1 - (1 - grow) ** 3, now, pool);
        // Les cases prises par la coulée, marquées au sol le temps de l'animation (voile d'ambre rayé et bordure).
        const veil = Math.sin(Math.PI * Math.min(1, ((now - pouring.start) / (pouring.until - pouring.start)) * 1.15));
        if (!xray) for (const cells of pouring.hive.zones) zoneVeil(cells, veil, '217, 119, 6', '120, 53, 15', '253, 224, 71');
      } else if (honey && !flashes.some((f) => f.hive?.kind === 'miel' && now < f.start)) {
        for (const cells of honey) drawHoney(ctx, cells, toScreen, tw, th, 1, 0, pool);
      }
      if (xray) ctx.restore();
    }
    // Éclosion : l'angle du cocon s'embrase d'une lueur d'ambre, sans remplir les cases (un halo, puis l'éclat).
    for (const f of flashes) {
      if (f.hive?.kind !== 'eclosion' || now < f.start || now > f.until) continue;
      busy = true;
      const u = (now - f.start) / (f.until - f.start), cells = f.hive.zones[0];
      const pts = cells.map((c) => toScreen(c.x, c.y));
      const cx = pts.reduce((a, p) => a + p.px, 0) / pts.length, cy = pts.reduce((a, p) => a + p.py, 0) / pts.length + th / 2;
      const side = Math.sqrt(cells.length), glow = Math.sin(Math.PI * Math.min(1, u * 1.1));
      ctx.save();
      ctx.translate(cx, cy); ctx.scale(1, th / tw);
      const r = tw * side * 0.52;
      const g = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r);
      g.addColorStop(0, `rgba(253, 224, 71, ${0.42 * glow})`); g.addColorStop(0.7, `rgba(234, 179, 8, ${0.2 * glow})`); g.addColorStop(1, 'rgba(234, 179, 8, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // Les 5 × 5 cases frappées par la nuée, marquées au sol (voile d'ambre rayé et bordure).
      zoneVeil(cells, glow, '234, 179, 8', '133, 77, 14', '253, 224, 71');
    }
    // --- 3 quater. Nécropole : zones éveillées par l'Étreinte des Trépassés, montrées seulement pendant l'animation
    // des mains entre les tours : voile vert rayé de bandes obliques qui défilent (comme la bande du bison), qui
    // apparaît puis s'efface avec l'animation.
    for (const f of flashes) {
      if (!f.hands?.zones || now < f.start || now > f.until) continue;
      busy = true;
      const u = (now - f.start) / (f.until - f.start);
      const glow = Math.sin(Math.PI * Math.min(1, u * 1.15));
      for (const cells of f.hands.zones) zoneVeil(cells, glow, '34, 197, 94', '20, 100, 50', '134, 239, 172');
    }

    // --- 3 ter. Sanctuaire des augures : pendant le choix d'une pierre, le partage des camps, peint au sol. La diagonale
    // d'un coin à l'autre (entre les deux camps) ; la moitié bleue d'un côté, la rouge de l'autre, et l'augure entre les deux.
    if (augure?.split) {
      const corner = (cx, cy) => { const p = toScreen(cx - 0.5, cy - 0.5); return [p.px, p.py + th / 2]; };
      const n = map.width, a0 = corner(0, 0), a1 = corner(n, n);
      const pulse = 0.5 + 0.5 * Math.sin(now / 380);
      ctx.save();
      for (const [team, far] of [['A', corner(0, n)], ['B', corner(n, 0)]]) {
        ctx.beginPath(); ctx.moveTo(...a0); ctx.lineTo(...a1); ctx.lineTo(...far); ctx.closePath();
        ctx.fillStyle = `rgba(${TEAM_RGB[team]}, ${0.14 + 0.06 * pulse})`; ctx.fill();
      }
      ctx.setLineDash([tw * 0.3, tw * 0.18]);
      ctx.lineWidth = Math.max(2, tw * 0.07); ctx.strokeStyle = 'rgba(255, 245, 210, 0.95)';
      ctx.shadowColor = '#fff3c0'; ctx.shadowBlur = tw * 0.25;
      ctx.beginPath(); ctx.moveTo(...a0); ctx.lineTo(...a1); ctx.stroke();
      ctx.restore();
      busy = true;
    }

    // --- 3 quater. Sanctuaire des augures : le présage vient de frapper. La moitié du camp touché s'embrase à sa couleur
    // (deux battements puis fondu), bordée d'un trait vif, et un cercle de la même couleur s'élargit sous chacun de ses héros.
    for (const f of flashes) {
      if (!f.omen || now < f.start || now > f.until) continue;
      const u = (now - f.start) / (f.until - f.start), rgb = TEAM_RGB[f.omen.team];
      const beat = Math.abs(Math.sin(Math.PI * 2 * Math.min(1, u * 1.25))) * (1 - u * 0.55) * (u < 0.8 ? 1 : (1 - u) / 0.2);
      const corner = (cx, cy) => { const p = toScreen(cx - 0.5, cy - 0.5); return [p.px, p.py + th / 2]; };
      const n = map.width, a0 = corner(0, 0), a1 = corner(n, n), far = f.omen.team === 'A' ? corner(0, n) : corner(n, 0);
      ctx.save();
      ctx.beginPath(); ctx.moveTo(...a0); ctx.lineTo(...a1); ctx.lineTo(...far); ctx.closePath();
      ctx.fillStyle = `rgba(${rgb}, ${0.12 + 0.4 * beat})`; ctx.fill();
      ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(3, tw * 0.1); ctx.strokeStyle = `rgba(${rgb}, ${0.35 + 0.65 * beat})`;
      ctx.shadowColor = `rgb(${rgb})`; ctx.shadowBlur = tw * 0.5; ctx.stroke();
      for (const h of heroes) {
        if (!f.omen.hits.includes(h.id) || !h.alive) continue;
        const { px, py } = toScreen(h.x, h.y), cy = py + th / 2;
        for (const lag of [0, 0.33, 0.66]) {
          const k = (u * 2.2 + lag) % 1;
          ctx.beginPath(); ctx.ellipse(px, cy, tw * (0.25 + 0.55 * k), tw * (0.125 + 0.275 * k), 0, 0, Math.PI * 2);
          ctx.lineWidth = Math.max(2, tw * 0.07 * (1 - k)); ctx.strokeStyle = `rgba(${rgb}, ${(1 - k) * (1 - u)})`; ctx.stroke();
        }
      }
      ctx.restore();
      busy = true;
    }

    // --- 3 bis a. Aura de Komoh (sa cadence) : le carré de cases autour de lui, teinté d'or, sous les décors et les héros.
    for (const k of heroes) {
      if (!k.alive || !k.placed || !(k.cadence > 0) || !k.passives?.includes('cadence')) continue;
      ctx.save();
      ctx.beginPath();
      for (let x = Math.max(0, k.x - k.cadence); x <= Math.min(W - 1, k.x + k.cadence); x++) {
        for (let y = Math.max(0, k.y - k.cadence); y <= Math.min(H - 1, k.y + k.cadence); y++) {
          const { px, py } = toScreen(x, y);
          ctx.moveTo(px, py); ctx.lineTo(px + tw / 2, py + th / 2); ctx.lineTo(px, py + th); ctx.lineTo(px - tw / 2, py + th / 2); ctx.closePath();
        }
      }
      // Encart « Cadence » survolé : la zone ressort (teinte plus franche, quadrillage, liseré doré sur son pourtour).
      const focus = auraFocus === k.id;
      ctx.fillStyle = focus ? 'rgba(255, 205, 96, .34)' : 'rgba(255, 205, 96, .16)'; ctx.fill();
      if (focus) {
        ctx.strokeStyle = 'rgba(255, 232, 160, .35)'; ctx.lineWidth = 1; ctx.stroke();
        // Pourtour : les quatre sommets extrêmes des cases d'angle, quelle que soit la vue du plateau.
        const x0 = Math.max(0, k.x - k.cadence), x1 = Math.min(W - 1, k.x + k.cadence), y0 = Math.max(0, k.y - k.cadence), y1 = Math.min(H - 1, k.y + k.cadence);
        const pts = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].flatMap(([x, y]) => {
          const { px, py } = toScreen(x, y);
          return [[px, py], [px + tw / 2, py + th / 2], [px, py + th], [px - tw / 2, py + th / 2]];
        });
        const by = (f) => pts.reduce((a, p) => (f(p) > f(a) ? p : a));
        const ring = [by((p) => -p[1]), by((p) => p[0]), by((p) => p[1]), by((p) => -p[0])];
        ctx.beginPath();
        ring.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath();
        ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(255, 200, 80, .9)'; ctx.shadowBlur = 14;
        ctx.strokeStyle = '#ffd66b'; ctx.lineWidth = 3; ctx.stroke();
      }
      ctx.restore();
    }

    // --- 3 bis. Bande frappée par le Bison-Esprit, peinte au sol : sous les décors et les héros, qui restent devant.
    for (const f of flashes) {
      if ((!f.bison && !f.herd) || now < f.start || now > f.until) continue;
      const u = (now - f.start) / (f.until - f.start);
      const glow = Math.sin(Math.PI * Math.min(1, u * 1.3));
      // La bande frappée : peinte en rouge, rayée de bandes obliques qui défilent.
      ctx.save();
      ctx.beginPath();
      let bx0 = Infinity, bx1 = -Infinity, by0 = Infinity, by1 = -Infinity;
      for (const c of f.cells) {
        const { px, py } = toScreen(c.x, c.y);
        ctx.moveTo(px, py); ctx.lineTo(px + tw / 2, py + th / 2); ctx.lineTo(px, py + th); ctx.lineTo(px - tw / 2, py + th / 2); ctx.closePath();
        bx0 = Math.min(bx0, px - tw / 2); bx1 = Math.max(bx1, px + tw / 2); by0 = Math.min(by0, py); by1 = Math.max(by1, py + th);
      }
      ctx.fillStyle = f.herd ? `rgba(214, 120, 40, ${0.42 * glow})` : `rgba(200, 30, 30, ${0.45 * glow})`; ctx.fill();
      ctx.clip();
      const gap = tw * 0.22, shift = (now / 25) % gap, span = by1 - by0;
      ctx.strokeStyle = f.herd ? `rgba(120, 58, 16, ${0.5 * glow})` : `rgba(120, 10, 10, ${0.55 * glow})`; ctx.lineWidth = tw * 0.07;
      ctx.beginPath();
      for (let x = bx0 - span - gap + shift; x < bx1 + gap; x += gap) { ctx.moveTo(x, by1); ctx.lineTo(x + span, by0); }
      ctx.stroke();
      ctx.restore();
    }

    // --- 3 ter. Tempête des glaces (Lac givré) : chaque zone ciblée est marquée au sol, cases rouges rayées de bandes
    // obliques qui défilent et bordure rouge autour de la zone. Sous les décors et les héros ; les pics tombent par-dessus.
    // Hangar à vapeur : la caisse de matériel ouverte par un héros, à la place et à la taille de la caisse posée
    // (sa 1re image est la caisse fermée) ; la caisse vide s'efface à la fin.
    for (const f of flashes) {
      if (!f.crateOpen || now < f.start || now > f.until) continue;
      const sheet = animTileSprite('hangar', 'caisse-ouverture', onSpriteReady);
      if (!sheet) continue;
      busy = true;
      const u = (now - f.start) / (f.until - f.start), i = Math.min(sheet.frames - 1, Math.floor((u / 0.8) * sheet.frames));
      const { px, py } = toScreen(f.cells[0].x, f.cells[0].y), box = sheet.box ?? [0, 0, sheet.w, sheet.h];
      const k = (tw * 0.8) / (box[2] - box[0]), baseY = py + th / 2 + (th / 2) * 0.86;
      ctx.save();
      ctx.globalAlpha = u > 0.8 ? 1 - (u - 0.8) / 0.2 : 1;
      ctx.drawImage(sheet.img, i * sheet.w, 0, sheet.w, sheet.h, px - ((box[0] + box[2]) / 2) * k, baseY - box[3] * k, sheet.w * k, sheet.h * k);
      ctx.restore();
    }
    for (const f of flashes) {
      if (!f.storm || now < f.start || now > f.until) continue;
      const u = (now - f.start) / (f.until - f.start);
      const glow = Math.sin(Math.PI * Math.min(1, u * 1.15));
      for (const zone of f.storm.zones) {
        ctx.save();
        ctx.beginPath();
        let bx0 = Infinity, bx1 = -Infinity, by0 = Infinity, by1 = -Infinity;
        for (const c of zone) {
          const { px, py } = toScreen(c.x, c.y);
          ctx.moveTo(px, py); ctx.lineTo(px + tw / 2, py + th / 2); ctx.lineTo(px, py + th); ctx.lineTo(px - tw / 2, py + th / 2); ctx.closePath();
          bx0 = Math.min(bx0, px - tw / 2); bx1 = Math.max(bx1, px + tw / 2); by0 = Math.min(by0, py); by1 = Math.max(by1, py + th);
        }
        ctx.fillStyle = `rgba(200, 30, 30, ${0.4 * glow})`; ctx.fill();
        ctx.clip();
        const gap = tw * 0.22, shift = (now / 25) % gap, span = by1 - by0;
        ctx.strokeStyle = `rgba(120, 10, 10, ${0.55 * glow})`; ctx.lineWidth = tw * 0.07;
        ctx.beginPath();
        for (let x = bx0 - span - gap + shift; x < bx1 + gap; x += gap) { ctx.moveTo(x, by1); ctx.lineTo(x + span, by0); }
        ctx.stroke();
        ctx.restore();
        // Bordure de la zone.
        ctx.save();
        zonePath(ctx, zone, toScreen, tw, th);
        ctx.strokeStyle = `rgba(255, 70, 60, ${0.95 * glow})`; ctx.lineWidth = Math.max(2, tw * 0.05); ctx.lineJoin = 'round';
        ctx.shadowColor = `rgba(255, 40, 30, ${0.8 * glow})`; ctx.shadowBlur = tw * 0.25;
        ctx.stroke();
        ctx.restore();
      }
    }

    // --- 4. Décor et héros, de l'arrière vers l'avant ----------------------
    // Un héros mis K.O. reste dessiné jusqu'à la fin de sa chute.
    const fxOf = (h) => heroFx.filter((e) => e.heroId === h.id);
    const shown = heroes.filter((h) => h.placed && (h.alive || koShowing(fxOf(h), now)));
    const pickBadges = []; // pastilles des cibles choisies, dessinées après tous les héros
    const heroDraw = shown.map((h) => {
      const pos = heroPos(h, now);
      let pose = heroPose(fxOf(h), now);
      // Téléportation : le héros s'efface puis réapparaît.
      if (pos.fade != null) pose = { ...pose, alpha: (pose.alpha ?? 1) * Math.max(0.04, pos.fade) };
      if (pos.step && !pose.frame && !pose.skill) pose = { ...pose, frame: pos.step };
      return {
        layer: 'hero', h, ...pos, pose, x: pos.x + pose.ox, y: pos.y + pose.oy,
        dir: pos.dir ?? (pose.face ? dirFrom(pose.face.dx, pose.face.dy) : null),
      };
    });
    // Animation d'attente : de temps en temps, un héros au repos qui en a une (compétence dessinée « attente ») joue sa
    // petite scène de 5 images ; elle part de sa pose de repos et y revient. Un seul héros à la fois, jamais celui qui
    // agit, et elle s'arrête dès qu'il bouge, frappe ou est frappé.
    if (FIDGET_ON && !calm) {
      const f = fidget.current;
      const idleNow = (o) => o.h.alive && o.h.id !== activeHeroId && !o.gait && !o.moving
        && !o.pose.frame && !o.pose.skill && !o.pose.busy && !o.pose.dying && hasSkillAnim(o.h, 'attente');
      const ready = heroDraw.filter(idleNow);
      if (!f.next) f.next = now + FIDGET_FIRST_MS;
      if (f.id) {
        const o = ready.find((d) => d.h.id === f.id), step = Math.floor((now - f.start) / FIDGET_FRAME_MS) + 1;
        if (!o || step > skillAnimLength(o.h, 'attente')) {
          f.id = null;
          f.next = now + Math.max(FIDGET_MIN_GAP_MS, (FIDGET_EVERY_MS[0] + Math.random() * (FIDGET_EVERY_MS[1] - FIDGET_EVERY_MS[0])) / Math.max(1, ready.length));
        } else { o.pose = { ...o.pose, skill: { name: 'attente', step } }; busy = true; }
      } else if (ready.length && now >= f.next) {
        f.id = ready[Math.floor(Math.random() * ready.length)].h.id; f.start = now; busy = true;
      }
    }
    if (activeSince.current.id !== activeHeroId) activeSince.current = { id: activeHeroId, at: now };
    // Sprits d'Alfred : ceux qu'il est en train de poser, et ceux de son dernier sort, jusqu'à leur explosion.
    const spritDraw = [
      ...(highlights.sprits ?? []).map((c) => ({ x: c.x, y: c.y, kind: c.kind, born: -Infinity, until: Infinity })),
      ...flashes.filter((f) => f.sprit && now < f.until).map((f) => ({ ...f.cells[0], kind: f.sprit, born: f.start, until: f.until })),
    ].filter((sp) => now >= sp.born).map((sp) => ({ ...sp, layer: 'sprit' }));
    if (spritDraw.length || flashes.some((f) => f.sprit && now < f.until)) busy = true;
    const objects = [
      ...terrain.obstacles.map((o) => ({ ...o, layer: 'obstacle' })),
      ...(portalArt ? (map.portals ?? []).map((p) => ({ ...p, layer: 'portal' })) : []),
      ...heroDraw,
      ...spritDraw,
      // Étoiles des Kosmo : un jeton par étoile posée, trié en profondeur avec les héros et le décor.
      ...traps.filter((t) => t.star).map((t) => ({ x: t.cells[0].x, y: t.cells[0].y, star: t.star, team: t.team, layer: 'star' })),
      // Vue dégagée : le voile coloré de chaque case bloquante, dessiné juste après son décor, à sa profondeur. Un
      // héros placé devant le recouvre donc (il ne passe plus par-dessus sa tête).
      ...(xray ? [...blockKind].filter(([, kind]) => BLOCK_CODES[kind].edge).map(([k, kind]) => {
        const [x, y] = k.split(',').map(Number);
        return { x, y, kind, layer: 'veil' };
      }) : []),
    ].sort((a, b) => depth(a.x, a.y) - depth(b.x, b.y) || LAYER_RANK(a) - LAYER_RANK(b));
    const ambient = !calm && (theme.ambient || theme.mist || theme.animated?.length);

    // Cases à garder visibles : case survolée, zone de l'action, chemin de déplacement.
    const focusCells = [
      ...(hover ? [hover] : []), ...area, ...path,
    ];
    /** Un élément dessiné devant (profondeur `depth`) dont l'image couvre une case à garder visible. */
    const coversFocus = (front, left, right, top, bottom, self) => focusCells.some((c) => {
      if (depth(c.x, c.y) >= front || (self && c.x === self.x && c.y === self.y)) return false;
      const p = toScreen(c.x, c.y);
      const cy = p.py + th / 2;
      return p.px + tw * 0.3 > left && p.px - tw * 0.3 < right && cy > top && cy - th * 0.3 < bottom;
    });

    const hidesHero = (o) => heroDraw.some((d) => {
      const ahead = depth(o.x, o.y) - depth(d.x, d.y);
      return ahead > 0 && ahead <= 2.5 && Math.abs(o.x - o.y - (d.x - d.y)) <= 1.5;
    });

    // Premier plan : un objet haut sur une case dont la case de devant (vers le bas de l'écran) sort du plateau cache
    // le rebord. Avec les quatre vues, chaque bord passe un jour devant : il s'efface alors à moitié (RIM_ALPHA).
    const holes = new Set(map.obstacles.filter((o) => o.void).map((o) => `${o.x},${o.y}`));
    const offBoard = ({ x, y }) => x < 0 || y < 0 || x >= W || y >= H || holes.has(`${x},${y}`);
    const atFront = (x, y) => { const v = toView(x, y); return offBoard(fromView(v.x + 1, v.y)) || offBoard(fromView(v.x, v.y + 1)); };

    const heroShapes = []; // ce qu'il faut pour redessiner chaque héros (silhouettes qui masquent les traits des Kosmo)
    // Bannières : debout sur sa base, couchée au sol là où son porteur est tombé, ou plantée chez l'adversaire qui
    // l'a capturée (seule : celle des vainqueurs a disparu). Portée, elle se dessine avec son porteur, dans son dos (plus haut).
    for (const b of banners) {
      if (b.state === 'carried') continue;
      const { px, py } = toScreen(b.x, b.y);
      const art = { img: bannerImage(b.faction, b.team, onSpriteReady, map.id), emblem: emblemImage(b.faction, onSpriteReady) };
      ctx.save();
      if (b.state !== 'ground' && atFront(b.x, b.y)) ctx.globalAlpha = RIM_ALPHA;
      if (b.state === 'ground') drawBanner(ctx, px, py + th / 2, tw, b.team, art, { tilt: 1.15, scale: 0.9 });
      else if (b.state === 'captured') {
        // Trophée : la bannière volée trône seule sur la base des vainqueurs, dans une gloire dorée.
        drawVictoryGlow(ctx, px, py + th / 2, tw, calm ? 0 : now, hash(b.x, b.y, 17));
        drawBanner(ctx, px, py + th / 2, tw, b.team, art, { scale: 1.1 });
        if (!calm) busy = true;
      } else drawBanner(ctx, px, py + th / 2, tw, b.team, art);
      ctx.restore();
    }
    // (Dessinées avant les héros et le décor : une barre de vie ou un héros n'est jamais caché derrière une bannière.)

    for (const o of objects) {
      const { px, py } = toScreen(o.x, o.y);
      if (o.layer === 'veil') {
        const code = BLOCK_CODES[o.kind];
        diamond(px, py, 0, 1.5);
        ctx.fillStyle = code.veil; ctx.fill();
        ctx.lineWidth = 2.5; ctx.strokeStyle = code.edge; ctx.stroke();
        continue;
      }
      if (o.layer === 'portal') {
        // Porte debout : son socle couvre la case, le tourbillon tourne dans l'ouverture. Un héros sur la case passe
        // devant ; devant une case à garder visible, elle s'efface comme un décor.
        // Porte à dalle (`plate`, Terres de lave) : le centre de sa dalle sur celui de la case, sa largeur sur la case
        // (× `scale` de portails.json : le portail elfique déborde de sa case).
        const a = portalArt, row = ['C', 'D'].includes(o.id) ? 1 : 0;
        const k = (a.plate ? tw / (a.plate.w * a.w) : (tw * PORTAL_WIDTH) / a.w) * (a.scale ?? 1);
        const frame = calm ? 0 : Math.floor(now / PORTAL_FRAME_MS + hash(o.x, o.y, 13) * 5) % a.frames;
        const left = px - (a.plate ? a.plate.cx * a.w : a.ax) * k, top = py + th / 2 - (a.plate ? a.plate.cy * a.h : a.ay) * k;
        const shut = closedPortals.includes(o.id);
        ctx.save();
        if (xray || coversFocus(depth(o.x, o.y), left, left + a.w * k, top, top + a.h * k, o)) ctx.globalAlpha = GHOST.alpha;
        else if (!a.plate && atFront(o.x, o.y)) ctx.globalAlpha = RIM_ALPHA;
        // Fermée pour ce tour : éteinte, en gris, le tourbillon figé.
        if (shut) ctx.filter = 'grayscale(1) brightness(0.45)';
        ctx.drawImage(a.img, (shut ? 0 : frame) * a.w, row * a.h, a.w, a.h, left, top, a.w * k, a.h * k);
        ctx.restore();
        // Sur un bord avant, son socle déborde sur le muret : le muret repasse devant.
        if (frontRim) { const v = toView(o.x, o.y); if (v.x === W - 1 || v.y === H - 1) frontRim(); }
        if (!calm) busy = true;
        continue;
      }
      if (o.layer === 'star') {
        // Le socle posé sur la case, le symbole qui flotte un peu au-dessus (léger va-et-vient).
        const img = starSprite(o.star, onSpriteReady), cy = py + th / 2;
        if (img) {
          const bob = calm ? 0 : Math.sin(now / 700 + hash(o.x, o.y, 7) * 6) * tw * 0.015;
          ctx.save();
          if (xray || coversFocus(depth(o.x, o.y), px - tw / 2, px + tw / 2, cy - tw, cy + th / 2)) ctx.globalAlpha = GHOST.alpha;
          // Image détourée au ras du jeton : son socle (bas de l'image) centré sur la case.
          // Le socle fait la largeur de l'image, sauf pour le trou noir de Wezen dont le trait de braise dépasse.
          const base = tw * 0.6, w = base * (STAR_WIDE[o.star] ?? 1), h = w * img.naturalHeight / img.naturalWidth;
          ctx.drawImage(img, px - w / 2, cy + base * 0.2 - h + bob, w, h);
          ctx.restore();
          if (!calm) busy = true;
        } else {
          // Pas encore de jeton peint (le trou noir de Wezen) : un disque noir cerclé de braise, barré d'un trait.
          const r = tw * 0.13, y = cy - tw * 0.22 + (calm ? 0 : Math.sin(now / 700 + hash(o.x, o.y, 7) * 6) * tw * 0.015);
          ctx.save();
          ctx.fillStyle = 'rgba(0, 0, 0, .35)'; ctx.beginPath(); ctx.ellipse(px, cy, r * 1.1, r * 0.45, 0, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#ff7a1a'; ctx.lineWidth = Math.max(1.5, tw * 0.018); ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(px - r * 1.75, y); ctx.lineTo(px + r * 1.75, y); ctx.stroke();
          ctx.fillStyle = '#050308'; ctx.beginPath(); ctx.arc(px, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.restore();
          if (!calm) busy = true;
        }
        continue;
      }
      if (o.layer === 'sprit') {
        // Il surgit (petit rebond), flotte, puis enfle et blanchit juste avant d'exploser.
        const age = now - o.born, left = o.until - now;
        const pop = age < SPRIT_POP_MS ? Math.sin((age / SPRIT_POP_MS) * Math.PI * 0.75) / Math.sin(Math.PI * 0.75) : 1;
        const swell = left < SPRIT_SWELL_MS ? 1 - left / SPRIT_SWELL_MS : 0;
        drawSprit(ctx, o.kind, px, py + th / 2, tw, calm ? 0 : now, {
          scale: pop * (1 + swell * 0.45), glow: swell, img: spritSprite(o.kind, onSpriteReady),
        });
        continue;
      }
      if (o.layer === 'obstacle' && o.kind === 'totem' && o.totem) {
        // Totem de Kaliana (pas le totem sculpté du Désert aride, décor de la carte qui a le même nom) : son image (src/assets/tiles/totems/totem-<type>.png), sinon un poteau dessiné à sa couleur.
        const img = tileSprite('totems', `totem-${o.totem}`, onSpriteReady), cy = py + th / 2;
        ctx.save();
        if (xray || coversFocus(depth(o.x, o.y), px - tw / 2, px + tw / 2, cy - tw * 1.3, cy + th / 2)) ctx.globalAlpha = GHOST.alpha;
        if (img) drawFit(img, px, { width: tw * 0.8, maxHeight: tw * 1.3, baseY: cy + th * 0.3 });
        else drawTotem(ctx, o.totem, px, cy, tw);
        // Animation : lueur qui pulse au sommet et particules de son élément.
        if (!calm) { drawTotemSpirit(ctx, o.totem, px, cy - tw * (img ? 1.05 : 0.95), tw, now, hash(o.x, o.y, 31)); busy = true; }
        ctx.globalAlpha = 1;
        drawObstacleHp(ctx, px, cy - tw * (img ? 1.38 : 1.2), tw, o.team);
        ctx.restore();
        continue;
      }
      if (o.layer === 'obstacle' && o.kind === 'stalagmite') {
        // Stalagmite d'Ymir : trois pointes de glace bleutée, et sa jauge d'1 PV.
        const cy = py + th / 2;
        ctx.save();
        if (xray || coversFocus(depth(o.x, o.y), px - tw / 3, px + tw / 3, cy - tw * 0.8, cy + th / 2)) ctx.globalAlpha = GHOST.alpha;
        const spike = stalagmiteSprite(o.x, o.y, onSpriteReady);
        if (spike) {
          // Image détourée : son pied (bas de l'image) posé un peu sous le centre de la case.
          const w = tw * 0.7, h = w * spike.naturalHeight / spike.naturalWidth;
          ctx.drawImage(spike, px - w / 2, cy + w * 0.18 - h, w, h);
        } else drawStalagmite(ctx, px, cy, tw, hash(o.x, o.y, 17));
        ctx.restore();
        // Tours de jeu restants avant qu'elle fonde (2 à la pose, 1 au tour suivant).
        drawObstacleHp(ctx, px, cy - tw * 0.82, tw, o.team, o.born != null && orbField.tdj ? Math.max(0, o.born + 2 - orbField.tdj) : 0);
        continue;
      }
      if (o.layer === 'obstacle' && o.kind === 'corail') {
        // Corail de Toa : armé au tour de jeu qui suit sa pose, sa case rougeoie.
        const cy = py + th / 2, armed = o.born < orbField.tdj, glow = calm ? 0.5 : 0.5 + 0.5 * Math.sin(now / 220);
        ctx.save();
        if (armed) {
          diamond(px, py, 0, 3); ctx.fillStyle = `rgba(255, 90, 60, ${0.14 + 0.14 * glow})`; ctx.fill();
          ctx.lineWidth = 2; ctx.strokeStyle = `rgba(255, 120, 90, ${0.5 + 0.4 * glow})`; ctx.stroke();
          if (!calm) busy = true;
        }
        if (xray || coversFocus(depth(o.x, o.y), px - tw / 3, px + tw / 3, cy - tw * 0.75, cy + th / 2)) ctx.globalAlpha = GHOST.alpha;
        // Image peinte (planche `corail` : 3 = au repos, 4 et 5 = armé, en alternance) ; à défaut, le corail dessiné.
        const cs = fxSprite('corail', onSpriteReady);
        if (cs) {
          const frame = !armed ? 2 : calm ? 3 : 3 + (Math.floor(now / 420) % 2);
          // Au tour de sa pose (au repos), le corail est plus petit (CORAL_REST_SCALE) et centré sur sa case (son dessin est
          // décalé dans la planche, voir CORAL_AX) : trois coraux voisins ne se chevauchent plus.
          const k = ((tw * 0.74) / (2 * cs.rx)) * (armed ? 1 : CORAL_REST_SCALE);
          ctx.drawImage(cs.img, frame * cs.w, 0, cs.w, cs.h, px - CORAL_AX[frame] * k, cy - (cs.ay + CORAL_FOOT[frame] - 377) * k, cs.w * k, cs.h * k);
        } else drawCoral(ctx, px, cy, tw, hash(o.x, o.y, 23), armed, glow);
        ctx.restore();
        // 1 PV, comme une dune : sa jauge au-dessus des branches.
        drawObstacleHp(ctx, px, cy - (cs ? cs.ay * ((tw * 0.74) / (2 * cs.rx)) * (armed ? 1 : CORAL_REST_SCALE) : tw * 0.7) - tw * 0.1, tw, o.team);
        continue;
      }
      if (o.layer === 'obstacle' && o.kind === 'caisse') {
        // Caisse larguée (Zefyn) : son image (tiles/gnome/caisse-larguee), posée par son coin avant, ou à défaut
        // le dessin à la main ; 1 PV, sa jauge au-dessus.
        // Une image par sorte : assaut (caisse-melee), visée (caisse-tir), munitions (caisse-larguee, aussi le repli).
        const crate = tileSprite('gnome', { melee: 'caisse-melee', tir: 'caisse-tir' }[o.crate] ?? 'caisse-larguee', onSpriteReady) ?? tileSprite('gnome', 'caisse-larguee', onSpriteReady);
        const cw = tw * 0.66, chh = crate ? cw * (crate.h / crate.w) : 0;
        // Larguée : elle tombe du ballon (accélérée), s'écrase un instant au sol, puis se tient droite.
        const age = calm ? Infinity : now - (crateBorn.current?.get(crateKey(o)) ?? -Infinity) - CRATE_DROP_DELAY_MS;
        if (age < CRATE_FALL_MS + CRATE_SQUASH_MS) busy = true;
        if (age < 0) continue;
        const u = Math.min(1, age / CRATE_FALL_MS), lift = (1 - u * u) * tw * 2.6;
        const squash = age > CRATE_FALL_MS && age < CRATE_FALL_MS + CRATE_SQUASH_MS
          ? Math.sin(((age - CRATE_FALL_MS) / CRATE_SQUASH_MS) * Math.PI) * 0.14 : 0;
        ctx.save();
        if (xray || coversFocus(depth(o.x, o.y), px - tw / 2, px + tw / 2, py - tw * 0.3, py + th)) ctx.globalAlpha = GHOST.alpha;
        if (crate) {
          const sh = 0.45 + 0.55 * u, w = cw * (1 + squash * 0.6), hh = chh * (1 - squash);
          ctx.fillStyle = `rgba(0, 0, 0, ${0.3 * sh})`;
          ctx.beginPath(); ctx.ellipse(px, py + th * 0.56, tw * 0.3 * sh, th * 0.28 * sh, 0, 0, Math.PI * 2); ctx.fill();
          ctx.drawImage(crate.img, px - w * 0.49, py + th * 0.84 + chh * 0.025 - hh - lift, w, hh);
        } else drawCrate(ctx, px, py - lift, tw, th, diamond, faces);
        ctx.restore();
        if (u >= 1) drawObstacleHp(ctx, px, crate ? py + th * 0.84 - chh - tw * 0.06 : py - th * 0.62, tw, o.team);
        continue;
      }
      if (o.layer === 'obstacle' && (o.kind === 'dune' || o.kind === 'fosse')) {
        // Dune de Séí, fosse d'Oktav : l'image centrale de leur effet (l'objet entier, au repos), posée sur sa case.
        const s = fxSprite(o.kind, onSpriteReady);
        if (s) {
          // La dune remplit toute son image et sa base est large : plus petite, et posée sur le milieu de sa base
          // (aux 4/5 de la hauteur) plutôt que sur l'appui de l'animation, sinon elle déborde de la case.
          const dune = o.kind === 'dune';
          const k = dune ? (tw * 0.7) / s.w : (tw * 0.92) / (2 * s.rx), cy = py + th / 2;
          const ax = dune ? s.w / 2 : s.ax, ay = dune ? s.h * 0.8 : s.ay;
          ctx.save();
          if (xray || coversFocus(depth(o.x, o.y), px - tw / 2, px + tw / 2, cy - ay * k, cy + th / 2)) ctx.globalAlpha = GHOST.alpha;
          ctx.drawImage(s.img, 2 * s.w, 0, s.w, s.h, px - ax * k, cy - ay * k, s.w * k, s.h * k);
          ctx.restore();
        }
        // Dune : 1 PV, qu'on peut abattre (la fosse, elle, est indestructible).
        if (o.dune) drawObstacleHp(ctx, px, py + th / 2 - (s ? (s.h * 0.8) * ((tw * 0.7) / s.w) : tw * 0.4) - tw * 0.12, tw, o.team);
        continue;
      }
      if (o.layer === 'obstacle') {
        // Chaîne de montage : pendant la chute (planche caisse-chute), la caisse au sol ne se montre pas encore.
        if (o.kind === 'materiel' && cratesFalling) continue;
        ctx.save();
        const look = theme.obstacles[o.kind], size = o.size ?? 1;
        if (look?.painted && !bareView) { ctx.restore(); continue; }
        // Décor en L (Marécage) : l'image dépend du coin vide de son carré de 2 × 2 à l'écran, pas d'une vue tournée.
        const lCorner = look?.lShape && o.cells ? (() => {
          const vs = o.cells.map((c) => toView(c.x, c.y)), x0 = Math.min(...vs.map((v) => v.x)), y0 = Math.min(...vs.map((v) => v.y));
          const has = (dx, dy) => vs.some((v) => v.x === x0 + dx && v.y === y0 + dy);
          return !has(0, 0) ? 'haut' : !has(1, 1) ? 'bas' : !has(1, 0) ? 'droite' : 'gauche';
        })() : null;
        // `o.tint` (Sanctuaire des augures) : la variante du décor aux couleurs d'un camp, image « <décor>-<teinte> ».
        // Les images de côté portent le nom du côté où est leur angle (le poteau à la lanterne) : coin vide à gauche,
        // angle à droite, donc l'image « droite », et inversement.
        const lImage = { gauche: 'droite', droite: 'gauche' }[lCorner] ?? lCorner;
        const lSprite = lCorner ? tileSprite(map.id, seasonalTile(map.id, `${look.tile}-${lImage}`, skin), onSpriteReady) : null;
        // Ses quatre images sont à la même échelle : celle au coin vide en haut (le L le plus large) sert d'étalon. Sans
        // case à gauche (ou à droite), le dessin est décalé d'un quart de case ; sans case en bas, il remonte d'une demi.
        const lRef = lSprite ? tileSprite(map.id, seasonalTile(map.id, `${look.tile}-haut`, skin), onSpriteReady) : null;
        const ov = look && !lCorner ? viewTile(seasonalTile(map.id, o.tint ? `${look.tile}-${o.tint}` : look.tile, skin), !!look.plate, o.face ?? 0) : lSprite ? { sprite: lSprite, mirror: false, ref: lRef } : null, sprite = ov?.sprite;
        const lDx = lSprite ? ({ gauche: tw / 4, droite: -tw / 4 }[lCorner] ?? 0) : 0, lDy = lSprite && lCorner === 'bas' ? -th / 2 : 0;
        const baseY = py + th / 2 + (th / 2) * (look?.base ?? look?.width ?? 1) * size + lDy;
        const half = (tw * (look?.width ?? 1) * size) / 2;
        // Sanctuaire des augures : la pierre (ou l'œuf) déjà activée ce tour est éteinte, en gris ; un cercle à la couleur
        // du camp qui l'a activée est tracé à son pied. Celle que le héros actif peut activer s'entoure d'or, au sol, sous
        // la pierre (le doigt qui invite à cliquer flotte au-dessus : plus bas).
        const stoneBy = augure?.usedBy?.[`${o.x},${o.y}`];
        // Dune qu'un héros imposant voisin peut casser : le même cercle doré que les pylônes des augures.
        if ((!stoneBy && augure?.ready?.includes(`${o.x},${o.y}`)) || dunesReady.includes(`${o.x},${o.y}`) || cratesReady.includes(`${o.x},${o.y}`)) {
          const pulse = calm ? 1 : 0.5 + 0.5 * Math.sin(now / 260), over = hover && hover.x === o.x && hover.y === o.y;
          ctx.save();
          ctx.lineWidth = Math.max(2, tw * (over ? 0.055 : 0.04));
          ctx.strokeStyle = `rgba(255, 213, 74, ${over ? 1 : 0.6 + 0.4 * pulse})`;
          ctx.shadowColor = '#ffd54a'; ctx.shadowBlur = tw * (0.1 + 0.1 * pulse);
          ctx.beginPath(); ctx.ellipse(px, py + th / 2, tw * (0.4 + 0.03 * pulse), th * (0.4 + 0.03 * pulse), 0, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = `rgba(255, 213, 74, ${0.1 + 0.08 * pulse})`; ctx.fill();
          ctx.restore();
          if (!calm) busy = true;
        } else if (!stoneBy && augure?.lit?.includes(`${o.x},${o.y}`)) {
          // Les autres pylônes encore allumés (pierres, mâts à l'aigle, œuf) : un cercle doré pâle, fixe, à leur pied.
          ctx.save();
          ctx.lineWidth = Math.max(2, tw * 0.045);
          ctx.strokeStyle = 'rgba(255, 220, 90, 0.95)';
          ctx.shadowColor = '#ffd54a'; ctx.shadowBlur = tw * 0.12;
          ctx.setLineDash([tw * 0.09, tw * 0.06]);
          ctx.beginPath(); ctx.ellipse(px, py + th / 2, tw * 0.42, th * 0.42, 0, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 213, 74, 0.2)'; ctx.fill(); ctx.stroke();
          ctx.restore();
        }
        if (stoneBy) {
          ctx.save();
          ctx.lineWidth = Math.max(2, tw * 0.05);
          ctx.strokeStyle = `rgba(${TEAM_RGB[stoneBy]}, 0.95)`;
          ctx.shadowColor = `rgb(${TEAM_RGB[stoneBy]})`; ctx.shadowBlur = tw * 0.15;
          ctx.beginPath(); ctx.ellipse(px, py + th / 2, tw * 0.46, th * 0.46, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = `rgba(${TEAM_RGB[stoneBy]}, 0.22)`; ctx.fill();
          ctx.restore();
        }
        // Décor devant la zone visée (ou vue dégagée) : silhouette grise translucide.
        const ghost = xray || coversFocus(depth(o.x, o.y), px - half, px + half, baseY - tw * (look?.maxHeight ?? 1.2) * size, baseY);
        if (ghost) ctx.globalAlpha = GHOST.alpha;
        else if (hidesHero(o)) ctx.globalAlpha = 0.4;
        else if (!o.low && !look?.plate && (o.cells ?? [o]).some((c) => atFront(c.x, c.y))) ctx.globalAlpha = RIM_ALPHA;
        if (sprite && ov.mirror) mirrorAround(px);
        if (stoneBy && !ghost) ctx.filter = 'grayscale(1) brightness(0.7)';
        if (sprite && look.plate) drawPlate(sprite, px, py + th / 2, tw * look.width * size, look.plate, ghost ? GHOST.obstacle : undefined);
        else if (sprite) {
          // Base posée sur la case : pointe avant de l'emprise au coin bas du losange (réduit à `width`).
          drawFit(sprite, px + lDx, {
            width: tw * look.width * size, maxHeight: tw * (look.maxHeight ?? Infinity) * size, baseY, tint: ghost ? GHOST.obstacle : undefined, ref: ov.ref,
            ...(look.foot ? { footY: py + th / 2 + lDy } : {}),
          });
        } else if (look?.shape === 'fence') {
          // Barrière (Arène du bison) en attendant son image : une seule palissade basse sur toute son emprise.
          const vs = (o.cells ?? [o]).map((c) => toView(c.x, c.y));
          const ix = 0.12, x0 = Math.min(...vs.map((v) => v.x)) + ix, x1 = Math.max(...vs.map((v) => v.x)) + 1 - ix;
          const y0 = Math.min(...vs.map((v) => v.y)) + ix, y1 = Math.max(...vs.map((v) => v.y)) + 1 - ix;
          const hgt = tw * (look.height ?? 0.3);
          const P = [project(x0, y0), project(x1, y0), project(x1, y1), project(x0, y1)].map((q) => [q.px, q.py]);
          const up = (q) => [q[0], q[1] - hgt];
          const [wood, side, dark] = look.colors;
          const quad = (a, b, c, d, fill) => {
            ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.lineTo(...d); ctx.closePath();
            ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = 'rgba(60, 35, 15, 0.55)'; ctx.lineWidth = 1; ctx.stroke();
          };
          // Faces avant (vers le bas de l'écran) : droite puis gauche, puis le dessus.
          quad(P[1], P[2], up(P[2]), up(P[1]), side);
          quad(P[3], P[2], up(P[2]), up(P[3]), dark);
          quad(up(P[0]), up(P[1]), up(P[2]), up(P[3]), wood);
          // Planches : quelques traits sur les faces avant.
          ctx.strokeStyle = 'rgba(70, 42, 18, 0.45)'; ctx.lineWidth = 1;
          for (const [a, b] of [[P[1], P[2]], [P[3], P[2]]]) {
            for (let k = 1; k < 6; k++) {
              const f = k / 6, bx = a[0] + (b[0] - a[0]) * f, by = a[1] + (b[1] - a[1]) * f;
              ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by - hgt); ctx.stroke();
            }
          }
        } else {
          // Rendu dessiné : un grand décor est fait d'un bloc par case, de l'arrière vers l'avant.
          const spots = o.cells ? [...o.cells].sort((a, b) => depth(a.x, a.y) - depth(b.x, b.y)) : [o];
          for (const c of spots) { const p = toScreen(c.x, c.y); drawObstacle(ctx, look, p.px, p.py, tw, th, diamond, faces); }
        }
        // Décor animé (arbre en feu, gisement qui brille) : l'animation est posée dessus.
        if (look?.anim && !ghost) {
          const u = calm ? null : tileAnimProgress(look.anim, now, hash(o.x, o.y, 17));
          const [ax, ay] = look.anim.at ?? [0, -0.6];
          drawTileAnim(ctx, look.anim, u, animTileSprite(map.id, seasonalTile(map.id, look.anim.name, skin), onSpriteReady), px + ax * tw * size, py + th / 2 + ay * tw * size, tw * size, hash(o.x, o.y, 17));
        }
        ctx.restore();
      } else {
        const hovered = hover && hover.x === o.h.x && hover.y === o.h.y;
        const dir = screenDir(o.dir ?? idleDir(o.h, heroes));
        const sprite = heroSprite(o.h, dir, onSpriteReady);
        // Héros doté de poses dessinées : celle du moment (repos, élan, frappe, coup reçu, K.O.) remplace l'image fixe.
        // Compétence dessinée en cours de lecture : son image du moment, à la place de la pose.
        if (sprite) preloadSkillAnims(o.h, onSpriteReady);
        const poseSprite = sprite && ((o.pose.skill && heroSkillSprite(o.h, o.pose.skill.name, o.pose.skill.step, dir, onSpriteReady))
          || (o.gait && !o.pose.busy && heroGaitSprite(o.h, o.gait.name, o.gait.step, dir, onSpriteReady))
          || heroPoseSprite(o.h, o.pose.frame ?? 'idle', dir, onSpriteReady));
        const size = heroSize(o.h);
        // Héros devant la zone visée (ou vue dégagée) : silhouette à la couleur de son équipe.
        const feet = py + th / 2;
        const halfW = tw * 0.45 * size.scale;
        const ghost = !hovered && o.h.id !== activeHeroId
          && (xray || coversFocus(depth(o.h.x, o.h.y), px - halfW, px + halfW, feet - tw * SPRITE_HEIGHT * size.scale, feet, o.h));
        // Le double de Wyrn porte les mêmes marques que lui : rien ne doit les distinguer. Wyrn dédoublé et actif :
        // seul le corps choisi pour se déplacer (moverId) porte l'anneau.
        const active = moverId ? o.h.id === moverId
          : o.h.id === activeHeroId || (!!o.h.ownerId && o.h.ownerId === activeHeroId);
        // Bannière portée : plantée dans le dos du porteur, dessinée juste avant lui pour passer derrière. Le dos
        // est du côté opposé à son regard (vers le haut de l'écran pour un héros de face).
        const carried = banners.find((b) => b.state === 'carried' && b.carrier === o.h.id);
        if (carried) {
          const back = dir === 'sw' || dir === 'nw' ? 1 : -1;
          const art = { img: carriedBannerImage(carried.faction, carried.team, onSpriteReady, map.id) ?? bannerImage(carried.faction, carried.team, onSpriteReady, map.id), emblem: emblemImage(carried.faction, onSpriteReady) };
          // Elle suit la taille de son porteur (bornée : ni timbre-poste sur un Gnome, ni voile sur un colosse).
          const k = Math.min(1.2, Math.max(0.55, size.body));
          drawBanner(ctx, px + o.pose.sx * tw + back * tw * 0.2 * k, feet - tw * SPRITE_HEIGHT * k * 0.5, tw, carried.team, art, { scale: 0.72 * k, tilt: back * 0.14 });
        }
        const heroArgs = [o.h, px + o.pose.sx * tw, feet, tw, {
          active, picked: highlights.picked === o.h.id, target: targets.has(o.h.id) || heal.has(o.h.id), hovered, moving: o.moving, now, sprite, poseSprite,
          size, ghost: ghost ? GHOST[o.h.team] : null, icon: (path) => iconImage(path, onSpriteReady),
          lift: o.lift, pose: o.pose, activeFor: active ? now - activeSince.current.at : Infinity,
          // Double de Wyrn : vert sur le vrai, rouge sur le leurre, seulement pendant le tour de son camp.
          twin: o.h.team !== revealTeam ? null : o.h.decoy ? 'fake' : o.h.double ? 'real' : null,
          pick: pickMarks.find((c) => c.x === o.h.x && c.y === o.h.y) ?? null, onPick: (b) => pickBadges.push(b),
          // Flèche au-dessus du héros : dorée au didacticiel ; rouge (ennemi) ou verte (allié) sur ceux qu'on peut
          // viser avec la compétence en cours, sauf ceux déjà choisis.
          pointed: pointHeroes.includes(o.h.id) ? 'guide'
            : aimMarks && !pickMarks.some((c) => !c.preview && c.x === o.h.x && c.y === o.h.y) && highlights.picked !== o.h.id
              ? (targets.has(o.h.id) ? 'foe' : heal.has(o.h.id) ? 'ally' : false) : false,
        }];
        drawHero(ctx, ...heroArgs);
        heroShapes.push(heroArgs);
      }
    }

    // Traits des Kosmo : une ligne de constellation qui flotte d'une étoile à l'autre, à la hauteur de leurs symboles.
    // Un arc électrique (ligne brisée qui tressaille), dégradé de la couleur d'une étoile à celle de l'autre, les
    // deux couleurs se fondant au milieu. Il traverse tout le décor (dessiné par-dessus) mais passe derrière les
    // héros : les arcs sont tracés à part, les silhouettes des héros y sont découpées, puis le tout est posé.
    if (traps.some((t) => t.link)) {
      const off = (linkLayer ??= document.createElement('canvas'));
      if (off.width !== canvas.width || off.height !== canvas.height) { off.width = canvas.width; off.height = canvas.height; }
      const c = off.getContext('2d');
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, off.width, off.height);
      c.setTransform(ctx.getTransform());
      c.lineCap = 'round'; c.lineJoin = 'round';
      for (const t of traps) {
        if (!t.link) continue;
        const [ga, gb] = t.link.map((p0) => { const p = toScreen(p0.x, p0.y); return [p.px, p.py + th / 2]; });
        const lift = tw * 0.4, a = [ga[0], ga[1] - lift], b = [gb[0], gb[1] - lift];
        const [ca, cb] = (t.colors ?? []).map((n) => STAR_RGB[n] ?? '200, 220, 255');
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
        const grad = (alpha) => {
          const g = c.createLinearGradient(a[0], a[1], b[0], b[1]);
          g.addColorStop(0, `rgba(${ca}, ${alpha})`); g.addColorStop(0.42, `rgba(${ca}, ${alpha})`);
          g.addColorStop(0.58, `rgba(${cb}, ${alpha})`); g.addColorStop(1, `rgba(${cb}, ${alpha})`);
          return g;
        };
        // Deux arcs : un large et calme, un fin et nerveux. Ils changent de forme plusieurs fois par seconde.
        const tick = calm ? 0 : Math.floor(now / 85), seed = t.link[0].x * 7 + t.link[0].y * 13 + t.link[1].x * 17 + t.link[1].y * 19;
        const steps = Math.max(4, Math.round(len / (tw * 0.22)));
        const bolt = (amp, salt) => {
          c.beginPath(); c.moveTo(a[0], a[1]);
          for (let k = 1; k < steps; k++) {
            const u = k / steps, o2 = (hash(seed + k, tick + salt, 41) - 0.5) * 2 * amp * Math.sin(u * Math.PI);
            c.lineTo(a[0] + (b[0] - a[0]) * u + nx * o2, a[1] + (b[1] - a[1]) * u + ny * o2);
          }
          c.lineTo(b[0], b[1]);
        };
        const pulse = calm ? 1 : 0.85 + 0.15 * Math.sin(now / 260 + seed);
        bolt(tw * 0.05, 0); c.lineWidth = tw * 0.13; c.strokeStyle = grad(0.3 * pulse); c.stroke();
        bolt(tw * 0.05, 0); c.lineWidth = tw * 0.05; c.strokeStyle = grad(0.85 * pulse); c.stroke();
        bolt(tw * 0.11, 7); c.lineWidth = tw * 0.018; c.strokeStyle = grad(0.9); c.stroke();
        bolt(tw * 0.05, 0); c.lineWidth = tw * 0.014; c.strokeStyle = 'rgba(255, 255, 255, 0.9)'; c.stroke();
      }
      c.globalCompositeOperation = 'destination-out';
      for (const [h, cx, cy, w, opts] of heroShapes) drawHero(c, h, cx, cy, w, { ...opts, onPick: () => {} });
      c.globalCompositeOperation = 'source-over';
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(off, 0, 0);
      ctx.restore();
      if (!calm) busy = true;
    }
    drawFx(true);

    // Zones qui masquent (fumée de Fenka) : par-dessus les héros qu'elles cachent.
    for (const trap of traps) if (zoneAbove(trap)) drawZone(trap);

    // Pastilles des cibles choisies : par-dessus les héros, les décors et les effets, pour qu'aucun ne les cache.
    for (const b of pickBadges) drawPickBadge(ctx, b, now);

    // Portails que le héros actif peut prendre (à côté de lui) : la case s'entoure d'or, au-dessus de la porte ;
    // survolé, une bulle « porte » et la case où il ressortira, cerclée elle aussi.
    for (const p of portalPicks) {
      const { px, py } = toScreen(p.x, p.y);
      const over = hover && hover.x === p.x && hover.y === p.y;
      drawPickupHint(ctx, px, py + th / 2, tw, calm ? 0 : now, over, null, { door: true, lift: 1.75 });
      if (over && p.exit) {
        const e = toScreen(p.exit.x, p.exit.y);
        drawPickupHint(ctx, e.px, e.py + th / 2, tw, calm ? 0 : now, false, null);
      }
      if (!calm) busy = true;
    }

    // Caisses de matériel au sol : le contour de leur case, en ambre, par-dessus l'image (la caisse et sa plaque
    // débordent sur les cases voisines : sans lui, on se trompe de case).
    if (!cratesFalling) for (const o of map.obstacles) {
      if (o.kind !== 'materiel') continue;
      const { px, py } = toScreen(o.x, o.y);
      ctx.save();
      diamond(px, py, 0, 1);
      ctx.fillStyle = 'rgba(255, 190, 60, .16)'; ctx.fill();
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(20, 12, 4, .9)'; ctx.lineWidth = Math.max(5, tw * 0.09); ctx.stroke();
      ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = Math.max(2.5, tw * 0.05); ctx.stroke();
      ctx.restore();
    }

    // Sanctuaire des augures : au-dessus de chaque pierre levée (ou de l'œuf) que le héros actif peut activer, une
    // bulle avec un doigt qui clique, par-dessus les décors et les héros (le cercle doré, lui, est au sol).
    for (const k of [...(augure?.ready ?? []), ...dunesReady, ...cratesReady]) {
      const [x, y] = k.split(',').map(Number), { px, py } = toScreen(x, y);
      // Hauteur du décor : l'œuf est bas, les mâts à l'aigle hauts.
      const kind = map.augure?.pylons.find((p) => p.x === x && p.y === y)?.kind;
      const low = dunesReady.includes(k) || cratesReady.includes(k);
      drawClickBadge(ctx, px, py + th / 2 - tw * (low ? 1.1 : { oeuf: 1.45, mat: 2.55 }[kind] ?? 1.85), tw, calm ? 0 : now, hover && hover.x === x && hover.y === y);
      if (!calm) busy = true;
    }

    // Portes payantes (Terres de lave) : au survol seulement, la porte montre son numéro et celui de sa destination
    // (« 1 → 2 · 2 PE »). Survolée, ou prenable par le héros actif, un arc lumineux file vers sa destination.
    if (map.portalCost) {
      const num = (id) => 'ABCD'.indexOf(id) + 1;
      // Haut de la porte : celui de son image si elle est posée par sa dalle, sinon une hauteur type.
      const doorH = portalArt?.plate ? (portalArt.plate.cy * portalArt.h * tw) / (portalArt.plate.w * portalArt.w) * 0.97 : tw * 0.95;
      const doorTop = (p) => { const { px, py } = toScreen(p.x, p.y); return { x: px, y: py + th / 2 - doorH }; };
      for (const p of map.portals ?? []) {
        const twin = map.portals.find((q) => q.id === p.to);
        if (!twin) continue;
        const over = hover && hover.x === p.x && hover.y === p.y;
        const pick = portalPicks.some((q) => q.x === p.x && q.y === p.y);
        const rgb = PORTAL_COLORS[p.id] ?? PORTAL_COLORS.A, to = PORTAL_COLORS[twin.id] ?? rgb;
        const a = doorTop(p);
        if (closedPortals.includes(p.id)) {
          if (over) drawDoorBadge(ctx, a.x, a.y - tw * 0.22, tw, `🔒 ${num(p.id)} → ${num(twin.id)} · fermée`, '120, 120, 120', '120, 120, 120', false);
          continue;
        }
        if (over) drawDoorBadge(ctx, a.x, a.y - tw * 0.22, tw, `${num(p.id)} → ${num(twin.id)} · ${map.portalCost} PE`, rgb, to, true);
        if (!over && !pick) continue;
        const b = doorTop(twin);
        drawDoorArc(ctx, a, b, tw, calm ? 0 : now, rgb, to, over ? 1 : 0.55);
        if (over) {
          const t = toScreen(twin.x, twin.y);
          drawPickupHint(ctx, t.px, t.py + th / 2, tw, calm ? 0 : now, true, null, { door: true, lift: 1.75 });
        }
        if (!calm) busy = true;
      }
    }

    // --- Ambiance de l'arène : nappe qui passe sur une zone, puis particules sur tout l'écran -----------
    if (!calm) {
      const mist = mistAt(theme.mist, now, map);
      if (mist) drawMist(ctx, theme.mist, mist, now, toScreen(mist.x, mist.y), tw);
      if (theme.ambient) drawAmbient(ctx, theme.ambient, now, size.w, size.h);
    }

    // --- 4 bis. Tempête des glaces (Lac givré) : des pics de glace tombent du ciel sur les cases de la zone (marquée au
    // sol plus haut, en rouge rayé), chacun à son moment, se plantent et volent en éclats.
    for (const f of flashes) {
      if (!f.storm || now < f.start || now > f.until) continue;
      busy = true;
      const u = (now - f.start) / (f.until - f.start);
      if (f.storm.crates) {
        // Chaîne de montage (Hangar à vapeur) : la caisse descend de son crochet, tombe, s'écrase dans la vapeur.
        const sheet = animTileSprite('hangar', 'caisse-chute', onSpriteReady);
        const cells = f.storm.cells?.length ? f.storm.cells : f.storm.zones.flat();
        cells.forEach((c, ci) => {
          const v = Math.min(0.999, Math.max(0, (u - ci * 0.06) / 0.8));
          const { px, py } = toScreen(c.x, c.y), cy = py + th / 2;
          ctx.save();
          if (sheet) {
            const k = (tw * 0.95) / (2 * sheet.rx), i = Math.floor(v * sheet.frames);
            ctx.drawImage(sheet.img, i * sheet.w, 0, sheet.w, sheet.h, px - sheet.ax * k, cy - sheet.ay * k, sheet.w * k, sheet.h * k);
          } else {
            const fall = 1 - Math.min(1, v / 0.6) ** 2, w = tw * 0.5;
            ctx.fillStyle = '#a8713a'; ctx.fillRect(px - w / 2, cy - w - fall * tw * 4, w, w);
          }
          ctx.restore();
        });
        continue;
      }
      if (f.storm.meteor) {
        // Pluie de météorites (Verrière des constellations) : une seule grosse météorite par zone de 3 × 3, qui tombe en
        // biais, frappe au moment des dégâts (HIT), puis une onde et des éclats.
        const HIT = 0.47;
        f.storm.zones.forEach((zone, zi) => {
          let gx = 0, gy = 0;
          for (const c of zone) { const { px, py } = toScreen(c.x, c.y); gx += px / zone.length; gy += (py + th / 2) / zone.length; }
          const t0 = zi * 0.05, r = tw * 0.42;
          ctx.save();
          const fall = METEOR_SHEETS.chute, hit = METEOR_SHEETS.impact;
          if (fall?.img.complete && fall.img.naturalWidth && hit?.img.complete && hit.img.naturalWidth) {
            const k = (tw * 1.15 * Math.sqrt(zone.length)) / METEOR_RING;
            if (u < HIT) {
              const v = Math.max(0, (u - t0) / (HIT - t0));
              if (v > 0) {
                // Elle arrive du haut à droite, dans l'axe de sa traîne, et accélère.
                const d = 1 - v * v, mx = gx + d * tw * 5.5, my = gy - d * tw * 6.5, i = Math.floor(now / 70) % fall.frames;
                ctx.drawImage(fall.img, i * fall.w, 0, fall.w, fall.h, mx - fall.ax * k, my - fall.ay * k, fall.w * k, fall.h * k);
              }
            } else {
              const q = Math.min(0.999, (u - HIT) / (1 - HIT)) * hit.frames, i = Math.floor(q);
              if (i === hit.frames - 1) ctx.globalAlpha = 1 - (q - i);
              ctx.drawImage(hit.img, i * hit.w, 0, hit.w, hit.h, gx - hit.ax * k, gy + th * 0.35 - hit.ay * k, hit.w * k, hit.h * k);
            }
            ctx.restore();
            return;
          }
          if (u < HIT) {
            const v = Math.max(0, (u - t0) / (HIT - t0));
            if (v > 0) {
              const k = 1 - v * v, mx = gx - k * tw * 2.6, my = gy - k * tw * 6;
              // Traîne de feu, puis le rocher à facettes.
              const tail = ctx.createLinearGradient(mx, my, mx - tw * 1.1, my - tw * 2.5);
              tail.addColorStop(0, 'rgba(255, 190, 90, 0.9)'); tail.addColorStop(1, 'rgba(255, 90, 30, 0)');
              ctx.fillStyle = tail;
              ctx.beginPath(); ctx.moveTo(mx - r * 0.9, my); ctx.lineTo(mx - tw * 1.1, my - tw * 2.5); ctx.lineTo(mx + r * 0.9, my - r * 0.4); ctx.closePath(); ctx.fill();
              ctx.fillStyle = '#2a2140';
              ctx.beginPath(); ctx.moveTo(mx - r, my - r * 0.2); ctx.lineTo(mx - r * 0.3, my - r); ctx.lineTo(mx + r * 0.7, my - r * 0.7); ctx.lineTo(mx + r, my + r * 0.2); ctx.lineTo(mx + r * 0.2, my + r); ctx.lineTo(mx - r * 0.7, my + r * 0.6); ctx.closePath(); ctx.fill();
              ctx.fillStyle = '#ff9a3c';
              ctx.beginPath(); ctx.moveTo(mx - r * 0.7, my + r * 0.6); ctx.lineTo(mx + r * 0.2, my + r); ctx.lineTo(mx + r, my + r * 0.2); ctx.lineTo(mx + r * 0.1, my + r * 0.35); ctx.closePath(); ctx.fill();
            }
          } else {
            const k = Math.min(1, (u - HIT) / (1 - HIT));
            ctx.globalAlpha = 1 - k;
            ctx.strokeStyle = '#ffd9a0'; ctx.lineWidth = Math.max(2, tw * 0.08 * (1 - k));
            ctx.beginPath(); ctx.ellipse(gx, gy, tw * (0.4 + k * 1.1), th * (0.4 + k * 1.1), 0, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = k < 0.25 ? '#ffffff' : '#ff9a3c';
            for (let i = 0; i < 9; i++) {
              const a = (i / 9) * Math.PI * 2 + zi;
              const sx = gx + Math.cos(a) * k * tw * 1.1, sy = gy + Math.sin(a) * k * th * 1.1 - Math.sin(k * Math.PI) * tw * 0.5;
              ctx.beginPath(); ctx.moveTo(sx, sy - tw * 0.07); ctx.lineTo(sx + tw * 0.05, sy); ctx.lineTo(sx, sy + tw * 0.07); ctx.lineTo(sx - tw * 0.05, sy); ctx.closePath(); ctx.fill();
            }
          }
          ctx.restore();
        });
        continue;
      }
      ctx.save();
      const sheet = STORM_SHEET?.complete && STORM_SHEET.naturalWidth;
      const cells = f.cells.filter((c) => hash(c.x, c.y, 61) < (sheet ? 0.4 : 0.6)).sort((a, b) => depth(a.x, a.y) - depth(b.x, b.y));
      for (const c of cells) {
        const { px, py } = toScreen(c.x, c.y);
        if (sheet) {
          // Chaque pic a son moment ; l'impact (3e image) tombe autour du coup porté aux héros.
          const p = (u - (0.1 + hash(c.x, c.y, 63) * 0.3)) / 0.5;
          if (p >= 0 && p < 1) drawStormSprite(ctx, px, py + th / 2, tw, p, hash(c.x, c.y, 65) < 0.5 ? -1 : 1);
          continue;
        }
        const t0 = 0.25 + hash(c.x, c.y, 63) * 0.25;
        const v = (u - (t0 - 0.2)) / 0.2;  // 0 → 1 : la chute ; au-delà, l'éclat
        if (v < 0) continue;
        const gx = px + (hash(c.x, c.y, 65) - 0.5) * tw * 0.3, gy = py + th / 2;
        const len = tw * (0.45 + hash(c.x, c.y, 67) * 0.25), w = tw * 0.08;
        if (v < 1) {
          const y = gy - (1 - v) * tw * 3.2;
          ctx.fillStyle = 'rgba(210, 240, 255, 0.95)'; ctx.strokeStyle = 'rgba(120, 190, 240, 0.9)'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(gx - w, y - len); ctx.lineTo(gx + w, y - len); ctx.lineTo(gx, y); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else {
          const k = Math.min(1, (v - 1) / 1.5);
          // Planté, puis qui s'efface ; des éclats qui partent en étoile.
          ctx.globalAlpha = 1 - k;
          ctx.fillStyle = 'rgba(210, 240, 255, 0.95)';
          ctx.beginPath(); ctx.moveTo(gx - w, gy - len * 0.6); ctx.lineTo(gx + w, gy - len * 0.6); ctx.lineTo(gx, gy); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#ffffff';
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + hash(c.x, c.y, 69);
            ctx.beginPath(); ctx.arc(gx + Math.cos(a) * k * tw * 0.4, gy + Math.sin(a) * k * th * 0.4 - Math.sin(k * Math.PI) * tw * 0.15, Math.max(1, tw * 0.025), 0, Math.PI * 2); ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
      }
      ctx.restore();
    }

    // --- 4 bis. Marécage : la Grande Vague (eau) ou le Souffle des Marais (air) traverse le plateau d'un bord à l'autre.
    // Le front est une crête d'écume (ou une rafale et des traînées de vent) sur toute la largeur ; les cases touchées
    // ne sont pas coloriées.
    for (const f of flashes) {
      if (!f.tide || now < f.start || now > f.until) continue;
      busy = true;
      const u = (now - f.start) / (f.until - f.start), water = f.tide.kind === 'vague';
      const front = -1.5 + (W + 3) * u;
      // Distance au bord de départ, selon le côté d'où part la marée.
      const along = (x, y) => (f.tide.from === 'N' ? y : f.tide.from === 'S' ? H - 1 - y : f.tide.from === 'W' ? x : W - 1 - x);
      ctx.save();
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const d = front - along(x, y);
        if (d < -0.6 || d > 4) continue;
        // Les cases ne sont pas coloriées : seules la crête (ou la rafale) et les traînées de vent passent.
        const { px, py } = toScreen(x, y);
        if (!water && d >= 0 && d < 2.5) {
          // Traînées de vent : de petits arcs blancs qui filent dans le sens du souffle.
          const s0 = hash(x, y, 51);
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.75 * (1 - d / 2.5)})`; ctx.lineWidth = Math.max(1, tw * 0.03);
          ctx.beginPath(); ctx.arc(px + (s0 - 0.5) * tw * 0.4, py + th / 2 - tw * (0.2 + s0 * 0.4), tw * 0.22, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
        }
      }
      // Le front : une crête de vague (ou une rafale) par case sur toute la largeur, qui avance avec lui. Les planches
      // vont vers le bas à droite de l'écran : retournées quand la marée va vers la gauche. Sans planche : des
      // vaguelettes dessinées.
      const sheet = TIDE_SHEETS[water ? 'vague-crete' : 'souffle-rafale'];
      const ready = sheet?.img.complete && sheet.img.naturalWidth;
      if (front > -0.8 && front < W - 0.2 && (water || ready)) {
        const p0 = (i) => (f.tide.from === 'N' ? [i, front] : f.tide.from === 'S' ? [i, H - 1 - front] : f.tide.from === 'W' ? [front, i] : [W - 1 - front, i]);
        const a0 = toScreen(...p0(0)), a1 = toScreen(...(f.tide.from === 'N' ? [0, front + 1] : f.tide.from === 'S' ? [0, H - 2 - front] : f.tide.from === 'W' ? [front + 1, 0] : [W - 2 - front, 0]));
        const flip = a1.px < a0.px ? -1 : 1;
        for (let i = 0; i < W; i++) {
          if (!water && i % 2) continue;
          const { px, py } = toScreen(...p0(i)), seed = hash(i, 3, 57);
          if (ready) {
            const fr = Math.floor(now / 110 + seed * 6) % sheet.frames, dw = tw * (water ? 1.25 : 1.4), dh = sheet.h * (dw / sheet.w);
            ctx.save();
            ctx.globalAlpha = water ? 0.95 : 0.85;
            ctx.translate(px, py + th * 0.75);
            ctx.scale(flip, 1);
            ctx.drawImage(sheet.img, fr * sheet.w, 0, sheet.w, sheet.h, -dw / 2, -dh, dw, dh);
            ctx.restore();
          } else {
            const hgt = tw * (0.35 + 0.15 * Math.sin(now / 90 + i));
            ctx.fillStyle = 'rgba(210, 240, 255, 0.55)';
            ctx.beginPath(); ctx.ellipse(px, py + th / 2 - hgt / 2, tw * 0.42, hgt / 2, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.beginPath(); ctx.ellipse(px, py + th / 2 - hgt, tw * 0.3, tw * 0.06, 0, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
      ctx.restore();
    }

    // --- 4 bis a. Éclosion (Ruche d'ambre) : les lucioles sortent du cocon, se répandent dans l'angle, puis éclatent
    // toutes ensemble (au moment où les dégâts tombent).
    for (const f of flashes) {
      if (f.hive?.kind !== 'eclosion' || now < f.start || now > f.until) continue;
      const u = (now - f.start) / (f.until - f.start), cells = f.hive.zones[0], from = f.hive.cocoon ?? cells[0];
      const o = toScreen(from.x, from.y), burst = 0.53; // part de l'animation avant l'éclat
      busy = true;
      // Nuée peinte (src/assets/fx/nuee-lucioles.png) : cinq images. Les trois premières pendant le vol, du cocon au
      // cœur de l'angle, en grossissant ; l'éclat au moment des dégâts ; puis les étincelles qui retombent.
      const swarm = fxSprite('nuee-lucioles', onSpriteReady);
      if (swarm) {
        const mid = cells.reduce((acc, c) => { const p = toScreen(c.x, c.y); return { x: acc.x + p.px / cells.length, y: acc.y + (p.py + th / 2) / cells.length }; }, { x: 0, y: 0 });
        const fly = Math.min(1, u / burst), e = 1 - (1 - fly) ** 2, k2 = u < burst ? 0 : (u - burst) / (1 - burst);
        const frame = u < burst ? Math.min(2, Math.floor(fly * 3)) : k2 < 0.55 ? 3 : 4;
        const x = o.px + (mid.x - o.px) * e, y = o.py + th / 2 + (mid.y - o.py - th / 2) * e - Math.sin(Math.PI * e) * tw * 0.5 - tw * 0.3;
        const k = (Math.sqrt(cells.length) * tw * (0.3 + 0.5 * e)) / (2 * swarm.rx);
        ctx.save();
        ctx.globalAlpha = frame === 4 ? Math.max(0, 1 - (k2 - 0.55) / 0.45) : 1;
        ctx.drawImage(swarm.img, frame * swarm.w, 0, swarm.w, swarm.h, x - (swarm.w / 2) * k, y - (swarm.h / 2) * k, swarm.w * k, swarm.h * k);
        ctx.restore();
        continue;
      }
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 46; i++) {
        const c = cells[(i * 7 + 3) % cells.length], p = toScreen(c.x, c.y);
        const jx = Math.sin(i * 12.9898) * tw * 0.3, jy = Math.cos(i * 78.233) * th * 0.3;
        const fly = Math.min(1, u / burst), e = 1 - (1 - fly) ** 2;
        const x = o.px + (p.px + jx - o.px) * e + Math.sin(now / 130 + i) * tw * 0.05;
        const y = o.py + th / 2 + (p.py + th / 2 + jy - o.py - th / 2) * e - Math.sin(Math.PI * e) * tw * (0.5 + (i % 5) * 0.12) - tw * 0.25;
        if (u < burst) {
          const r = tw * (0.035 + (i % 3) * 0.012), a = 0.55 + 0.45 * Math.sin(now / 90 + i * 1.7);
          ctx.fillStyle = `rgba(254, 240, 138, ${a})`; ctx.shadowColor = 'rgba(250, 204, 21, 0.95)'; ctx.shadowBlur = tw * 0.16;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        } else {
          const k = (u - burst) / (1 - burst), r = tw * (0.08 + 0.5 * k);
          ctx.shadowBlur = 0;
          const g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, `rgba(255, 251, 220, ${0.75 * (1 - k)})`); g.addColorStop(0.5, `rgba(251, 191, 36, ${0.4 * (1 - k)})`); g.addColorStop(1, 'rgba(251, 191, 36, 0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }

    // --- 4 bis. Étreinte des Trépassés (Nécropole) : des mains sortent de terre dans les zones éveillées, une sous
    // chaque héros pris et quelques autres au hasard, agrippent, puis retournent sous terre.
    for (const f of flashes) {
      if (!f.hands || now < f.start || now > f.until) continue;
      busy = true;
      const u = (now - f.start) / (f.until - f.start);
      const caught = new Set(heroes.filter((h) => f.hands.hits.includes(h.id)).map((h) => `${h.x},${h.y}`));
      const spots = f.cells.filter((c, i) => caught.has(`${c.x},${c.y}`) || hash(c.x, c.y, 41) < 0.55 || i % 9 === 4)
        .sort((a, b) => depth(a.x, a.y) - depth(b.x, b.y));
      for (const c of spots) {
        const { px, py } = toScreen(c.x, c.y), d = hash(c.x, c.y, 43) * 0.15;
        const v = Math.max(0, Math.min(1, (u - d) / (1 - d)));
        const held = caught.has(`${c.x},${c.y}`);
        // Sous un héros pris : deux mains, de part et d'autre de ses pieds.
        const flip = hash(c.x, c.y, 47) < 0.5 ? -1 : 1;
        if (held) {
          // La planche : une grande main sous ses pieds ; sinon deux mains dessinées, de part et d'autre.
          if (!drawHandSprite(ctx, px, py + th / 2, tw * 1.05, v, flip)) {
            drawDeadHand(ctx, px - tw * 0.2, py + th * 0.62, tw * 0.9, v, -1);
            drawDeadHand(ctx, px + tw * 0.2, py + th * 0.62, tw * 0.9, v, 1);
          }
        } else if (!drawHandSprite(ctx, px, py + th / 2, tw * 0.85, v, flip)) drawDeadHand(ctx, px, py + th * 0.6, tw * 0.8, v, flip);
      }
    }

    // --- 4 bis. Charge du Bison-Esprit (Arène du bison) ------------------------
    // (La bande rouge est peinte au sol, en 3 bis.) L'esprit galope d'une porte du toril à l'autre en traînant sa lumière (par-dessus tout).
    for (const f of flashes) {
      if (!f.bison || now < f.start || now > f.until) continue;
      busy = true;
      const u = (now - f.start) / (f.until - f.start);
      ctx.save();
      // Trajet : du dehors de la porte de départ au dehors de la porte d'arrivée, par le milieu de la bande.
      const mid = W / 2 - 0.5, far = W + 1.5;
      const along = (k) => {
        const d = -2.5 + (far + 2.5) * k;
        if (f.bison.gate === 'N') return [mid, d];
        if (f.bison.gate === 'S') return [mid, W - 1 - d];
        if (f.bison.gate === 'W') return [d, mid];
        return [W - 1 - d, mid];
      };
      const at = (k) => { const [x, y] = along(k); const p = toScreen(x, y); return [p.px, p.py + th / 2]; };
      const [hx, hy] = at(u), [ax, ay] = at(Math.min(1, u + 0.02));
      const ang = Math.atan2(ay - hy, ax - hx), bob = Math.sin(now / 55) * tw * 0.04;
      ctx.globalCompositeOperation = 'lighter';
      // Traînée de lumière.
      for (let i = 1; i <= 7; i++) {
        const [tx, ty] = at(Math.max(0, u - i * 0.025));
        ctx.beginPath(); ctx.arc(tx, ty - tw * 0.28, tw * (0.32 - i * 0.03), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(94, 234, 212, ${0.28 - i * 0.03})`; ctx.fill();
      }
      const g = ctx.createRadialGradient(hx, hy - tw * 0.3, 0, hx, hy - tw * 0.3, tw * 0.95);
      g.addColorStop(0, 'rgba(240, 255, 253, 0.85)'); g.addColorStop(0.45, 'rgba(94, 234, 212, 0.45)'); g.addColorStop(1, 'rgba(13, 148, 136, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(hx, hy - tw * 0.3, tw * 0.95, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      // L'esprit : sa planche (bison-galop, puis bison-impact au milieu de l'arène, quand il frappe), tournée dans le
      // sens de la charge ; en attendant les images, une silhouette dessinée.
      const flip = Math.cos(ang) < 0 ? -1 : 1;
      const stomp = u >= BISON_STOMP[0] && u < BISON_STOMP[1];
      const sheet = stomp ? BISON_SHEETS.impact : BISON_SHEETS.galop;
      if (sheet?.img.complete && sheet.img.naturalWidth) {
        const n = sheet.frames, i = stomp ? Math.min(n - 1, Math.floor(((u - BISON_STOMP[0]) / (BISON_STOMP[1] - BISON_STOMP[0])) * n)) : Math.floor(now / 70) % n;
        // Même échelle de pixels pour les deux planches (le bison y a la même taille) ; calées sur le corps (`ax`).
        const k = (tw * 2.4) / BISON_SHEETS.galop.w, dw = sheet.w * k, dh = sheet.h * k;
        ctx.translate(hx, hy + tw * 0.1);
        ctx.scale(flip, 1);
        ctx.drawImage(sheet.img, i * sheet.w, 0, sheet.w, sheet.h, -dw * (sheet.ax ?? 0.5), -dh, dw, dh);
      } else {
        drawBisonShape(ctx, hx, hy - tw * 0.32 + bob, tw, flip, ang, now);
      }
      ctx.restore();
    }

    // --- 4 bis b. La grande migration (Savane du grand acacia) ------------------
    // (La bande est peinte au sol, en 3 bis.) Les zébus galopent en files décalées sur les rangées de la bande, du
    // camp bleu vers le camp rouge, la poussière derrière eux. Rangées du fond d'abord : celles de devant les couvrent.
    for (const f of flashes) {
      if (!f.herd || now < f.start || now > f.until) continue;
      busy = true;
      const u = (now - f.start) / (f.until - f.start);
      const galop = HERD_SHEETS.galop, dust = HERD_SHEETS.poussiere;
      const lead = 9, span = W + 3 + lead; // la tête du troupeau part de x = −2 ; sa queue sort à x = W + 1
      const groups = [];
      for (let r = 0; r < f.herd.rows; r++) {
        for (let k = 0; k < 4; k++) groups.push({ y: f.herd.y0 + r, x: -2 + span * u - k * 2.6 - (r % 2) * 1.3, seed: r * 4 + k });
      }
      // Vue tournée : la course va vers la gauche de l'écran ; la planche (zébus tournés vers la droite) est alors
      // retournée, pour qu'ils courent toujours tête la première. Les groupes du fond de l'écran d'abord.
      const flip = toScreen(1, 0).px < toScreen(0, 0).px ? -1 : 1;
      for (const gr of groups) gr.p = toScreen(gr.x, gr.y);
      groups.sort((a, b) => a.p.py - b.p.py);
      for (const gr of groups) {
        if (gr.x < -2 || gr.x > W + 1) continue;
        const gx = gr.p.px, gy = gr.p.py + th / 2 + tw * 0.12;
        ctx.save();
        ctx.translate(gx, gy);
        ctx.scale(flip, 1);
        if (galop?.img.complete && galop.img.naturalWidth) {
          const k = (tw * 1.9) / galop.w, dw = galop.w * k, dh = galop.h * k;
          if (dust?.img.complete && dust.img.naturalWidth) {
            const dk = (tw * 2.4) / dust.w, ddw = dust.w * dk, ddh = dust.h * dk, di = (Math.floor(now / 90) + gr.seed) % dust.frames;
            ctx.globalAlpha = 0.75;
            ctx.drawImage(dust.img, di * dust.w, 0, dust.w, dust.h, -ddw * 0.85, -ddh * 0.9, ddw, ddh);
            ctx.globalAlpha = 1;
          }
          const i = (Math.floor(now / 70) + gr.seed * 3) % galop.frames;
          ctx.drawImage(galop.img, i * galop.w, 0, galop.w, galop.h, -dw * (galop.ax ?? 0.5), -dh, dw, dh);
        } else {
          ctx.fillStyle = 'rgba(90, 50, 30, 0.9)';
          ctx.beginPath(); ctx.ellipse(0, -tw * 0.25, tw * 0.45, tw * 0.22, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }

    // --- 4 ter. L'augure (Sanctuaire des augures) ------------------------------
    // Il plane au-dessus du glyphe peint de son cran ; poussé par un pylône, il glisse jusqu'au suivant en criant.
    if (augure) {
      busy = true;
      const mv = augureMove.current;
      if (mv.pos !== augure.pos) { if (mv.pos != null) { mv.from = mv.pos; mv.at = now; } mv.pos = augure.pos; }
      const u = Math.min(1, (now - mv.at) / AUGURE_GLIDE_MS), ease = u * u * (3 - 2 * u);
      const frac = (k) => Math.sign(k) * AUGURE_GLYPHS[Math.min(3, Math.abs(k))];
      const f = frac(mv.from) + (frac(augure.pos) - frac(mv.from)) * ease;
      // Le long de la diagonale d'un camp à l'autre (x + y constant), en coordonnées de case (centre de case).
      const n = map.width, cx = (n + n * f) / 2 - 0.5, cy = (n - n * f) / 2 - 0.5;
      const p = toScreen(cx, cy);
      const bob = Math.sin(now / 420) * tw * 0.08;
      const gx = p.px, gy = p.py + th / 2, hy = gy - tw * 1.35 + bob;
      ctx.save();
      // Ombre au sol et halo vert.
      ctx.fillStyle = 'rgba(40, 24, 8, 0.28)';
      ctx.beginPath(); ctx.ellipse(gx, gy, tw * 0.42, th * 0.32, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(gx, hy, 0, gx, hy, tw * 0.9);
      g.addColorStop(0, 'rgba(222, 255, 150, 0.35)'); g.addColorStop(1, 'rgba(160, 230, 60, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(gx, hy, tw * 0.9, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      const crying = u < 1;
      const sheet = (crying && AUGURE_SHEETS.cri) || AUGURE_SHEETS.vol;
      if (sheet?.img.complete && sheet.img.naturalWidth) {
        const nf = sheet.frames, i = crying && sheet === AUGURE_SHEETS.cri ? Math.min(nf - 1, Math.floor(u * nf)) : Math.floor(now / 90) % nf;
        // Même échelle pour les deux planches (l'oiseau y a la même taille) ; il regarde vers le camp où il glisse.
        const k = (tw * 1.5) / AUGURE_SHEETS.vol.w, dw = sheet.w * k, dh = sheet.h * k;
        const flip = crying && augure.pos > mv.from ? -1 : 1;
        ctx.translate(gx, hy);
        ctx.scale(flip, 1);
        ctx.drawImage(sheet.img, i * sheet.w, 0, sheet.w, sheet.h, -dw / 2, -dh / 2, dw, dh);
      }
      ctx.restore();
    }

    // --- 5. Textes flottants (dégâts, soins) -------------------------------
    // Les orbes perdues passent en dernier : un gain d'XP d'un voisin ne doit pas les recouvrir.
    for (const f of [...floaters.filter((g) => !g.orb), ...floaters.filter((g) => g.orb)]) {
      if (f.xp || f.orb) {
        const icon = iconImage(f.orb ? 'ui/orbe' : 'stats/xp', onSpriteReady);
        if (drawXpGain(ctx, f, now, toScreen(f.x, f.y), tw, icon, f.gain ? MEDAL_ORB_GAIN : f.orb ? MEDAL_ORB_LOSS : MEDAL_XP)) busy = true;
        continue;
      }
      const t = (now - f.start) / FLOAT_MS;
      if (t >= 1 || t < 0) continue;
      busy = true;
      const { px, py } = toScreen(f.x, f.y);
      const y = py + th / 2 - tw * 0.75 - t * tw * 0.6;
      ctx.save();
      ctx.globalAlpha = 1 - t * t;
      const size = Math.round(tw * (f.big ? 0.36 : 0.28) * (t < 0.12 ? 0.6 + t * 3.3 : 1));
      ctx.font = `900 ${size}px system-ui, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,0.75)';
      ctx.strokeText(f.text, px, y);
      ctx.fillStyle = f.color; ctx.fillText(f.text, px, y);
      ctx.restore();
    }

    // Les héros respirent au repos : la boucle tourne tant qu'il y en a un sur le plateau.
    // Une arène vivante (tuiles animées, particules) redessine aussi en continu.
    return busy || !!ambient || shown.length > 0 || floaters.some((f) => now - f.start < 0);
  };

  // Dessin à chaque rendu ; la boucle s'arrête quand plus rien ne bouge (plateau vide).
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useEffect(() => {
    let raf = 0;
    const tick = () => { if (drawRef.current(performance.now())) raf = requestAnimationFrame(tick); };
    tick();
    return () => cancelAnimationFrame(raf);
  });

  /** Case au sol sous un point de l'écran (ou null hors du plateau). */
  const groundAt = (mx, my) => {
    const u = (mx - originX) / (tw / 2), v = (my - originY) / (th / 2);
    const x = Math.floor((v + u) / 2), y = Math.floor((v - u) / 2);
    return x >= 0 && y >= 0 && x < W && y < H ? fromView(x, y) : null;
  };

  /**
   * Le héros dont l'image est sous le point, du premier plan vers l'arrière (les pions dépassent de leur case). Quand
   * deux images se chevauchent, une cible de l'action en cours (attaque, compétence, soin) passe devant : sinon un
   * clic sur l'ennemi pouvait tomber sur le héros actif placé devant lui.
   */
  const heroAtPoint = (mx, my) => {
    const living = heroes.filter((h) => h.alive && h.placed).sort((a, b) => depth(b.x, b.y) - depth(a.x, a.y));
    const under = living.filter((h) => {
      const { px, py } = toScreen(h.x, h.y);
      if (heroSprite(h, 'se', onSpriteReady)) {
        const feet = py + th / 2;
        const { scale } = heroSize(h);
        return Math.abs(mx - px) < tw * 0.28 * scale && my < feet + th * 0.15 && my > feet - tw * SPRITE_HEIGHT * scale;
      }
      const cy = py + th / 2 - tw * 0.3;
      return Math.hypot(mx - px, my - cy) < tw * 0.27;
    });
    const aimed = (h) => highlights.targets?.has?.(h.id) || highlights.heal?.has?.(h.id);
    return under.find(aimed) ?? under[0] ?? null;
  };

  /**
   * Case visée par la souris : le sol d'abord. Le corps d'un héros déborde sur la case derrière lui ;
   * si cette case est jouable (déplacement, case à viser, placement), c'est elle qui est visée — le héros
   * devient une silhouette pour la laisser voir. Sinon (attaque, soin…), le corps du héros le désigne.
   */
  const pick = (clientX, clientY) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const mx = clientX - rect.left, my = clientY - rect.top;
    const ground = groundAt(mx, my);
    const hero = heroAtPoint(mx, my);
    if (!hero) return ground;
    if (ground && !(ground.x === hero.x && ground.y === hero.y)) {
      const k = `${ground.x},${ground.y}`;
      const { move, cellTargets = [], zone = [], range = [] } = highlights;
      const at = (list) => list.some((c) => c.x === ground.x && c.y === ground.y);
      // Case jouable : déplacement, case visable, placement ; et, quand on vise une case (zone, piège…),
      // toute case de la portée, même hors de vue (la zone s'affiche et le refus est expliqué au clic).
      const playable = move?.has(k) || at(cellTargets) || at(zone) || (cellTargets.length > 0 && at(range));
      if (playable) return ground;
    }
    return { x: hero.x, y: hero.y };
  };

  const onPointerDown = (e) => { drag.current = { x: e.clientX, y: e.clientY, pan, moved: false }; };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (d && (e.buttons & 1)) {
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (d.moved || Math.hypot(dx, dy) > 6) {
        d.moved = true;
        setPan({ x: d.pan.x + dx, y: d.pan.y + dy });
        return;
      }
    }
    // On ne prévient le parent que quand la case survolée change (évite un rendu par pixel).
    const c = pick(e.clientX, e.clientY);
    if (c?.x !== hover?.x || c?.y !== hover?.y) onHover?.(c);
  };
  const onPointerUp = (e) => {
    const d = drag.current;
    drag.current = null;
    if (d?.moved) return;
    const c = pick(e.clientX, e.clientY);
    if (c) onCellClick?.(c);
  };

  return (
    <div ref={wrapRef} className="iso-board"
      onWheel={(e) => onZoom?.(clampZoom(zoom * (e.deltaY < 0 ? 1.1 : 0.9)))}>
      <canvas
        ref={canvasRef}
        style={!hover ? undefined
          : orbField?.pickable?.some((o) => o.x === hover.x && o.y === hover.y)
            ? { cursor: ((k) => (k === 'plant' ? PLANT_CURSOR : k === 'banner' ? BANNER_TAKE_CURSOR : PICK_CURSOR))(orbField.pickable.find((o) => o.x === hover.x && o.y === hover.y)?.kind) }
            : portalPicks.some((p) => p.x === hover.x && p.y === hover.y) ? { cursor: PORTAL_CURSOR }
              : augure?.ready?.includes(`${hover.x},${hover.y}`) || dunesReady.includes(`${hover.x},${hover.y}`) || cratesReady.includes(`${hover.x},${hover.y}`) ? { cursor: 'pointer' } : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={() => { drag.current = null; onHover?.(null); }}
      />
    </div>
  );
}

/**
 * Obstacle dessiné à la main, tant que son image manque : `look` vient du thème de l'arène (src/ui/arenaThemes.js).
 * shape 'tree' : tronc et feuillage [tronc, clair, sombre] ; 'mound' : dôme ; sinon un bloc [dessus, gauche, droite]
 * haut de `height` demi-cases, resserré de `inset` (piliers, statues).
 */
/** Sprits : durée de leur apparition, et du gonflement qui annonce l'explosion (ms). */
const SPRIT_POP_MS = 240, SPRIT_SWELL_MS = 200;
const SPRIT_COLORS = {
  feu: { deep: '#9a3412', body: '#f97316', core: '#fde68a', glow: '249, 115, 22' },
  air: { deep: '#0f766e', body: '#5eead4', core: '#ecfeff', glow: '94, 234, 212' },
};

/** Calque hors écran où sont tracés les traits des Kosmo avant d'y découper les héros. */
let linkLayer = null;


/**
 * Un Sprit posé sur sa case (`cy` : centre de la case à l'écran) : son image (src/assets/fx/sprits/) ou, à défaut,
 * une petite flamme vivante aux yeux sombres, qui flotte au-dessus de son ombre. `glow` (0 → 1) : il va exploser.
 */
function drawSprit(ctx, kind, px, cy, tw, now, { scale = 1, glow = 0, img = null } = {}) {
  const pal = SPRIT_COLORS[kind] ?? SPRIT_COLORS.feu;
  const bob = Math.sin(now / 260 + px * 0.05) * tw * 0.035;
  const r = tw * 0.13 * scale;
  if (r <= 0) return;
  ctx.save();
  // Ombre au sol, et halo coloré.
  ctx.beginPath(); ctx.ellipse(px, cy, r * 1.3, r * 0.55, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)'; ctx.fill();
  const by = cy - tw * 0.2 + bob;
  const halo = ctx.createRadialGradient(px, by - r, 0, px, by - r, r * (3 + glow * 2));
  halo.addColorStop(0, `rgba(${pal.glow}, ${0.55 + glow * 0.4})`); halo.addColorStop(1, `rgba(${pal.glow}, 0)`);
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(px, by - r, r * (3 + glow * 2), 0, Math.PI * 2); ctx.fill();
  if (img) {
    const h = tw * 0.62 * scale, w = (h * img.naturalWidth) / img.naturalHeight;
    ctx.drawImage(img, px - w / 2, by + r - h, w, h);
  } else {
    // Corps : une goutte de flamme dont la pointe ondule.
    const sway = Math.sin(now / 180 + px) * r * 0.35;
    const flame = (k) => {
      ctx.beginPath();
      ctx.moveTo(px - r * k, by);
      ctx.bezierCurveTo(px - r * k, by - r * 1.3 * k, px + sway - r * 0.25 * k, by - r * 1.7 * k, px + sway, by - r * 2.5 * k);
      ctx.bezierCurveTo(px + sway + r * 0.25 * k, by - r * 1.7 * k, px + r * k, by - r * 1.3 * k, px + r * k, by);
      ctx.arc(px, by, r * k, 0, Math.PI);
      ctx.closePath();
    };
    const body = ctx.createLinearGradient(0, by + r, 0, by - r * 2.5);
    body.addColorStop(0, pal.deep); body.addColorStop(0.55, pal.body); body.addColorStop(1, pal.core);
    flame(1); ctx.fillStyle = body; ctx.fill();
    flame(0.55); ctx.fillStyle = pal.core; ctx.globalAlpha *= 0.55 + glow * 0.45; ctx.fill();
    ctx.globalAlpha = 1;
    // Yeux.
    ctx.fillStyle = 'rgba(20, 10, 20, 0.85)';
    for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(px + sx * r * 0.38, by - r * 0.35, r * 0.13, r * 0.22, 0, 0, Math.PI * 2); ctx.fill(); }
  }
  // Juste avant l'explosion : un éclat blanc.
  if (glow) {
    ctx.globalAlpha = glow * 0.8; ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(px, by - r * 0.8, r * (0.6 + glow), 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawObstacle(ctx, look, px, py, tw, th, diamond, faces) {
  // Décor peint sur le plateau (fosse de l'Ossuaire) : il bloque en jeu, mais il n'y a rien à dessiner.
  if (look?.shape === 'none') return;
  const [c0, c1, c2] = look?.colors ?? ['#a3a8b3', '#6d717c', '#4f535c'];
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(px, py + th * 0.55, tw * 0.34, th * 0.32, 0, 0, Math.PI * 2); ctx.fill();
  if (look?.shape === 'tree') {
    ctx.fillStyle = c0;
    ctx.fillRect(px - tw * 0.05, py - th * 0.5, tw * 0.1, th * 1.05);
    for (const [dx, dy, r] of [[0, -1.35, 0.3], [-0.16, -1.0, 0.24], [0.17, -1.05, 0.24], [0, -0.85, 0.22]]) {
      const cx = px + dx * tw, cy = py + dy * th;
      const g = ctx.createRadialGradient(cx - r * tw * 0.3, cy - r * tw * 0.3, 2, cx, cy, r * tw);
      g.addColorStop(0, c1); g.addColorStop(1, c2);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, r * tw, 0, Math.PI * 2); ctx.fill();
    }
    return;
  }
  if (look?.shape === 'mound') {
    const hgt = th * (look.height ?? 1.2), cy = py + th * 0.55;
    const g = ctx.createLinearGradient(px - tw * 0.4, cy - hgt, px + tw * 0.4, cy);
    g.addColorStop(0, c0); g.addColorStop(0.6, c1); g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(px - tw * 0.42, cy);
    ctx.bezierCurveTo(px - tw * 0.4, cy - hgt * 1.25, px + tw * 0.4, cy - hgt * 1.25, px + tw * 0.42, cy);
    ctx.ellipse(px, cy, tw * 0.42, th * 0.3, 0, 0, Math.PI); ctx.fill();
    return;
  }
  // Bloc resserré autour du centre de la case (les aides `faces` / `diamond` dessinent une case entière).
  const k = 1 - (look?.inset ?? 0) * 2, lift = (th * (look?.height ?? 1.8)) / k;
  ctx.save();
  ctx.translate(px, py + th / 2); ctx.scale(k, k); ctx.translate(-px, -(py + th / 2));
  faces(px, py, lift, 0, c1, c2);
  diamond(px, py, lift);
  ctx.fillStyle = c0; ctx.fill();
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
}

/**
 * Tuile animée, centrée en (cx, cy) sur une case de largeur `tw`. `u` : avancement de 0 à 1, ou null au repos.
 * Avec sa bande d'images (`sprite`), on montre l'image du moment (la première au repos) ; sinon l'animation est
 * dessinée à la main selon `anim.fallback` : 'glint' (éclat), 'bubble' (bulle qui crève), 'crack' (fissure),
 * 'flame' (flammes), 'ripple' (onde).
 */
function drawTileAnim(ctx, anim, u, sprite, cx, cy, tw, seed) {
  if (sprite) {
    if (u == null && anim.idle === false) return; // rien à montrer au repos (tourbillon, bouffée de vapeur)
    const index = u == null ? 0 : Math.min(sprite.frames - 1, Math.floor(u * sprite.frames));
    const k = (tw * (anim.width ?? 0.9)) / (2 * sprite.rx);
    ctx.drawImage(sprite.img, index * sprite.w, 0, sprite.w, sprite.h, cx - sprite.ax * k, cy - sprite.ay * k, sprite.w * k, sprite.h * k);
    return;
  }
  const ox = (seed - 0.5) * tw * 0.3, x = cx + ox, y = cy;
  ctx.save();
  switch (anim.fallback) {
    case 'crack': {
      // Flaque de glace, toujours là ; la fissure la traverse puis s'efface.
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.beginPath(); ctx.ellipse(x, y, tw * 0.26, tw * 0.12, 0, 0, Math.PI * 2); ctx.fill();
      if (u == null) break;
      const grow = Math.min(1, u * 2.2);
      ctx.globalAlpha = u > 0.7 ? (1 - u) / 0.3 : 1;
      ctx.strokeStyle = '#3f6f8f'; ctx.lineWidth = Math.max(1, tw * 0.018);
      ctx.beginPath();
      for (const [dx, dy] of [[-0.22, -0.03], [0.2, 0.05], [0.05, -0.09], [-0.08, 0.1]]) {
        ctx.moveTo(x, y); ctx.lineTo(x + dx * tw * grow * 0.5, y + dy * tw * grow * 0.3); ctx.lineTo(x + dx * tw * grow, y + dy * tw * grow * 0.8);
      }
      ctx.stroke();
      break;
    }
    case 'bubble': {
      if (u == null) break;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)'; ctx.lineWidth = Math.max(1, tw * 0.015);
      if (u < 0.7) {
        const r = tw * 0.02 + tw * 0.06 * (u / 0.7);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.beginPath(); ctx.arc(x, y - r * 0.6, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else {
        const v = (u - 0.7) / 0.3;
        ctx.globalAlpha = 1 - v;
        ctx.beginPath(); ctx.ellipse(x, y, tw * (0.08 + 0.14 * v), tw * (0.04 + 0.07 * v), 0, 0, Math.PI * 2); ctx.stroke();
      }
      break;
    }
    case 'ripple': {
      if (u == null) break;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)'; ctx.lineWidth = Math.max(1, tw * 0.014);
      for (const d of [0, 0.5]) {
        const v = (u + d) % 1;
        ctx.globalAlpha = 0.8 * (1 - v);
        ctx.beginPath(); ctx.ellipse(x, y, tw * (0.05 + 0.25 * v), tw * (0.025 + 0.125 * v), 0, 0, Math.PI * 2); ctx.stroke();
      }
      break;
    }
    case 'souls': {
      // Fosse à crâne (Ossuaire) : une lueur qui respire au fond, et des feux follets qui montent en ondulant puis
      // s'éteignent. Dessiné en lumière additive, sans contour : rien ne reste posé sur la fosse.
      if (u == null) break;
      ctx.globalCompositeOperation = 'lighter';
      const breathe = 0.5 + 0.5 * Math.sin(u * Math.PI * 4);
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, tw * 0.3);
      glow.addColorStop(0, `rgba(127, 247, 230, ${0.22 + 0.16 * breathe})`); glow.addColorStop(1, 'rgba(127, 247, 230, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.ellipse(cx, cy, tw * 0.3, tw * 0.17, 0, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 5; i++) {
        const p = (u * 2 + i / 5 + seed) % 1, fade = Math.sin(p * Math.PI);
        const wx = cx + Math.sin(p * Math.PI * 3 + i * 1.7) * tw * 0.07 + (i - 2) * tw * 0.035, wy = cy - p * tw * 0.85;
        const r = tw * (0.045 - 0.025 * p);
        const g = ctx.createRadialGradient(wx, wy, 0, wx, wy, r * 2.2);
        g.addColorStop(0, `rgba(201, 255, 244, ${0.9 * fade})`); g.addColorStop(0.4, `rgba(127, 247, 230, ${0.55 * fade})`); g.addColorStop(1, 'rgba(31, 111, 102, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.ellipse(wx, wy, r * 1.6, r * 2.4, 0, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case 'flame': {
      if (u == null) break;
      for (let i = 0; i < 3; i++) {
        const w = Math.sin((u + i / 3) * Math.PI * 2), hgt = tw * (0.26 + 0.07 * w) * (1 - i * 0.22), fx = cx + (i - 1) * tw * 0.09 * (1 + w * 0.2);
        ctx.fillStyle = ['#ff7a2a', '#ffb24a', '#ffe08a'][i];
        ctx.beginPath(); ctx.moveTo(fx - tw * 0.07, cy); ctx.quadraticCurveTo(fx + w * tw * 0.04, cy - hgt * 0.6, fx, cy - hgt);
        ctx.quadraticCurveTo(fx - w * tw * 0.04, cy - hgt * 0.5, fx + tw * 0.07, cy); ctx.closePath(); ctx.fill();
      }
      break;
    }
    default: { // 'glint' : éclat à quatre branches qui s'allume et s'éteint
      if (u == null) break;
      const a = Math.sin(u * Math.PI), r = tw * 0.1 * a, gy = y - tw * 0.04;
      ctx.globalAlpha = a;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(x, gy - r); ctx.quadraticCurveTo(x, gy, x + r, gy); ctx.quadraticCurveTo(x, gy, x, gy + r);
      ctx.quadraticCurveTo(x, gy, x - r, gy); ctx.quadraticCurveTo(x, gy, x, gy - r); ctx.fill();
    }
  }
  ctx.restore();
}

/** Nappe d'ambiance (brouillard givrant, vapeur…) : quelques volutes floues qui dérivent sur une zone du plateau. */
function drawMist(ctx, mist, at, now, { px, py }, tw) {
  const R = mist.radius * tw;
  ctx.save();
  for (let i = 0; i < 6; i++) {
    const a = hash(i, at.cycle, 21) * Math.PI * 2, d = hash(i, at.cycle, 22) * R * 0.6;
    const x = px + Math.cos(a) * d + Math.sin(now / 1700 + i) * tw * 0.25, y = py + Math.sin(a) * d * 0.5 + Math.cos(now / 2100 + i * 2) * tw * 0.1;
    const r = R * (0.45 + hash(i, at.cycle, 23) * 0.35);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${mist.color}, ${0.34 * at.alpha})`); g.addColorStop(1, `rgba(${mist.color}, 0)`);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

/**
 * Particules d'ambiance sur tout l'écran. Leur position ne dépend que de l'heure : rien à mémoriser.
 * move 'fall' (neige, pétales), 'rise' (braises, vapeur), 'drift' (sable porté par le vent), 'float' (lucioles, poussières).
 */
function drawAmbient(ctx, amb, now, w, h) {
  const t = now / 1000;
  ctx.save();
  for (let i = 0; i < amb.count; i++) {
    const a = hash(i, 1, 31), b = hash(i, 2, 31), c = hash(i, 3, 31);
    const v = amb.speed * (0.6 + c * 0.8), r = amb.size * (0.6 + c * 0.9);
    const wrap = (n) => ((n % 1) + 1) % 1;
    let x, y, alpha = 0.55 + c * 0.4;
    if (amb.move === 'fall') { x = wrap(a + Math.sin(t * (0.4 + c) + i) * 0.015 + t * 0.008) * w; y = wrap(b + t * v * 0.09) * h; }
    else if (amb.move === 'rise') { x = wrap(a + Math.sin(t * (0.5 + c) + i) * 0.012) * w; y = wrap(b - t * v * 0.08) * h; alpha *= 0.5 + 0.5 * Math.sin(t * 2 + i); }
    else if (amb.move === 'drift') { x = wrap(a + t * v * 0.06) * w; y = wrap(b + Math.sin(t * 0.6 + i) * 0.02) * h; }
    else { x = (a + Math.sin(t * (0.2 + c * 0.3) * amb.speed * 2 + i) * 0.03) * w; y = (b + Math.cos(t * (0.15 + a * 0.3) * amb.speed * 2 + i * 2) * 0.04) * h; alpha *= 0.5 + 0.5 * Math.sin(t * (0.8 + c) + i * 3); }
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = amb.colors[i % amb.colors.length];
    ctx.beginPath();
    if (amb.shape === 'streak') ctx.ellipse(x, y, r * 5, r * 0.6, 0.08, 0, Math.PI * 2);
    else if (amb.shape === 'petal') ctx.ellipse(x, y, r * 1.5, r * 0.7, t * (0.6 + c) + i, 0, Math.PI * 2);
    else ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Taille de base d'un personnage dessiné, en largeurs de case (multipliée par l'échelle de faction / de héros,
 * voir heroSize dans sprites.js). La largeur est un plafond absolu (indépendant de l'échelle) : aucun héros
 * ne déborde de plus d'un quart de case de chaque côté, même s'il est très large.
 */
const SPRITE_HEIGHT = 1.2;
const SPRITE_WIDTH = 1.25;

/** Décalage de la respiration propre à chaque héros (ils ne respirent pas tous en même temps). */
const breathPhase = (id) => [...String(id)].reduce((n, c) => n + c.charCodeAt(0), 0) * 1.7;

/** Sursaut du héros qui vient d'être activé, puis onde dorée qui s'élargit autour de son socle. */
const ACTIVATE_HOP_MS = 260, ACTIVATE_RING_MS = 480;
/** Cases parcourues pendant un cycle complet de marche ou de course (les cinq images). */
const GAIT_CELLS = 2;

/**
 * Gain d'XP annoncé sur le héros : un anneau doré part de ses pieds, des éclats montent, et un médaillon
 * « logo XP +N » surgit au-dessus de sa tête, s'y tient un instant puis s'élève en s'effaçant.
 * Renvoie true tant que l'animation est en cours.
 */
/**
 * Médaillons au-dessus d'un héros : XP gagnée (doré, les éclats montent, il s'élève) ou orbe perdue (Fardeau maudit :
 * rouge, il tremble, se brise en éclats violets qui retombent, puis s'enfonce).
 */
const MEDAL_XP = { ring: '#ffd54a', sparks: ['#fff6c8', '#ffd54a'], border: '#ffd54a', bg: 'rgba(21, 13, 8, 0.82)', rise: 1, lift: 1.2 };
const MEDAL_ORB_GAIN = { ring: '#c4a1ff', sparks: ['#efe5ff', '#c4a1ff'], border: '#c4a1ff', bg: 'rgba(24, 12, 40, 0.84)', rise: 1, lift: 1.2 };
const MEDAL_ORB_LOSS = { ring: '#ff4d4d', sparks: ['#c4a1ff', '#ff6b6b'], border: '#ff4d4d', bg: 'rgba(40, 8, 12, 0.86)', rise: -1, shake: true, lift: 1.55 };

function drawXpGain(ctx, f, now, { px, py }, tw, icon, style = MEDAL_XP) {
  const t = (now - f.start) / XP_FLOAT_MS;
  if (t < 0 || t >= 1) return false;
  const th = tw / 2, feet = py + th / 2;
  ctx.save();
  // Anneau doré au sol.
  if (t < 0.45) {
    const u = t / 0.45;
    ctx.globalAlpha = 0.9 * (1 - u);
    ctx.strokeStyle = style.ring; ctx.lineWidth = Math.max(2, tw * 0.07 * (1 - u));
    ctx.beginPath(); ctx.ellipse(px, feet, tw * (0.25 + 0.5 * u), tw * (0.125 + 0.25 * u), 0, 0, Math.PI * 2); ctx.stroke();
  }
  // Éclats : ils montent le long du héros (XP), ou jaillissent du médaillon brisé et retombent (orbe perdue).
  for (let i = 0; i < 7; i++) {
    const u = style.rise > 0 ? t * 1.6 - i * 0.07 : (t - 0.22) * 1.8 - i * 0.03;
    if (u <= 0 || u >= 1) continue;
    const x = style.rise > 0 ? px + Math.sin(i * 2.4) * tw * 0.34 : px + Math.cos(i * 0.9 + 0.4) * tw * 0.45 * Math.min(1, u * 2.5);
    const y = style.rise > 0 ? feet - u * tw * (0.8 + (i % 3) * 0.18) : feet - tw * style.lift + (u * u * 1.1 - Math.sin(u * Math.PI) * 0.35) * tw;
    const r = tw * 0.045 * (1 - u * 0.5);
    ctx.globalAlpha = 1 - u;
    ctx.fillStyle = style.sparks[i % 2];
    ctx.beginPath(); ctx.moveTo(x, y - r * 1.6); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r * 1.6); ctx.lineTo(x - r, y); ctx.closePath(); ctx.fill();
  }
  // Médaillon : il surgit (rebond), tient, puis s'élève et s'efface.
  const pop = t < 0.1 ? (t / 0.1) * 1.3 : t < 0.18 ? 1.3 - ((t - 0.1) / 0.08) * 0.3 : 1;
  const out = t > 0.7 ? (t - 0.7) / 0.3 : 0;
  const size = tw * 0.4 * pop, y = feet - tw * style.lift - style.rise * out * tw * 0.35;
  // Orbe perdue : le médaillon tremble un instant quand il se brise.
  const jolt = style.shake && t > 0.16 && t < 0.32 ? Math.sin(now / 18) * size * 0.08 : 0;
  ctx.globalAlpha = 1 - out * out;
  ctx.font = `900 ${Math.round(size)}px system-ui, sans-serif`;
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  const iw = icon ? size * 1.15 : 0, gap = icon ? size * 0.12 : 0, w = iw + gap + ctx.measureText(f.text).width;
  const pad = size * 0.3, x0 = px - w / 2;
  ctx.translate(jolt, 0);
  ctx.fillStyle = style.bg; ctx.strokeStyle = style.border; ctx.lineWidth = Math.max(1.5, size * 0.07);
  ctx.beginPath(); ctx.roundRect(x0 - pad, y - size * 0.72, w + pad * 2, size * 1.44, size * 0.72); ctx.fill(); ctx.stroke();
  if (icon) ctx.drawImage(icon, x0, y - iw / 2, iw, iw);
  ctx.lineWidth = Math.max(2, size * 0.14); ctx.strokeStyle = 'rgba(0,0,0,0.8)';
  ctx.strokeText(f.text, x0 + iw + gap, y);
  ctx.fillStyle = f.color; ctx.fillText(f.text, x0 + iw + gap, y);
  ctx.restore();
  return true;
}

/**
 * Barre de PV d'un obstacle destructible (dune de Séí, totem de Kaliana : 1 PV), cerclée à la couleur de son camp :
 * l'adversaire voit qu'il peut l'abattre.
 */
/** `turns` : tours de jeu restants (stalagmites d'Ymir), en petit chiffre à droite de la barre. */
function drawObstacleHp(ctx, x, y, tw, team, turns) {
  const w = tw * 0.34, h = Math.max(4, tw * 0.05);
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.8)'; ctx.fillRect(x - w / 2 - 1, y - 1, w + 2, h + 2);
  ctx.fillStyle = '#4ade80'; ctx.fillRect(x - w / 2, y, w, h);
  if (TEAM_RGB[team]) { ctx.lineWidth = 1.5; ctx.strokeStyle = `rgb(${TEAM_RGB[team]})`; ctx.strokeRect(x - w / 2 - 1.5, y - 1.5, w + 3, h + 3); }
  // « 1 PV » à gauche de la barre : un petit cœur.
  const r = h * 0.9, hx = x - w / 2 - r * 1.6, hy = y + h / 2;
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.moveTo(hx, hy + r * 0.9);
  ctx.bezierCurveTo(hx - r * 1.4, hy - r * 0.2, hx - r * 0.6, hy - r * 1.3, hx, hy - r * 0.4);
  ctx.bezierCurveTo(hx + r * 0.6, hy - r * 1.3, hx + r * 1.4, hy - r * 0.2, hx, hy + r * 0.9);
  ctx.fill();
  if (turns > 0) {
    // Un sablier minuscule et le nombre de tours, clairs, cernés de noir.
    const fs = Math.max(8, Math.round(h * 2.1)), tx = x + w / 2 + h * 0.9, ty = y + h / 2, g = h * 0.75;
    ctx.fillStyle = '#bfe6ff'; ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.lineWidth = 1; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(tx, ty - g); ctx.lineTo(tx + g * 1.3, ty - g); ctx.lineTo(tx, ty + g); ctx.lineTo(tx + g * 1.3, ty + g); ctx.closePath(); ctx.stroke(); ctx.fill();
    ctx.font = `800 ${fs}px system-ui, sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 2.5; ctx.strokeText(String(turns), tx + g * 1.9, ty + 0.5);
    ctx.fillStyle = '#fff'; ctx.fillText(String(turns), tx + g * 1.9, ty + 0.5);
  }
  ctx.restore();
}

/** Couleurs des totems de Kaliana : [bois, pierre du sommet, lueur]. */
const TOTEM_COLORS = { feu: ['#6b3a1f', '#ff7a1a', '255,140,40'], eau: ['#4a3a2a', '#3aa8ff', '80,170,255'], foudre: ['#4a3d2a', '#ffe14a', '255,230,90'], terre: ['#5a4126', '#7fbf4a', '140,200,90'] };

/**
 * Esprit d'un totem, animé au-dessus de son sommet (x, y) : un halo qui respire et des particules de son élément.
 * feu : braises qui montent ; eau : gouttes qui tournent ; foudre : éclairs brefs ; terre : feuilles qui flottent.
 */
function drawTotemSpirit(ctx, type, x, y, tw, now, seed) {
  const [, color, glow] = TOTEM_COLORS[type] ?? TOTEM_COLORS.terre;
  const t = now / 1000 + seed;
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.4);
  const r = tw * (0.28 + 0.06 * pulse);
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${glow},${0.35 + 0.25 * pulse})`); g.addColorStop(1, `rgba(${glow},0)`);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = color;
  for (let i = 0; i < 5; i++) {
    const u = (t * 0.45 + i / 5) % 1, a = Math.sin(u * Math.PI);
    ctx.globalAlpha = a;
    if (type === 'feu') {
      // Braises : montent en ondulant.
      const bx = x + Math.sin(t * 3 + i * 2.1) * tw * 0.08, by = y - u * tw * 0.45;
      ctx.beginPath(); ctx.arc(bx, by, tw * 0.018 * (1.2 - u), 0, Math.PI * 2); ctx.fill();
    } else if (type === 'eau') {
      // Gouttes : tournent autour du sommet.
      const ang = t * 1.6 + (i / 5) * Math.PI * 2;
      ctx.globalAlpha = 0.8;
      ctx.beginPath(); ctx.ellipse(x + Math.cos(ang) * tw * 0.17, y + Math.sin(ang) * tw * 0.07 - tw * 0.04, tw * 0.016, tw * 0.022, 0, 0, Math.PI * 2); ctx.fill();
    } else if (type === 'foudre') {
      // Éclairs brefs : un zigzag qui clignote, à un endroit qui change.
      if (Math.sin(t * 9 + i * 7.3) < 0.6) continue;
      const ang = i * 1.3 + Math.floor(t * 3) * 0.9, len = tw * 0.16;
      ctx.globalAlpha = 0.9; ctx.strokeStyle = color; ctx.lineWidth = Math.max(1, tw * 0.012);
      ctx.beginPath(); ctx.moveTo(x, y);
      for (let k = 1; k <= 3; k++) ctx.lineTo(x + Math.cos(ang) * len * (k / 3) + (k % 2 ? 1 : -1) * tw * 0.02, y + Math.sin(ang) * len * (k / 3) * 0.6);
      ctx.stroke();
    } else {
      // Feuilles : flottent et descendent doucement en tournant.
      const lx = x + Math.sin(t * 1.3 + i * 1.7) * tw * 0.16, ly = y - tw * 0.1 + u * tw * 0.3;
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(t * 2 + i);
      ctx.beginPath(); ctx.ellipse(0, 0, tw * 0.025, tw * 0.012, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}

/** Totem dessiné (sans image) : poteau de bois sculpté, pierre colorée et lueur à son sommet. */
function drawTotem(ctx, type, x, baseY, tw) {
  const [wood, stone, glow] = TOTEM_COLORS[type] ?? TOTEM_COLORS.terre;
  const w = tw * 0.16, h = tw * 0.95, top = baseY - h;
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(x, baseY, tw * 0.2, tw * 0.07, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = wood; ctx.fillRect(x - w / 2, top, w, h);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  for (let i = 1; i < 4; i++) ctx.fillRect(x - w / 2, top + (h * i) / 4, w, tw * 0.025);
  const g = ctx.createRadialGradient(x, top, 0, x, top, tw * 0.3);
  g.addColorStop(0, `rgba(${glow},0.75)`); g.addColorStop(1, `rgba(${glow},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, top, tw * 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = stone;
  ctx.beginPath(); ctx.moveTo(x, top - tw * 0.14); ctx.lineTo(x + tw * 0.1, top); ctx.lineTo(x, top + tw * 0.08); ctx.lineTo(x - tw * 0.1, top); ctx.closePath(); ctx.fill();
}

/** Marque « porteur de bannière » : icône `ui/banniere` si elle existe, sinon un fanion à deux pointes cerclé d'or. */
function drawBannerMark(ctx, x, y, s, team, img) {
  if (img) { const h = (s * img.naturalHeight) / img.naturalWidth; ctx.drawImage(img, x - s / 2, y - h / 2, s, h); return; }
  const w = s * 0.72, h = s * 1.15, top = y - h / 2;
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x - w / 2, top); ctx.lineTo(x + w / 2, top); ctx.lineTo(x + w / 2, top + h);
  ctx.lineTo(x, top + h * 0.74); ctx.lineTo(x - w / 2, top + h); ctx.closePath();
  ctx.lineWidth = Math.max(2.5, s * 0.3); ctx.strokeStyle = 'rgba(20, 12, 6, 0.9)'; ctx.stroke();
  ctx.fillStyle = `rgb(${TEAM_RGB[team]})`; ctx.fill();
  ctx.lineWidth = Math.max(1, s * 0.1); ctx.strokeStyle = '#ffd54a'; ctx.stroke();
  ctx.restore();
}

/**
 * Marque du double de Wyrn, de rayon `r` centrée en (x, y) : deux silhouettes superposées sur une pastille, verte
 * pour le vrai Wyrn, rouge (silhouette avant en pointillés) pour le leurre.
 */
function drawTwinMark(ctx, x, y, r, real) {
  ctx.save();
  ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = real ? '#15803d' : '#b91c1c'; ctx.fill();
  ctx.lineWidth = Math.max(1.5, r * 0.16); ctx.strokeStyle = real ? '#bbf7d0' : '#fecaca'; ctx.stroke();
  const person = (dx, k, dashed) => {
    const hx = x + dx * r, hr = r * 0.22 * k;
    ctx.beginPath();
    ctx.arc(hx, y - r * 0.2 * k, hr, 0, Math.PI * 2);
    ctx.moveTo(hx - r * 0.42 * k, y + r * 0.55);
    ctx.quadraticCurveTo(hx, y - r * 0.12 * k, hx + r * 0.42 * k, y + r * 0.55);
    ctx.setLineDash(dashed ? [r * 0.18, r * 0.14] : []);
    ctx.lineWidth = Math.max(1.2, r * 0.13); ctx.strokeStyle = '#ffffff'; ctx.stroke();
  };
  // Silhouette arrière (l'autre corps), puis silhouette avant (celui-ci) : pleine si vrai, en pointillés si leurre.
  ctx.globalAlpha = 0.55; person(0.26, 0.85, false);
  ctx.globalAlpha = 1; person(-0.18, 1, !real);
  ctx.restore();
}

function drawHero(ctx, h, cx, cy, tw, {
  active, picked = false, target, hovered, moving, now, sprite, poseSprite = null, size = { scale: 1, sheetH: null }, ghost = null, icon = () => null,
  lift = 0, pose = null, activeFor = Infinity, twin = null, pick = null, onPick = null, pointed = false,
}) {
  const r = tw * 0.25;
  // Activation terminée ce tour : socle gris (plus activable), au lieu de la couleur d'équipe.
  const done = h.activated && !active;
  const color = done ? '#8a8a8a' : h.team === 'A' ? C.teamA : C.teamB;
  // Hauteur au-dessus du sol : pas de marche ou bond, effets (attaque, esquive…), sursaut d'activation.
  const hop = activeFor < ACTIVATE_HOP_MS ? Math.sin((Math.PI * activeFor) / ACTIVATE_HOP_MS) * 0.06 : 0;
  // Héros volant (Zefyn) : suspendu au-dessus de sa case, avec un léger balancement ; à terre une fois K.O., ou
  // quand il porte la bannière (il marche alors, voir `hovers` dans le moteur).
  const air = h.alive !== false && !h.banner && !pose?.dying && poseSprite?.frame !== 'ko' ? heroFloat(h) * SPRITE_HEIGHT * size.scale : 0;
  const bob = air ? Math.sin(now / 700 + breathPhase(h.id)) * 0.02 : 0;
  const up = (lift + (pose?.lift ?? 0) + hop + air + bob) * tw;
  const headY = cy - r * 1.2 - up;
  ctx.save();
  if (done) ctx.globalAlpha = 0.65;
  if (h.invisible) ctx.globalAlpha = 0.35;
  ctx.globalAlpha *= pose?.alpha ?? 1; // K.O. : le héros s'efface

  // Ombre (plus petite quand le héros décolle) + socle de l'équipe (anneau doré pulsant si actif).
  const shadow = 1 - Math.min(0.45, up / (tw * 1.2));
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.2 * shadow, r * 0.58 * shadow, 0, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = Math.max(3, r * 0.22);
  ctx.strokeStyle = color;
  ctx.beginPath(); ctx.ellipse(cx, cy - 1, r * 1.05, r * 0.5, 0, 0, Math.PI * 2); ctx.stroke();
  // Héros choisi par l'action en cours (étape 2 : où le déplacer) : anneau d'or épais qui respire, halo, et une
  // couronne de tirets qui tourne, du même or que le bouton « Ciblez » de la barre d'action.
  if (picked) {
    const p = 0.5 + 0.5 * Math.sin(now / 260);
    ctx.save();
    ctx.shadowColor = 'rgba(255, 200, 80, 0.95)'; ctx.shadowBlur = 10 + 8 * p;
    ctx.fillStyle = `rgba(255, 210, 90, ${0.18 + 0.12 * p})`;
    ctx.beginPath(); ctx.ellipse(cx, cy - 1, r * 1.45, r * 0.7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = Math.max(3, r * 0.2); ctx.strokeStyle = `rgba(255, 215, 106, ${0.75 + 0.25 * p})`;
    ctx.beginPath(); ctx.ellipse(cx, cy - 1, r * 1.45, r * 0.7, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.setLineDash([r * 0.35, r * 0.25]); ctx.lineDashOffset = -now / 40;
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255, 240, 176, 0.95)';
    ctx.beginPath(); ctx.ellipse(cx, cy - 1, r * 1.8, r * 0.87, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  if (active) {
    const p = 0.5 + 0.5 * Math.sin(now / 300);
    ctx.strokeStyle = `rgba(255, 213, 74, ${0.5 + 0.5 * p})`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx, cy - 1, r * 1.35, r * 0.66, 0, 0, Math.PI * 2); ctx.stroke();
    if (activeFor < ACTIVATE_RING_MS) {
      const t = activeFor / ACTIVATE_RING_MS, grow = 1.35 + 1.1 * (1 - (1 - t) ** 3);
      ctx.strokeStyle = `rgba(255, 213, 74, ${0.9 * (1 - t)})`;
      ctx.lineWidth = 3 * (1 - t) + 1;
      ctx.beginPath(); ctx.ellipse(cx, cy - 1, r * grow, r * grow * 0.49, 0, 0, Math.PI * 2); ctx.stroke();
    }
  }

  let bodyTop;
  if (sprite) {
    // Corps : image du héros, pieds posés au centre de la case, hauteur visible normalisée.
    if (target) {
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx, cy - 1, r * 1.25, r * 0.6, 0, 0, Math.PI * 2); ctx.stroke();
    }
    const { box, flip, w: iw, h: ih } = sprite;
    // Héros d'une planche : même échelle pour toute la planche (le plus grand fait la hauteur de base),
    // sinon chaque image est mise à la hauteur de base. Les héros trop larges sont réduits pour tenir dans le plafond.
    const baseH = tw * SPRITE_HEIGHT * size.scale;
    const k = Math.min(
      size.sheetH ? baseH / (size.sheetH * sprite.s0) : baseH / (box.h * ih),
      size.wide ? Infinity : (tw * SPRITE_WIDTH) / (box.w * iw),
    );
    const dpr = window.devicePixelRatio || 1;
    const feetY = cy + r * 0.12 - up;
    // Au repos, le héros respire : il s'étire d'un rien en hauteur, les pieds restant au sol.
    const breath = moving || pose?.dying || pose?.skill ? 1 : 1 + 0.014 * Math.sin(now / 850 + breathPhase(h.id));
    // Image fixe : pieds au bas de la boîte visible. Pose dessinée : même échelle que l'image fixe (la pose de repos
    // a sa hauteur), posée sur son point d'appui ; elle peut dépasser en largeur (arme tendue, héros à terre).
    let img, ix, iy, dw, dh;
    if (poseSprite) {
      const kp = (k * sprite.s0 * poseSprite.rel) / poseSprite.s0;
      img = spriteAtHeight(poseSprite, poseSprite.h * kp * dpr);
      dw = poseSprite.w * kp; dh = poseSprite.h * kp;
      ix = -poseSprite.ax * poseSprite.s0 * kp; iy = -poseSprite.ay * poseSprite.s0 * kp;
    } else {
      img = spriteAtHeight(sprite, ih * k * dpr);
      dw = iw * k; dh = ih * k;
      ix = -(box.x + box.w / 2) * iw * k; iy = -(box.y + box.h) * ih * k;
    }
    ctx.save();
    ctx.translate(cx, feetY); // origine aux pieds : la chute (K.O.) pivote autour d'eux
    // Sans pose « à terre », la chute est une rotation de l'image debout.
    if (pose?.rot && poseSprite?.frame !== 'ko') ctx.rotate(pose.rot);
    ctx.scale(flip ? -1 : 1, breath);
    // Silhouette (héros qui masque la zone visée) : image teintée à la couleur de l'équipe, translucide.
    if (ghost) ctx.globalAlpha = Math.min(ctx.globalAlpha, GHOST.alpha);
    ctx.drawImage(ghost ? tinted(img, ghost) : img, ix, iy, dw, dh);
    // Éclair de couleur par-dessus l'image : coup reçu, parade, soin, compétence.
    if (pose?.flash && !ghost) {
      ctx.globalAlpha *= pose.flash.alpha;
      ctx.drawImage(tinted(img, pose.flash.color), ix, iy, dw, dh);
    }
    ctx.restore();
    // Haut de ce qui est vraiment dessiné (pose ou image fixe), mesuré sur l'image : les barres se posent juste
    // au-dessus de la tête. Une pose n'a pas toujours la hauteur de l'image fixe (planches de poses des Hexapoda).
    const shown = poseSprite ?? sprite;
    bodyTop = feetY + (iy + shown.box.y * dh) * breath;
  } else {
    // Corps : médaillon avec l'icône du rôle.
    ctx.beginPath(); ctx.arc(cx, headY, r, 0, Math.PI * 2);
    const g = ctx.createRadialGradient(cx - r * 0.35, headY - r * 0.4, r * 0.1, cx, headY, r);
    g.addColorStop(0, '#ffffff'); g.addColorStop(0.3, color); g.addColorStop(1, shade(color));
    ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = active ? 3 : 2;
    ctx.strokeStyle = active ? C.gold : target ? '#ffffff' : 'rgba(0,0,0,0.65)';
    ctx.stroke();
    ctx.font = `${Math.round(r * 1.05)}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(roleIcon(h.role), cx, headY + r * 0.06);
    bodyTop = headY - r;
  }

  // En train de tomber : plus de barres ni de pastilles.
  if (pose?.dying) { ctx.restore(); return; }

  // Barres PV / armure.
  const bw = r * 2.3, bh = Math.max(4, r * 0.24), bx = cx - bw / 2, by = bodyTop - bh * 2.8;
  // Porteur de bannière : petit fanion à la couleur de la bannière prise, à gauche de la barre de vie.
  if (h.banner) drawBannerMark(ctx, bx - r * 0.45, by + bh / 2, r * 0.5, h.banner, icon('ui/banniere'));
  // Double de Wyrn : marque verte sur le vrai, rouge sur le leurre, à gauche de la barre de vie.
  if (twin) drawTwinMark(ctx, bx - r * (h.banner ? 0.95 : 0.45), by + bh / 2, Math.max(9, r * 0.36), twin === 'real');
  // Point d'éveil à dépenser : losange violet qui pulse au bout de la barre de vie.
  // Wyrn dédoublé vu par l'adversaire (`twin` nul) : pas de badge d'éveil, il désignerait le vrai corps.
  if (awakenOptions(h).length && !h.decoy && !(h.double && !twin)) {
    const ax = bx + bw + r * 0.5, ay = by + bh / 2, beat = 0.5 + 0.5 * Math.sin(now / 240);
    const ar = Math.max(6, r * 0.34) * (1 + 0.14 * beat);
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.shadowColor = '#c4a1ff'; ctx.shadowBlur = 6 + 10 * beat;
    ctx.beginPath();
    ctx.moveTo(ax, ay - ar); ctx.lineTo(ax + ar * 0.8, ay); ctx.lineTo(ax, ay + ar); ctx.lineTo(ax - ar * 0.8, ay);
    ctx.closePath();
    ctx.fillStyle = '#7c3aed'; ctx.fill();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 1.5; ctx.strokeStyle = '#f3e9ff'; ctx.stroke();
    // Chevron « monter d'un rang ».
    ctx.beginPath();
    ctx.moveTo(ax - ar * 0.34, ay + ar * 0.16); ctx.lineTo(ax, ay - ar * 0.28); ctx.lineTo(ax + ar * 0.34, ay + ar * 0.16);
    ctx.lineWidth = Math.max(1.5, ar * 0.2); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#fff'; ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.8)'; ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
  const pct = h.pv / h.stats.PV;
  ctx.fillStyle = hpTier(h.pv, h.stats.PV).mid; // même code couleur que les barres de l'interface (ui/health.js)
  ctx.fillRect(bx, by, bw * pct, bh);
  if (h.stats.ARM > 0) {
    ctx.fillStyle = 'rgba(0,0,0,0.8)'; ctx.fillRect(bx - 1, by + bh + 1, bw + 2, bh * 0.6 + 2);
    ctx.fillStyle = '#93c5fd'; ctx.fillRect(bx, by + bh + 2, bw * (h.arm / h.stats.ARM), bh * 0.6);
  }

  // Pastilles d'état au-dessus des barres.
  const badges = statusBadges(h);
  const bs = Math.max(16, Math.round(r * 0.75));
  let top = by - 1;
  if (badges.length) {
    const rowY = by - bs / 2 - 4;
    const startX = cx - ((badges.length - 1) * (bs + 2)) / 2;
    ctx.globalAlpha = 1; // lisibles même sur un héros invisible ou déjà activé
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    badges.forEach((b, i) => {
      const bx2 = startX + i * (bs + 2);
      // Hexagone debout (comme StateIcon) : l'icône le remplit, bordure à la couleur du type.
      const hexPath = (rad) => {
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = Math.PI / 3 * k - Math.PI / 2;
          ctx[k ? 'lineTo' : 'moveTo'](bx2 + Math.cos(a) * rad, rowY + Math.sin(a) * rad);
        }
        ctx.closePath();
      };
      hexPath(bs / 2 + 1);
      ctx.fillStyle = b.color; ctx.fill();
      hexPath(bs / 2 - 1);
      ctx.fillStyle = 'rgba(10,12,16,0.92)'; ctx.fill();
      const img = (b.iconKey && icon(b.iconKey)) || (b.fallbackKey ? icon(b.fallbackKey) : null);
      if (img) {
        ctx.save(); hexPath(bs / 2 - 1); ctx.clip();
        ctx.drawImage(img, bx2 - bs / 2, rowY - bs / 2, bs, bs);
        ctx.restore();
      } else if (b.glyph) {
        ctx.font = `900 ${Math.round(bs * 0.7)}px system-ui, sans-serif`;
        ctx.fillStyle = b.color; ctx.fillText(b.glyph, bx2, rowY + 1);
      } else {
        ctx.font = `${Math.round(bs * 0.7)}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
        ctx.fillText(b.icon, bx2, rowY + 1);
      }
    });
    top = rowY - bs / 2;
  }

  // Nom au-dessus du héros actif ou survolé.
  if (active || hovered) {
    ctx.font = `700 ${Math.max(11, Math.round(r * 0.6))}px system-ui, sans-serif`;
    const label = h.nom, lw = ctx.measureText(label).width + 10, ly = top - 11;
    ctx.fillStyle = 'rgba(10,12,16,0.85)';
    ctx.fillRect(cx - lw / 2, ly - 8, lw, 16);
    ctx.fillStyle = active ? C.gold : '#fff';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; // sinon le nom sort de son cadre (alignement laissé par les états)
    ctx.fillText(label, cx, ly);
    top = ly - 8;
  }
  // Cible choisie d'une compétence à plusieurs cibles : la pastille se dessine plus tard, par-dessus tout le plateau
  // (drawPickBadge) ; on donne ici où pointer, au-dessus des barres, des états et du nom.
  if (pick && onPick) onPick({ x: cx, tipY: top - 4, r, pick });
  // Didacticiel : flèche dorée qui rebondit au-dessus du héros à choisir (« Clique sur Bawal »).
  if (pointed) {
    const aim = pointed !== 'guide' && pointed !== true;
    const tint = pointed === 'foe' ? ['#ff5a4a', 'rgba(255, 90, 74, 0.9)', '#5a100a'] : pointed === 'ally' ? ['#5fd97f', 'rgba(95, 217, 127, 0.9)', '#0f4a22'] : ['#ffc940', 'rgba(255, 201, 64, 0.9)', '#5a3a08'];
    const R = Math.max(r, 18) * (aim ? 0.72 : 1); // lisible même plateau dézoomé ; plus petite sur les cibles
    const bob = reducedMotion() ? 0 : Math.abs(Math.sin(now / 260)) * R * 0.5;
    const aw = R * 0.55, ah = R * 0.75, tip = top - 6 - bob, shaft = R * 0.28;
    ctx.globalAlpha = 1;
    ctx.save();
    ctx.shadowColor = tint[1]; ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(cx, tip); ctx.lineTo(cx + aw, tip - ah); ctx.lineTo(cx + shaft, tip - ah);
    ctx.lineTo(cx + shaft, tip - ah * 1.9); ctx.lineTo(cx - shaft, tip - ah * 1.9); ctx.lineTo(cx - shaft, tip - ah);
    ctx.lineTo(cx - aw, tip - ah); ctx.closePath();
    ctx.fillStyle = tint[0]; ctx.fill();
    ctx.shadowBlur = 0; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.strokeStyle = tint[2]; ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Pastille numérotée d'une cible choisie (compétence à plusieurs cibles), dessinée après tous les héros : grosse
 * goutte de la couleur du camp (rouge : ennemi, vert : allié) dont la pointe touche `tipY`. Aperçu (survol) : pâle.
 */
function drawPickBadge(ctx, { x, tipY, r, pick }, now) {
  const pr = Math.max(14, r * 0.75), tip = pr * 0.6, pcy = tipY - tip - pr;
  const pop = pick.preview ? 1 : 1 + 0.06 * Math.sin(now / 180);
  const [fill, edge] = pick.side === 'ally' ? ['#1d5a2e', '#7dffa0'] : ['#6e1410', '#ff8a7a'];
  ctx.save();
  ctx.globalAlpha = pick.preview ? 0.6 : 1;
  ctx.translate(x, tipY); ctx.scale(pop, pop); ctx.translate(0, -tip - pr);
  ctx.shadowColor = edge; ctx.shadowBlur = pick.preview ? 0 : 12;
  ctx.beginPath();
  ctx.arc(0, 0, pr, Math.PI * 0.62, Math.PI * 2.38);
  ctx.lineTo(0, pr + tip);
  ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  ctx.shadowBlur = 0; ctx.lineWidth = 2.5; ctx.strokeStyle = edge;
  if (pick.preview) ctx.setLineDash([4, 3]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = `900 ${Math.round(pr * 1.3)}px system-ui, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0, 0, 0, .6)'; ctx.strokeText(String(pick.n), 0, 1);
  ctx.fillStyle = '#fff'; ctx.fillText(String(pick.n), 0, 1);
  ctx.restore();
  return pcy;
}

/** Pastilles affichées sur le plateau : conditions, engagement, bonus et malus. */
function statusBadges(h) {
  if (!h.alive) return []; // K.O. : plus aucun état
  // Cercle : vert pour un bonus, rouge pour un malus (POLARITY_COLOR), quel que soit l'état.
  const out = h.conditions.map((c) => ({ ...(CONDITION_STYLE[c.nom] ?? { icon: '●' }), color: POLARITY_COLOR.malus }));
  if (h.invisible) out.push({ icon: '👻', color: POLARITY_COLOR.bonus, iconKey: 'states/invisible' });
  if (h.engagedWith.length) out.push({ icon: '⚔️', color: POLARITY_COLOR.neutral, iconKey: 'states/engage' });
  // États porteurs, en jaune : Tambour de guerre (déjà visé ce tour de jeu), Rosée de Brenna.
  if (h.drumBy) out.push({ glyph: '🥁', color: POLARITY_COLOR.neutral, iconKey: 'zamba/tambour-de-guerre' });
  if (h.rosee) out.push({ glyph: '💧', color: POLARITY_COLOR.neutral, iconKey: 'nain/brenna-2' });
  // Porteur de Grande Bannière (bonus de position, à la couleur neutre) ; Ébranlé (il vient de la lâcher : malus).
  if (h.banner) out.push({ icon: '🚩', color: POLARITY_COLOR.neutral, iconKey: 'states/banniere' });
  if (h.shaken) out.push({ icon: '💫', color: POLARITY_COLOR.malus, iconKey: 'states/ebranle' });
  // Siphon (Zefyn) : ses critiques vont à Zefyn.
  if (h.siphonBy) out.push({ glyph: '▼', color: POLARITY_COLOR.malus, iconKey: 'gnome/siphon' });
  // Lanterne du veilleur (Oktav) : dans sa lumière, +3 PV.
  if (h.lantern) out.push({ glyph: '▲', color: POLARITY_COLOR.bonus, iconKey: 'necro/oktav-1' });
  // Caisses de Zefyn : une pastille par sorte dont il profite, à la couleur de son aura.
  for (const type of h.crateAura ?? []) out.push({ glyph: '▲', color: CRATE_STYLE[type].color, iconKey: CRATE_STYLE[type].iconKey, fallbackKey: CRATE_STYLE[type].fallback });
  // Bonus et malus de statistique : une pastille chacun, à l'icône du premier (la fiche les détaille tous).
  const up = h.mods.find((m) => m.v > 0), down = h.mods.find((m) => m.v < 0);
  if (up || h.nextAttack) out.push({ glyph: '▲', color: POLARITY_COLOR.bonus, iconKey: up ? (up.src === 'Esprit du renard' && h.face ? `states/${h.face}` : modIconKey(up.stat, up.v)) : 'states/prepare' });
  if (down) out.push({ glyph: '▼', color: POLARITY_COLOR.malus, iconKey: modIconKey(down.stat, down.v) });
  return out;
}

function shade(hex) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c) => Math.round(c * 0.45);
  return `rgb(${f(n >> 16)}, ${f((n >> 8) & 255)}, ${f(n & 255)})`;
}
