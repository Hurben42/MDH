/**
 * Effets au sol des compétences de zone : quelle planche d'effets jouer (src/assets/fx, découpées par
 * scripts/fx-sheet.py) et à quel rythme. Un même effet sert à plusieurs compétences.
 */

/** Effet joué par chaque compétence, « Héros|Compétence » → nom de l'effet. */
export const SKILL_FX = {
  'Aata|Saccageur': 'seisme', 'Berim|Tremblements': 'seisme', 'Hunapo|Saut brutal': 'seisme', 'Virgil|Bond dévastateur': 'seisme',
  'Baldur|Pétarade': 'explosion', 'Muryn|Pluie explosive': 'explosion', 'Jikh|Bombardement': 'explosion',
  'Trakna|Piège de feu': 'brasier', 'Brakkar|Piège de feu': 'brasier', 'Kaliana|Rayon brûlant': 'brasier', 'Trakna|Souffle aveuglant': 'brasier',
  'Jikh|Enflammade': 'brasier',
  'Sukel|Pluie contagieuse': 'poison', 'Koav|Nid de vipères': 'poison', 'Faria|Traquenard': 'poison', 'Galmir|Paralysie': 'poison',
  'Thorak|Cri barbare': 'onde', 'Bawal|Chef de meute': 'onde', 'Malfuri|Rugissement': 'onde', 'Jikh|Cri intimidant': 'onde',
  'Gramdah|Colère des dieux': 'foudre', 'Bawal|Court-jus': 'foudre',
  'Hunapo|Bain de sang': 'sang', 'Thorak|Double tranchant': 'sang', 'Berim|Coup de tête': 'sang', 'Malfuri|Griffure infectée': 'sang',
  'Galmir|Visée chirurgicale': 'sang', 'Faria|Salve ravageuse': 'sang',
  'Sukel|Tempête de l\'ombre': 'ombre', 'Marama|Tapi dans l\'ombre': 'ombre',
  'Baldur|Brume': 'fumee', 'Brakkar|Enfumage': 'fumee',
  'Koav|Eclaboussure': 'peinture',
  'Aata|Souffre douleur': 'taillade', 'Aata|Tranchoir courroucé': 'taillade', 'Hönur|Donnant donnant': 'taillade',
  'Kujom|Vol plané': 'taillade', 'Duna|Casse genoux': 'taillade', 'Berim|Grappin': 'taillade',
  'Frigg|Mauvais présage': 'malediction', 'Frigg|Dormez!': 'malediction', 'Frigg|Chant envoutant': 'malediction',
  'Faria|Hébétement': 'malediction', 'Gramdah|À bout de souffle': 'malediction', 'Duna|Droit dans les yeux': 'malediction',
  'Hönur|Brise glaciale': 'givre',
  'Galmir|Tir multiple': 'fleches',
  'Malfuri|Enraciner': 'racines',
  // Aura dorée : les bonus donnés aux alliés, et ceux que le héros se donne à lui-même.
  'Thorak|Frisson': 'aura', 'Hönur|Porte étendard': 'aura', 'Trakna|Feu de joie': 'aura',
  'Kujom|Oeil du faucon': 'aura', 'Kujom|Griffes acérées': 'aura', 'Marama|Griffes acérées': 'aura', 'Koav|Vélocité': 'aura',
  'Aata|Hurlements anciens': 'aura', 'Baldur|Tir frénétique': 'aura', 'Baldur|Combustion': 'aura', 'Thorak|Allonge': 'aura',
  'Bawal|Charge électrique': 'aura', 'Muryn|Déluge': 'aura', 'Muryn|Assaut': 'aura', 'Muryn|Détermination sanglante': 'aura',
  'Berim|Jeu de jambe': 'aura', 'Duna|Double lame': 'aura', 'Nerdaël|Reflet lunaire': 'aura', 'Galmir|Flèche mortelle': 'aura',
  'Hönur|Hurlement barbare': 'aura', 'Virgil|Balafre': 'aura', 'Virgil|Mutilation': 'aura', 'Virgil|Paix intérieure': 'aura',
  'Malfuri|Métamorphose': 'aura', 'Sukel|Chemin de croix': 'aura',
  // Vent : les bonus de déplacement.
  'Gramdah|Vent violent': 'vent', 'Kujom|Migration': 'vent', 'Hunapo|Rage': 'vent', 'Galmir|Marcheur avisé': 'vent',
  'Hönur|Chaud devant': 'vent', 'Nerdaël|Rapidité féline': 'vent',
  'Faria|Camouflage': 'fumee',
  'Nerdaël|Eau de source': 'eau', 'Gramdah|Purificateur': 'eau', 'Brakkar|Regain': 'eau', 'Nerdaël|Sommeil réparateur': 'eau',
  'Frigg|Purgatoire': 'eau',
  // Nécro.
  'Alfred|Marionnette': 'malediction',
  'Herni|Croc de chaîne': 'taillade', 'Herni|Ventre spectral': 'onde', 'Herni|Hachoir': 'taillade', 'Herni|Festin d\'âmes': 'sang',
  'Slam|Ruée': 'taillade', 'Slam|Tourbillon rouillé': 'taillade', 'Slam|Exécution': 'taillade',
};

/**
 * Zones qui ne viennent pas d'une compétence du même nom (explosion d'un Sprit, Fracas) : nom de la zone → effets
 * possibles, le premier dont la bande existe (la bande propre, puis un effet existant en attendant).
 */
export const AREA_FX = {
  'Sprit de feu': ['sprit-feu', 'brasier'],
  'Sprit d\'air': ['sprit-air', 'vent'],
  Fracas: ['seisme'],
};

/**
 * Mise en scène de chaque effet.
 *  over  : dessiné tout entier par-dessus les héros (ce qui éclate ou tombe du ciel) ; sinon l'effet entoure
 *          les héros : sa moitié arrière derrière eux, sa moitié avant devant ;
 *  glow  : repassé en lumière additive, pour ce qui éclaire ;
 *  shake : secousse du plateau à l'apogée, en fraction de case.
 */
export const FX_STYLE = {
  seisme: { shake: 0.06 },
  explosion: { over: true, glow: 0.35, shake: 0.03 },
  brasier: { glow: 0.3 },
  poison: {},
  onde: {},
  foudre: { over: true, glow: 0.5 },
  sang: {},
  ombre: {},
  fumee: { over: true },
  peinture: {},
  taillade: { over: true, glow: 0.3 },
  malediction: {},
  givre: {},
  fleches: { over: true },
  racines: {},
  aura: { glow: 0.35 },
  vent: {},
  eau: { glow: 0.2 },
  'sprit-feu': { over: true, glow: 0.3, shake: 0.02 },
  'sprit-air': { glow: 0.2 },
};

/** Durée de chaque image (ms) : départ, montée, apogée, retombée, dernières traces (qui s'effacent). */
export const FX_FRAME_MS = [110, 140, 260, 200, 450];
export const FX_TOTAL_MS = FX_FRAME_MS.reduce((a, b) => a + b, 0);
/** L'effet part un peu après le geste du lanceur. */
export const FX_DELAY_MS = 180;

/**
 * Où en est un effet `elapsed` ms après son départ : image à montrer, opacité, grossissement et force de la
 * secousse (0 à 1). null avant le départ et une fois l'effet terminé.
 */
export function fxFrame(elapsed, frames = FX_FRAME_MS.length) {
  if (elapsed < 0 || elapsed >= FX_TOTAL_MS) return null;
  let index = 0, t = elapsed;
  while (t >= FX_FRAME_MS[index]) { t -= FX_FRAME_MS[index]; index += 1; }
  const p = t / FX_FRAME_MS[index];
  const last = index === FX_FRAME_MS.length - 1;
  return {
    index: Math.min(index, frames - 1),
    alpha: last ? 1 - p * p : 1,
    // Chaque image arrive un peu petite et se détend : l'animation paraît moins saccadée.
    scale: 1 - 0.06 * (1 - Math.min(1, p * 3)),
    shake: index === 1 ? p : index === 2 ? 1 - p * 0.5 : index === 3 ? 0.5 * (1 - p) : 0,
  };
}

/** Au-delà de ce nombre de cases, une zone couvre le plateau : l'effet se joue sur le lanceur, pas étiré dessus. */
export const FX_MAX_CELLS = 40;

/**
 * Effet de la compétence (ou de la zone) `name` lancée par le héros `nom`, ou undefined. `has` : l'effet a-t-il ses
 * images (pour choisir parmi les effets possibles d'une zone).
 */
export const skillFx = (nom, name, has = () => true) => SKILL_FX[`${nom}|${name}`] ?? AREA_FX[name]?.find(has);

/** Sprits : délai entre deux Sprits qui apparaissent, puis temps avant qu'ils n'explosent tous ensemble (ms). */
export const SPRIT_STEP_MS = 260, SPRIT_HOLD_MS = 520;
