/**
 * Icône d'une statistique (src/assets/icons/stats, docs/prompts-icones.md), avec un emoji de secours.
 */
import { actionIconUrl, statIconUrl } from './sprites';

const FALLBACK = { pv: '♥', armure: '🛡', arm: '🛡', att: '⚔', tir: '🏹', def: '🛡', mouv: '👣', cac: '↔', dist: '🎯', sort: '✦', pe: '⚡', xp: '◆' };

export default function StatIcon({ stat, size = 20, className = '' }) {
  const key = stat.toLowerCase() === 'arm' ? 'armure' : stat.toLowerCase();
  // TIR n'a pas d'icône de statistique : il prend celle de l'action « Tir ».
  const url = key === 'tir' ? actionIconUrl('ranged') : statIconUrl(key);
  return url
    ? <img className={`stat-ico ${className}`} src={url} alt="" draggable={false} style={{ width: size, height: size }} />
    : <span className={`stat-ico emoji ${className}`} style={{ fontSize: size * 0.8 }}>{FALLBACK[key] ?? '•'}</span>;
}
