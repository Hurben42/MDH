/**
 * Icône de jeu (états, K.O., soin, capitaine, orbe, outils…) avec un symbole de secours si l'image manque.
 * `name` = chemin sous src/assets/icons, sans extension : « states/poison », « ui/capitaine »…
 */
import { iconUrl } from './sprites';
import { roleIcon, roleIconName } from '../ui/constants';

export default function GameIcon({ name, size = 18, fallback = '•', className = '', title }) {
  const url = iconUrl(name);
  return url
    ? <img className={`game-ico ${className}`} src={url} alt="" draggable={false} title={title} style={{ width: size, height: size }} />
    : <span className={`game-ico emoji ${className}`} title={title} style={{ fontSize: size * 0.8 }}>{fallback}</span>;
}

/**
 * Une case du plateau (unité des déplacements et des portées), pendant du dé : dalle isométrique dessinée, ou
 * l'image src/assets/icons/ui/case.png si elle existe (docs/prompts-icones.md).
 */
export function CaseIcon({ size = 18, className = '' }) {
  const url = iconUrl('ui/case');
  if (url) return <img className={`game-ico ${className}`} src={url} alt="" draggable={false} style={{ width: size, height: size }} />;
  return (
    <svg className={`case-ico ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <g stroke="#3b2a16" strokeWidth="1.3" strokeLinejoin="round">
        <path d="M2 10 12 15.5 12 20.5 2 15Z" fill="#c4a46c" />
        <path d="M22 10 12 15.5 12 20.5 22 15Z" fill="#9c7c48" />
        <path d="M12 4.5 22 10 12 15.5 2 10Z" fill="#f1e3c2" />
      </g>
      <path d="M12 7.2 17.1 10 12 12.8 6.9 10Z" fill="none" stroke="#c9a96f" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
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

/** Icône d'un rôle (Tank, Mage…), dessinée, ou son symbole si l'image manque. */
export function RoleIcon({ role, size = 18, className = '' }) {
  return <GameIcon name={roleIconName(role)} size={size} fallback={roleIcon(role)} className={className} />;
}
