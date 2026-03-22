import { Link, useNavigate } from 'react-router-dom';
import './genshinCharList.css';

const characterModules = import.meta.glob('./*/*.jsx', { eager: true });

function GenshinCharList() {
  const navigate = useNavigate();

  const previews = Object.keys(characterModules).map((path) => {
    const characterName = path.split('/')[1].split('.')[0];
    const capitalized = characterName.charAt(0).toUpperCase() + characterName.slice(1);
    const PreviewComponent = characterModules[path][`Preview${capitalized}`];
    const element = characterModules[path].characterElement;
    const rarity = characterModules[path].characterRarity;

    if (!PreviewComponent) return null;

    const glowClass = element ? `text-shadow-${element}` : '';
    const bgClass = rarity ? `bg-${rarity}-stars` : 'bg-unknown';

    return (
      <Link 
        to={`/genshin/characters/${characterName}`} 
        key={characterName} 
        className="character-card no-underline"
      >
        <div className="p-2 relative cursor-pointer">
          <div className={`rounded-2xl border ${bgClass}`}>
            <PreviewComponent />
          </div>
          <p className={`text-center mt-2 font-bold ${glowClass}`}>
            {capitalized}
          </p>
        </div>
      </Link>
    );
  }).filter(Boolean);

  return (
    <div>
      <a onClick={() => navigate('/genshin')}className="mb-4 px-4 py-2 bg-blue-500 text-white">
        ← Back to Categories
      </a>
      <div className="grid grid-cols-3 gap-4">
        {previews.length > 0 ? previews : <p>No characters found yet.</p>}
      </div>
    </div>
  );
}

export default GenshinCharList;