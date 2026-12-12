/**
 * Cinématique d'un héros : il enchaîne ses compétences dessinées (src/assets/heroes/<faction>/skills, cinq images
 * chacune) — ou, à défaut, ses poses de combat —, avec un éclair et une secousse à chaque impact.
 * Partagée par l'écran des factions (en fond du camp) et la fiche du héros (sur son socle).
 */
import { useEffect, useMemo, useState } from 'react';
import { heroCinematic } from './sprites';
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
