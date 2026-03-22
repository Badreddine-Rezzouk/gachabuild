import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GamesList from './pages/GamesList';

const GenshinGame = lazy(() => import('./pages/genshin/GenshinGame'));
const HonkaiGame = lazy(() => import('./pages/honkaistarrail/HonkaiGame.jsx'));

function App() {
  return (
    <Router>
      <div className="App">
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<GamesList />} />

            <Route path="/genshin/*" element={<GenshinGame />} />
            <Route path="/honkaistarrail/*" element={<HonkaiGame />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
