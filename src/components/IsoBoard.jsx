import { useEffect, useMemo, useRef, useState } from 'react';
import { roleIcon, CONDITION_STYLE } from '../ui/constants';
import { heroSprite, heroSize, tileSprite, idleDir, dirFrom, spriteAtHeight, iconImage } from './sprites';

/**
 * Plateau isométrique (canvas).
 * - Redessiné à chaque rendu React ; boucle d'animation active uniquement
 *   pendant un déplacement ou des dégâts flottants.
 * - Glisser pour déplacer la caméra, molette pour zoomer.
 *
 * highlights = {
 *   move: Set<"x,y">, path: [{x,y}], zone: [{x,y}], zoneTeam,
 *   range: [{x,y,los}], targets: Set<heroId>, heal: Set<heroId>, los: {from,to}|null,
 * }
 * anim = { heroId, path: [{x,y}] (départ inclus), start }
 * floaters = [{ id, x, y, text, color, start, big? }]
 */

const C = {
  grass: ['#86b35a', '#7daa52'], dirt: ['#c3a06c', '#b8955f'],
  edgeTop: '#5d7f3a', soilL: '#7a5a36', soilR: '#5e4429', soilDark: '#3f2d1b',
  grid: 'rgba(30, 45, 15, 0.28)',
  move: 'rgba(80, 200, 90, 0.55)', path: 'rgba(170, 255, 150, 0.85)',
  range: 'rgba(70, 130, 230, 0.5)', rangeNoLos: 'rgba(70, 130, 230, 0.18)',
  zoneA: 'rgba(59, 130, 246, 0.6)', zoneB: 'rgba(239, 68, 68, 0.6)',
  target: 'rgba(235, 60, 60, 0.7)', heal: 'rgba(45, 212, 191, 0.65)',
  area: 'rgba(255, 150, 40, 0.65)', trapPreview: 'rgba(251, 146, 60, 0.45)',
  teamA: '#3b82f6', teamB: '#ef4444', gold: '#ffd54a',
};


const STEP_MS = 130;
const FLOAT_MS = 1400;

const hash = (x, y, s = 0) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453;
  return n - Math.floor(n);
};

/** Terrain décoratif généré à partir des coordonnées (stable d'une partie à l'autre). */
function buildTerrain(map) {
  const cells = [];
  for (let x = 0; x < map.width; x++) {
    for (let y = 0; y < map.height; y++) {
      const n = (hash(x, y) + hash(x + 1, y) + hash(x, y + 1) + hash(x - 1, y) + hash(x, y - 1)) / 5;
      const dirt = n < 0.36, r = hash(x, y, 3);
      // Tiles : bois nu par défaut, mousse en taches (cœur très moussu, bord en mousse moyenne), quelques touffes isolées.
      const floor = n < 0.33 ? 'floor-2' : n < 0.43 || r > 0.84 ? 'floor-1' : 'floor-3';
      cells.push({ x, y, dirt, r, floor, sprout: !dirt && hash(x, y, 5) > 0.86 });
    }
  }
  const kinds = ['rock', 'tree', 'crate'];
  const obstacles = map.obstacles.map((o) => ({ ...o, kind: o.kind ?? kinds[Math.floor(hash(o.x, o.y, 9) * 3)] }));
  return { cells, obstacles };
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
/** Couleurs des silhouettes : gris pour le décor, couleur d'équipe pour les héros. */
const GHOST = { obstacle: '#a9b1bb', A: '#4f8fe0', B: '#e0493c', alpha: 0.42 };

export default function IsoBoard({
  map, heroes, activeHeroId, highlights = {}, hover, zoom = 1, anims = [], floaters = [], flashes = [],
  onCellClick, onHover, onZoom, sidePanels = false, xray = false,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const drag = useRef(null);
  const [, setSpritesLoaded] = useState(0);
  const onSpriteReady = () => setSpritesLoaded((n) => n + 1);
  const terrain = useMemo(() => buildTerrain(map), [map]);

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  // Zoom à 100 % → caméra recentrée.
  useEffect(() => { if (zoom === 1) setPan({ x: 0, y: 0 }); }, [zoom]);

  const W = map.width, H = map.height;
  // Avec les panneaux d'équipe sur les côtés, le plateau tient dans l'espace entre eux (cf. teams.css).
  const side = sidePanels ? (size.w > 1000 ? 236 : 94) : 0;
  const fit = Math.min(((size.w - 2 * side) * 0.96 * 2) / (W + H), (size.h * 0.78 * 4) / (W + H));
  const tw = Math.max(20, fit * zoom), th = tw / 2;
  const originX = size.w / 2 + ((H - W) * tw) / 4 + pan.x;
  const originY = (size.h - ((W + H) * th) / 2) / 2 + th * 0.5 + pan.y;
  const toScreen = (x, y) => ({ px: originX + ((x - y) * tw) / 2, py: originY + ((x + y) * th) / 2 });

  // Position affichée d'un héros (interpolée pendant un déplacement).
  const heroPos = (h, now) => {
    const anim = anims.find((a) => a.heroId === h.id);
    if (anim && anim.path.length > 1) {
      const t = (now - anim.start) / STEP_MS;
      if (t < anim.path.length - 1) {
        const i = Math.max(0, Math.floor(t)), f = Math.max(0, t - i);
        const a = anim.path[i], b = anim.path[i + 1];
        return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, moving: true, dir: dirFrom(b.x - a.x, b.y - a.y) };
      }
    }
    return { x: h.x, y: h.y, moving: false };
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

    const {
      move = new Set(), path = [], zone = [], zoneTeam, range = [], targets = new Set(), heal = new Set(), los,
      area = [], areaTrap = false, traps = [], cellTargets = [],
    } = highlights;
    const areaSet = new Set(area.map((c) => `${c.x},${c.y}`));
    const cellTargetSet = new Set(cellTargets.map((c) => `${c.x},${c.y}`));
    const trapCells = new Map();
    traps.forEach((t) => t.cells.forEach((c) => trapCells.set(`${c.x},${c.y}`, t.team)));
    const zoneSet = new Set(zone.map((c) => `${c.x},${c.y}`));
    const pathSet = new Set(path.map((c) => `${c.x},${c.y}`));
    const rangeMap = new Map(range.map((c) => [`${c.x},${c.y}`, c]));
    const living = heroes.filter((h) => h.alive && h.placed);
    const heroCell = new Map(living.map((h) => [`${h.x},${h.y}`, h]));
    const obstacleSet = new Set(terrain.obstacles.map((o) => `${o.x},${o.y}`));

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

    // --- 1. Socle de terre sous le plateau (rendu dessiné uniquement : les tiles ont leur propre épaisseur) ---
    if (!terrain.cells.some((c) => tileSprite(c.floor, onSpriteReady))) {
      const thick = th * 0.75;
      for (let i = 0; i < W; i++) {
        const { px, py } = toScreen(i, H - 1);
        faces(px, py, 0, thick, C.soilL, C.soilL);
      }
      for (let j = 0; j < H; j++) {
        const { px, py } = toScreen(W - 1, j);
        faces(px, py, 0, thick, C.soilR, C.soilR);
      }
    }

    /** Image de décor : largeur visible `width` (bornée par `maxHeight`), centrée sur cx, calée par son haut ou sa base. */
    const drawFit = (sprite, cx, { width, maxHeight = Infinity, topY, baseY, tint }) => {
      const { box, w: iw, h: ih } = sprite;
      const s = Math.min(width / (box.w * iw), maxHeight / (box.h * ih));
      const base = spriteAtHeight(sprite, ih * s * dpr);
      const img = tint ? tinted(base, tint) : base;
      const dy = topY !== undefined ? topY - box.y * ih * s : baseY - (box.y + box.h) * ih * s;
      ctx.drawImage(img, cx - (box.x + box.w / 2) * iw * s, dy, iw * s, ih * s);
    };

    // --- 2. Sol (de l'arrière vers l'avant : l'épaisseur d'une tile passe sous ses voisines) ---
    for (const cell of terrain.cells) {
      const { x, y } = cell;
      const k = `${x},${y}`;
      const { px, py } = toScreen(x, y);
      const floor = tileSprite(cell.floor, onSpriteReady);
      if (floor) {
        drawFit(floor, px, { width: tw * 1.01, topY: py - 0.5 });
        const sprout = cell.sprout && !obstacleSet.has(k) && tileSprite('sprout', onSpriteReady);
        if (sprout) drawFit(sprout, px + (cell.r - 0.5) * tw * 0.3, { width: tw * 0.3, baseY: py + th * (0.55 + (cell.r - 0.5) * 0.2) });
        continue;
      }
      const pal = cell.dirt ? C.dirt : C.grass;
      diamond(px, py);
      ctx.fillStyle = pal[(x + y) % 2];
      ctx.fill();

      // Petits détails : touffes d'herbe ou cailloux.
      if (!obstacleSet.has(k) && tw > 34) {
        if (!cell.dirt && cell.r > 0.55) {
          ctx.strokeStyle = 'rgba(40, 80, 20, 0.45)'; ctx.lineWidth = 1;
          const gx = px + (cell.r - 0.75) * tw * 0.6, gy = py + th * 0.55;
          ctx.beginPath();
          ctx.moveTo(gx - 3, gy); ctx.lineTo(gx - 4, gy - 5);
          ctx.moveTo(gx, gy); ctx.lineTo(gx, gy - 7);
          ctx.moveTo(gx + 3, gy); ctx.lineTo(gx + 4, gy - 5);
          ctx.stroke();
        } else if (cell.dirt && cell.r > 0.6) {
          ctx.fillStyle = 'rgba(90, 65, 35, 0.4)';
          ctx.beginPath(); ctx.ellipse(px + (cell.r - 0.8) * tw * 0.5, py + th * 0.6, 2.5, 1.5, 0, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    // --- 3. Surbrillances et grille, par-dessus tout le sol -------------------
    for (const cell of terrain.cells) {
      const { x, y } = cell;
      const k = `${x},${y}`;
      const { px, py } = toScreen(x, y);
      let overlay = null;
      if (zoneSet.has(k)) overlay = zoneTeam === 'B' ? C.zoneB : C.zoneA;
      const rc = rangeMap.get(k);
      if (rc) overlay = rc.los ? C.range : C.rangeNoLos;
      if (cellTargetSet.has(k)) overlay = C.range;
      if (areaSet.has(k)) overlay = areaTrap ? C.trapPreview : C.area;
      if (move.has(k)) overlay = pathSet.has(k) ? C.path : C.move;
      const h = heroCell.get(k);
      if (h && heal.has(h.id)) overlay = C.heal;
      if (h && targets.has(h.id)) overlay = C.target;
      if (overlay) {
        diamond(px, py, 0, 1);
        ctx.fillStyle = overlay; ctx.fill();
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
      ctx.lineWidth = 1; ctx.strokeStyle = C.grid; ctx.stroke();
    }

    // Éclair des zones qui viennent d'être lancées.
    for (const f of flashes) {
      const t = (now - f.start) / 900;
      if (t < 0 || t >= 1) continue;
      busy = true;
      for (const c of f.cells) {
        const { px, py } = toScreen(c.x, c.y);
        diamond(px, py, 0, 1);
        ctx.fillStyle = `rgba(255, 140, 40, ${0.75 * (1 - t)})`; ctx.fill();
      }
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
    if (los) {
      const a = toScreen(los.from.x, los.from.y), b = toScreen(los.to.x, los.to.y);
      ctx.save();
      ctx.setLineDash([6, 5]); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath(); ctx.moveTo(a.px, a.py + th / 2); ctx.lineTo(b.px, b.py + th / 2); ctx.stroke();
      ctx.restore();
    }

    // --- 4. Décor et héros, de l'arrière vers l'avant ----------------------
    const heroDraw = living.map((h) => ({ layer: 'hero', h, ...heroPos(h, now) }));
    if (heroDraw.some((d) => d.moving)) busy = true;
    const objects = [
      ...terrain.obstacles.map((o) => ({ ...o, layer: 'obstacle' })),
      ...heroDraw,
    ].sort((a, b) => a.x + a.y - (b.x + b.y) || (a.layer === 'obstacle' ? -1 : 1));

    // Cases à garder visibles : case survolée, zone de l'action, chemin de déplacement.
    const focusCells = [
      ...(hover ? [hover] : []), ...area, ...path,
    ];
    /** Un élément dessiné devant (profondeur `depth`) dont l'image couvre une case à garder visible. */
    const coversFocus = (depth, left, right, top, bottom, self) => focusCells.some((c) => {
      if (c.x + c.y >= depth || (self && c.x === self.x && c.y === self.y)) return false;
      const p = toScreen(c.x, c.y);
      const cy = p.py + th / 2;
      return p.px + tw * 0.3 > left && p.px - tw * 0.3 < right && cy > top && cy - th * 0.3 < bottom;
    });

    const hidesHero = (o) => heroDraw.some((d) => {
      const depth = o.x + o.y - (d.x + d.y);
      return depth > 0 && depth <= 2.5 && Math.abs(o.x - o.y - (d.x - d.y)) <= 1.5;
    });

    for (const o of objects) {
      const { px, py } = toScreen(o.x, o.y);
      if (o.layer === 'obstacle') {
        ctx.save();
        const look = OBSTACLE_TILES[o.kind];
        const sprite = look && tileSprite(look.tile, onSpriteReady);
        const baseY = py + th / 2 + (th / 2) * (look?.base ?? look?.width ?? 1);
        const half = (tw * (look?.width ?? 1)) / 2;
        // Décor devant la zone visée (ou vue dégagée) : silhouette grise translucide.
        const ghost = xray || coversFocus(o.x + o.y, px - half, px + half, baseY - tw * (look?.maxHeight ?? 1.2), baseY);
        if (ghost) ctx.globalAlpha = GHOST.alpha;
        else if (hidesHero(o)) ctx.globalAlpha = 0.4;
        if (sprite) {
          // Base posée sur la case : pointe avant de l'emprise au coin bas du losange (réduit à `width`).
          drawFit(sprite, px, {
            width: tw * look.width, maxHeight: tw * (look.maxHeight ?? Infinity), baseY, tint: ghost ? GHOST.obstacle : undefined,
          });
        } else drawObstacle(ctx, o, px, py, tw, th, diamond, faces);
        ctx.restore();
      } else {
        const hovered = hover && hover.x === o.h.x && hover.y === o.h.y;
        const sprite = heroSprite(o.h, o.dir ?? idleDir(o.h, heroes), onSpriteReady);
        const size = heroSize(o.h);
        // Héros devant la zone visée (ou vue dégagée) : silhouette à la couleur de son équipe.
        const feet = py + th / 2;
        const halfW = tw * 0.45 * size.scale;
        const ghost = !hovered && o.h.id !== activeHeroId
          && (xray || coversFocus(o.h.x + o.h.y, px - halfW, px + halfW, feet - tw * SPRITE_HEIGHT * size.scale, feet, o.h));
        drawHero(ctx, o.h, px, feet, tw, {
          active: o.h.id === activeHeroId, target: targets.has(o.h.id) || heal.has(o.h.id), hovered, moving: o.moving, now, sprite,
          size, ghost: ghost ? GHOST[o.h.team] : null, icon: (path) => iconImage(path, onSpriteReady),
        });
      }
    }

    // --- 5. Textes flottants (dégâts, soins) -------------------------------
    for (const f of floaters) {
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

    // Le héros actif a un halo pulsant : on garde la boucle tant qu'il y en a un.
    return busy || !!activeHeroId || floaters.some((f) => now - f.start < 0);
  };

  // Dessin à chaque rendu ; la boucle ne tourne que pendant les animations.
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
    return x >= 0 && y >= 0 && x < W && y < H ? { x, y } : null;
  };

  /** Le héros dont l'image est sous le point, du premier plan vers l'arrière (les pions dépassent de leur case). */
  const heroAtPoint = (mx, my) => {
    const living = heroes.filter((h) => h.alive && h.placed).sort((a, b) => b.x + b.y - (a.x + a.y));
    for (const h of living) {
      const { px, py } = toScreen(h.x, h.y);
      if (heroSprite(h, 'se', onSpriteReady)) {
        const feet = py + th / 2;
        const { scale } = heroSize(h);
        if (Math.abs(mx - px) < tw * 0.28 * scale && my < feet + th * 0.15 && my > feet - tw * SPRITE_HEIGHT * scale) return h;
        continue;
      }
      const cy = py + th / 2 - tw * 0.3;
      if (Math.hypot(mx - px, my - cy) < tw * 0.27) return h;
    }
    return null;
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
      onWheel={(e) => onZoom?.(Math.min(2.5, Math.max(0.6, zoom * (e.deltaY < 0 ? 1.1 : 0.9))))}>
      <canvas
        ref={canvasRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={() => { drag.current = null; onHover?.(null); }}
      />
    </div>
  );
}

/**
 * Images des obstacles (src/assets/tiles) : largeur visible et hauteur max en largeurs de case ;
 * `base` = où tombe le bas de l'image, en demi-hauteurs de case sous le centre (défaut : = width, emprise d'un cube).
 */
const OBSTACLE_TILES = {
  // Planche volcanique : chaque obstacle a son socle de terre en losange ; `base` cale ce socle sur la case
  // (mesuré sur les images : bas du socle à ~0,8 × la largeur sous la ligne de ses coins).
  tree: { tile: 'plant', width: 0.95, maxHeight: 1.6, base: 0.76 },
  crate: { tile: 'crate', width: 0.9, maxHeight: 1.6, base: 0.77 },
  rock: { tile: 'rock', width: 0.95, base: 0.83 },
};

function drawObstacle(ctx, o, px, py, tw, th, diamond, faces) {
  if (o.kind === 'tree') {
    // Ombre, tronc, feuillage.
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath(); ctx.ellipse(px, py + th * 0.55, tw * 0.32, th * 0.3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5b3a1e';
    ctx.fillRect(px - tw * 0.05, py - th * 0.5, tw * 0.1, th * 1.05);
    const blobs = [[0, -1.35, 0.3], [-0.16, -1.0, 0.24], [0.17, -1.05, 0.24], [0, -0.85, 0.22]];
    for (const [dx, dy, r] of blobs) {
      const cx = px + dx * tw, cy = py + dy * th;
      const g = ctx.createRadialGradient(cx - r * tw * 0.3, cy - r * tw * 0.3, 2, cx, cy, r * tw);
      g.addColorStop(0, '#6fbf4e'); g.addColorStop(1, '#2f6b26');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, r * tw, 0, Math.PI * 2); ctx.fill();
    }
    return;
  }
  if (o.kind === 'crate') {
    const lift = th * 0.9;
    faces(px, py, lift, 0, '#8a5a2b', '#6e4520');
    diamond(px, py, lift);
    ctx.fillStyle = '#a8713a'; ctx.fill();
    ctx.strokeStyle = '#4a2e14'; ctx.lineWidth = 1.5; ctx.stroke();
    // Planches.
    ctx.strokeStyle = 'rgba(60, 35, 15, 0.6)'; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px - tw / 2, py + th / 2 - lift / 2); ctx.lineTo(px, py + th - lift / 2); ctx.lineTo(px + tw / 2, py + th / 2 - lift / 2);
    ctx.moveTo(px - tw / 4, py + th * 0.75 - lift); ctx.lineTo(px - tw / 4, py + th * 0.75);
    ctx.moveTo(px + tw / 4, py + th * 0.75 - lift); ctx.lineTo(px + tw / 4, py + th * 0.75);
    ctx.stroke();
    return;
  }
  // Rocher : bloc biseauté gris.
  const lift = th * 1.05;
  faces(px, py, lift, 0, '#6d717c', '#4f535c');
  diamond(px, py, lift, 2);
  const g = ctx.createLinearGradient(px, py - lift, px, py + th - lift);
  g.addColorStop(0, '#a3a8b3'); g.addColorStop(1, '#7c818c');
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(40, 42, 48, 0.7)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.strokeStyle = 'rgba(40, 42, 48, 0.45)';
  ctx.beginPath();
  ctx.moveTo(px - tw * 0.12, py - lift + th * 0.35); ctx.lineTo(px + tw * 0.02, py - lift + th * 0.55); ctx.lineTo(px - tw * 0.04, py - lift + th * 0.7);
  ctx.stroke();
}

/**
 * Taille de base d'un personnage dessiné, en largeurs de case (multipliée par l'échelle de faction / de héros,
 * voir heroSize dans sprites.js). La largeur est un plafond absolu (indépendant de l'échelle) : aucun héros
 * ne déborde de plus d'un quart de case de chaque côté, même s'il est très large.
 */
const SPRITE_HEIGHT = 1.2;
const SPRITE_WIDTH = 1.25;

function drawHero(ctx, h, cx, cy, tw, { active, target, hovered, moving, now, sprite, size = { scale: 1, sheetH: null }, ghost = null, icon = () => null }) {
  const r = tw * 0.25;
  // Activation terminée ce tour : socle gris (plus activable), au lieu de la couleur d'équipe.
  const done = h.activated && !active;
  const color = done ? '#8a8a8a' : h.team === 'A' ? C.teamA : C.teamB;
  const bob = moving ? Math.abs(Math.sin(now / 70)) * r * 0.25 : 0;
  const headY = cy - r * 1.2 - bob;
  ctx.save();
  if (done) ctx.globalAlpha = 0.65;
  if (h.invisible) ctx.globalAlpha = 0.35;

  // Ombre + socle de l'équipe (anneau doré pulsant si actif).
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.2, r * 0.58, 0, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = Math.max(3, r * 0.22);
  ctx.strokeStyle = color;
  ctx.beginPath(); ctx.ellipse(cx, cy - 1, r * 1.05, r * 0.5, 0, 0, Math.PI * 2); ctx.stroke();
  if (active) {
    const p = 0.5 + 0.5 * Math.sin(now / 300);
    ctx.strokeStyle = `rgba(255, 213, 74, ${0.5 + 0.5 * p})`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx, cy - 1, r * 1.35, r * 0.66, 0, 0, Math.PI * 2); ctx.stroke();
  }

  const star = (x, y) => {
    // Capitaine : couronne dessinée (planche « ui »), sinon une étoile.
    const crown = icon('ui/capitaine');
    if (crown) {
      const s = r * 0.475; // couronne du capitaine (moitié de la taille d'origine)
      ctx.drawImage(crown, x - s / 2, y - s / 2, s, (s * crown.naturalHeight) / crown.naturalWidth);
      return;
    }
    ctx.font = `900 ${Math.round(r * 0.75)}px system-ui`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 3; ctx.strokeStyle = '#000';
    ctx.strokeText('★', x, y);
    ctx.fillStyle = C.gold; ctx.fillText('★', x, y);
  };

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
      (tw * SPRITE_WIDTH) / (box.w * iw),
    );
    const img = spriteAtHeight(sprite, ih * k * (window.devicePixelRatio || 1));
    const feetY = cy + r * 0.12 - bob;
    ctx.save();
    ctx.translate(cx, 0);
    if (flip) ctx.scale(-1, 1);
    // Silhouette (héros qui masque la zone visée) : image teintée à la couleur de l'équipe, translucide.
    if (ghost) ctx.globalAlpha = Math.min(ctx.globalAlpha, GHOST.alpha);
    ctx.drawImage(ghost ? tinted(img, ghost) : img, -(box.x + box.w / 2) * iw * k, feetY - (box.y + box.h) * ih * k, iw * k, ih * k);
    ctx.restore();
    bodyTop = feetY - box.h * ih * k;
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
    if (h.isCaptain) star(cx + r * 0.85, headY - r * 0.8);
    bodyTop = headY - r;
  }

  // Barres PV / armure.
  const bw = r * 2.3, bh = Math.max(4, r * 0.24), bx = cx - bw / 2, by = bodyTop - bh * 2.8;
  if (sprite && h.isCaptain) star(bx - r * 0.45, by + bh / 2);
  ctx.fillStyle = 'rgba(0,0,0,0.8)'; ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
  const pct = h.pv / h.stats.PV;
  ctx.fillStyle = pct > 0.5 ? '#4ade80' : pct > 0.25 ? '#facc15' : '#ef4444';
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
      ctx.beginPath(); ctx.arc(bx2, rowY, bs / 2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(10,12,16,0.9)'; ctx.fill();
      ctx.lineWidth = 1.5; ctx.strokeStyle = b.color; ctx.stroke();
      const img = b.iconKey ? icon(b.iconKey) : null;
      if (img) {
        const s = bs * 0.82, ratio = img.naturalHeight / img.naturalWidth;
        const w = ratio > 1 ? s / ratio : s, hh = ratio > 1 ? s : s * ratio;
        ctx.drawImage(img, bx2 - w / 2, rowY - hh / 2, w, hh);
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
    ctx.fillText(label, cx, ly);
  }
  ctx.restore();
}

/** Pastilles affichées sur le plateau : conditions, engagement, bonus et malus. */
function statusBadges(h) {
  const out = h.conditions.map((c) => ({ ...(CONDITION_STYLE[c.nom] ?? { icon: '●', color: '#e5e7eb' }) }));
  if (h.invisible) out.push({ icon: '👻', color: '#e5e7eb', iconKey: 'states/invisible' });
  if (h.engagedWith.length) out.push({ icon: '⚔️', color: '#fbbf24', iconKey: 'states/engage' });
  if (h.mods.some((m) => m.v > 0) || h.nextAttack) out.push({ glyph: '▲', color: '#4ade80' });
  if (h.mods.some((m) => m.v < 0)) out.push({ glyph: '▼', color: '#f87171' });
  return out;
}

function shade(hex) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c) => Math.round(c * 0.45);
  return `rgb(${f(n >> 16)}, ${f((n >> 8) & 255)}, ${f(n & 255)})`;
}
