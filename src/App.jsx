import { useEffect, useState } from 'react';
import SelectionScreen from './components/SelectionScreen';
import Arena from './components/Arena';
import MusicControl from './components/MusicControl';
import { hasMusic, playMusic } from './ui/music';

function App() {
  const [players, setPlayers] = useState(null);
  // Écran de choix des factions : musique du menu (l'arène lance la sienne).
  useEffect(() => { if (!players) playMusic('menu'); }, [players]);

  return (
    <div className="App">
      {players ? (
        <Arena teamA={players.a} teamB={players.b} onExit={() => setPlayers(null)} />
      ) : (
        <>
          <SelectionScreen onStartGame={(a, b) => setPlayers({ a, b })} />
          {hasMusic('menu') && <div className="music-corner"><MusicControl /></div>}
        </>
      )}
    </div>
  );
}

export default App;
