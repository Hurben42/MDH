/**
 * Dé à six faces en 3D : il entre en tournoyant depuis le côté, rebondit, puis s'immobilise sur `value`
 * (animation d'environ 1,5 s, décalée de `index` × 120 ms). Initiative, esquive…
 */
import './die3d.css';

const FACES = [1, 2, 3, 4, 5, 6];
/** Points de chaque face, sur une grille 3 × 3 numérotée de 1 à 9. */
const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
/** Rotation du cube (X, Y en degrés) qui amène chaque face devant. */
const SHOW = { 1: [0, 0], 2: [90, 0], 3: [0, -90], 4: [0, 90], 5: [-90, 0], 6: [0, 180] };
/** Tours que fait chaque dé en l'air : deux dés ne tournent jamais pareil. */
const SPIN = [{ sx: 1080, sy: 720, sz: 200, tilt: -7 }, { sx: 720, sy: 1440, sz: -260, tilt: 9 }];

/** Dé à six faces en 3D : il entre en tournoyant, rebondit, puis s'immobilise sur `value`. */
export default function Die3D({ value, index = 0, size }) {
  const [rx, ry] = SHOW[value];
  const spin = SPIN[index % SPIN.length];
  return (
    <span className="idie-slot" style={{
      ...(size ? { '--s': `${size}px` } : {}), '--i': index, '--rx': `${rx}deg`, '--ry': `${ry}deg`,
      '--sx': `${spin.sx}deg`, '--sy': `${spin.sy}deg`, '--sz': `${spin.sz}deg`, '--tilt': `${spin.tilt}deg`,
    }}>
      <span className="idie-shadow" />
      <span className="idie-fly">
        <span className="idie">
          {/* Noyau plein, juste sous les faces : il bouche les coins arrondis, le dé n'est pas creux. */}
          {FACES.map((f) => <span key={`core-${f}`} className={`idie-core f${f}`} />)}
          {FACES.map((f) => (
            <span key={f} className={`idie-face f${f}`}>
              {Array.from({ length: 9 }, (_, k) => <i key={k} className={PIPS[f].includes(k + 1) ? 'on' : ''} />)}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}
