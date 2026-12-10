/**
 * Légende de la vue dégagée : le code couleur des cases bloquantes (BLOCK_CODES), limité à ce que l'arène contient.
 */
import { BLOCK_CODES } from '../ui/blockCodes';

export default function BlockLegend({ map, banners = [] }) {
  const has = {
    both: map.obstacles.some((o) => !o.low && !o.void),
    pass: map.obstacles.some((o) => o.low && !o.void) || (map.portals ?? []).length > 0
      || banners.some((b) => b.state === 'base' || b.state === 'captured'),
    void: map.obstacles.some((o) => o.void),
  };
  return (
    <aside className="block-legend" aria-label="Code couleur de la vue dégagée">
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
