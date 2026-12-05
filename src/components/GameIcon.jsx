/**
 * Icône de jeu (états, K.O., soin, capitaine, orbe, outils…) avec un symbole de secours si l'image manque.
 * `name` = chemin sous src/assets/icons, sans extension : « states/poison », « ui/capitaine »…
 */
import { iconUrl } from './sprites';

export default function GameIcon({ name, size = 18, fallback = '•', className = '', title }) {
  const url = iconUrl(name);
  return url
    ? <img className={`game-ico ${className}`} src={url} alt="" draggable={false} title={title} style={{ width: size, height: size }} />
    : <span className={`game-ico emoji ${className}`} title={title} style={{ fontSize: size * 0.8 }}>{fallback}</span>;
}

/** Cadenas dessiné (compétence verrouillée). */
export function LockIcon({ size = 16, className = '' }) {
  return (
    <svg className={`lock-ico ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 10V7.5a5 5 0 0 1 10 0V10" fill="none" stroke="#3b2a16" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M7 10V7.5a5 5 0 0 1 10 0V10" fill="none" stroke="#c9ced6" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="4" y="9.5" width="16" height="12" rx="2.5" fill="#d9a441" stroke="#3b2a16" strokeWidth="1.6" />
      <rect x="5.5" y="11" width="13" height="3" rx="1.2" fill="#f2d07f" />
      <circle cx="12" cy="15.6" r="1.7" fill="#3b2a16" />
      <rect x="11.2" y="16.2" width="1.6" height="3" rx=".6" fill="#3b2a16" />
    </svg>
  );
}
