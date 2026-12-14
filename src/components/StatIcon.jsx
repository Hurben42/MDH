/**
 * Icône d'une statistique (src/assets/icons/stats, docs/prompts-icones.md), avec un emoji de secours.
 */
import { actionIconUrl, statIconUrl } from './sprites';

const FALLBACK = { pv: '♥', armure: '🛡', arm: '🛡', att: '⚔', tir: '🏹', def: '🛡', mouv: '👣', cac: '↔', dist: '🎯', sort: '✦', pe: '⚡', xp: '◆' };

export default function StatIcon({ stat, size = 20, className = '' }) {
  const key = stat.toLowerCase() === 'arm' ? 'armure' : stat.toLowerCase();
  // TIR : son icône de statistique (stats/tir.png) si elle existe ; sinon celle de l'action « Tir », carrée, arrondie
  // pour tenir dans les cadres ronds.
  const own = statIconUrl(key);
  const url = own ?? (key === 'tir' ? actionIconUrl('ranged') : undefined);
  return url
    ? <img className={`stat-ico ${own ? '' : 'squared'} ${className}`} src={url} alt="" draggable={false} style={{ width: size, height: size }} />
    : <span className={`stat-ico emoji ${className}`} style={{ fontSize: size * 0.8 }}>{FALLBACK[key] ?? '•'}</span>;
}
