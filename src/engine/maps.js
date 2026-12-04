/** Cartes de combat. Les zones de départ servent à la phase de placement. */

const zone = (xs, ys) => xs.flatMap((x) => ys.map((y) => ({ x, y })));
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

export const DEFAULT_MAP = {
  id: 'arene',
  nom: 'Arène',
  width: 12,
  height: 12,
  obstacles: [
    { x: 5, y: 5 }, { x: 5, y: 6 }, { x: 6, y: 5 },
    { x: 3, y: 8 }, { x: 8, y: 3 }, { x: 2, y: 2 }, { x: 9, y: 9 },
  ],
  startZones: {
    A: zone([0, 1], range(3, 8)),
    B: zone([10, 11], range(3, 8)),
  },
};
