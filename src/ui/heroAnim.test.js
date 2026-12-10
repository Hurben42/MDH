import test from 'node:test';
import assert from 'node:assert/strict';
import { FX, SKILL_PEAK_MS, SKILL_STEP_MS, STEP_MS, attackStart, fxEnd, heroPose, koShowing, moveDuration, movePose, unitDir } from './heroAnim.js';

const near = (a, b, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≈ ${b}`);

test('unitDir : direction unitaire, nulle sur la même case', () => {
  assert.deepEqual(unitDir({ x: 1, y: 1 }, { x: 4, y: 1 }), { dx: 1, dy: 0 });
  assert.deepEqual(unitDir({ x: 2, y: 2 }, { x: 2, y: 2 }), { dx: 0, dy: 0 });
  const d = unitDir({ x: 0, y: 0 }, { x: 3, y: 4 });
  near(d.dx, 0.6); near(d.dy, 0.8);
});

test('marche : une case par pas, petit saut à mi-case, arrivée = null', () => {
  const a = { path: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }], start: 1000, kind: 'walk' };
  assert.equal(moveDuration(a), 2 * STEP_MS);
  const mid = movePose(a, 1000 + STEP_MS / 2);
  near(mid.x, 0.5); near(mid.y, 0); near(mid.lift, 0.07);
  assert.deepEqual([mid.dx, mid.dy], [1, 0]);
  const second = movePose(a, 1000 + STEP_MS * 1.5);
  near(second.x, 1); near(second.y, 0.5);
  assert.deepEqual([second.dx, second.dy], [0, 1]);
  assert.equal(movePose(a, 1000 + 2 * STEP_MS), null);
});

test('déplacement différé : le héros attend sur sa case de départ', () => {
  const a = { path: [{ x: 2, y: 2 }, { x: 4, y: 2 }], start: 5000, kind: 'push' };
  const waiting = movePose(a, 4000);
  assert.deepEqual([waiting.x, waiting.y, waiting.lift], [2, 2, 0]);
});

test('bond : arc dont la durée suit la distance ; poussée : glissade sans saut', () => {
  const leap = { path: [{ x: 0, y: 0 }, { x: 4, y: 0 }], start: 0, kind: 'leap' };
  assert.equal(moveDuration(leap), 380);
  const top = movePose(leap, 190);
  near(top.x, 2); assert.ok(top.lift > 0.5 && !top.slide);
  const push = { path: [{ x: 0, y: 0 }, { x: 2, y: 0 }], start: 0, kind: 'push' };
  const sliding = movePose(push, moveDuration(push) / 2);
  assert.equal(sliding.lift, 0);
  assert.ok(sliding.slide && sliding.x > 1, 'la glissade part vite puis ralentit');
});

test('fente : la pointe de l\'attaque tombe à l\'instant de l\'impact, puis retour à la case', () => {
  const start = attackStart('lunge', 2000);
  assert.equal(start, 2000 - FX.lunge.impact);
  const fx = [{ kind: 'lunge', start, dx: 0, dy: 1 }];
  const windup = heroPose(fx, start + 60);
  assert.ok(windup.oy < 0, 'recul avant la fente');
  const impact = heroPose(fx, 2000);
  near(impact.oy, 0.42, 1e-3); near(impact.ox, 0);
  assert.deepEqual(impact.face, { dx: 0, dy: 1 });
  const done = heroPose(fx, fxEnd(fx[0]) + 1);
  assert.deepEqual([done.ox, done.oy, done.busy, done.face], [0, 0, false, null]);
});

test('attaque à venir : l\'attaquant regarde déjà sa cible sans bouger', () => {
  const pose = heroPose([{ kind: 'shoot', start: 3000, dx: -1, dy: 0 }], 1000);
  assert.deepEqual(pose.face, { dx: -1, dy: 0 });
  assert.deepEqual([pose.ox, pose.oy, pose.busy], [0, 0, true]);
});

test('coup reçu : recul à l\'opposé de l\'attaquant et éclair ; sans attaquant : tremblement', () => {
  const hit = heroPose([{ kind: 'hit', start: 0, dx: 1, dy: 0 }], FX.hit.ms * 0.15);
  near(hit.ox, 0.22, 1e-3);
  assert.ok(hit.flash.alpha > 0.5);
  const poison = heroPose([{ kind: 'hit', start: 0, dx: 0, dy: 0 }], FX.hit.ms * 0.0625);
  assert.deepEqual([poison.ox, poison.oy], [0, 0]);
  assert.ok(Math.abs(poison.sx) > 0.04);
});

test('effets simultanés : les décalages s\'additionnent, l\'éclair le plus fort gagne', () => {
  const pose = heroPose([
    { kind: 'hit', start: 0, dx: 1, dy: 0 },
    { kind: 'heal', start: 0, dx: 0, dy: 0 },
  ], 30);
  assert.equal(pose.flash.color, '#ffffff');
  assert.ok(pose.ox > 0 && pose.lift > 0);
});

test('K.O. : debout tant que le coup n\'a pas porté, chute, puis disparition', () => {
  const fx = [{ kind: 'ko', start: 1000, dx: 1, dy: 0 }];
  const before = heroPose(fx, 500);
  assert.deepEqual([before.dying, before.gone, before.rot, before.alpha], [false, false, 0, 1]);
  assert.ok(koShowing(fx, 500));
  const falling = heroPose(fx, 1000 + FX.ko.ms * 0.5);
  assert.ok(falling.dying && falling.rot > 1.4 && falling.alpha === 1);
  const fading = heroPose(fx, 1000 + FX.ko.ms * 0.9);
  assert.ok(fading.alpha < 0.6);
  const after = heroPose(fx, 1000 + FX.ko.ms);
  assert.ok(after.gone && !after.busy);
  assert.ok(!koShowing(fx, 1000 + FX.ko.ms));
  // Poussé vers la gauche de l'écran : il tombe de l'autre côté.
  assert.ok(heroPose([{ kind: 'ko', start: 0, dx: 0, dy: 1 }], 400).rot < 0);
});

test('poses dessinées : élan avant le coup, frappe à l\'impact, repos une fois revenu', () => {
  const start = attackStart('lunge', 2000);
  const fx = [{ kind: 'lunge', start, dx: 1, dy: 0 }];
  assert.equal(heroPose(fx, start - 1000).frame, null, 'trop tôt : image de repos');
  assert.equal(heroPose(fx, start - 200).frame, 'prep', 'l\'arme se lève juste avant l\'attaque');
  assert.equal(heroPose(fx, start + 60).frame, 'prep');
  assert.equal(heroPose(fx, 2000).frame, 'strike');
  assert.equal(heroPose(fx, fxEnd(fx[0]) - 10).frame, 'strike', 'jusqu\'au retour sur sa case');
  assert.equal(heroPose(fx, fxEnd(fx[0]) + 1).frame, null);
});

test('poses dessinées : coup reçu, puis à terre pour un K.O. ; la pose la plus grave l\'emporte', () => {
  const hit = { kind: 'hit', start: 0, dx: 1, dy: 0 };
  assert.equal(heroPose([hit], 100).frame, 'hurt');
  assert.equal(heroPose([hit], FX.hit.ms * 0.9).frame, null);
  const ko = { kind: 'ko', start: 140, dx: 1, dy: 0 };
  assert.equal(heroPose([hit, ko], 100).frame, 'hurt', 'K.O. annoncé : encore debout');
  assert.equal(heroPose([hit, ko], 200).frame, 'hurt', 'il encaisse un instant');
  assert.equal(heroPose([hit, ko], 140 + FX.ko.ms * 0.3).frame, 'ko');
  // Frappé pendant sa propre attaque : le coup reçu passe devant.
  assert.equal(heroPose([{ kind: 'lunge', start: 0, dx: 1, dy: 0 }, hit], 100).frame, 'hurt');
});

test('poses dessinées : une compétence prend son élan puis fait le geste, sauf si une attaque suit', () => {
  const cast = { kind: 'cast', start: 0, dx: 0, dy: 0 };
  assert.equal(heroPose([cast], FX.cast.ms * 0.2).frame, 'prep');
  assert.equal(heroPose([cast], FX.cast.ms * 0.7).frame, 'strike');
  const then = [cast, { kind: 'lunge', start: 2000, dx: 1, dy: 0 }];
  assert.equal(heroPose(then, FX.cast.ms * 0.7).frame, 'prep', 'le geste viendra avec le coup');
});

test('compétence dessinée : les cinq images défilent, l\'attaque portée ne montre pas ses poses', () => {
  const skill = { kind: 'skill', skill: 'Biffure', start: 0, dx: 1, dy: 0 };
  assert.deepEqual(heroPose([skill], 10).skill, { name: 'Biffure', step: 1 });
  assert.equal(heroPose([skill], SKILL_PEAK_MS).skill.step, 3, "l'apogée");
  assert.equal(heroPose([skill], FX.skill.ms - 1).skill.step, SKILL_STEP_MS.length);
  assert.equal(heroPose([skill], FX.skill.ms).skill, null, 'terminée');
  assert.deepEqual(heroPose([skill], 10).face, { dx: 1, dy: 0 });
  // Le coup part à l'apogée : ni « prep » ni « strike » par-dessus le dessin, même avant le début du geste.
  const lunge = { kind: 'lunge', start: SKILL_PEAK_MS - FX.lunge.impact, dx: 1, dy: 0 };
  assert.equal(heroPose([{ ...skill, start: 400 }, lunge], 300).frame, null);
  assert.equal(heroPose([skill, lunge], SKILL_PEAK_MS).frame, null);
  // Coup reçu pendant le geste : l'encaisse passe devant.
  assert.equal(heroPose([skill, { kind: 'hit', start: 100, dx: 1, dy: 0 }], 200).skill, null);
});

test('movePose : la marche et la course à pied donnent leur allure et les cases parcourues', () => {
  const path = [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }];
  const walk = movePose({ path, kind: 'walk', start: 0 }, STEP_MS * 1.5);
  assert.equal(walk.gait, 'marche');
  assert.ok(Math.abs(walk.cells - 1.5) < 1e-9);
  assert.equal(movePose({ path, kind: 'walk', run: true, start: 0 }, STEP_MS).gait, 'course');
  assert.equal(movePose({ path, kind: 'leap', start: 0 }, 50).gait, undefined);
  assert.equal(movePose({ path, kind: 'push', start: 0 }, 50).gait, undefined);
});
