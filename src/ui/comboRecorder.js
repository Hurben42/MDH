/**
 * Plans des cours de faction (développement seulement, voir scripts/combo-clips.mjs).
 * « ?lecon=faction-<slug>&film=<slug>&port=5198 » : la leçon se joue toute seule (coups de src/tutorial/factions/demos.js)
 * et une caméra de cinéma la filme : elle suit le héros qui agit, zoome sur les coups, met les bandes noires, un carton
 * de titre et le nom de chaque compétence. Le film (webm) et les plans fixes (webp, aux moments forts) partent au script.
 */
import { DEMOS } from '../tutorial/factions/demos.js';
import { FACTION_LESSONS } from '../tutorial/factionLessons.js';
import { FACTIONS_INFO } from '../data/factionsInfo.js';

const q = new URLSearchParams(window.location.search);
const slug = q.get('film'), port = q.get('port') ?? '5198';
const lesson = FACTION_LESSONS.find((l) => l.id === `faction-${slug}`);
const info = FACTIONS_INFO[lesson?.faction] ?? { nom: slug, color: '#f2c46b' };
const W = 1280, H = 720, BAR = 54;
const ARENA_EVENTS = new Set(['BISON_CHARGE', 'HERD_RUN', 'HIVE_WAKE', 'HANDS_RISE', 'TIDE', 'ICE_STORM', 'AUGURE_OMEN']);

const say = (m) => fetch(`http://localhost:${port}/log?m=${encodeURIComponent(m)}`).catch(() => {});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const board = () => [...document.querySelectorAll('canvas')].filter((c) => c !== out)
  .sort((a, b) => b.width * b.height - a.width * a.height)[0];
const game = () => window.__mdh?.game;
const hero = (id) => game()?.heroes.find((h) => h.id === id);
const plain = (t) => (t ?? '').replace(/\*\*/g, '');

const out = document.createElement('canvas');
out.width = W; out.height = H;
Object.assign(out.style, { position: 'fixed', left: '-99999px', top: '0' });
document.body.appendChild(out);
const ctx = out.getContext('2d');

// Caméra : centre et zoom visés, puis suivis en douceur.
const cam = { x: null, y: null, z: 1.4, tx: null, ty: null, tz: 1.5, until: 0 };
let title = { t0: performance.now(), on: true };
let banner = null; // { who, what, t0 }
let caption = '';

/** Centre d'écran (px CSS du canvas) d'un ou deux héros. */
function spot(ids) {
  const c = board();
  const to = c?.__toScreen;
  const hs = ids.map(hero).filter(Boolean);
  if (!to || !hs.length) return null;
  const pts = hs.map((h) => to(h.x, h.y));
  return { x: pts.reduce((n, p) => n + p.px, 0) / pts.length, y: pts.reduce((n, p) => n + p.py, 0) / pts.length - 30 };
}
function aim(ids, z, ms = 2600) {
  const p = spot(ids);
  if (!p) return;
  cam.tx = p.x; cam.ty = p.y; cam.tz = z; cam.until = performance.now() + ms;
}

let frames = 0, last = 0;
function draw(now) {
  frames += 1;
  const dt = Math.min(0.1, last ? (now - last) / 1000 : 1 / 30); last = now;
  const c = board();
  if (c && c.clientWidth) {
    const s = c.width / c.clientWidth, cw = c.clientWidth, ch = c.clientHeight;
    // Sans consigne récente, la caméra suit le héros actif (celui de l'adversaire aussi), d'un peu plus loin.
    if (now > cam.until) {
      const g = game();
      const p = g?.activeHeroId ? spot([g.activeHeroId]) : null;
      if (p) { cam.tx = p.x; cam.ty = p.y; cam.tz = 2.1; } else { cam.tx = cw / 2; cam.ty = ch / 2; cam.tz = 1.5; }
    }
    if (cam.x == null) { cam.x = cam.tx ?? cw / 2; cam.y = cam.ty ?? ch / 2; }
    const k = 1 - Math.exp(-dt * 1.6);
    cam.x += ((cam.tx ?? cw / 2) - cam.x) * k; cam.y += ((cam.ty ?? ch / 2) - cam.y) * k; cam.z += (cam.tz - cam.z) * k;
    let vw = cw / cam.z, vh = vw * 9 / 16;
    if (vh > ch) { vh = ch; vw = vh * 16 / 9; }
    const sx = Math.max(0, Math.min(cw - vw, cam.x - vw / 2)), sy = Math.max(0, Math.min(ch - vh, cam.y - vh / 2));
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    ctx.drawImage(c, sx * s, sy * s, vw * s, vh * s, 0, 0, W, H);
  }
  // Bandes noires, vignette.
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.85);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.45)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, BAR); ctx.fillRect(0, H - BAR, W, BAR);
  // Consigne de la leçon, en sous-titre.
  if (caption) {
    ctx.font = '500 19px Georgia, serif'; ctx.fillStyle = 'rgba(240,228,205,.92)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(caption.length > 120 ? `${caption.slice(0, 117)}…` : caption, W / 2, H - BAR / 2);
  }
  // Nom de la compétence : bandeau qui glisse depuis la gauche.
  if (banner) {
    const t = (now - banner.t0) / 1000;
    if (t > 3.2) banner = null;
    else {
      const a = Math.min(1, t / 0.25, (3.2 - t) / 0.4), x = -420 + Math.min(1, t / 0.3) * 460;
      ctx.save(); ctx.globalAlpha = a;
      const gr = ctx.createLinearGradient(x, 0, x + 520, 0);
      gr.addColorStop(0, 'rgba(10,7,4,.92)'); gr.addColorStop(0.75, 'rgba(10,7,4,.75)'); gr.addColorStop(1, 'rgba(10,7,4,0)');
      ctx.fillStyle = gr; ctx.fillRect(x - 40, H - BAR - 130, 560, 92);
      ctx.fillStyle = info.color; ctx.fillRect(x - 40, H - BAR - 130, 560, 3);
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.font = '600 18px Georgia, serif'; ctx.fillStyle = '#d8c8a6'; ctx.fillText(banner.who.toUpperCase(), x, H - BAR - 98);
      ctx.font = 'bold 40px Georgia, serif'; ctx.fillStyle = '#fff3d2';
      ctx.shadowColor = info.color; ctx.shadowBlur = 18; ctx.fillText(banner.what, x, H - BAR - 54);
      ctx.restore();
    }
  }
  // Carton de titre.
  if (title.on) {
    const t = (now - title.t0) / 1000;
    if (t > 3.6) title.on = false;
    else {
      const a = Math.min(1, t / 0.5, (3.6 - t) / 0.6);
      ctx.save(); ctx.globalAlpha = a;
      ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(0, H / 2 - 90, W, 180);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '600 20px Georgia, serif'; ctx.fillStyle = '#d8c8a6'; ctx.fillText('COURS DE FACTION', W / 2, H / 2 - 52);
      ctx.font = 'bold 64px Georgia, serif'; ctx.fillStyle = info.color; ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 16;
      ctx.fillText(info.nom, W / 2, H / 2 + 4);
      ctx.shadowBlur = 0; ctx.font = 'italic 24px Georgia, serif'; ctx.fillStyle = '#f2e6cc'; ctx.fillText(lesson?.title ?? '', W / 2, H / 2 + 56);
      ctx.restore();
    }
  }
  requestAnimationFrame(draw);
}

/** Plan fixe : l'image du film à cet instant, envoyée au script. */
let shot = 0;
function still(label) {
  shot += 1;
  const n = shot;
  out.toBlob((b) => fetch(`http://localhost:${port}/still?n=${n}&label=${encodeURIComponent(label)}`, { method: 'POST', body: b }).catch(() => {}), 'image/png');
}

/** Ferme les annonces (bison, saison, lune…) après le temps de les voir. */
async function closeAnnouncements() {
  for (let k = 0; k < 6; k++) {
    const modal = document.querySelector('.lv-modal, .round-modal, .aw-modal');
    if (!modal) return;
    await sleep(2400);
    const btn = [...modal.querySelectorAll('button')].pop();
    if (!btn) return;
    // L'effet de l'arène se joue sur tout le plateau : plan large.
    const c = board();
    if (c) { cam.tx = c.clientWidth / 2; cam.ty = c.clientHeight / 2; cam.tz = 1.25; cam.until = performance.now() + 3600; }
    btn.click();
    await sleep(3200);
  }
}

async function play() {
  const moves = DEMOS[slug] ?? [];
  await sleep(4200); // carton de titre
  for (const m of moves) {
    // Lectures : la consigne s'affiche le temps de la lire, puis « Suivant ».
    for (let k = 0; k < 8; k++) {
      await closeAnnouncements();
      caption = plain(document.querySelector('.tb-text')?.textContent);
      const nb = document.querySelector('.tb-next');
      if (nb && /Suivant/.test(nb.textContent)) { await sleep(2600); nb.click(); await sleep(500); continue; }
      const g = game();
      const mine = g && ((g.phase === 'BATTLE' && g.currentPlayer === 'A') || (g.phase === 'CLEANUP' && m.type === 'OFFER'));
      if (mine || ARENA_EVENTS.has(m.type)) break;
      await sleep(900);
    }
    caption = plain(document.querySelector('.tb-text')?.textContent);
    if (ARENA_EVENTS.has(m.type)) { await closeAnnouncements(); continue; }
    const g = game();
    const active = g?.activeHeroId;
    if (m.type === 'ACTIVATE') aim([m.heroId], 2.4, 1800);
    if (['MELEE', 'RANGED', 'USE_SKILL'].includes(m.type)) {
      const h = hero(active);
      const what = m.type === 'USE_SKILL' ? h?.competences?.[m.index]?.nom ?? 'Compétence' : m.type === 'MELEE' ? 'Attaque' : 'Tir';
      banner = { who: h?.nom ?? '', what, t0: performance.now() };
      aim([active, m.targetId].filter(Boolean), m.targetId ? 2.6 : 2.4, 3600);
      await sleep(600);
    }
    if (m.type === 'MOVE') aim([active], 2.2, 2200);
    window.__mdh.dispatch(m);
    const strong = ['MELEE', 'RANGED', 'USE_SKILL', 'OFFER'].includes(m.type);
    if (strong) { await sleep(1300); still(banner?.what ?? m.type); await sleep(2000); } else await sleep(m.type === 'MOVE' ? 1900 : 900);
  }
  // Fin : la dernière consigne, puis le bilan.
  for (let k = 0; k < 4; k++) {
    caption = plain(document.querySelector('.tb-text')?.textContent);
    const nb = document.querySelector('.tb-next');
    if (!nb || !/Suivant/.test(nb.textContent)) break;
    await sleep(2600); nb.click(); await sleep(500);
  }
  caption = '';
  cam.tz = 1.5; cam.until = performance.now() + 4000; cam.tx = null;
  await sleep(2500);
}

async function start() {
  for (let k = 0; k < 60 && !(board()?.__toScreen && game()); k++) await sleep(250);
  if (!lesson || !board()) { say(`leçon ou plateau introuvable (${slug})`); return; }
  say(`film de ${slug}`);
  const t0 = performance.now();
  setInterval(() => say(`${((performance.now() - t0) / 1000).toFixed(0)} s, ${frames} images`), 10000);
  requestAnimationFrame(draw);
  const mime = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find((m) => MediaRecorder.isTypeSupported(m));
  const rec = new MediaRecorder(out.captureStream(30), { mimeType: mime, videoBitsPerSecond: 10_000_000 });
  const chunks = [];
  rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
  rec.onstop = () => fetch(`http://localhost:${port}/video`, { method: 'POST', body: new Blob(chunks, { type: 'video/webm' }) }).catch(() => {});
  rec.start(250);
  title = { t0: performance.now(), on: true };
  window.addEventListener('error', (e) => say(`erreur : ${e.message}`));
  try { await play(); } catch (e) { say(`erreur : ${e.message}`); }
  rec.stop();
  say('fini');
}
// Un seul tournage par page (le module peut être évalué deux fois en développement).
if (slug && !window.__comboFilm) { window.__comboFilm = true; start(); }
