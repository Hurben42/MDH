/**
 * Légende de la vue dégagée : le code couleur des cases bloquantes (BLOCK_CODES), limité à ce que l'arène contient.
 */
import { useLayoutEffect, useState } from 'react';
import { BLOCK_CODES } from '../ui/blockCodes';

export default function BlockLegend({ map, banners = [] }) {
  const has = {
    both: map.obstacles.some((o) => !o.low && !o.void),
    pass: map.obstacles.some((o) => o.low && !o.void) || (map.portals ?? []).length > 0
      || banners.some((b) => b.state === 'base' || b.state === 'captured'),
    water: map.obstacles.some((o) => o.kind === 'ruisseau'),
    void: map.obstacles.some((o) => o.void && o.kind !== 'ruisseau'),
  };
  // Comme la fiche d'une compétence : la légende occupe toute la place à gauche de la barre d'action, en largeur.
  const [width, setWidth] = useState(null);
  useLayoutEffect(() => {
    const measure = () => {
      const left = document.querySelector('.arena .action-bar')?.getBoundingClientRect().left;
      setWidth(left && left - 28 >= 220 ? Math.floor(left - 28) : null);
    };
    measure();
    const bar = document.querySelector('.arena .action-bar');
    const ro = bar && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(bar);
    window.addEventListener('resize', measure);
    return () => { ro?.disconnect(); window.removeEventListener('resize', measure); };
  }, []);
  return (
    <aside className={`block-legend ${width ? 'wide' : ''}`} style={width ? { width } : undefined} aria-label="Code couleur de la vue dégagée">
      <b>Vue dégagée</b>
      {Object.entries(BLOCK_CODES).filter(([k]) => has[k]).map(([k, c]) => (
        <div key={k} className="bl-row" title={c.detail}>
          <i style={{ background: c.swatch }} />
          <span><strong>{c.label}</strong><small>{c.detail}</small></span>
        </div>
      ))}
      <div className="bl-row"><i className="bl-hero" /><span><strong>Héros</strong><small>Bloquent le passage et la vue (pas les soins)</small></span></div>
    </aside>
  );
}
