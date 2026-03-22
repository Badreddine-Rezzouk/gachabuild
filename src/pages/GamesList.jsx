import { Link } from 'react-router-dom';

function GamesList() {
  const games = [
    { name: 'Genshin Impact', path: '/genshin'},
    { name: 'Honkai: Star Rail', path: '/honkaistarrail'},
  ];

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">GachaBuild</h1>
      <div className="grid grid-cols-2 gap-4">
        {games.map((game) => (
          <Link 
            key={game.path} 
            to={game.path}
            className="p-6 border rounded-lg hover:bg-gray-100 transition"
          >
            <h2 className="text-xl font-bold">{game.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default GamesList;