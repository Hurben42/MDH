/**
 * Cinématique d'un héros : il enchaîne ses compétences dessinées (src/assets/heroes/<faction>/skills, cinq images
 * chacune) — ou, à défaut, ses poses de combat —, avec un éclair et une secousse à chaque impact.
 * Partagée par l'écran des factions (en fond du camp) et la fiche du héros (sur son socle).
 * En fond du camp, l'animation de sélection du héros (SelectionPlayer), plus nette, passe d'abord quand elle existe.
 */
import { useEffect, useMemo, useState } from 'react';
import { heroCinematic, heroSelectionAnim } from './sprites';
import './cinematic.css';

/** Durées (ms) des cinq images d'une animation de compétence : élan, impact (3e image) tenu, puis la fin. */
const STEP_MS = [150, 130, 300, 140, 420];

/**
 * Lecteur : un SVG dont l'unité est la taille du héros, le point (0, 0) sous ses pieds. `first` : la compétence jouée
 * en premier ; `max` : nombre de compétences enchaînées ; `onCaption` reçoit le nom du sort en cours.
 */
export function CinePlayer({ hero, first, max = 3, viewBox = '-0.95 -1.32 1.9 1.38', className = '', caption = false }) {
  const { poses, skills } = useMemo(() => heroCinematic(hero), [hero]);
  const steps = useMemo(() => {
    const ordered = [...skills].sort((a, b) => (b.name === first) - (a.name === first)).slice(0, max);
    const idle = poses.idle && { ...poses.idle, ms: 650 };
    const out = [];
    if (ordered.length) {
      for (const s of ordered) {
        if (idle) out.push(idle);
        s.frames.forEach((fr, i) => out.push({ ...fr, ref: s.ref, ms: STEP_MS[i], hit: i === 2, caption: s.name }));
      }
    } else if (poses.prep && poses.strike) {
      out.push(idle ?? { ...poses.prep, ms: 650 }, { ...poses.prep, ms: 380 }, { ...poses.strike, ms: 700, hit: true });
    }
    return out;
  }, [poses, skills, first, max]);
  // Tailles naturelles, chargées d'avance : rien ne clignote au premier passage.
  const [sizes, setSizes] = useState({});
  useEffect(() => {
    let alive = true;
    for (const s of steps) {
      const img = new Image();
      img.onload = () => alive && setSizes((m) => (m[s.url] ? m : { ...m, [s.url]: [img.naturalWidth, img.naturalHeight] }));
      img.src = s.url;
    }
    return () => { alive = false; };
  }, [steps]);
  const ready = steps.length > 0 && steps.every((s) => sizes[s.url]);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!ready) return undefined;
    const t = setTimeout(() => setI((k) => (k + 1) % steps.length), steps[i % steps.length].ms);
    return () => clearTimeout(t);
  }, [ready, i, steps]);
  if (!ready) return null;
  const step = steps[i % steps.length];
  const size = sizes[step.url];
  return (
    <>
      <svg className={`cine-stage ${className}`} viewBox={viewBox} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <ellipse className="cine-floor" cx="0" cy="0" rx=".5" ry=".08" />
        <g key={i} className={step.hit ? 'cine-shake' : undefined}>
          <image href={step.url} x={-step.ax / step.ref} y={-step.ay / step.ref} width={size[0] / step.ref} height={size[1] / step.ref} />
        </g>
      </svg>
      {step.hit && <span key={`f${i}`} className="cine-flash" aria-hidden="true" />}
      {caption && step.caption && <span key={step.caption} className="cine-caption">{step.caption}</span>}
    </>
  );
}

/**
 * Mesure la première image d'une planche de sélection (la pose de repos) : hauteur du héros (`ref`, l'étalon de
 * taille) et point d'appui (ax, ay), le milieu du bas de la silhouette, comme le script qui cale la planche.
 */
function measureStrip(img, frames) {
  const fw = Math.round(img.naturalWidth / frames), fh = img.naturalHeight;
  const flat = { fw, fh, ref: fh, ax: fw / 2, ay: fh };
  try {
    const c = document.createElement('canvas');
    c.width = fw; c.height = fh;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, fw, fh, 0, 0, fw, fh);
    const d = ctx.getImageData(0, 0, fw, fh).data;
    const solid = (x, y) => d[(y * fw + x) * 4 + 3] > 128;
    let y0 = -1, y1 = -1;
    for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) if (solid(x, y)) { if (y0 < 0) y0 = y; y1 = y; break; }
    if (y0 < 0) return flat;
    const band = Math.max(2, Math.round((y1 - y0 + 1) * 0.06));
    let x0 = fw, x1 = 0;
    for (let y = y1 - band + 1; y <= y1; y++) for (let x = 0; x < fw; x++) if (solid(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
    return { fw, fh, ref: y1 - y0 + 1, ax: (x0 + x1) / 2, ay: y1 + 1 };
  } catch { return flat; }
}

/** Durées (ms) de l'enchaînement de combat qui suit l'animation de sélection : repos, élan, frappe. */
const POSE_MS = { idle: 500, prep: 380, strike: 700 };

/**
 * Présentation du héros en fond du camp : son animation de sélection, puis ses poses de combat (repos, élan, frappe
 * avec éclair et secousse), en boucle. Une des deux peut manquer : l'autre tourne seule.
 */
export function SelectionPlayer({ hero, viewBox = '-0.95 -1.32 1.9 1.38', className = '' }) {
  const anim = heroSelectionAnim(hero);
  const { poses } = useMemo(() => heroCinematic(hero), [hero]);
  const [strip, setStrip] = useState(null);
  useEffect(() => {
    if (!anim) return undefined;
    let alive = true;
    const img = new Image();
    img.onload = () => alive && setStrip({ url: anim.url, ...measureStrip(img, anim.frames) });
    img.src = anim.url;
    return () => { alive = false; };
  }, [anim]);
  const fight = useMemo(() => (poses.prep && poses.strike
    ? [poses.idle && { ...poses.idle, ms: POSE_MS.idle }, { ...poses.prep, ms: POSE_MS.prep }, { ...poses.strike, ms: POSE_MS.strike, hit: true },
      poses.idle && { ...poses.idle, ms: POSE_MS.idle }].filter(Boolean)
    : []), [poses]);
  // Tailles naturelles des poses, chargées d'avance : rien ne clignote au premier passage.
  const [sizes, setSizes] = useState({});
  useEffect(() => {
    let alive = true;
    for (const f of fight) {
      const img = new Image();
      img.onload = () => alive && setSizes((m) => (m[f.url] ? m : { ...m, [f.url]: [img.naturalWidth, img.naturalHeight] }));
      img.src = f.url;
    }
    return () => { alive = false; };
  }, [fight]);
  const stripReady = !!anim && strip?.url === anim.url;
  const steps = useMemo(() => [
    ...(stripReady ? Array.from({ length: anim.frames }, (_, k) => ({ frame: k, ms: anim.ms })) : []),
    ...(fight.every((f) => sizes[f.url]) ? fight : []),
  ], [stripReady, anim, fight, sizes]);
  const ready = steps.length > 0 && (stripReady || !anim);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!ready) return undefined;
    const t = setTimeout(() => setI((k) => (k + 1) % steps.length), steps[i % steps.length].ms);
    return () => clearTimeout(t);
  }, [ready, i, steps]);
  if (!ready) return null;
  const step = steps[i % steps.length];
  return (
    <>
      <svg className={`cine-stage ${className}`} viewBox={viewBox} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <ellipse className="cine-floor" cx="0" cy="0" rx=".5" ry=".08" />
        {step.url ? (
          <g key={i} className={step.hit ? 'cine-shake' : undefined}>
            <image href={step.url} x={-step.ax / step.ref} y={-step.ay / step.ref} width={sizes[step.url][0] / step.ref} height={sizes[step.url][1] / step.ref} />
          </g>
        ) : (
          <svg x={-strip.ax / strip.ref} y={-strip.ay / strip.ref} width={strip.fw / strip.ref} height={strip.fh / strip.ref}
            viewBox={`${step.frame * strip.fw} 0 ${strip.fw} ${strip.fh}`} preserveAspectRatio="none">
            <image href={strip.url} width={strip.fw * anim.frames} height={strip.fh} />
          </svg>
        )}
      </svg>
      {step.hit && <span key={`f${i}`} className="cine-flash" aria-hidden="true" />}
    </>
  );
}
