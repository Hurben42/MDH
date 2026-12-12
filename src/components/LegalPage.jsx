import { useEffect, useState } from 'react';
import { LEGAL_PAGES, LEGAL_UPDATED } from '../data/legal';
import './legal.css';

/** Texte d'une page légale : **gras** mis en valeur, {{à compléter}} surligné tant que l'éditeur ne l'a pas rempli. */
function Rich({ text }) {
  return text.split(/(\*\*.+?\*\*|\{\{.+?\}\})/g).map((part, i) => {
    if (part.startsWith('**')) return <b key={i}>{part.slice(2, -2)}</b>;
    if (part.startsWith('{{')) return <mark key={i} title="À compléter par l'éditeur">{part.slice(2, -2)}</mark>;
    return part;
  });
}

/**
 * Informations légales (mentions légales, confidentialité, conditions d'utilisation, cookies) : une fenêtre au
 * style du jeu, un onglet par page. `page` : l'onglet ouvert au départ. Échap ou la croix la ferme.
 */
export default function LegalPage({ page = 'mentions', onClose }) {
  const [tab, setTab] = useState(page);
  const current = LEGAL_PAGES.find((p) => p.id === tab) ?? LEGAL_PAGES[0];
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  return (
    <div className="legal-back" onClick={onClose}>
      <div className="legal" role="dialog" aria-modal="true" aria-labelledby="legal-title" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="legal-close" onClick={onClose} aria-label="Fermer">✕</button>
        <nav className="legal-tabs" aria-label="Informations légales">
          {LEGAL_PAGES.map((p) => (
            <button key={p.id} type="button" className={p.id === current.id ? 'on' : ''} aria-current={p.id === current.id ? 'page' : undefined}
              onClick={() => setTab(p.id)}>{p.title}</button>
          ))}
        </nav>
        <article className="legal-body" key={current.id}>
          <h2 id="legal-title">{current.title}</h2>
          <p className="legal-date">Dernière mise à jour : <Rich text={LEGAL_UPDATED} /></p>
          {current.intro && <p className="legal-intro"><Rich text={current.intro} /></p>}
          {current.sections.map((s) => (
            <section key={s.title}>
              <h3>{s.title}</h3>
              {s.paragraphs.map((t) => <p key={t}><Rich text={t} /></p>)}
              {s.list && <ul>{s.list.map((t) => <li key={t}><Rich text={t} /></li>)}</ul>}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
