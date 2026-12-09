import { useSyncExternalStore } from 'react';
import { musicSettings, setMusicSettings, subscribeMusic } from './music';

/** Couper ou remettre tout le son. */
export function toggleSound() {
  const { volume, sfxVolume, muted } = musicSettings();
  const off = muted || (volume === 0 && sfxVolume === 0);
  setMusicSettings(off ? { muted: false, volume: volume || 0.5, sfxVolume: sfxVolume || 0.7 } : { muted: true });
}

/** Le son est-il coupé ? */
export function useSoundOff() {
  const { volume, sfxVolume, muted } = useSyncExternalStore(subscribeMusic, musicSettings);
  return muted || (volume === 0 && sfxVolume === 0);
}
