import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Breadcrumbs from './components/Breadcrumbs';
import GamesList from './pages/GamesList';

const GenshinGame = lazy(() => import('./pages/genshin/GenshinGame'));
const HonkaiGame = lazy(() => import('./pages/honkaistarrail/HonkaiGame.jsx'));

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <Breadcrumbs />
        <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-6">
          <Suspense fallback={
            <div className="flex items-center justify-center py-20">
              <div className="text-slate-500">Loading...</div>
            </div>
          }>
            <Routes>
              <Route path="/" element={<GamesList />} />
              <Route path="/genshin/*" element={<GenshinGame />} />
              <Route path="/honkaistarrail/*" element={<HonkaiGame />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </Router>
  );
}

export default App;
