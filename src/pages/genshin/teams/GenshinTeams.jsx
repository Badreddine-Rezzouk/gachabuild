import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllTeams, getCharId, getAllTeamCharacters } from '../../../data/genshinTeams';
import { getAllCharacters, getElementColors, getCharacterImageUrl } from '../../../data/genshinCharacters';

const iconModules = import.meta.glob('/src/assets/icons/**/*.png', { eager: true, query: '?url', import: 'default' });

function img(path) {
  return iconModules[`/src/assets/icons/${path}`] || '';
}

const roleColors = {
  'Main DPS': 'from-red-600/40 to-red-700/20 border-red-500/40',
  'Sub-DPS': 'from-orange-600/40 to-orange-700/20 border-orange-500/40',
  Support: 'from-blue-600/40 to-blue-700/20 border-blue-500/40',
  Healer: 'from-green-600/40 to-green-700/20 border-green-500/40',
  Shielder: 'from-cyan-600/40 to-cyan-700/20 border-cyan-500/40',
  Utility: 'from-purple-600/40 to-purple-700/20 border-purple-500/40',
};

const variantOrder = { 'Popular': 0, 'Off-Meta': 1 };

function TeamCard({ team }) {
  const chars = getAllCharacters();
  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/40 p-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {team.roles.map((slot, i) => {
          const charId = getCharId(slot.character);
          const char = charId ? chars.find(c => c.id === charId) : null;
          const ec = char ? getElementColors(char.element) : {};
          return (
            <div key={i} className="flex flex-col items-center gap-1.5 p-2 rounded-lg bg-slate-900/60 min-w-0">
              {char && (
                <img
                  src={getCharacterImageUrl(char.id)}
                  alt={char.name}
                  className="w-14 h-14 object-contain rounded-full bg-slate-800/80 shrink-0"
                  onError={e => { e.target.style.display = 'none'; }}
                />
              )}
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full bg-gradient-to-r ${roleColors[slot.role] || 'from-slate-600/40 to-slate-700/20 border-slate-500/30'} border whitespace-nowrap`}>
                {slot.role}
              </span>
              <span className="text-white text-xs font-medium text-center leading-tight truncate w-full max-w-full" title={slot.character}>{slot.character}</span>
              {char && (
                <div className="flex items-center gap-1.5 text-[10px] flex-wrap justify-center">
                  <img src={img(`genshin-weapons/${char.weapon}.png`)} alt={char.weapon} className="w-3.5 h-3.5 object-contain shrink-0" />
                  <img src={img(`genshin-elements/${char.element}.png`)} alt={char.element} className={`w-3.5 h-3.5 object-contain shrink-0 ${ec.text}`} />
                  <span className={char.rarity === 5 ? 'text-gold-500' : 'text-purple-400'}>
                    {char.rarity}★
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GenshinTeams() {
  const allTeams = getAllTeams();
  const variants = [...new Set(allTeams.map(t => t.variantName))].sort((a, b) => (variantOrder[a] ?? 99) - (variantOrder[b] ?? 99));

  const [search, setSearch] = useState('');
  const [activeVariant, setActiveVariant] = useState('');

  const filteredTeams = allTeams.filter(t => {
    if (search && !t.characterName.toLowerCase().includes(search.toLowerCase())) return false;
    if (activeVariant && t.variantName !== activeVariant) return false;
    return true;
  });

  const grouped = {};
  filteredTeams.forEach(t => {
    if (!grouped[t.characterName]) grouped[t.characterName] = [];
    grouped[t.characterName].push(t);
  });

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full" />
          <h2 className="text-3xl font-bold text-white">Team Compositions</h2>
        </div>
        <p className="text-slate-400 ml-5">Best meta teams from Genshin.gg</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-8">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search characters..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700/50 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500/50 text-sm w-56"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveVariant('')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
              !activeVariant
                ? 'bg-slate-600/60 text-white border border-slate-500/50'
                : 'bg-slate-800/40 text-slate-400 border border-slate-700/50 hover:border-slate-500/50'
            }`}
          >
            All
          </button>
          {variants.map(v => (
            <button
              key={v}
              onClick={() => setActiveVariant(v === activeVariant ? '' : v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                activeVariant === v
                  ? 'bg-sky-600/60 text-white border border-sky-500/50'
                  : 'bg-slate-800/40 text-slate-400 border border-slate-700/50 hover:border-slate-500/50'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="text-slate-500 text-xs mb-4">
        {Object.keys(grouped).length} character{Object.keys(grouped).length !== 1 ? 's' : ''} with team comps
      </div>

      <div>
        {Object.entries(grouped).map(([charName, charTeams]) => (
          <div key={charName} className="mb-7">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-lg font-bold text-white">
                <Link to={`/genshin/characters/${getCharId(charName)}`} className="hover:text-sky-300 transition-colors">
                  {charName}
                </Link>
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {charTeams.map((team, i) => (
                <div key={i}>
                  {charTeams.length > 1 && (
                    <div className={`text-xs font-medium px-2 py-1 rounded-t-lg bg-gradient-to-r from-slate-600/40 to-slate-700/20 border-x border-t border-slate-700/50 inline-flex items-center gap-1`}>
                      {team.variantName === 'Popular' && (
                        <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      )}
                      {team.variantName}
                    </div>
                  )}
                  <TeamCard team={team} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {Object.keys(grouped).length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="text-4xl mb-3 opacity-50">
            <svg className="w-10 h-10 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <p className="text-slate-500">No teams found for this search</p>
        </div>
      )}
    </div>
  );
}

export default GenshinTeams;
