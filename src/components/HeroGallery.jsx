/**
 * Galerie des héros (accueil, entrée « Héros ») : tous les héros, rangés par faction ; un clic ouvre la fiche.
 */
import { useEffect, useMemo, useState } from 'react';
import herosData from '../data/HerosData.json';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { makeHero } from '../engine/game';
import { roleIcon } from '../ui/constants';
import { factionEmblemUrl, heroImageUrl } from './sprites';
import { HeroSheet } from './TeamPanel';
import './gallery.css';

const HEROES = herosData.HerosData.filter((h) => !h.bientot);
const FACTIONS = [...new Set(HEROES.map((h) => h.faction))];

export default function HeroGallery({ onClose, faction: initial = null }) {
  const [faction, setFaction] = useState(initial);
  const [open, setOpen] = useState(null); // héros brut dont la fiche est ouverte
  const sheet = useMemo(() => (open ? makeHero(open, 'A') : null), [open]);
  const shown = faction ? HEROES.filter((h) => h.faction === faction) : HEROES;

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && !open) onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, open]);

  return (
    <div className="gal-back" onClick={onClose}>
      <div className="gal" role="dialog" aria-modal="true" aria-labelledby="gal-title" onClick={(e) => e.stopPropagation()}>
        <header className="gal-head">
          <h2 id="gal-title">Les héros <small>{shown.length}</small></h2>
          <button type="button" className="gal-close" onClick={onClose} aria-label="Fermer">✕</button>
        </header>
        <nav className="gal-factions" aria-label="Factions">
          <button type="button" className={!faction ? 'on' : ''} onClick={() => setFaction(null)}>Toutes</button>
          {FACTIONS.map((f) => (
            <button key={f} type="button" className={faction === f ? 'on' : ''} title={FACTIONS_INFO[f]?.nom ?? f}
              style={{ '--fc': FACTIONS_INFO[f]?.color }} onClick={() => setFaction(f)}>
              {factionEmblemUrl(f) && <img src={factionEmblemUrl(f)} alt="" draggable={false} />}
              <span>{FACTIONS_INFO[f]?.nom ?? f}</span>
            </button>
          ))}
        </nav>
        <ul className="gal-grid">
          {shown.map((h) => (
            <li key={h.nom}>
              <button type="button" className="gal-card" style={{ '--fc': FACTIONS_INFO[h.faction]?.color }} onClick={() => setOpen(h)}>
                <span className="gal-art">
                  {heroImageUrl(h) ? <img src={heroImageUrl(h)} alt="" loading="lazy" draggable={false} /> : <span>{roleIcon(h.role)}</span>}
                </span>
                <b>{h.nom}</b>
                <small>{h.role} · {FACTIONS_INFO[h.faction]?.nom ?? h.faction}</small>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {sheet && (
        <div onClick={(e) => e.stopPropagation()}>
          <HeroSheet hero={sheet} preview showTeam={false} onClose={() => setOpen(null)} />
        </div>
      )}
    </div>
  );
}
