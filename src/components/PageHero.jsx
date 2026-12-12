/**
 * Bandeau d'en-tête commun aux pages plein écran (Les héros, Livre des règles, Didacticiel) : l'illustration de la
 * page en fond, sur toute la largeur, qui se fond dans la page vers le bas ; le titre et le texte posés dessus.
 * `pos` cadre l'image (object-position) ; `aside` se place à droite du texte (un emblème, par exemple, à gauche avec `lead`).
 */
import './pagehero.css';

export default function PageHero({ art, pos = '50% 25%', kicker, title, sub, lead, children, className = '' }) {
  return (
    <section className={`pg-hero ${art ? '' : 'bare'} ${className}`}>
      {art && <img className="pg-hero-art" src={art} alt="" draggable={false} style={{ objectPosition: pos }} />}
      <div className="pg-hero-in">
        {lead}
        <div className="pg-hero-text">
          {kicker && <small>{kicker}</small>}
          {title && <h2>{title}</h2>}
          {sub && <p>{sub}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
