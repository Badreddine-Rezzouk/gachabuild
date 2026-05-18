import { Routes, Route, Link } from 'react-router-dom';
import GenshinCharList from './characters/genshinCharList';
import DynamicCharacter from './characters/DynamicCharacter';
import GenshinTeams from './teams/GenshinTeams';

function GenshinGame() {
  const categories = [
    { name: 'Characters', path: 'characters', desc: 'Browse and build characters', icon: '👤' },
    { name: 'Teams', path: 'teams', desc: 'Create team compositions', icon: '⚔️' },
  ];

  return (
    <div>
      <Routes>
        <Route path="/" element={
          <div>
            <div className="mb-10">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full" />
                <h1 className="text-4xl font-bold text-white">Genshin Impact</h1>
              </div>
              <p className="text-slate-400 ml-5">Build your perfect party from the world of Teyvat</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {categories.map((cat) => (
                <Link 
                  key={cat.path} 
                  to={cat.path} 
                  className="group p-7 rounded-2xl border border-slate-700/50 bg-gradient-to-br from-slate-800/40 to-slate-900/40 hover:from-slate-700/50 hover:to-slate-800/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-black/30"
                >
                  <div className="text-3xl mb-3">{cat.icon}</div>
                  <h2 className="text-xl font-bold text-white mb-1">{cat.name}</h2>
                  <p className="text-slate-400 text-sm">{cat.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        } />

        <Route path="/characters" element={<GenshinCharList />} />
        <Route path="/characters/:charName" element={<DynamicCharacter />} />

        <Route path="/teams" element={<GenshinTeams />} />
      </Routes>
    </div>
  );
}

export default GenshinGame;