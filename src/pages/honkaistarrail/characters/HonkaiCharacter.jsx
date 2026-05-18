import { useParams, useNavigate } from 'react-router-dom';
import { getCharacterById, getPathColors, getPathIcon, getPathName, getElementColor, getCharacterImageUrl } from '../../../data/honkaiCharacters';

function HonkaiCharacter() {
  const { charName } = useParams();
  const navigate = useNavigate();
  const char = getCharacterById(charName);

  if (!char) {
    return (
      <div className="p-6">
        <button 
          onClick={() => navigate('/honkaistarrail/characters')}
          className="mb-6 inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 hover:text-white border border-slate-700/50 transition-all duration-200 text-sm cursor-pointer"
        >
          ← Back to Characters
        </button>
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-slate-500 text-lg">Character not found.</p>
        </div>
      </div>
    );
  }

  const pColors = getPathColors(char.path);
  const elColor = getElementColor(char.element);
  const borderRarity = char.rarity === 5 ? 'rarity-border-5' : 'rarity-border-4';

  return (
    <div className="p-6">
      <button 
        onClick={() => navigate('/honkaistarrail/characters')}
        className="mb-6 inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 hover:text-white border border-slate-700/50 transition-all duration-200 text-sm cursor-pointer"
      >
        ← Back to Characters
      </button>

      <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 rounded-2xl p-6 sm:p-8 border border-slate-700/50">
        <div className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8">
          <div className={`w-36 h-36 sm:w-48 sm:h-48 rounded-2xl overflow-hidden ${borderRarity} shrink-0`}
            style={{ background: `linear-gradient(135deg, #1a1a2e 0%, ${elColor}15 100%)` }}
          >
            <img
              src={getCharacterImageUrl(char.id)}
              alt={char.name}
              className="w-full h-full object-cover"
              onError={e => { e.target.style.display = 'none'; }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-3 flex-wrap">
              <h1 className="text-3xl sm:text-4xl font-bold text-white">{char.name}</h1>
              <div className={`px-3 py-1 rounded-full text-sm font-bold text-black ${char.rarity === 5 ? 'rarity-5' : 'rarity-4'}`}>
                {char.rarity}★
              </div>
            </div>
            <div className="flex gap-2 mb-4 flex-wrap">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm border ${pColors.bg} ${pColors.text} ${pColors.border}`}>
                {getPathIcon(char.path)} {getPathName(char.path)}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-700/50 text-slate-300 text-sm border border-slate-600/50 capitalize">
                {char.element}
              </span>
            </div>
            {char.desc && (
              <p className="text-slate-400 leading-relaxed">{char.desc}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HonkaiCharacter;
