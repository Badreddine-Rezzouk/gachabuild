import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import { getAllCharacters, getPathColors, getPathName, getElementColor, getCharacterImageUrl } from '../../../data/honkaiCharacters';

const pathFilters = [
  { id: 'hunt', label: 'Hunt' },
  { id: 'destruction', label: 'Destruction' },
  { id: 'erudition', label: 'Erudition' },
  { id: 'harmony', label: 'Harmony' },
  { id: 'nihility', label: 'Nihility' },
  { id: 'preservation', label: 'Preservation' },
  { id: 'abundance', label: 'Abundance' },
  { id: 'remembrance', label: 'Remembrance' },
];

function HonkaiCharList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filterPath, setFilterPath] = useState(null);
  const [filterRarity, setFilterRarity] = useState(null);

  const allCharacters = getAllCharacters();
  const filtered = allCharacters.filter(c => {
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterPath && c.path !== filterPath) return false;
    if (filterRarity && c.rarity !== filterRarity) return false;
    return true;
  });

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <button 
          onClick={() => navigate('/honkaistarrail')}
          className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 hover:text-white border border-slate-700/50 transition-all duration-200 text-sm cursor-pointer"
        >
          ← Categories
        </button>
        <div className="w-px h-6 bg-slate-700/50" />
        <h2 className="text-2xl font-bold text-white">Characters</h2>
        <span className="text-slate-500 text-sm ml-auto">{filtered.length} characters</span>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search characters..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 transition-colors text-sm"
        />
        <div className="flex gap-1.5 flex-wrap">
          <button
            onClick={() => { setFilterPath(null); setFilterRarity(null); }}
            className={`px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer ${!filterPath && !filterRarity ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-700/50'}`}
          >
            All
          </button>
          {pathFilters.map(p => (
            <button
              key={p.id}
              onClick={() => setFilterPath(filterPath === p.id ? null : p.id)}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer capitalize ${filterPath === p.id ? 'text-white border' : 'text-slate-400 border border-slate-700/50 bg-slate-800/50 hover:bg-slate-700/50'}`}
              style={filterPath === p.id ? { backgroundColor: `${getElementColor(p.id === 'hunt' ? 'wind' : p.id === 'erudition' ? 'lightning' : p.id === 'nihility' ? 'quantum' : p.id === 'preservation' ? 'ice' : p.id === 'abundance' ? 'wind' : p.id === 'remembrance' ? 'quantum' : 'fire')}22`, borderColor: `${getElementColor(p.id === 'hunt' ? 'wind' : p.id === 'erudition' ? 'lightning' : p.id === 'nihility' ? 'quantum' : p.id === 'preservation' ? 'ice' : p.id === 'abundance' ? 'wind' : p.id === 'remembrance' ? 'quantum' : 'fire')}55` } : {}}
            >
              {p.label}
            </button>
          ))}
          <button
            onClick={() => setFilterRarity(filterRarity === 5 ? null : 5)}
            className={`px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer ${filterRarity === 5 ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30' : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-700/50'}`}
          >
            5★
          </button>
          <button
            onClick={() => setFilterRarity(filterRarity === 4 ? null : 4)}
            className={`px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer ${filterRarity === 4 ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-700/50'}`}
          >
            4★
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-2.5">
        {filtered.map(char => {
          const pColors = getPathColors(char.path);
          const elColor = getElementColor(char.element);
          const borderRarity = char.rarity === 5 ? 'rarity-border-5' : 'rarity-border-4';

          return (
            <Link 
              to={`/honkaistarrail/characters/${char.id}`} 
              key={char.id}
              className="character-card"
            >
              <div className="p-2 relative cursor-pointer">
                <div className={`rounded-xl overflow-hidden ${borderRarity} aspect-square`}
                  style={{ background: `linear-gradient(135deg, #1a1a2e 0%, ${elColor}15 100%)` }}
                >
                  <img
                    src={getCharacterImageUrl(char.id)}
                    alt={char.name}
                    className="w-full h-full object-cover"
                    onError={e => { e.target.style.display = 'none'; }}
                  />
                </div>
                <div className="flex items-center justify-between mt-1.5 px-0.5">
                  <p className="font-semibold text-xs text-white truncate">{char.name}</p>
                  <div className={`w-4 h-4 rounded-full ${char.rarity === 5 ? 'rarity-5' : 'rarity-4'} flex items-center justify-center text-[8px] font-bold text-black shrink-0 ml-1`}>
                    {char.rarity}
                  </div>
                </div>
                <div className="flex gap-1 mt-1 px-0.5">
                  <span className={`text-[9px] px-1 py-0.5 rounded ${pColors.bg} ${pColors.text}`}>
                    {getPathName(char.path)}
                  </span>
                  <span className="text-[9px] px-1 py-0.5 rounded bg-slate-700/50 text-slate-400 capitalize">
                    {char.element}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-slate-500 text-lg">No characters match your filters.</p>
        </div>
      )}
    </div>
  );
}

export default HonkaiCharList;
