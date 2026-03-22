import { lazy, Suspense } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function DynamicCharacter() {
  const { charName } = useParams();
  const navigate = useNavigate();

  const CharacterComponent = lazy(() => 
    import(`./${charName}/${charName}.jsx`).then(m => ({ default: m.default }))
  );

  return (
    <div className="p-8">
      <button 
        onClick={() => navigate('/genshin/characters')}
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        ← Back to Characters
      </button>
      
      <Suspense fallback={<div>Loading character...</div>}>
        <CharacterComponent />
      </Suspense>
    </div>
  );
}

export default DynamicCharacter;