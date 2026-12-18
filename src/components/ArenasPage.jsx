/**
 * Page « Arènes » (accueil) : un grand carrousel, bâti comme l'écran d'initiative. Le plateau peint de l'arène au
 * centre sur ses ellipses dorées, son décor flouté en fond ; à gauche le lieu et sa fiche, à droite ses
 * particularités (les mêmes cartes que la fiche d'arène en jeu, sans fenêtre) ; en bas, toutes les arènes, rangées
 * par ordre alphabétique de leur faction.
 */
import { useIsMobile } from '../ui/useMobile';
import { MobilePage } from './MobilePage';
import './mobile.css';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ARENAS, DRAFT_ARENAS } from '../engine/maps.js';
import { arenaInfo } from '../ui/arenaInfo';
import { arenaIconUrl, factionBgUrl, factionEmblemUrl, hasArenaArt, iconUrl, plateauUrl, tileUrl } from './sprites';
import { MapBanner, MapRules, RuleArt } from './MapInfo';
import SeasonIcon from './SeasonIcon';
import { OmenIcon, Paper } from './AugureScroll';
import { OMENS } from '../engine/game';
import './initiative.css';
import './mapinfo.css';
import './arenas.css';

// Arènes en cours de peinture (pas encore tirées au sort en partie) : montrées avec la mention « Bientôt ».
const DRAFT_IDS = new Set(Object.keys(DRAFT_ARENAS));
// L'Atelier à vapeur (id gnome) est retiré, remplacé par le Hangar : il n'est plus montré.
const LIST = [...ARENAS, ...new Set(Object.values(DRAFT_ARENAS))].filter((d, i, all) => d.id !== 'gnome' && all.findIndex((a) => a.id === d.id) === i)
  .sort((a, b) => a.faction.localeCompare(b.faction, 'fr') || a.nom.localeCompare(b.nom, 'fr'));

/** L'effet d'un présage selon le cran (1, 2 ou 3), en abrégé. */
const OMEN_SHORT = { ibis: '+1/2/3 PV', aigle: '+1/2/3 MOUV', serpent: '−1/2/3 PV', vautours: '−1/2/3 PE' };
// Ordre des éléments du plateau, à gauche.
const BOARD_ORDER = ['high', 'low', 'murs', 'orbs', 'bases', 'portals'];
// Petits films des événements d'arène : src/assets/arenes/<arène>-<règle>.mp4 (kawap-bison, zamba-migration…).
const CLIPS = import.meta.glob('../assets/arenes/*.{mp4,webm}', { eager: true, query: '?url', import: 'default' });
const clipOf = (map, key) => Object.entries(CLIPS).find(([path]) => path.includes(`/${map.id}-${key}.`))?.[1];

/** Film d'une particularité, sous sa carte : en boucle, muet. */
function Clip({ src, label }) {
  return <video className="arp-clip" src={src} autoPlay loop muted playsInline preload="metadata" aria-label={label} />;
}

/** Clairière : le plateau qui passe d'une saison à l'autre, en fondu, et l'effet de chaque saison. */
function Seasons({ map, seasons }) {
  const [n, setN] = useState(0);
  useEffect(() => { const id = setInterval(() => setN((k) => (k + 1) % seasons.length), 2600); return () => clearInterval(id); }, [seasons.length]);
  return (
    <section className="arp-card arp-seasons">
      <b className="mi-band">Une saison par tour</b>
      <div className="arp-season-view">
        {seasons.map((se, k) => {
          const url = plateauUrl(map.id, se.id === 'printemps' ? null : se.id);
          return url && <img key={se.id} className={k === n ? 'on' : ''} src={url} alt="" draggable={false} />;
        })}
        <span>{seasons[n].nom}</span>
      </div>
      <ol>
        {seasons.map((se, k) => (
          <li key={se.id} className={`${se.bonus ? 'bonus' : 'malus'} ${k === n ? 'on' : ''}`} onMouseEnter={() => setN(k)}>
            <SeasonIcon season={se.id} size={34} />
            <span><b>{se.nom}</b><small>{se.effet}</small></span>
            <em>{se.bonus ? 'Bonus' : 'Malus'}</em>
          </li>
        ))}
      </ol>
      <small className="arp-note">Le même effet pour les deux camps, puis le cycle reprend.</small>
    </section>
  );
}

/** Sanctuaire : le rouleau, comment on le dispute, et les quatre présages avec ce qu'ils font à chaque cran. */
/**
 * Bandeau en bandes obliques (comme les saisons de la Clairière), une image par bande sur le plateau flouté : les
 * quatre présages du Sanctuaire avec leur peinture d'annonce, les deux états des pics des Terres de lave.
 */
// Les peintures des présages, celles des annonces en partie.
const OMEN_ART = import.meta.glob('../assets/tiles/scribs/presage-*.webp', { eager: true, query: '?url', import: 'default' });
const omenArt = (id) => OMEN_ART[`../assets/tiles/scribs/presage-${id}.webp`];

function BandBanner({ map, items }) {
  const n = items.length, SKEW = 6, bg = plateauUrl(map.id);
  const band = (i) => {
    const l0 = i === 0 ? -10 : (i / n) * 100, l1 = i === n - 1 ? 110 : ((i + 1) / n) * 100;
    return `polygon(${l0 + SKEW}% 0, ${l1 + SKEW}% 0, ${l1 - SKEW}% 100%, ${l0 - SKEW}% 100%)`;
  };
  return (
    <div className="arp-event art omens">
      {bg && <span className="arp-event-bg" style={{ backgroundImage: `url("${bg}")` }} />}
      {items.map((it, i) => (
        <div key={it.id} className="arp-omen-band" style={{ clipPath: band(i) }}>
          <span className={`arp-omen-art ${it.sprite ? 'sprite' : ''} ${it.plateau ? 'plateau' : ''}`} style={{ backgroundImage: `url("${it.url}")`, left: `${((i + 0.5) / n) * 100}%`, width: `${100 / n + 21}%` }} />
        </div>
      ))}
      <svg className="mib-cuts" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {items.slice(1).map((it, k) => {
          const x = ((k + 1) / n) * 100;
          return <line key={it.id} x1={x + SKEW} y1="0" x2={x - SKEW} y2="100" />;
        })}
      </svg>
    </div>
  );
}
const OMEN_BANDS = Object.keys(OMENS).map((id) => ({ id, url: omenArt(id) ?? iconUrl(`arenes/${id}`) }));
// Terres de lave : le pic rentré puis le pic sorti, détourés sur le plateau flouté.
const SPIKE_BANDS = [{ id: 'bas', url: tileUrl('drakko', 'pics-bas'), sprite: true }, { id: 'haut', url: tileUrl('drakko', 'pics'), sprite: true }];

// Ruche d'ambre : ses deux événements, la Coulée de miel et l'Éclosion. Marécage : la Grande Vague et le Souffle.
const HIVE_BANDS = [{ id: 'miel', url: tileUrl('hexapoda', 'coulee-de-miel') }, { id: 'eclosion', url: tileUrl('hexapoda', 'eclosion') }];
const DEPTHS_BANDS = [{ id: 'vague', url: tileUrl('nalga', 'vague') }, { id: 'souffle', url: tileUrl('nalga', 'souffle') }];
// Atelier à vapeur : ses quatre étages, du plus bas au plus haut.
const LIFT_BANDS = [null, 'etage-1', 'etage-2', 'etage-3'].map((v) => ({ id: v ?? 'etage-0', url: plateauUrl('gnome', v), plateau: true }));
const bandsOf = (map) => {
  const bands = map.augure ? OMEN_BANDS : map.hive ? HIVE_BANDS : map.depths ? DEPTHS_BANDS : map.lift ? LIFT_BANDS : map.id === 'drakko' ? SPIKE_BANDS : null;
  return bands?.every((b) => b.url) ? bands : null;
};

function Augure() {
  return (
    <section className="arp-card arp-augure">
      <b className="mi-band">Rouleau des augures</b>
      <Paper augure={{ pos: 2, omens: ['ibis'] }} className="arp-paper" />
      <ol className="arp-steps">
        <li><b>Tour 1</b><span>L'augure dort au centre du rouleau.</span></li>
        <li><b>Tour 2</b><span>Il s'éveille et annonce un présage. Un héros à côté d'un pylône le pousse d'un cran, gratuitement, vers le camp de son choix.</span></li>
        <li><b>Tour 3 et suivants</b><span>Le présage frappe le camp où plane l'augure, avec la force de son cran (1 à 3). L'augure revient au centre et un nouveau présage est à disputer.</span></li>
      </ol>
      <ul className="arp-omens">
        {Object.entries(OMENS).map(([id, o]) => (
          <li key={id} className={o.bonus ? 'bonus' : 'malus'}>
            <OmenIcon id={id} size={52} />
            <b>{o.nom}</b>
            <em>{o.bonus ? 'Bonus' : 'Malus'}</em>
            <small>{OMEN_SHORT[id]}</small>
          </li>
        ))}
      </ul>
      <small className="arp-note">Un bonus se tire vers son camp, un malus se pousse chez l'adversaire. Neuf pylônes, chacun une fois par tour.</small>
    </section>
  );
}

export default function ArenasPage({ back = 'Accueil', onClose }) {
  const mobile = useIsMobile();
  const [page, setPage] = useState(null); // vue mobile : le bloc ouvert en pleine page
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1); // sens du dernier changement : le plateau entre du côté où l'on va
  const go = useCallback((n) => setI((cur) => { const next = (n + LIST.length) % LIST.length; setDir(next > cur ? 1 : -1); return next; }), []);
  const step = useCallback((d) => setI((cur) => { setDir(d); return (cur + d + LIST.length) % LIST.length; }), []);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { if (document.querySelector('.arp .m-page')) return; e.stopPropagation(); onClose(); } // une page ouverte se ferme d'abord
      else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose, step]);
  const map = LIST[i];
  const info = useMemo(() => arenaInfo(map, 0, { full: true }), [map]);
  // Règles qu'on retrouve d'une arène à l'autre (bannière, orbes, décors bas) : à gauche, en icônes comme des
  // compétences. Ce qui est propre à l'arène reste à droite, en cartes.
  const common = info.rules.filter((r) => r.group === 'plateau').sort((a, b) => BOARD_ORDER.indexOf(a.key) - BOARD_ORDER.indexOf(b.key));
  const own = info.rules.filter((r) => r.group !== 'plateau' && r.key !== 'augure');
  const special = own.length > 0 || !!info.seasons || !!map.augure;
  const art = plateauUrl(map.id), scene = art ?? factionBgUrl({ faction: map.faction });
  // La vignette de l'arène choisie reste visible dans la bande du bas.
  const strip = useRef(null);
  // (Défilement de la bande seule : `scrollIntoView` ferait aussi glisser toute la page.)
  useEffect(() => {
    const bar = strip.current, on = bar?.querySelector('[aria-current="true"]');
    if (on) bar.scrollTo({ left: on.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2, behavior: 'smooth' });
  }, [i]);

  const placeBlock = (
    <>
          {/* L'illustration de l'événement de l'arène (charge du bison, grande migration…), en bandeau. */}
          {/* Sans illustration d'événement, le bandeau montre le plateau peint, au même format ; sur la Clairière,
              découpé en quatre saisons comme en partie. */}
          {bandsOf(map) ? <BandBanner map={map} items={bandsOf(map)} />
            : hasArenaArt(map)
            ? (
              // Les illustrations détourées (bison, mains, tempête, vague) se posent sur le plateau de l'arène, flouté.
              <div className="arp-event art">
                {plateauUrl(map.id) && <span className="arp-event-bg" style={{ backgroundImage: `url("${plateauUrl(map.id)}")` }} />}
                <img src={arenaIconUrl(map)} alt="" draggable={false} />
              </div>
            )
            : <div className="arp-event seasons"><MapBanner map={map} seasons={info.seasons} /></div>}
          <h3>Le lieu</h3>
          {info.place && <p className="arp-place">{info.place}</p>}
          <dl className="arp-facts">
            <div><dt>Faction</dt><dd>{map.faction}</dd></div>
            <div><dt>Plateau</dt><dd>{info.size} cases</dd></div>
          </dl>
    </>
  );
  const commonBlock = (
    <>
          {common.length > 0 && (
            <section className="arp-common">
              <h3>Sur le plateau</h3>
              <ul>
                {common.map((r) => (
                  <li key={r.key} tabIndex={0}>
                    <RuleArt map={map} rule={r} glyph={r.glyph} />
                    <b>{r.title}</b>
                    <span className="arp-tip" role="tooltip">
                      <b>{r.title}</b>
                      <small>{r.text}</small>
                      {r.points && <ul>{r.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
    </>
  );
  const ownBlock = (
    <>
          <h3>Particularités</h3>
          {info.seasons && <Seasons map={map} seasons={info.seasons} />}
          {map.augure && <Augure />}
          {own.length > 0 && <MapRules map={map} info={{ ...info, rules: own }} media={(r) => clipOf(map, r.clip ?? r.key) && <Clip src={clipOf(map, r.clip ?? r.key)} label={r.title} />} />}
          {!special && <p className="arp-none">Pas encore d'événement propre à cette arène : un plateau sans surprise.</p>}
    </>
  );
  const plaque = (
      <div className="arp-plaque" key={`pl-${map.id}`}>
        {factionEmblemUrl(map.faction) && <img src={factionEmblemUrl(map.faction)} alt="" draggable={false} />}
        <span>
          <h2>{map.nom}</h2>
          <small>Domaine des <b>{map.faction}</b> · {info.size} cases{DRAFT_IDS.has(map.id) && <em>Bientôt</em>}</small>
        </span>
      </div>
  );
  const center = (
        <div className="arp-center">
          <button type="button" className="arp-nav prev" onClick={() => step(-1)} aria-label="Arène précédente"><span aria-hidden="true">‹</span></button>
          <div className="arp-board">
            <span className="vx-ring wave" aria-hidden="true" />
            <span className="vx-ring" aria-hidden="true" />
            {art && <img key={`art-${map.id}`} className={`arp-map ${dir > 0 ? 'from-right' : 'from-left'}`} src={art} alt={`Plateau : ${map.nom}`} draggable={false} />}
          </div>
          <button type="button" className="arp-nav next" onClick={() => step(1)} aria-label="Arène suivante"><span aria-hidden="true">›</span></button>
        </div>
  );
  const stripNav = (
    <>
      {/* Toutes les arènes, par ordre alphabétique de leur faction. */}
      <nav className="arp-strip" aria-label="Toutes les arènes" ref={strip}>
        {LIST.map((a, n) => (
          <button key={a.id} type="button" className={n === i ? 'on' : ''} aria-current={n === i} onClick={() => go(n)} title={a.nom}>
            <span className="arp-thumb">{plateauUrl(a.id) && <img src={plateauUrl(a.id)} alt="" loading="lazy" draggable={false} />}</span>
            <b>{a.faction}</b>
            <small>{a.nom}</small>
          </button>
        ))}
      </nav>
    </>
  );
  // Vue mobile : même principe que le choix des factions. La bande des arènes en haut, le plateau au centre, son nom
  // dessous, puis trois blocs qui s'ouvrent chacun en pleine page.
  const fold = (key, label) => (
    <button type="button" className="m-fold" onClick={() => setPage(key)}><span>{label}</span><i aria-hidden="true">›</i></button>
  );
  const pages = { lieu: ['Le lieu', placeBlock, 'left'], plateau: ['Sur le plateau', commonBlock, 'left'], propre: ['Particularités', ownBlock, 'right'] };
  return (
    <div className={`arp ${mobile ? 'mobile' : ''}`} role="dialog" aria-modal="true" aria-label="Arènes">
      {scene && <div key={`bg-${map.id}`} className="vx-bg arp-bg" style={{ backgroundImage: `url("${scene}")` }} aria-hidden="true" />}
      <span className="vx-cave" aria-hidden="true" />
      <header className="arp-top">
        <button type="button" className="acp-back" onClick={onClose}><span aria-hidden="true">‹</span> {back}</button>
        <h1>Arènes</h1>
        <small className="arp-count">{i + 1} / {LIST.length}</small>
      </header>
      {mobile ? (
        <>
          {stripNav}
          {center}
          {plaque}
          <div className="arp-folds">
            {fold('lieu', 'Le lieu')}
            {common.length > 0 && fold('plateau', 'Sur le plateau')}
            {fold('propre', 'Particularités')}
          </div>
          {page && pages[page] && (
            <MobilePage title={`${pages[page][0]} · ${map.nom}`} onClose={() => setPage(null)}>
              <aside className={`arp-side ${pages[page][2]}`}>{pages[page][1]}</aside>
            </MobilePage>
          )}
        </>
      ) : (
        <>
          {plaque}
          <main className="arp-main">
            <aside className="arp-side left" key={`l-${map.id}`}>{placeBlock}{commonBlock}</aside>
            {center}
            <aside className="arp-side right" key={`r-${map.id}`}>{ownBlock}</aside>
          </main>
          {stripNav}
        </>
      )}
    </div>
  );
}
