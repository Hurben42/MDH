import { iconUrl } from './sprites';

/** Repli de chaque saison tant que son icône (src/assets/icons/saisons/<saison>.png) n'est pas faite. */
const FALLBACK = { printemps: '🌸', ete: '☀️', automne: '🍂', hiver: '❄️' };

/** Icône d'une saison de la Clairière (docs/prompts-icones.md, « Saisons de la Clairière »). */
export default function SeasonIcon({ season, size = 24, className = '' }) {
  const url = iconUrl(`saisons/${season}`);
  return url
    ? <img className={`game-ico season-ico ${className}`} src={url} alt="" draggable={false} style={{ width: size, height: size }} />
    : <span className={`game-ico emoji season-ico ${className}`} aria-hidden="true" style={{ fontSize: size * 0.8 }}>{FALLBACK[season]}</span>;
}
