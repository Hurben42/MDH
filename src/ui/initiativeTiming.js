/** Rythme de l'écran d'initiative (InitiativeModal), partagé avec l'IA qui doit attendre le verdict. */
export const INTRO_MS = 1600, ROLL_MS = 1700, TIE_MS = 2200, JUDGE_MS = 1100;

/** Temps entre le jet d'initiative et le verdict affiché (relances d'égalité comprises) : l'IA gagnante attend
 *  au moins cela, plus le temps de lire le résultat, avant de choisir. */
export const initiativeRevealMs = (init) => (init?.ties?.length ?? 0) * (ROLL_MS + TIE_MS) + ROLL_MS + JUDGE_MS;
