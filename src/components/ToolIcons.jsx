/**
 * Icônes des outils de la barre du haut (traits, couleur du texte) : tourner la vue, vue dégagée, portées, journal,
 * réglages, son. Dessinées ici, en SVG, pour rester nettes à toutes les tailles.
 */
const PATHS = {
  // Œil et flèche qui tourne autour : vue depuis le coin opposé.
  turn: (
    <>
      <path d="M3 12s3.2-5 9-5 9 5 9 5-3.2 5-9 5-9-5-9-5z" />
      <circle cx="12" cy="12" r="2.2" />
      <path d="M17.5 3.5a9.5 9.5 0 0 1 3.6 4.2" />
      <path d="M21.6 4.2l-.4 3.6-3.5-.7" />
    </>
  ),
  // Cube en pointillés : décors et héros en silhouettes transparentes.
  xray: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" strokeDasharray="2.6 2.2" />
      <path d="M4 7.5l8 4.5 8-4.5M12 12v9" strokeDasharray="2.6 2.2" />
    </>
  ),
  // Cercles autour d'un point : contours de portée.
  ranges: (
    <>
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="12" cy="12" r="5.2" />
      <circle cx="12" cy="12" r="9" strokeDasharray="3 2.4" />
    </>
  ),
  // Parchemin : le journal.
  journal: (
    <>
      <path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5" />
      <path d="M5 5a1.5 1.5 0 0 1 3 0v13" />
      <path d="M11 9h5M11 12h5M11 15h3" />
    </>
  ),
  // Roue dentée : le menu de jeu.
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </>
  ),
  sound: (
    <>
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
      <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
    </>
  ),
  mute: (
    <>
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
      <path d="M16 9.5l5 5M21 9.5l-5 5" />
    </>
  ),
  // Flèche courbée qui part du bas à gauche, s'incurve et pointe vers le haut : bouton de droite (la courbe rentre vers l'intérieur de la barre).
  turnLeft: (
    <>
      <path d="M4 19h6a7 7 0 0 0 7-7V5" />
      <path d="M13 9l4-4 4 4" />
    </>
  ),
  // Son miroir, pour le bouton de gauche.
  turnRight: (
    <>
      <path d="M20 19h-6a7 7 0 0 1-7-7V5" />
      <path d="M3 9l4-4 4 4" />
    </>
  ),
  exit: (
    <>
      <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
      <path d="M9 8l-4 4 4 4M5 12h10" />
    </>
  ),
};

export default function ToolIcon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {PATHS[name]}
    </svg>
  );
}
