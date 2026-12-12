/**
 * Pseudos interdits : grossièretés, insultes et propos haineux, en français et en anglais, ainsi que les noms
 * réservés à l'équipe du jeu. Les contournements courants sont ramenés à la forme simple avant la comparaison :
 * majuscules, accents, chiffres et signes à la place de lettres (« f4ck », « $hit », « m3rde »), lettres répétées
 * (« fuuuck ») et séparateurs (« f.u.c.k », « Sale_Con »).
 *
 * Deux listes :
 *  - ANYWHERE : interdits même au milieu d'un mot (« MegaFuck », « Lamerdeux ») ; ces mots n'apparaissent pas
 *    dans des noms innocents ;
 *  - WHOLE_WORD : seulement en mot isolé, sinon trop de faux positifs (« Constantin », « Hercule », « Assassin »,
 *    « Dickens », « Habite ») ; les mots se découpent aux espaces, tirets, chiffres et majuscules (« SaleCon »).
 *
 * Les mots de ANYWHERE sont écrits sous leur forme réduite quand la réduction change le sens (« niger » pour
 * « nigger », pas « nigg » qui deviendrait « nig » et bloquerait « Night »).
 *
 * La base refuse aussi ces mots (supabase/schema.sql, pseudo_allowed) : le contrôle ici ne sert qu'à répondre tout
 * de suite au joueur. Les deux listes sont à tenir ensemble.
 */

/** Interdits partout dans le pseudo (forme simplifiée : sans accents, lettres répétées réduites à une). */
export const ANYWHERE = [
  // Français
  'merde', 'putain', 'salope', 'conard', 'conase', 'encul', 'enfoire', 'batard', 'couil', 'branl', 'niquer', 'niquta',
  'nik ta', 'fdp', 'ntm', 'tagueule', 'poufias', 'pouf', 'trouduc', 'negro', 'negre', 'bougnoul', 'youpin', 'bicot',
  'gouine', 'tapete', 'pedophil', 'pedopor', 'violeur', 'chiase', 'emerdeur', 'sodomi', 'partouz', 'bordel',
  // Anglais
  'fuck', 'fck', 'fuk', 'phuck', 'phuk', 'shit', 'bitch', 'biatch', 'cunt', 'niger', 'niga', 'fag', 'whore', 'slut', 'pusy', 'pussi',
  'ashole', 'motherf', 'dildo', 'porn', 'rapist', 'wank', 'jizz', 'blowjob', 'handjob', 'boner', 'cumshot', 'penis',
  'vagin', 'testicul', 'retard', 'twat', 'bolock', 'tits',
  // Haine, crimes
  'hitler', 'nazi', 'heilh', 'sieghei', 'jihad', 'terorist', 'genocid', 'pedo',
];

/** Interdits seulement en mot isolé (trop courts ou trop courants dans des noms innocents). */
export const WHOLE_WORD = [
  // Français
  'con', 'cons', 'cone', 'cul', 'pute', 'putes', 'bite', 'bites', 'pd', 'pede', 'chier', 'chie', 'salaud', 'salo',
  'catin', 'nique', 'niqu', 'zob', 'teub', 'chate', 'mongol', 'viol', 'gros con', 'sale', 'tg', 'beauf',
  // Anglais
  'ass', 'arse', 'dick', 'dicks', 'cock', 'cocks', 'cum', 'sex', 'sexy', 'xxx', 'rape', 'anal', 'homo', 'hoe', 'hoes',
  'boob', 'boobs', 'damn', 'crap', 'piss', 'nude', 'nudes', 'milf', 'isis', 'ss', 'kkk',
];

/** Noms réservés : personne ne doit pouvoir se faire passer pour l'équipe du jeu. */
export const RESERVED = [
  'admin', 'administrateur', 'administrator', 'moderateur', 'moderator', 'modo', 'support', 'staff', 'officiel',
  'official', 'systeme', 'system', 'equipe mdh', 'team mdh', 'mdh', 'medieval heroes', 'medievalheroes', 'arena master',
  'game master', 'gm', 'root', 'bot', 'ia', 'ai', 'anonyme', 'anonymous', 'joueur', 'player', 'invite', 'guest',
];

const LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', 8: 'b', '@': 'a', $: 's', '€': 'e', '!': 'i', '|': 'i', '+': 't' };

/** Minuscules, sans accents, avec les chiffres et signes ramenés aux lettres qu'ils imitent. */
function plain(text) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[01345678@$€!|+]/g, (c) => LEET[c] ?? c)
    .replace(/œ/g, 'oe').replace(/æ/g, 'ae');
}
/** Lettres répétées réduites à une (« fuuuck » → « fuck », « connard » → « conard »). */
const squeeze = (s) => s.replace(/(\p{L})\1+/gu, '$1');

/** Les mots du pseudo : coupés aux séparateurs, aux chiffres et aux majuscules (« SaleCon42 » → sale, con). */
function words(pseudo) {
  return pseudo
    .replace(/(\p{Ll})(\p{Lu})/gu, '$1 $2')
    .split(/[^\p{L}0-9@$€!|+]+|(?<=\p{L})(?=\d)|(?<=\d)(?=\p{L})/u)
    .map((w) => plain(w))
    .filter(Boolean);
}

const ANY = ANYWHERE.map((w) => squeeze(w.replace(/ /g, '')));
// Mots isolés : le mot du pseudo, tel quel ou réduit (« cuuul » → « cul »), est comparé à la liste telle qu'écrite
// (« boob » ne doit pas devenir « bob »).
const WORDS = new Set(WHOLE_WORD.filter((w) => !w.includes(' ')));
const PAIRS = WHOLE_WORD.filter((w) => w.includes(' ')).map((w) => w.split(' ').map(squeeze).join(' '));
const RES = new Set(RESERVED.map((w) => squeeze(w.replace(/ /g, ''))));

/**
 * Le pseudo est-il refusé ? Renvoie le message à montrer au joueur, ou null s'il est accepté.
 * Ne vérifie que le contenu (le format, 3 à 20 caractères, est vérifié à part par PSEUDO_RE).
 */
export function pseudoProblem(pseudo) {
  const p = (pseudo ?? '').trim();
  if (!p) return null;
  const joined = squeeze(plain(p).replace(/[^\p{L}]/gu, ''));
  const list = words(p);
  if (RES.has(joined)) return 'Ce nom est réservé.';
  if (ANY.some((w) => joined.includes(w))) return 'Ce pseudo contient un mot interdit.';
  if (list.some((w) => WORDS.has(w) || WORDS.has(squeeze(w)))) return 'Ce pseudo contient un mot interdit.';
  const sentence = list.map(squeeze).join(' ');
  if (PAIRS.some((w) => ` ${sentence} `.includes(` ${w} `))) return 'Ce pseudo contient un mot interdit.';
  return null;
}
