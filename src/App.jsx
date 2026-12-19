import { useEffect, useState } from 'react';
import HomeScreen from './components/HomeScreen';
import SelectionScreen from './components/SelectionScreen';
import Arena from './components/Arena';
import MusicControl from './components/MusicControl';
import { RulesPage } from './components/RulesBook';
import Tutorial from './components/Tutorial';
import { hasMusic, playMusic } from './ui/music';
import { setTeamLabels } from './ui/constants';
import { profile } from './ui/profile';
import ToolIcon from './components/ToolIcons';
import herosData from './data/HerosData.json';
import { LEVEL_LABEL } from './ai/duel';
import { initAccount } from './ui/account';
import OnlineLobby from './components/OnlineLobby';
import OnlineDuel from './components/OnlineDuel';
import { leaveMatch } from './net/duel';
import { codeFromAddress } from './net/duel';

const DEMO = new URLSearchParams(window.location.search).get('demo');
// « ?demo=…&humain » : le camp A (les trois premiers héros) se joue à la main, pour essayer un héros précis.
const DEMO_HUMAN = new URLSearchParams(window.location.search).has('humain');

function demoTeams() {
  if (DEMO == null) return null;
  const all = herosData.HerosData.filter((h) => !h.bientot);
  const named = DEMO.split('/').map((side) => side.split(',').map((n) => herosData.HerosData.find((h) => h.nom === n.trim())).filter(Boolean)); // nommé : même un héros « bientôt »
  const factions = [...new Set(all.map((h) => h.faction))].sort(() => Math.random() - 0.5);
  const team = (i) => (named[i]?.length === 3 ? named[i]
    : all.filter((h) => h.faction === factions[i]).sort(() => Math.random() - 0.5).slice(0, 3));
  return { a: { heroes: team(0) }, b: { heroes: team(1) } };
}

function App() {
  // Accueil, puis choix des factions (`picking`), puis l'arène (`players`).
  const [picking, setPicking] = useState(false);
  // Duel contre l'IA : son niveau (null : deux joueurs sur cet écran). L'IA joue le camp B, à droite.
  const [aiLevel, setAiLevel] = useState(null);
  const ai = DEMO != null ? (DEMO_HUMAN ? { team: 'B', level: 'facile' } : { team: 'both', level: 'difficile', demo: true }) : aiLevel ? { team: 'B', level: aiLevel } : null;
  const play = (level) => {
    setAiLevel(level);
    setTeamLabels(level ? { A: profile().name, B: `IA · ${LEVEL_LABEL[level]}` } : null);
    setPicking(true);
  };
  // Démo (« ?demo », enregistrement de la bande-annonce, scripts/trailer) : deux équipes tirées au sort, l'IA joue
  // les deux camps. « ?demo=Bawal,Kaliana,Gramdah/Alfred,Slam,Oktav » impose les héros.
  // « &humain » : le camp A se joue à la main.
  const [players, setPlayers] = useState(demoTeams);
  const [rules, setRules] = useState(false);
  // Didacticiel ; en développement, « ?lecon=<id> » ouvre une leçon d'entrée (captures des combos, essais).
  const [startLesson] = useState(() => (import.meta.env.DEV ? new URLSearchParams(window.location.search).get('lecon') : null));
  const [tutorial, setTutorial] = useState(() => !!startLesson);
  // Duel en ligne (chacun sur son écran) : l'écran où l'on crée ou rejoint une partie. Un lien d'invitation
  // (`?partie=CODE`) l'ouvre d'entrée, avec son code.
  const [inviteCode] = useState(codeFromAddress);
  const [online, setOnline] = useState(() => inviteCode !== '');
  // La partie en ligne en cours, une fois les deux joueurs réunis au salon.
  const [match, setMatch] = useState(null);
  const leaveOnline = () => { if (match) leaveMatch(match.id).catch(() => {}); setMatch(null); setOnline(false); };
  // Accueil et choix des factions : musique du menu (l'arène lance la sienne).
  useEffect(() => { if (!players && !tutorial && !match) playMusic('menu'); }, [players, tutorial, match]);
  // Compte : session relue dans le navigateur, puis profil chargé une fois (rien sans configuration).
  useEffect(() => { initAccount(); }, []);

  return (
    <div className="App">
      {match ? (
        <OnlineDuel key={match.id} match={match} onExit={leaveOnline} />
      ) : tutorial ? (
        <Tutorial startLesson={startLesson} onBack={() => setTutorial(false)} />
      ) : players ? (
        // Fin de partie (« Terminé ») ou abandon : retour à l'accueil du jeu.
        <Arena teamA={players.a} teamB={players.b} setup={players.setup} ai={ai} onExit={() => { setPlayers(null); setPicking(false); }} />
      ) : (
        <>
          {online
            ? <OnlineLobby initialCode={inviteCode} onBack={() => setOnline(false)} onStart={setMatch} />
            : picking
            ? <SelectionScreen aiTeam={ai?.team} aiLevel={ai?.level} onStartGame={(a, b, setup) => setPlayers({ a, b, setup })} onBack={() => setPicking(false)} />
            : <HomeScreen onPlay={play} onOnline={() => setOnline(true)} onRules={() => setRules(true)} onTutorial={() => { setTeamLabels(null); setTutorial(true); }} />}
          {rules && <RulesPage onBack={() => setRules(false)} />}
          {hasMusic('menu') && <div className="music-corner"><MusicControl className="tool ico round" icon={(off) => <ToolIcon name={off ? 'mute' : 'sound'} size={22} />} /></div>}
        </>
      )}
    </div>
  );
}

export default App;
