import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import GenshinCharList from './characters/GenshinCharList';
import DynamicCharacter from './characters/DynamicCharacter';

function GenshinGame() {
  const navigate = useNavigate();

  const categories = [
    { name: 'Characters', path: 'characters' },
    { name: 'Teams', path: 'teams' },
  ];

  return (
    <div className="p-8">
      <button onClick={() => navigate('/')} className="mb-4 px-4 py-2 bg-blue-500 text-white rounded">
        ← Back to Games
      </button>

      <h1 className="text-3xl font-bold mb-6">Genshin Impact</h1>
      
      <Routes>
        <Route path="/" element={
          <div className="grid grid-cols-3 gap-4">
            {categories.map((cat) => (
              <Link key={cat.path} to={cat.path} className="p-6 border rounded-lg hover:bg-gray-100 transition text-center">
                <h2 className="text-xl font-bold">{cat.name}</h2>
              </Link>
            ))}
          </div>
        } />

        <Route path="/characters" element={<GenshinCharList />} />
        <Route path="/characters/:charName" element={<DynamicCharacter />} />

        <Route path="/teams" element={<div className="text-center text-gray-500">Teams coming soon...</div>} />
      </Routes>
    </div>
  );
}

export default GenshinGame;