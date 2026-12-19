/**
 * Animations en boucle des zones qui restent sur le plateau (pièges posés), tant qu'elles sont actives.
 * Les bandes viennent de la planche « boucles de pièges » (docs/prompts-personnages.md § 8), découpée par
 * scripts/fx-sheet.py dans src/assets/fx/ comme les autres effets. Tant qu'une bande manque, IsoBoard dessine
 * une animation de secours à la main (flammes, bulles).
 */

/** Boucle jouée par chaque zone persistante, « nom de la compétence » → nom de la boucle. */
export const ZONE_LOOP = {
  'Piège de feu': 'piege-feu',
  Traquenard: 'piege-traquenard',
  'Sceau de lumière': 'sceau-lumiere',
  'Sceau du châtiment': 'piege-sceau',
  'Collet du vent': 'piege-vent',
  'Fumigène à vapeur': 'fumee',
  Bombardement: 'cible-bombe',
  'Aura caisse melee': 'aura-melee',
  'Aura caisse tir': 'aura-tir',
  'Aura caisse degats': 'aura-degats',
  // Onu et Sobek (docs/prompts-huitiemes-heros.md § 10).
  'Bulle d\'air': 'bulle-air',
  'Point d\'eau': 'mare',
  // Planche des boucles n° 2 (docs/prompts-personnages.md § 8 bis) : la sagaie de Dzata, la mine du Hangar.
  Sagaie: 'piege-sagaie',
  'Mine magnétique': 'piege-mine',
  // Plaque de givre des Dévian (docs/prompts-mecaniques-factions.md § 4).
  'Plaque de givre': 'plaque-givre',
  // Nappes d'ombre des Shado (shado.js, docs/prompts-shado.md § 14) : deux variantes en damier ; « -pale » joue la même
  // boucle à demi effacée, au tour où la nappe va disparaître.
  'Nappe d\'ombre': 'nappe-ombre',
  'Nappe d\'ombre (dernier tour)': 'nappe-ombre-pale',
};

/** Boucles à deux variantes, alternées d'une case à l'autre en damier (la seconde porte le suffixe « -b »). */
export const ZONE_ALT = new Set(['plaque-givre', 'nappe-ombre']);

/** Taille d'une boucle sur sa case, en part de la taille ordinaire (les nappes d'ombre, plus petites). */
export const ZONE_SCALE = { 'nappe-ombre': 0.7 };
/** Boucles centrées sur la case (le milieu de l'image), et non sur le point d'appui de la découpe. */
export const ZONE_CENTER = new Set(['nappe-ombre']);

/** Boucle « -pale » : la boucle de base, jouée à cette opacité. */
export const PALE_ALPHA = 0.5;
/** Boucle de base d'une boucle pâlie (« nappe-ombre-pale » → « nappe-ombre »), sinon la boucle elle-même. */
export const loopBase = (loop) => (loop.endsWith('-pale') ? loop.slice(0, -5) : loop);

/** Boucles qui masquent ce qu'elles couvrent (fumée) : dessinées par-dessus les héros, pas au sol. */
export const ZONE_ABOVE = new Set(['fumee']);

/** La zone se dessine-t-elle par-dessus les héros ? */
export const zoneAbove = (zone) => ZONE_ABOVE.has(zoneLoop(zone));

/** Boucle d'une zone : par son nom, sinon d'après ses effets (une brûlure fait du feu, le reste du poison). */
export function zoneLoop(zone) {
  if (ZONE_LOOP[zone.name]) return ZONE_LOOP[zone.name];
  // Péage de Sirius : son nom porte celui du héros (« Péage de Sirius »).
  if (zone.toll || zone.name?.startsWith('Péage')) return 'piege-peage';
  return (zone.effects ?? []).some((e) => e.cond === 'Brûlure') ? 'piege-feu' : 'piege-traquenard';
}

/** Durée d'une image de boucle (ms) ; les images se fondent l'une dans l'autre. */
export const LOOP_FRAME_MS = 170;

/**
 * Image à montrer `now` ms : { frame, next, mix } (mix = part de l'image suivante, 0 à 1). `seed` décale les zones
 * entre elles pour qu'elles ne battent pas en même temps.
 */
export function loopFrame(frames, now, seed = 0) {
  const t = (now + seed * 997) / LOOP_FRAME_MS;
  const frame = Math.floor(t) % frames;
  const f = t - Math.floor(t);
  // Fondu seulement sur le dernier tiers de chaque image : l'image reste nette la plupart du temps.
  const mix = f < 0.66 ? 0 : (f - 0.66) / 0.34;
  return { frame, next: (frame + 1) % frames, mix };
}

/** Emprise d'une zone : centre (coordonnées de plateau, fractionnaires) et taille en cases sur x et y. */
export function zoneBox(cells) {
  const xs = cells.map((c) => c.x), ys = cells.map((c) => c.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, nx: x1 - x0 + 1, ny: y1 - y0 + 1 };
}
