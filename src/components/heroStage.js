import { useEffect, useState } from 'react';
import { factionSocle, heroFloat, heroImageUrl, presentScale } from './sprites';

// Scène de présentation d'un héros sur le socle de sa faction (sélection, fiche du héros).
// Le socle suit le héros : sa largeur est proportionnelle à la taille du héros (STAGE_K fois sa hauteur), et plus
// large encore pour un héros large (ailes, arme), qui ne déborde ainsi jamais du plateau. Le tout tient dans la
// case (unités cqh/cqw : la case doit être `container-type: size`) ; les pieds sont au milieu du plateau.
const STAGE_K = 0.85; // largeur du socle / hauteur du héros, pour un héros de silhouette ordinaire
const MAX_WIDE = 0.85; // largeur du héros / largeur du socle, au plus
const OVERHANG = new Set(['Azrok']); // héros dont la silhouette prend toute la largeur du socle (ailes)
const ROOM_H = 0.86, ROOM_W = 0.98; // part de la case que la scène peut occuper

const aspects = new Map(); // url → largeur / hauteur de l'image, une fois chargée

/** Rapport largeur / hauteur de l'image (0.8 en attendant son chargement). */
export function useImageAspect(url) {
  const [, bump] = useState(0);
  useEffect(() => {
    if (!url || aspects.has(url)) return undefined;
    let live = true;
    const img = new Image();
    img.onload = () => { aspects.set(url, img.naturalWidth / img.naturalHeight); if (live) bump((n) => n + 1); };
    img.src = url;
    return () => { live = false; };
  }, [url]);
  return aspects.get(url) ?? 0.8;
}

/**
 * Variables CSS de la scène : --hh (hauteur du héros), --stw (largeur du socle), --lift (pieds au-dessus du bas de
 * la case), --float (pieds d'un héros volant au-dessus du socle) ; `sink` : part de la largeur du socle qui passe sous le bas de la case.
 */
export function useHeroStage(hero, { sink = 0 } = {}) {
  const ar = useImageAspect(heroImageUrl(hero));
  const socle = factionSocle(hero);
  const feet = socle?.feet ?? 0.2;
  const hs = presentScale(hero);
  // Azrok : ses ailes d'encre vont jusqu'aux bords du socle, sans la marge des autres héros larges (sinon il paraît petit).
  const over = OVERHANG.has(hero?.nom);
  const k = Math.max(STAGE_K, ar / (over ? 1 : MAX_WIDE));
  const lift = k * (feet - sink); // hauteur du sol (le plateau du socle), en part de la hauteur du héros
  const float = heroFloat(hero); // héros volant : ses pieds restent au-dessus du plateau
  const r = (n) => +n.toFixed(4);
  const pc = (n) => +(n * 100).toFixed(2); // part de la case → unités cqh / cqw
  // Taille d'un héros ordinaire (hs = 1) dans la case, puis plafonds propres à ce héros (hauteur et largeur).
  const full = `min(${pc(ROOM_H / (1 + STAGE_K * (feet - sink)))}cqh, ${pc(ROOM_W / STAGE_K)}cqw)`;
  const hh = `min(calc(${r(hs)} * ${full}), ${pc(ROOM_H / (1 + lift + float))}cqh, ${pc(ROOM_W / k)}cqw)`;
  return {
    socle,
    style: { '--hh': hh, '--stw': `calc(${r(k)} * var(--hh))`, '--lift': `calc(${r(lift)} * var(--hh))`, '--float': `calc(${r(float)} * var(--hh))`, '--sink': sink },
  };
}
