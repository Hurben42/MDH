/**
 * Effets au sol des compétences de zone : quelle planche d'effets jouer (src/assets/fx, découpées par
 * scripts/fx-sheet.py) et à quel rythme. Un même effet sert à plusieurs compétences.
 */

/** Effet joué par chaque compétence, « Héros|Compétence » → nom de l'effet. */
export const SKILL_FX = {
  'Aata|Saccageur': 'seisme', 'Berim|Tremblements': 'seisme', 'Hunapo|Saut brutal': 'seisme', 'Virgil|Bond dévastateur': 'seisme',
  'Baldur|Pétarade': 'explosion', 'Muryn|Pluie explosive': 'explosion', 'Jikh|Bombardement': 'explosion', 'Zefyn|Bombardement': 'explosion',
  'Trakna|Piège de feu': 'brasier', 'Brakkar|Piège de feu': 'brasier', 'Kaliana|Rayon brûlant': 'brasier', 'Trakna|Souffle aveuglant': 'brasier',
  'Jikh|Enflammade': 'brasier',
  'Sukel|Pluie contagieuse': 'poison', 'Koav|Nid de vipères': 'poison', 'Faria|Traquenard': 'poison', 'Galmir|Paralysie': 'poison',
  'Thorak|Cri barbare': 'onde', 'Bawal|Chef de meute': 'onde', 'Jikh|Cri intimidant': 'onde',
  'Gramdah|Colère des dieux': 'foudre', 'Bawal|Court-jus': 'foudre',
  'Hunapo|Bain de sang': 'sang', 'Thorak|Double tranchant': 'sang', 'Berim|Coup de tête': 'sang', 'Malfuri|Griffure infectée': 'sang',
  'Galmir|Visée chirurgicale': 'sang', 'Faria|Salve ravageuse': 'sang',
  'Sukel|Tempête de l\'ombre': 'ombre', 'Marama|Tapi dans l\'ombre': 'ombre',
  'Baldur|Brume': 'fumee', 'Brakkar|Enfumage': 'fumee',
  'Koav|Eclaboussure': 'peinture',
  'Aata|Souffre douleur': 'taillade', 'Hönur|Donnant donnant': 'taillade',
  'Kujom|Vol plané': 'taillade', 'Duna|Casse genoux': 'taillade', 'Duna|Volte-face': 'taillade', 'Berim|Grappin': 'taillade',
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
  'Berim|Jeu de jambe': 'aura', 'Nerdaël|Reflet lunaire': 'aura', 'Galmir|Flèche mortelle': 'aura',
  'Hönur|Hurlement barbare': 'aura', 'Virgil|Balafre': 'aura', 'Virgil|Mutilation': 'aura', 'Virgil|Paix intérieure': 'aura',
  'Malfuri|Métamorphose': 'aura', 'Sukel|Chemin de croix': 'aura',
  // Vent : les bonus de déplacement.
  'Gramdah|Vent violent': 'vent', 'Kujom|Migration': 'vent', 'Hunapo|Rage': 'vent', 'Galmir|Marcheur avisé': 'vent',
  'Hönur|Chaud devant': 'vent', 'Nerdaël|Rapidité féline': 'vent',
  'Faria|Oracle de l\'Ours': 'fumee',
  'Nerdaël|Eau de source': 'eau', 'Gramdah|Purificateur': 'eau', 'Brakkar|Regain': 'eau', 'Nerdaël|Sommeil réparateur': 'eau',
  'Frigg|Purgatoire': 'eau',
  // Renforts Gnomes.
  'Groum|Flaque gluante': 'flaque-gluante', 'Groum|Drain mécanique': 'drain', 'Groum|Surpression': 'poison',
  'Groum|Bottes à ressort': 'vent', 'Brumin|Ancrage': 'aura', 'Brumin|Poing mécanique': 'taillade', 'Brumin|Salve rotative': 'fleches',
  // Renforts Nalga.
  'Kraama|Bombe d\'encre': 'fumee', 'Kraama|Lacération': 'sang', 'Kraama|Danse des abysses': 'taillade',
  'Vanatü|Lame de fond': 'vague', 'Vanatü|Pluie battante': 'pluie', 'Vanatü|Donnant donnant': 'seisme',
  // Renforts Kawap.
  'Séí|Tempête de sable': 'sable', 'Séí|Ensevelissement': 'seisme', 'Krimah|Brise-armure': 'taillade',
  // Nécro.
  'Alfred|Marionnette': 'malediction',
  'Blac|Biffure': 'peinture', 'Blac|Papyrus volants': 'papyrus', 'Blac|Point final': 'peinture',
  'Oka|Coupe-papier': 'taillade', 'Oka|Verdict gravé': 'plumes',
  'Kalha|Crevasse de lave': 'lave', 'Kalha|Coup de massue': 'seisme', 'Kalha|Éruption': 'lave',
  'Flink|Souffle de bannissement': 'colere', 'Flink|Tourbillon de colère': 'colere', 'Flink|Lame ensorcelée': 'drain',
  'Ulf|Poings glacés': 'poings', 'Ulf|Uppercut givré': 'poings', 'Ulf|L\'heure du gel': 'poings',
  'Stig|Morsure du gel': 'blizzard', 'Stig|Fauchaison': 'blizzard', 'Stig|Mort blanche': 'taillade',
  'Wyrn|Reflet sacrifié': 'feuilles', 'Wyrn|Spores trompeuses': 'papillons', 'Wyrn|Essaim de papillons': 'papillons', 'Wyrn|Volte-face': 'feuilles',
  'Elowen|Appel de la meute': 'feuilles', 'Elowen|Œil du chasseur': 'feuilles', 'Elowen|Lâcher le loup': 'taillade',
  'Frym|Cornes du balrog': 'taillade', 'Frym|Souffle du balrog': 'souffle', 'Frym|Hache embrasée': 'brasier',
  'Merlo|Tournée générale': 'vin', 'Merlo|Vin renversé': 'vin', 'Merlo|Grand cru': 'sang', 'Merlo|Cadavre de bouteille': 'sang',
  'Philipp|Dard spectral': 'aiguillons', 'Philipp|Essaim d\'aiguillons': 'aiguillons', 'Philipp|Clouage d\'âme': 'aiguillons',
  'Oktav|Coup de pelle': 'taillade', 'Oktav|Mise en terre': 'fosse',
  'Herni|Croc de chaîne': 'taillade', 'Herni|Ventre spectral': 'onde', 'Herni|Hachoir': 'aura', 'Herni|Festin d\'âmes': 'sang',
  'Slam|Ruée': 'taillade', 'Slam|Tourbillon rouillé': 'taillade', 'Slam|Exécution': 'taillade',
  // Les dix nouveaux héros : effets existants (leurs effets de zone propres sont dans AREA_FX, en attendant leurs bandes).
  'Maboa|Coup de boa': 'taillade', 'Maboa|Constriction': 'taillade', 'Maboa|Envol du vautour': 'plumes',
  'Tavaké|Coup de melon': 'poings',
  'Bromm|Sceau de pureté': 'eau', 'Bromm|Sceau de protection': 'aura', 'Bromm|Marteau consacré': 'seisme',
  'Nahuk|Esprit du vent': 'vent', 'Nahuk|Lance des tempêtes': 'vent',
  'Fenka|Lame à ressort': 'taillade', 'Fenka|Jet de vapeur': 'fumee',
  'Vivécorce|Racines': 'racines', 'Vivécorce|Étreinte des branches': 'racines',
  'Grim|Œil de Skuld': 'malediction', 'Grim|Déjà-vu': 'malediction', 'Azrok|Coup de crosse': 'taillade', 'Azrok|Double détente': 'explosion', 'Azrok|Gueule de l\'enfer': 'brasier',
  'Mouza|Saut du pétard': 'explosion', 'Mouza|Griffes de lanterne': 'brasier', 'Mouza|Nuage de poudre': 'fumee',
  'Ymir|Chute de stalactites': 'givre', 'Ymir|Poings de glace': 'poings',
  'Ernest|Galopade': 'vent', 'Ernest|Ronge-os': 'taillade',
  'Hotaru|Synchronie': 'aura',
  // Objets des caisses (Hangar à vapeur) : la fumée de vapeur, l'explosion, la flaque.
  'Objet|Grenade fumigène': 'fumee', 'Objet|Bombe à vapeur': 'explosion', 'Objet|Flaque de graisse': 'poison',
  'Objet|Clé à molette': 'taillade', 'Objet|Marteau-piqueur': 'seisme', 'Objet|Lance-grappin': 'vent',
  'Kumado|Jet corrosif': 'poison', 'Kumado|Nuage de punaise': 'poison',
  // Huitièmes héros (docs/prompts-huitiemes-heros.md § 10).
  'Wakinya|Brume': 'brume', 'Wakinya|Foudre': 'foudre', 'Snaer|Tempête blanche': 'blizzard',
  'Skara|Poupée d\'encre': 'sang', 'Skara|Parade de l\'ara': 'plumes', 'Skara|Cicatrisation': 'feuilles',
};

/**
 * Zones qui ne viennent pas d'une compétence du même nom (explosion d'un Sprit, Fracas), et compétences qui attendent
 * leur propre bande : nom de la zone ou de la compétence → effets possibles, le premier dont la bande existe (la bande propre, puis un effet existant en attendant).
 */
export const AREA_FX = {
  'Sprit de feu': ['sprit-feu', 'brasier'],
  'Sprit d\'air': ['sprit-air', 'vent'],
  // Mécaniques de faction (docs/prompts-mecaniques-factions.md § 3) : Sprit gardien, Courant marin, Établi.
  'Sprit de pierre': ['sprit-pierre', 'seisme'],
  'Sprit de boue': ['sprit-boue', 'poison'],
  'Courant marin': ['courant-marin', 'eau'],
  'Plaque de givre': ['givre'],
  'Réparation': ['reparation'],
  'Coulée': ['trempe'],
  Fracas: ['seisme'],
  // Corail de Toa qui éclate (Barrière de corail au second tour, Marée de corail).
  'Éclat de corail': ['corail-eclat', 'explosion'],
  // Caisses de Zefyn qui éclatent (brisées ou soufflées par son Détonateur) : une animation par sorte.
  'Éclat de caisse degats': ['caisse-eclat', 'explosion'], 'Éclat de caisse melee': ['caisse-melee-eclat', 'explosion'], 'Éclat de caisse tir': ['caisse-tir-eclat', 'explosion'],
  // Caisse brisée par l'adversaire : elle souffle les 8 cases autour d'elle.
  'Explosion de caisse': ['explosion'],
  // Effets de zone des nouveaux héros (docs/prompts-zones.md, planche B) : leur bande, sinon un effet existant.
  'Onde mentale': ['onde-mentale', 'onde'],
  Sonar: ['sonar', 'onde'],
  'Grand sceau sacré': ['grand-sceau', 'aura'],
  Bourrasque: ['bourrasque', 'vent'],
  Piétinement: ['pietinement', 'seisme'],
  'Éclair': ['eclair', 'explosion'],
  // Onu : la bulle qui se referme, le courant qui aspire. Félix : une invocation sort de terre.
  'Bulle d\'air (éclate)': ['bulle-eclat', 'eau'],
  Courant: ['courant', 'eau'],
  Surgissement: ['surgissement'],
  // Grande brume de Wakinya (4 × 4) : sa bande, sinon celle de la Brume (2 × 2) étirée.
  'Grande brume': ['grande-brume', 'brume'],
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
  'flaque-gluante': {},
  drain: { glow: 0.2 },
  pluie: {},
  sable: {},
  dune: {},
  aiguillons: {},
  papyrus: { over: true },
  plumes: { over: true },
  papillons: { over: true },
  poings: { over: true },
  blizzard: { over: true },
  lave: { glow: 0.3 },
  colere: { over: true },
  feuilles: { over: true },
  vin: {},
  souffle: { glow: 0.3 },
  fosse: {},
  corail: {},
  'corail-eclat': { over: true },
  'caisse-eclat': { over: true }, 'caisse-melee-eclat': { over: true }, 'caisse-tir-eclat': { over: true },
  vague: {},
  'sprit-feu': { over: true, glow: 0.3, shake: 0.02 },
  'sprit-air': { glow: 0.2 },
  'sprit-pierre': { over: true, shake: 0.03 },
  'sprit-boue': { over: true },
  'courant-marin': {},
  trempe: { over: true },
  reparation: { over: true, glow: 0.2 },
  'onde-mentale': { over: true, glow: 0.2 },
  sonar: { glow: 0.2 },
  'grand-sceau': { glow: 0.35 },
  bourrasque: {},
  pietinement: { shake: 0.05 },
  eclair: { over: true, glow: 0.45 },
  'bulle-eclat': { over: true },
  courant: {},
  brume: { over: true },
  'grande-brume': { over: true },
  surgissement: {},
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

/**
 * Son propre à une compétence, « Héros|Compétence » → son de src/assets/sfx/ (src/ui/sfx.js). Il part avec l'effet
 * au sol (zone), ou avec le geste du lanceur pour une compétence sans zone. Les soins ont leur son à part : tout
 * « +PV » joue `soin`, quelle que soit la compétence.
 */
export const SKILL_SFX = {
  'Hönur|Brise glaciale': 'neige',
  // Piège de feu : à la pose, puis quand un ennemi le déclenche (la zone du piège porte le nom de la compétence).
  'Trakna|Piège de feu': 'piege-feu', 'Brakkar|Piège de feu': 'piege-feu',
  // Explosion de chaque Sprit de feu d'Alfred (zone « Sprit de feu »).
  'Alfred|Sprit de feu': 'boule-feu',
  // Chaîne lancée qui tire la cible au contact.
  'Berim|Grappin': 'grappin', 'Herni|Croc de chaîne': 'grappin',
  // Le faucon de Kujom : il s'élance sur la cible, ou Kujom aiguise son regard.
  'Kujom|Vol plané': 'faucon', 'Kujom|Oeil du faucon': 'faucon',
  // Malfuri, druide ours : il prend sa forme d'ours, ou rugit sur les ennemis au contact.
  'Malfuri|Métamorphose': 'ours',
  // Nécromancie d'Herni : les tentacules de son ventre spectral, le festin d'âmes.
  'Herni|Ventre spectral': 'voix-liche-approche', 'Herni|Festin d\'âmes': 'necromancie',
  // Hachoir d'Herni : le râle du mort-vivant qui lève son hachoir, quand il prépare son attaque.
  'Herni|Hachoir': 'hachoir',
  // Mauvais présage : des corbeaux.
  'Frigg|Mauvais présage': 'corbeaux', 'Koav|Mauvais présage': 'corbeaux',
  // Le loup d'Elowen : il hurle pour la meute, ou bondit sur sa proie.
  'Elowen|Appel de la meute': 'loup', 'Elowen|Lâcher le loup': 'loup',
  // Blac, le greffier aux plumes de corbeau : il raye un ennemi.
  'Blac|Biffure': 'corbeau', 'Blac|Point final': 'corbeau',
  // Oka, l'oracle au masque de chouette : son vol, et son verdict.
  'Oka|Vol silencieux': 'chouette', 'Oka|Verdict gravé': 'chouette',
  // Plongeon dans un liquide : l'encre de Kraama, le vin de Merlo.
  'Kraama|Bombe d\'encre': 'plongeon', 'Merlo|Tournée générale': 'plongeon', 'Merlo|Vin renversé': 'plongeon',
  // Terre remuée : les fosses d'Oktav, le sable de Séí.
  'Oktav|Fosse': 'terre', 'Oktav|Mise en terre': 'terre', 'Séí|Dune': 'terre', 'Séí|Ensevelissement': 'terre',
  // Kalha fend le sol de sa massue.
  'Kalha|Crevasse de lave': 'terre',
  // Salve rotative de Brumin : la rafale de son canon rotatif.
  'Brumin|Salve rotative': 'salve-rotative',
  // Eau : la goutte des soins d'eau claire, les bulles d'Onu et de la mare de Sobek, l'éclat bref d'un coup d'eau,
  // et le grand remous des bulles qui aspirent.
  'Brenna|Rosée': 'goutte', 'Nerdaël|Eau de source': 'goutte',
  'Onu|Bulle d\'air': 'bulles', 'Sobek|Point d\'eau': 'bulles',
  'Brenna|Trempe': 'eclat-eau', 'Toa|Remous': 'eclat-eau', 'Onu|Marteau de corail': 'eclat-eau',
  'Onu|Ressac': 'eclaboussure', 'Onu|Maelström': 'eclaboussure',
  // Fauves des Zamba : la lionne Dzata rugit en bondissant et feule en lançant sa sagaie, le serval Kito attaque
  // en voltige ; Marama, la prédatrice des Nalga, feule en sortant les griffes.
  'Dzata|Bond': 'fauve-rugissement', 'Dzata|Sagaie': 'fauve-feulement', 'Kito|Voltige': 'fauve-attaque',
  'Marama|Griffes acérées': 'fauve-feulement',
  // Gel : ce qui fige et ce qui pousse en glace.
  'Stig|Morsure du gel': 'gel', 'Ymir|Muraille de stalagmites': 'gel', 'Ymir|Chute de stalactites': 'gel',
  'Ulf|L\'heure du gel': 'gel', 'Snaer|Crocs de givre': 'gel',
  // Souffles de feu.
  'Brenna|Souffle de braise': 'souffle-feu', 'Trakna|Souffle aveuglant': 'souffle-feu', 'Kaliana|Rayon brûlant': 'souffle-feu',
  'Jikh|Enflammade': 'souffle-feu',
  // Vent : les bourrasques de Nahuk et de Gramdah, la robe de Takouba.
  'Nahuk|Bourrasque': 'bourrasque', 'Nahuk|Lance des tempêtes': 'bourrasque', 'Nahuk|Collet du vent': 'bourrasque',
  'Gramdah|Vent violent': 'bourrasque', 'Takouba|Vent de sable': 'bourrasque',
  // Lumière : le miroir de Mitsuki, les éclairs et signaux de Hotaru, la lanterne de Sono.
  'Mitsuki|Soleil levant': 'lumiere', 'Mitsuki|Reflet': 'lumiere', 'Hotaru|Éclair': 'lumiere', 'Gramdah|Illumination': 'lumiere',
  'Hotaru|Signal': 'lumiere-douce', 'Hotaru|Faux signal': 'lumiere-douce', 'Sono|Lanterne': 'lumiere-douce',
  // Sorts : la magie scintillante de Sono, le sort bref des devins et des illusionnistes.
  'Sono|Poussière dorée': 'sort-scintillant', 'Sono|Danse de la lune': 'sort-scintillant', 'Sono|Pluie d\'écailles': 'sort-scintillant',
  'Kaliana|Planté totémique': 'sort-scintillant',
  'Grim|Œil d\'Urd': 'sort-bref', 'Drill|Mauvais œil': 'sort-bref', 'Wyrn|Dédoublement': 'sort-bref',
  // Sacré : les sceaux de Bromm, et les sorts de purification.
  'Bromm|Sceau de pureté': 'sceau', 'Bromm|Sceau de protection': 'sceau', 'Bromm|Sceau du châtiment': 'sceau',
  'Bromm|Grand sceau sacré': 'sort-sacre', 'Bromm|Marteau consacré': 'sort-sacre', 'Gramdah|Purificateur': 'sort-sacre',
  'Frigg|Purgatoire': 'sort-sacre',
  // Cris de guerre : ceux qui hurlent pour faire reculer, figer ou galvaniser.
  'Thorak|Cri barbare': 'cri-de-guerre', 'Hönur|Hurlement barbare': 'cri-de-guerre', 'Aata|Hurlements anciens': 'cri-de-guerre',
  'Bawal|Chef de meute': 'cri-de-guerre', 'Jikh|Cri intimidant': 'cri-de-guerre',
  // Slam gronde avant ses grands coups ; la liche pressent ses proies (les sorts à distance d'Alfred et de Philipp).
  'Slam|Exécution': 'grondement-demon', 'Slam|Tourbillon rouillé': 'grondement-demon',
  'Philipp|Dard spectral': 'voix-liche-pressent', 'Alfred|Pluie nécrotique': 'voix-liche-pressent',
  // Runes des Nornes brisées : Grim.
  'Grim|Cercle des Nornes': 'rune', 'Grim|Déjà-vu': 'rune', 'Grim|Œil de Skuld': 'rune',
  // Sobek, le crocodile : il gronde en s'enfonçant et en bondissant, il rugit dans sa roulade.
  'Sobek|Eaux troubles': 'crocodile-grondement', 'Sobek|Embûche': 'crocodile-grondement', 'Sobek|Roulade de la mort': 'crocodile-rugissement',
  // Voix des morts : le rire du marionnettiste, la voix d'outre-tombe des âmes clouées, renvoyées ou déplacées.
  'Alfred|Marionnette': 'rire-sinistre',
  'Philipp|Clouage d\'âme': 'voix-spectrale', 'Alfred|Téléportation majeure': 'voix-spectrale', 'Félix|Renvoi': 'voix-spectrale',
  // Le cri de Slam qui fond sur sa proie, le grognement d'Ernest qui ronge.
  'Slam|Ruée': 'voix-monstre', 'Ernest|Ronge-os': 'grognement-guttural',
  // Os et chair qui se remettent en place : les morts que Félix fait sortir de terre.
  'Félix|Levée des morts': 'invocation-morts', 'Félix|Goule': 'invocation-morts', 'Félix|Charnier': 'invocation-morts',
  // Feu : la hache et le souffle de Frym.
  'Frym|Hache embrasée': 'impact-feu',
  // Zamba : les cris des bêtes. Le buffle mugit (Bogo), le rhinocéros charge (Kifaru), la lionne rugit (Dzata).
  'Bogo|Défi': 'zamba-mugissement', 'Bogo|Troupeau': 'zamba-mugissement', 'Bogo|Coup de tête': 'coup-lourd',
  'Kifaru|Coup de corne': 'zamba-rhino', 'Kifaru|Charge': 'zamba-rhino', 'Kifaru|Gauche-droite': 'coup-double',
  'Dzata|Mise à mort': 'zamba-rugissement', 'Dzata|Hautes herbes': 'herbes',
  // La lance de Kito qui tournoie, la ruade de Bok, la transe de Drill.
  'Kito|Moulinet': 'souffle-lance', 'Kito|Lance tournoyante': 'souffle-lance', 'Kito|Cyclone': 'souffle-lance',
  'Bok|Ruade': 'coup-lourd', 'Drill|Transe': 'transe',
  // Tavaké, le cachalot : son sonar, ses ondes, son coup de tête.
  'Tavaké|Sonar': 'sonar', 'Tavaké|Onde mentale': 'onde', 'Tavaké|Suggestion': 'sonar-ping', 'Tavaké|Coup de melon': 'coup-double',
  // Toa : le corail qui pousse, le chant de la conque (un chant de baleine).
  'Toa|Barrière de corail': 'corail-pousse', 'Toa|Chant de la conque': 'baleine',
  // Kosmo : chaque héros a la note de son étoile (le même tintement, du plus grave, Algol, au plus aigu, Altaïr).
  'Vega|Étoile de la Lyre': 'etoile-vega', 'Altaïr|Étoile de l\'Aigle': 'etoile-altair', 'Rigel|Étoile d\'Orion': 'etoile-rigel',
  'Sirius|Étoile du Grand Chien': 'etoile-sirius', 'Mira|Étoile de la Baleine': 'etoile-mira', 'Deneb|Étoile du Cygne': 'etoile-deneb',
  'Algol|Étoile de Méduse': 'etoile-algol', 'Wezen|Singularité': 'kosmo-gravite', 'Wezen|Point de non-retour': 'kosmo-gravite',
  'Wezen|Absorption': 'kosmo-eclipse',
  // Gravité : l'étoile qui tire à elle ou s'effondre (chute de basse) ; ce qui frappe ou repousse (impact de basse).
  'Rigel|Attraction': 'kosmo-gravite', 'Rigel|Effondrement': 'kosmo-gravite', 'Algol|Implosion': 'kosmo-gravite',
  'Rigel|Répulsion': 'kosmo-impact', 'Deneb|Impact': 'kosmo-impact', 'Altaïr|Pluie d\'étoiles': 'kosmo-impact',
  // Éclipse d'Algol : la lumière qui tombe. Compas de Vega : le mécanisme qui déplace l'étoile.
  'Algol|Éclipse': 'kosmo-eclipse', 'Vega|Compas': 'kosmo-mecanisme',
};

/** Héroïnes (aucune pour l'instant) : leur K.O. a un cri de femme (`mort-femme`), celui des autres un cri d'homme (`mort-homme`). */
export const HEROINES = new Set([]);
/** K.O. d'un héros : les Kosmo s'éteignent (`kosmo-mort`), les Zamba grondent (`zamba-mort`), au lieu de crier. */
const FACTION_KO_SFX = { kosmo: 'kosmo-mort', zamba: 'zamba-mort' };
export const koSfx = (hero) => (FACTION_KO_SFX[hero?.faction] ? FACTION_KO_SFX[hero.faction] : HEROINES.has(hero?.nom) ? 'mort-femme' : 'mort-homme');
/** Héros touché (PV perdus) : grognement d'homme ; pas encore de son pour les héroïnes. */
export const hurtSfx = (hero) => (HEROINES.has(hero?.nom) ? null : factionSfx('touche', hero));

/**
 * Sons qui existent en deux versions : chaque faction a toujours la même (pas de tirage au hasard), ce qui donne
 * à chaque camp sa couleur sonore. Son de base → { faction → autre version } ; les factions absentes ont la base.
 */
export const FACTION_SFX = {
  // Bonus reçu : scintillement magique (sinon le son « holographique »).
  amelioration: { elfe: 'amelioration-eclat', scribs: 'amelioration-eclat', 'dévian': 'amelioration-eclat', kawap: 'amelioration-eclat' },
  // Héros touché : voix plus jeune (sinon le grognement).
  touche: { elfe: 'touche-jeune', scribs: 'touche-jeune', kawap: 'touche-jeune', nalga: 'touche-jeune', kosmo: 'kosmo-touche', zamba: 'zamba-touche', 'nécro': 'necro-touche' },
  // Tir : impact sec (sinon la corde de l'arc).
  arc: { gnome: 'arc-impact', drakko: 'arc-impact' },
  // Attaque magique sans son de faction : incantation arcanique (sinon le sort).
  sort: { kawap: 'sort-arcane' },
};
export const factionSfx = (name, hero) => FACTION_SFX[name]?.[hero?.faction] ?? name;

/** Corps à corps d'un héros qui ne se bat pas à l'épée : héros → son. Marama, l'assassin, frappe au couteau. */
export const MELEE_SFX = {
  Marama: 'couteau',
  // Kifaru, le rhinocéros boxeur : il frappe du poing.
  Kifaru: 'coup-poing',
  // Vanatü, le colosse de récif : chaque coup fait exploser la terre.
  'Vanatü': 'terre',
  // Le Charnier de Félix : un grognement de mort-vivant à chaque coup.
  Charnier: 'charnier-attaque',
  // Sa goule : un grondement rauque quand elle baffe.
  Goule: 'goule-attaque',
};

/** Attaques d'un passif qui ont leur propre son (au lieu de l'épée) : héros → son. Bec et ongle : le faucon. */
export const PASSIVE_ATTACK_SFX = {
  Kujom: 'faucon',
  // Garde du loup : la morsure du loup d'Elowen.
  Elowen: 'loup',
};
export const skillSfx = (nom, name) => SKILL_SFX[`${nom}|${name}`];

/** Son d'un effet au sol (SKILL_FX) : toute compétence qui joue cet effet a ce son, sauf son propre dans SKILL_SFX. */
export const FX_SFX = {
  seisme: 'seisme',
  // Magie noire : malédictions (Mauvais présage, Marionnette…) et ombres (Tempête de l'ombre…).
  malediction: 'magie-noire', ombre: 'magie-noire',
  // Explosions : Pétarade (Baldur), Pluie explosive (Muryn), Bombardement (Jikh).
  explosion: 'explosion',
  // Lames : Souffre douleur, Exécution, Tourbillon rouillé…
  taillade: 'tranche',
  // Foudre : Colère des dieux (Gramdah), Court-jus (Bawal).
  foudre: 'foudre',
  // Eau : Lame de fond et Pluie battante (Vanatü), Flaque gluante (Groum).
  vague: 'eclaboussure', pluie: 'eclaboussure', 'flaque-gluante': 'eclaboussure',
  // Terre et sable : Tempête de sable (Séí), fosse comblée.
  sable: 'terre', fosse: 'terre',
  // Corail de Toa qui éclate.
  'corail-eclat': 'eclaboussure',
  'caisse-eclat': 'terre', 'caisse-melee-eclat': 'terre', 'caisse-tir-eclat': 'terre',
  // Souffle de feu : Souffle du balrog (Frym).
  souffle: 'impact-feu',
  // Lave (Éruption de Kalha) et colère noire de Flink.
  lave: 'impact-feu', colere: 'magie-noire',
  // Glace : les poings d'Ulf, le blizzard de Stig.
  poings: 'glace', blizzard: 'neige',
};

/**
 * Son d'aura de chaque faction : l'aura dorée des bonus (Porte étendard, Reflet lunaire, Paix intérieure…) et les
 * compétences qui ne font aucun autre son. Un son fixe par faction, pour qu'on reconnaisse le camp à l'oreille.
 */
export const FACTION_AURA_SFX = {
  nain: 'aura-sacree', drakko: 'aura-sacree',
  elfe: 'aura-foret', nalga: 'aura-foret',
  scribs: 'aura-scribs',
  gnome: 'aura-gnome',
  'dévian': 'aura-carillon',
  kawap: 'aura-flute',
  'nécro': 'necromancie',
  hexapoda: 'aura-foret',
  kosmo: 'kosmo-aura',
  zamba: 'aura-zamba',
};
/** Héros dont l'aura a son propre son, à la place de celui de sa faction. */
export const HERO_AURA_SFX = {
  Sukel: 'aura-grimoire',
};
/** Son d'aura d'un héros : le sien, sinon celui de sa faction. */
export const auraSfx = (hero) => HERO_AURA_SFX[hero?.nom] ?? FACTION_AURA_SFX[hero?.faction];
/** Son d'un effet au sol pour ce lanceur : l'aura dorée prend le son d'aura du héros. */
export const fxSfx = (fx, hero) => (fx === 'aura' ? auraSfx(hero) : FX_SFX[fx]);

/** Son d'une condition subie, quelle que soit sa source (compétence, piège, passif) : condition → son. */
export const COND_SFX = {
  Immobilisation: 'immobilisation',
  Poison: 'poison',
  'Brûlure': 'brulure',
};

/** Son d'un bonus reçu selon la caractéristique (sinon `amelioration`) : bouclier pour la défense. */
export const BUFF_SFX = {
  DEF: 'defense',
};

/** Son de certains textes flottants : un héros qui disparaît (Tapi dans l'ombre). */
export const TEXT_SFX = {
  Invisible: 'invisible',
  // Rature de Blac : le cri du corbeau.
  'Rature !': 'corbeau',
};

/** Son des attaques magiques par faction du lanceur (sort de glace de Frigg) ; sinon `sort`. */
export const MAGIC_SFX = {
  'dévian': 'glace',
  'nécro': 'necromancie',
  kosmo: 'kosmo-sort',
};

/** Son des tirs (pas des attaques magiques) par faction du tireur : faction → son. */
export const RANGED_SFX = {
  nain: 'fusil',
  kosmo: 'kosmo-tir',
};

/** Son des tirs propre à un héros, à la place de celui de sa faction : héros → son. Brumin tire à la mitrailleuse. */
export const RANGED_HERO_SFX = {
  Brumin: 'mitrailleuse',
  // Deneb, la chasseuse : un tir de plasma plus court, à bout portant.
  Deneb: 'kosmo-tir-court',
};

/** Sprits : délai entre deux Sprits qui apparaissent, puis temps avant qu'ils n'explosent tous ensemble (ms). */
export const SPRIT_STEP_MS = 260, SPRIT_HOLD_MS = 520;
