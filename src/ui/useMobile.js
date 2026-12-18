/**
 * Vue mobile : sous cette largeur, les écrans de sélection et la fiche du héros passent en mise en page
 * « application » (une colonne, un joueur à la fois, barre d'action en bas). Styles : src/components/mobile.css.
 */
import { useEffect, useState } from 'react';

export const MOBILE_QUERY = '(max-width: 820px)';

/** Un téléphone, tenu dans un sens ou dans l'autre : écran étroit (portrait) ou bas (paysage). Sert au combat. */
export const PHONE_QUERY = '(max-width: 820px), (max-height: 520px)';
export const PORTRAIT_QUERY = '(orientation: portrait)';

const matches = (q = MOBILE_QUERY) => typeof window !== 'undefined' && !!window.matchMedia?.(q).matches;

export const useIsPhone = () => useIsMobile(PHONE_QUERY);
export const useIsPortrait = () => useIsMobile(PORTRAIT_QUERY);

export function useIsMobile(query = MOBILE_QUERY) {
  const [mobile, setMobile] = useState(() => matches(query));
  useEffect(() => {
    const mq = window.matchMedia?.(query);
    if (!mq) return undefined;
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return mobile;
}
