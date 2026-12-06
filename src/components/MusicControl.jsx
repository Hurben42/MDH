import { useSyncExternalStore } from 'react';
import { musicSettings, setMusicSettings, subscribeMusic } from '../ui/music';
import './music.css';

/**
 * Réglage du son, dans les outils du haut : le bouton coupe ou remet tout le son ; au survol, deux glissières
 * règlent la musique et les effets (soins, tirs, sorts…). `className` : classes du bouton, comme les outils voisins.
 */
export default function MusicControl({ className = 'tool' }) {
  const { volume, sfxVolume, muted } = useSyncExternalStore(subscribeMusic, musicSettings);
  const off = muted || (volume === 0 && sfxVolume === 0);
  const slider = (label, key, value) => (
    <label className="mv-row">
      <span>{label}</span>
      <input type="range" min="0" max="100" step="5" aria-label={`Volume : ${label.toLowerCase()}`}
        value={muted ? 0 : Math.round(value * 100)}
        onChange={(e) => setMusicSettings({ [key]: Number(e.target.value) / 100, muted: false })} />
      <b>{muted ? 0 : Math.round(value * 100)}</b>
    </label>
  );
  return (
    <div className="music-control">
      <button type="button" className={`${className} ${off ? '' : 'on'}`} aria-pressed={!off}
        onClick={() => setMusicSettings(off
          ? { muted: false, volume: volume || 0.5, sfxVolume: sfxVolume || 0.7 }
          : { muted: true })}
        title="Son : cliquer pour tout couper ou remettre, survoler pour régler la musique et les effets">
        <span aria-hidden="true">{off ? '🔇' : '♪'}</span> {off ? 'Muet' : 'Son'}
      </button>
      <div className="music-volume">
        {slider('Musique', 'volume', volume)}
        {slider('Effets', 'sfxVolume', sfxVolume)}
      </div>
    </div>
  );
}
