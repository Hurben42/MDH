import { useSyncExternalStore } from 'react';
import { musicSettings, setMusicSettings, subscribeMusic } from '../ui/music';
import { toggleSound, useSoundOff } from '../ui/sound';
import './music.css';

/** Glissières de la musique et des effets (panneau du bouton Son, et menu de jeu). */
export function MusicSliders() {
  const { volume, sfxVolume, muted } = useSyncExternalStore(subscribeMusic, musicSettings);
  const slider = (label, key, value) => (
    <label className="mv-row">
      <span>{label}</span>
      <input type="range" className="gold-range" min="0" max="100" step="5" aria-label={`Volume : ${label.toLowerCase()}`}
        value={muted ? 0 : Math.round(value * 100)} style={{ '--p': `${muted ? 0 : Math.round(value * 100)}%` }}
        onChange={(e) => setMusicSettings({ [key]: Number(e.target.value) / 100, muted: false })} />
      <b>{muted ? 0 : Math.round(value * 100)}</b>
    </label>
  );
  return <>{slider('Musique', 'volume', volume)}{slider('Effets', 'sfxVolume', sfxVolume)}</>;
}

/**
 * Réglage du son, dans les outils du haut : le bouton coupe ou remet tout le son ; au survol, deux glissières
 * règlent la musique et les effets (soins, tirs, sorts…). `className` : classes du bouton, comme les outils voisins.
 * `icon` : à la place du texte, une icône seule (barre d'outils de l'arène).
 */
export default function MusicControl({ className = 'tool', icon = null }) {
  const off = useSoundOff();
  return (
    <div className="music-control">
      <button type="button" className={`${className} ${off ? '' : 'on'}`} aria-pressed={!off} onClick={toggleSound}
        aria-label={off ? 'Remettre le son' : 'Couper le son'}
        title="Son : cliquer pour tout couper ou remettre, survoler pour régler la musique et les effets">
        {icon ? icon(off) : <><span aria-hidden="true">{off ? '🔇' : '♪'}</span> {off ? 'Muet' : 'Son'}</>}
      </button>
      <div className="music-volume"><MusicSliders /></div>
    </div>
  );
}
