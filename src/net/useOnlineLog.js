/**
 * Journal partagé d'une partie en ligne, côté écran : les entrées reçues, dans l'ordre, et de quoi en ajouter une.
 * `send(action)` l'ajoute à la suite ; si l'adversaire a écrit entre-temps (même numéro), l'envoi est retenté après
 * avoir reçu son entrée. Rien n'est appliqué à l'envoi : l'écran ne change qu'à la réception, comme chez l'adversaire.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { sendAction, watchActions } from './duel.js';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function useOnlineLog(matchId) {
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState('');
  const count = useRef(0);
  const queue = useRef(Promise.resolve());
  useEffect(() => watchActions(matchId, 0, (row) => {
    count.current = row.seq;
    setEntries((list) => [...list, row]);
  }), [matchId]);
  const send = useCallback((action) => {
    // Un envoi à la fois : deux actions de suite gardent leur ordre.
    queue.current = queue.current.then(async () => {
      for (let attempt = 0; attempt < 6; attempt += 1) {
        try { await sendAction(matchId, count.current + 1, action); setError(''); return; } catch (e) {
          if (e.code !== 'action_hors_ordre') { setError(e.message); return; }
          await wait(150 * (attempt + 1)); // le temps de recevoir l'entrée de l'adversaire
        }
      }
      setError('L\'envoi n\'a pas abouti. Réessayez.');
    });
    return queue.current;
  }, [matchId]);
  return { entries, send, error };
}
