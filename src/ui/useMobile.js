/**
 * Vue mobile : sous cette largeur, les écrans de sélection et la fiche du héros passent en mise en page
 * « application » (une colonne, un joueur à la fois, barre d'action en bas). Styles : src/components/mobile.css.
 */
import { useEffect, useState } from 'react';

export const MOBILE_QUERY = '(max-width: 820px)';

const matches = () => typeof window !== 'undefined' && !!window.matchMedia?.(MOBILE_QUERY).matches;

export function useIsMobile() {
  const [mobile, setMobile] = useState(matches);
  useEffect(() => {
    const mq = window.matchMedia?.(MOBILE_QUERY);
    if (!mq) return undefined;
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return mobile;
}
