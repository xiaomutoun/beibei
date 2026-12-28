import { useState } from 'react';
import './App.css';
import Navlinks from './components/Navlinks';
import GuessHero from './pages/GuessHero';
import LearnCoding from './pages/LearnCoding';
import Election from './pages/Election';
import Others from './pages/Others';
import MemoryChallenge from './pages/MemoryChallenge';
import WubiIntro from './pages/WubiIntro';

function App() {
  const [activePage, setActivePage] = useState<'guessHero' | 'memoryChallenge' | 'learnCoding' | 'others' | 'election' | 'wubiIntro'>('wubiIntro');

  return (
    <div className="App">
      <header className="App-header">
        <Navlinks activePage={activePage} onSelect={setActivePage} />
        <main className="App-content">
          {activePage === 'guessHero' && <GuessHero />}
          {activePage === 'memoryChallenge' && <MemoryChallenge />}
          {activePage === 'learnCoding' && <LearnCoding />}
          {activePage === 'others' && <Others />}
          {activePage === 'election' && <Election />}
          {activePage === 'wubiIntro' && <WubiIntro />}
        </main>
      </header>
    </div>
  );
}

export default App;
