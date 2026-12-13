/**
 * Page « Crédits » (plein écran, même cadre que la page Compte) : les musiques et les effets sonores du jeu,
 * groupés par créateur, avec les liens vers leur page Pixabay, la licence et un remerciement.
 * Données : src/data/credits.js. Échap ou le bouton de retour (`back` : « Accueil », « Retour » en partie) la ferment.
 */
import { useEffect } from 'react';
import { CREDITS, PIXABAY_LICENSE, creditsByAuthor } from '../data/credits';
import './account.css';
import './credits.css';

const GROUPS = creditsByAuthor();
const MUSICS = CREDITS.filter((c) => c.type === 'musique').length;
const EFFECTS = CREDITS.length - MUSICS;
const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;

/** Lien externe, ouvert dans un nouvel onglet. */
function Ext({ href, children, className }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

/** Un créateur et ses pistes. */
function Creator({ group }) {
  const n = group.tracks.length;
  const musics = group.tracks.filter((t) => t.type === 'musique').length;
  const count = [musics && plural(musics, 'musique'), n - musics && plural(n - musics, 'effet')].filter(Boolean).join(' · ');
  return (
    <section className="acp-panel cr-author">
      <header className="cr-author-head">
        <h3>{group.author ? group.name : 'À identifier'}</h3>
        <small className="acp-count">{count}</small>
        {group.url
          ? <Ext className="cr-profile" href={group.url}>Profil Pixabay <span aria-hidden="true">↗</span></Ext>
          : group.author && <span className="cr-profile off">Profil sur la page de chaque piste</span>}
      </header>
      <ul className="cr-tracks">
        {group.tracks.map((t) => (
          <li key={t.file}>
            <span className={`cr-type ${t.type === 'musique' ? 'music' : ''}`}>{t.type === 'musique' ? 'Musique' : 'Effet'}</span>
            <span className="cr-title">
              {t.url ? <Ext href={t.url}>{t.title}</Ext> : <b>{t.title}</b>}
              <small>{t.usage}</small>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function CreditsPage({ back = 'Accueil', onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  return (
    <div className="acp cr" role="dialog" aria-modal="true" aria-label="Crédits">
      <header className="acp-top">
        <button type="button" className="acp-back" onClick={onClose}><span aria-hidden="true">‹</span> {back}</button>
        <h1>Crédits</h1>
        <span />
      </header>
      {/* Toute la page défile (barre au bord de la fenêtre), pas seulement la colonne centrale. */}
      <div className="pg-scroll">
      <div className="acp-body cr-body">
        <section className="acp-panel cr-intro">
          <h3>Musiques et effets sonores</h3>
          <p>
            Les {plural(MUSICS, 'musique')} et les {plural(EFFECTS, 'effet')} sonores de Medieval Heroes Arena viennent de
            {' '}<Ext href="https://pixabay.com/">Pixabay</Ext>, créés par {plural(GROUPS.length, 'artiste')} qui partagent
            leur travail avec tous. Merci à eux : ce sont leurs sons qui donnent vie aux arènes.
          </p>
          <p className="cr-license">
            Utilisés selon la <Ext href={PIXABAY_LICENSE.url}>{PIXABAY_LICENSE.name}</Ext>. Chaque titre renvoie à sa
            page sur Pixabay ; certains ont été raccourcis ou mixés pour le jeu.
          </p>
        </section>
        {GROUPS.map((g) => <Creator key={g.author ?? '?'} group={g} />)}
      </div>
      </div>
    </div>
  );
}
