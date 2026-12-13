/**
 * Les héros (accueil, entrée « Héros ») : page plein écran sur le modèle de la page Compte. À gauche, les factions en
 * colonne de menus illustrés (emblème, nom, nombre de héros) ; à droite, la faction choisie (ou tous les héros) en
 * cartes. Un clic sur une carte ouvre la fiche du héros.
 */
import { useEffect, useMemo, useState } from 'react';
import herosData from '../data/HerosData.json';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { FACTIONS_LORE } from '../data/factionsLore';
import { HEROS_LORE } from '../data/herosLore';
import { makeHero } from '../engine/game';
import { roleIcon, roleIconName } from '../ui/constants';
import { factionEmblemUrl, heroImageUrl, factionBgUrl } from './sprites';
import { HeroSheet } from './TeamPanel';
import GameIcon from './GameIcon';
import './account.css';
import PageHero from './PageHero';
import './rules.css';
import './gallery.css';

const HEROES = herosData.HerosData.filter((h) => !h.bientot);
// Factions par ordre alphabétique.
const FACTIONS = [...new Set(HEROES.map((h) => h.faction))].sort((a, b) => a.localeCompare(b, 'fr'));
const countOf = (f) => HEROES.filter((h) => h.faction === f).length;

// Bannière de la galerie (docs/prompts-accueil.md), au-dessus de « Tous les héros » si elle existe.
const HEROES_BANNER = Object.values(import.meta.glob('../assets/ui/accueil-heros.{webp,png,jpg}', { eager: true, query: '?url', import: 'default' }))[0];

export default function HeroGallery({ onClose, faction: initial = null }) {
  const [faction, setFaction] = useState(initial);
  const [open, setOpen] = useState(null); // héros brut dont la fiche est ouverte
  const sheet = useMemo(() => (open ? makeHero(open, 'A') : null), [open]);
  // Par ordre alphabétique dans chaque faction (les factions gardent leur ordre).
  const alpha = (list) => [...list].sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
  const shown = faction ? alpha(HEROES.filter((h) => h.faction === faction)) : FACTIONS.flatMap((f) => alpha(HEROES.filter((h) => h.faction === f)));
  const info = faction && FACTIONS_INFO[faction];
  const lore = faction && FACTIONS_LORE[faction];
  const bg = faction && factionBgUrl({ faction });

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && !open) { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose, open]);

  return (
    <div className="acp galp" role="dialog" aria-modal="true" aria-labelledby="galp-title">
      <header className="acp-top">
        <button type="button" className="acp-back" onClick={onClose}><span aria-hidden="true">‹</span> Accueil</button>
        <h1 id="galp-title">Les héros</h1>
        <span className="galp-count">{HEROES.length} héros · {FACTIONS.length} factions</span>
      </header>
      <div className="pg-scroll" style={{ '--pg-width': '1400px' }}>
      {/* Bandeau : les héros réunis, ou la faction choisie sur son décor. */}
      <PageHero key={faction ?? 'all'} art={faction ? bg : HEROES_BANNER} pos={faction ? '50% 30%' : '50% 22%'}
        kicker={faction ? `${countOf(faction)} héros` : `${HEROES.length} héros · ${FACTIONS.length} factions`}
        title={faction ? info?.nom ?? faction : 'Tous les héros'}
        sub={faction ? lore?.tagline ?? info?.orientation : 'Choisissez une faction à gauche, ou ouvrez la fiche d\'un héros.'}
        lead={faction && factionEmblemUrl(faction) && <img className="pg-hero-lead" src={factionEmblemUrl(faction)} alt="" draggable={false} />}>
        {lore?.strengths?.length > 0 && <ul className="galp-tags">{lore.strengths.map((x) => <li key={x}>{x}</li>)}</ul>}
      </PageHero>
      <div className="acp-body galp-body">
        <nav className="rbp-menu galp-menu" aria-label="Factions">
          <button type="button" className={!faction ? 'on' : ''} aria-current={!faction ? 'page' : undefined} onClick={() => setFaction(null)}>
            <span className="rbp-ico" style={{ '--s': '40px' }}><GameIcon name="ui/stats" size={40} fallback="" /></span>
            <span className="rbp-menu-text"><b>Tous les héros</b><em>{HEROES.length} héros</em></span>
          </button>
          {FACTIONS.map((f) => (
            <button key={f} type="button" className={faction === f ? 'on' : ''} aria-current={faction === f ? 'page' : undefined}
              onClick={() => setFaction(f)}>
              <span className="rbp-ico" style={{ '--s': '40px' }}>{factionEmblemUrl(f) && <img src={factionEmblemUrl(f)} alt="" draggable={false} />}</span>
              <span className="rbp-menu-text"><b>{FACTIONS_INFO[f]?.nom ?? f}</b><em>{countOf(f)} héros</em></span>
            </button>
          ))}
        </nav>

        <div className="galp-main" key={faction ?? 'all'}>
          <ul className="galp-grid">
            {shown.map((h) => {
              const card = factionBgUrl({ faction: h.faction });
              return (
                <li key={h.nom}>
                  <button type="button" className="galp-card" style={{ '--fc': FACTIONS_INFO[h.faction]?.color, ...(card ? { '--card-bg': `url("${card}")` } : {}) }}
                    onClick={() => setOpen(h)}>
                    <span className="galp-art">
                      {heroImageUrl(h) ? <img src={heroImageUrl(h)} alt="" loading="lazy" draggable={false} /> : <span>{roleIcon(h.role)}</span>}
                    </span>
                    <span className="galp-card-text">
                      <b>{h.nom}</b>
                      <small><GameIcon name={roleIconName(h.role)} size={16} fallback="" /> {h.role}{!faction && ` · ${FACTIONS_INFO[h.faction]?.nom ?? h.faction}`}</small>
                      {HEROS_LORE[h.nom] && <em>{HEROS_LORE[h.nom]}</em>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      </div>
      {sheet && <HeroSheet hero={sheet} preview onClose={() => setOpen(null)} />}
    </div>
  );
}
