import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllTeams, getCharId, getAllTeamElements, getTeamsByCharacter } from '../../../data/honkaiTeams';
import { getAllCharacters, getPathColors, getPathName, getCharacterImageUrl } from '../../../data/honkaiCharacters';

const iconModules = import.meta.glob('/src/assets/icons/**/*.png', { eager: true, query: '?url', import: 'default' });

const roleColors = {
  DPS: 'from-red-600/40 to-red-700/20 border-red-500/40',
  'Main DPS': 'from-red-600/40 to-red-700/20 border-red-500/40',
  'Sub-DPS': 'from-orange-600/40 to-orange-700/20 border-orange-500/40',
  Support: 'from-blue-600/40 to-blue-700/20 border-blue-500/40',
  Sustain: 'from-emerald-600/40 to-emerald-700/20 border-emerald-500/40',
  Healer: 'from-green-600/40 to-green-700/20 border-green-500/40',
  Shielder: 'from-cyan-600/40 to-cyan-700/20 border-cyan-500/40',
  Utility: 'from-purple-600/40 to-purple-700/20 border-purple-500/40',
  Flex: 'from-slate-600/40 to-slate-700/20 border-slate-500/40',
};

const elementIconMap = {
  fire: 'Fire', ice: 'Ice', lightning: 'Lightning',
  wind: 'Wind', quantum: 'Quantum', imaginary: 'Imaginary', physical: 'Physical',
};

const pathIconMap = {
  abundance: 'Abundance', destruction: 'Destruction', erudition: 'Erudition',
  harmony: 'Harmony', hunt: 'Hunt', nihility: 'Nihility',
  preservation: 'Preservation', remembrance: 'Remembrance',
};

function img(dir, name) {
  const map = dir === 'hsr-elements' ? elementIconMap : pathIconMap;
  return iconModules[`/src/assets/icons/${dir}/${map[name] || name}.png`] || '';
}

function TeamCard({ team }) {
  const chars = getAllCharacters();
  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/40 p-5">
      <h4 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">{team.variantName}</h4>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {team.roles.map((slot, i) => {
          const char = chars.find(c => c.id === getCharId(slot.character));
          const pc = char ? getPathColors(char.path) : {};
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
                  <img src={img('hsr-paths', char.path)} alt={char.path} className="w-3.5 h-3.5 object-contain shrink-0" />
                  <span className="text-slate-400 truncate max-w-[60px]">{getPathName(char.path)}</span>
                  <span className="text-slate-600 shrink-0">·</span>
                  <img
                    src={img('hsr-elements', char.element)}
                    alt={char.element}
                    className="w-3.5 h-3.5 object-contain shrink-0"
                  />
                  <span className="text-slate-400 capitalize truncate max-w-[60px]">{char.element}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CharacterTeamSection({ charName }) {
  const teamList = getTeamsByCharacter(charName);
  const chars = getAllCharacters();
  const charId = getCharId(charName);

  const showChar = charId ? chars.find(c => c.id === charId) : null;
  const linkPath = showChar ? `/honkaistarrail/characters/${showChar.id}` : null;

  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center shrink-0 overflow-hidden">
          {showChar ? (
            <img
              src={getCharacterImageUrl(showChar.id)}
              alt={showChar.name}
              className="w-8 h-8 object-cover"
              onError={e => { e.target.style.display = 'none'; }}
            />
          ) : (
            <span className="text-slate-500 text-xs">?</span>
          )}
        </div>
        <h3 className="text-lg font-bold text-white">
          {linkPath ? (
            <Link to={linkPath} className="hover:text-sky-300 transition-colors">
              {charName} Teams
            </Link>
          ) : (
            <>{charName} Teams</>
          )}
        </h3>
        {showChar && (
          <div className="flex items-center gap-1.5 text-xs">
            <span className={`px-1.5 py-0.5 rounded ${getPathColors(showChar.path).bg} ${getPathColors(showChar.path).text} flex items-center gap-1`}>
              <img src={img('hsr-paths', showChar.path)} alt="" className="w-3 h-3 object-contain" />
              {showChar.rarity}★ {getPathName(showChar.path)}
            </span>
            <span className="flex items-center gap-1 font-medium capitalize">
              <img
                src={img('hsr-elements', showChar.element)}
                alt={showChar.element}
                className="w-3.5 h-3.5 object-contain"
              />
              {showChar.element}
            </span>
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {teamList.map((team, i) => (
          <TeamCard key={i} team={team} />
        ))}
      </div>
    </div>
  );
}

function HonkaiTeams() {
  const allTeams = getAllTeams();
  const elements = getAllTeamElements();
  const uniqueChars = [...new Set(allTeams.map(t => t.characterName))];

  const [search, setSearch] = useState('');
  const [filterElement, setFilterElement] = useState('');

  const filteredChars = uniqueChars.filter(name => {
    if (search && !name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterElement) {
      const charTeams = getTeamsByCharacter(name);
      return charTeams.some(t => t.element === filterElement);
    }
    return true;
  });

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-1 h-8 bg-gradient-to-b from-yellow-400 to-orange-500 rounded-full" />
          <h2 className="text-3xl font-bold text-white">Team Compositions</h2>
        </div>
        <p className="text-slate-400 ml-5">Best team comps from Game8 — updated for Version 4.2</p>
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
            onClick={() => setFilterElement('')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
              !filterElement
                ? 'bg-slate-600/60 text-white border border-slate-500/50'
                : 'bg-slate-800/40 text-slate-400 border border-slate-700/50 hover:border-slate-500/50'
            }`}
          >
            All
          </button>
          {elements.map(el => (
            <button
              key={el}
              onClick={() => setFilterElement(el === filterElement ? '' : el)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all duration-200 flex items-center gap-1.5 ${
                filterElement === el
                  ? 'bg-sky-600/60 text-white border border-sky-500/50'
                  : 'bg-slate-800/40 text-slate-400 border border-slate-700/50 hover:border-slate-500/50'
              }`}
            >
              <img src={img('hsr-elements', el)} alt="" className="w-3.5 h-3.5 object-contain" />
              {el}
            </button>
          ))}
        </div>
      </div>

      <div className="text-slate-500 text-xs mb-4">
        {filteredChars.length} character{filteredChars.length !== 1 ? 's' : ''} with team comps
      </div>

      <div>
        {filteredChars.map(charName => (
          <CharacterTeamSection key={charName} charName={charName} />
        ))}
      </div>

      {filteredChars.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <svg className="w-10 h-10 text-slate-500 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <p className="text-slate-500">No teams found for this search</p>
        </div>
      )}
    </div>
  );
}

export default HonkaiTeams;
