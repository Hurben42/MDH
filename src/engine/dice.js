/**
 * Dés MDH. Toutes les fonctions acceptent un `rng` (() => [0,1)) pour pouvoir
 * rejouer une partie ou tester avec des tirages fixés.
 */

export const roll = (sides, rng = Math.random) => Math.floor(rng() * sides) + 1;
export const rollMany = (n, sides, rng = Math.random) =>
  Array.from({ length: Math.max(0, n) }, () => roll(sides, rng));

/** Dé d'attaque : 1-3 loupé, 4-5 touche, 6 critique (non défendable). `critMin` : critique dès cette valeur (Exécution : 5). */
export const readAttackDice = (dice, critMin = 6) => ({
  hits: dice.filter((v) => v >= 4 && v < critMin).length,
  crits: dice.filter((v) => v >= critMin).length,
});

/** Dé de défense : 1-3 loupé, 4-6 défendu (6 = défense critique). */
export const readDefenseDice = (dice) => ({
  blocks: dice.filter((v) => v >= 4).length,
  crits: dice.filter((v) => v === 6).length,
});

/**
 * Résolution d'une attaque (CàC ou distance).
 * Choix par défaut validé : le défenseur lance ses dés de DEF, chaque 4+ annule
 * une touche ; les critiques passent toujours.
 * L'armure absorbe d'abord les dégâts, sauf si `ignoreArmor` (magicien à distance).
 */
export function resolveAttack({ att, def, armor, ignoreArmor = false, rng = Math.random }) {
  const atkDice = rollMany(att, 6, rng);
  const defDice = rollMany(def, 6, rng);
  const { hits, crits } = readAttackDice(atkDice);
  const { blocks, crits: defCrits } = readDefenseDice(defDice);

  const damage = Math.max(0, hits - blocks) + crits;
  const absorbed = ignoreArmor ? 0 : Math.min(armor, damage);
  return {
    atkDice, defDice, hits, crits, blocks, defCrits,
    damage, absorbed, pvLoss: damage - absorbed,
  };
}

/**
 * Probabilités exactes d'une attaque, pour l'aperçu avant de cliquer.
 * Renvoie la perte de PV moyenne et la probabilité de mettre la cible hors combat.
 */
export function attackOdds({ att, def, armor, ignoreArmor = false, pv, once = 0, each = 0, critsAsHits = false, critBonus = 0 }) {
  // Distribution conjointe (touches, critiques) sur `att` dés : 1/2 raté, 1/3 touche, 1/6 critique.
  let atk = new Map([['0,0', 1]]);
  for (let i = 0; i < att; i++) {
    const next = new Map();
    for (const [k, p] of atk) {
      const [h, c] = k.split(',').map(Number);
      const add = (kk, pp) => next.set(kk, (next.get(kk) ?? 0) + pp);
      add(`${h},${c}`, p / 2);
      add(`${h + 1},${c}`, p / 3);
      add(`${h},${c + 1}`, p / 6);
    }
    atk = next;
  }
  // Défenses réussies : binomiale(def, 1/2).
  const blocks = [1];
  for (let i = 0; i < def; i++) {
    const prev = blocks.slice();
    blocks.length = prev.length + 1;
    blocks.fill(0);
    prev.forEach((p, b) => { blocks[b] += p / 2; blocks[b + 1] += p / 2; });
  }
  let expected = 0, expectedDamage = 0, kill = 0;
  for (const [k, pa] of atk) {
    let [h, c] = k.split(',').map(Number);
    if (critsAsHits) { h += c; c = 0; }
    blocks.forEach((pb, b) => {
      const through = Math.max(0, h - b) + c;
      const dmg = through > 0 ? through + once + each * through + critBonus * c : 0;
      const loss = dmg - (ignoreArmor ? 0 : Math.min(armor, dmg));
      expected += pa * pb * loss;
      expectedDamage += pa * pb * dmg;
      if (loss >= pv) kill += pa * pb;
    });
  }
  return { expected, expectedDamage, killChance: kill };
}

/** PV rendus par un soin critique (un 6 du lanceur). */
export const HEAL_CRIT_PV = 2;

/**
 * Soin : le lanceur lance `dice` dés, chaque dé >= `threshold` est un soin (+1 PV),
 * un 6 est un soin critique : validé d'office et +2 PV. Le receveur lance 1 dé par soin
 * non critique : 4+ le valide.
 */
export function resolveHeal({ dice, threshold, rng = Math.random }) {
  const casterDice = rollMany(dice, 6, rng);
  const crits = casterDice.filter((v) => v === 6).length;
  const successes = casterDice.filter((v) => v >= threshold && v !== 6).length;
  const receiverDice = rollMany(successes, 6, rng);
  const validated = receiverDice.filter((v) => v >= 4).length;
  return { casterDice, receiverDice, crits, successes, validated, amount: crits * HEAL_CRIT_PV + validated };
}
