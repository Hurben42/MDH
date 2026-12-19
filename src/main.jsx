import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './theme.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Films de la page « Arènes » (scripts/arena-clips.mjs) : l'enregistreur, en développement seulement.
if (import.meta.env.DEV && new URLSearchParams(window.location.search).has('clip')) import('./ui/clipRecorder.js');
// Films des combos des cours de faction (scripts/combo-clips.mjs). Le hasard de la mise en place (présage des Scribs,
// roue des Hexapoda) est fixé le temps que la leçon se monte, comme dans src/tutorial/factions/demos.test.js.
if (import.meta.env.DEV && new URLSearchParams(window.location.search).has('film')) {
  const real = Math.random;
  Math.random = () => 0.1;
  setTimeout(() => { Math.random = real; }, 2500);
  import('./ui/comboRecorder.js');
}

// Application installable et jouable hors ligne (public/sw.js) : seulement sur le jeu compilé, pas en développement.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('/sw.js').catch(() => {}); });
}
