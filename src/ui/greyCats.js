/**
 * Shado : « la nuit, tous les chats sont gris » (docs/faction-shado.md).
 *
 * Contre l'IA et en ligne, un Shado adverse qui ne s'est pas montré est un chat gris partout à l'écran : même
 * silhouette sur le plateau, portrait gris et « ? » à la place du nom et des PV dans la frise et les panneaux, son nom
 * et ses compétences effacés des lignes du journal écrites pendant qu'il était gris. Sur le même écran (`myTeam` nul),
 * rien n'est masqué.
 */

/** Le dessin prêté à tous les chats gris (passé en gris à l'affichage). */
export const GREY_CAT = 'Pashmak';
export const GREY_NAME = 'Chat gris';

/** Ce héros est-il, pour `myTeam`, un chat gris dont on ne doit rien dire ? */
export const hiddenCat = (h, myTeam) => !!myTeam && !!h && h.faction === 'shado' && !!h.grey && h.alive && h.team !== myTeam;

/** Le chat gris tel que l'adversaire le voit : même nom, même dessin, sans compétences ni passifs à montrer. */
export const catView = (h) => ({ ...h, nom: GREY_NAME, artAs: GREY_CAT, greyCat: true, competences: [] });

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** Petit hachage stable : l'ordre des chats gris dans les panneaux ne suit pas l'ordre de l'équipe. */
const hash = (str) => { let n = 2166136261; for (const c of str) n = Math.imul(n ^ c.charCodeAt(0), 16777619); return n >>> 0; };

/** Une ligne du journal écrite pendant que ces héros étaient gris : leurs noms et leurs compétences effacés. */
function maskEntry(e, cats) {
  let text = e.text;
  for (const h of cats) {
    const skills = (h.competences ?? []).map((c) => c.nom).filter(Boolean).sort((a, b) => b.length - a.length);
    if (skills.length) text = text.replace(new RegExp(`(?<![\\p{L}])(${skills.map(escapeRe).join('|')})(?![\\p{L}])`, 'gu'), 'une ruse d\'ombre');
    text = text.replace(new RegExp(`(?<![\\p{L}])${escapeRe(h.nom)}(?![\\p{L}])`, 'gu'), (_, i) => (i === 0 ? 'Un chat gris' : 'un chat gris'));
  }
  if (text === e.text && !cats.some((h) => h.id === e.data?.heroId)) return e;
  // Plus d'icône de compétence ni de lien vers le héros : elle dirait qui a agi.
  const data = e.data && cats.some((h) => h.id === e.data.heroId) ? { ...e.data, heroId: undefined, skill: undefined } : e.data;
  return { ...e, text, data };
}

/**
 * La partie telle que `myTeam` doit la voir. Rend `game` tel quel s'il n'y a pas de Shado adverse.
 * Les chats gris passent en fin d'équipe, dans un ordre mêlé (par partie), pour que leur place ne les trahisse pas.
 */
export function maskGame(game, myTeam) {
  if (!myTeam || !game?.heroes?.some((h) => h.faction === 'shado' && h.team !== myTeam)) return game;
  const byId = new Map(game.heroes.map((h) => [h.id, h]));
  const seed = String(game.seed ?? '');
  const hidden = game.heroes.filter((h) => hiddenCat(h, myTeam))
    .sort((a, b) => hash(seed + a.id) - hash(seed + b.id));
  const heroes = hidden.length
    ? [...game.heroes.filter((h) => !hiddenCat(h, myTeam)), ...hidden.map(catView)]
    : game.heroes;
  const log = game.log.map((e) => {
    const cats = (e.grey ?? []).map((id) => byId.get(id)).filter((h) => h && h.team !== myTeam);
    return cats.length ? maskEntry(e, cats) : e;
  });
  return { ...game, heroes, log };
}
