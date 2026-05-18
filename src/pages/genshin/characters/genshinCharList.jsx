import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import { getAllCharacters, getElementColors, getWeaponIcon, getCharacterImageUrl, getElementIconUrl } from '../../../data/genshinCharacters';
import './genshinCharList.css';

const elementFilters = [
  { id: 'anemo', label: 'Anemo', color: '#4ade80' },
  { id: 'geo', label: 'Geo', color: '#eab308' },
  { id: 'electro', label: 'Electro', color: '#a855f7' },
  { id: 'dendro', label: 'Dendro', color: '#22c55e' },
  { id: 'hydro', label: 'Hydro', color: '#3b82f6' },
  { id: 'pyro', label: 'Pyro', color: '#ef4444' },
  { id: 'cryo', label: 'Cryo', color: '#a5f3fc' },
];

function GenshinCharList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filterElement, setFilterElement] = useState(null);
  const [filterRarity, setFilterRarity] = useState(null);

  const allCharacters = getAllCharacters();
  const filtered = allCharacters.filter(c => {
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterElement && c.element !== filterElement) return false;
    if (filterRarity && c.rarity !== filterRarity) return false;
    return true;
  });

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <button 
          onClick={() => navigate('/genshin')}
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
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors text-sm"
        />
        <div className="flex gap-1.5 flex-wrap">
          <button
            onClick={() => { setFilterElement(null); setFilterRarity(null); }}
            className={`px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer ${!filterElement && !filterRarity ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-700/50'}`}
          >
            All
          </button>
          {elementFilters.map(el => (
            <button
              key={el.id}
              onClick={() => setFilterElement(filterElement === el.id ? null : el.id)}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer ${filterElement === el.id ? 'text-white border' : 'text-slate-400 border border-slate-700/50 bg-slate-800/50 hover:bg-slate-700/50'}`}
              style={filterElement === el.id ? { backgroundColor: `${el.color}22`, borderColor: `${el.color}55`, color: el.color } : {}}
            >
              {el.label}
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
          const colors = getElementColors(char.element);
          const rarityStars = char.rarity;
          const borderRarity = rarityStars === 5 ? 'rarity-border-5' : 'rarity-border-4';

          return (
            <Link 
              to={`/genshin/characters/${char.id}`} 
              key={char.id}
              className="character-card"
            >
              <div className="p-2 relative cursor-pointer">
                <div className={`rounded-xl overflow-hidden ${borderRarity} bg-slate-800/60 aspect-square flex items-center justify-center`}>
                  <img 
                    src={getCharacterImageUrl(char.id)} 
                    alt={char.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={e => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = `<div class="text-3xl opacity-30">${getWeaponIcon(char.weapon)}</div>`;
                    }}
                  />
                </div>
                <div className="flex items-center justify-between mt-1.5 px-0.5">
                  <p className={`font-semibold text-xs ${colors.glow} truncate`}>
                    {char.name}
                  </p>
                  <div className={`w-4 h-4 rounded-full ${rarityStars === 5 ? 'rarity-5' : 'rarity-4'} flex items-center justify-center text-[8px] font-bold text-black shrink-0 ml-1`}>
                    {rarityStars}
                  </div>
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

export default GenshinCharList;
