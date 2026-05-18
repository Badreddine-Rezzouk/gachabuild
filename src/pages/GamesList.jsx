import { Link } from 'react-router-dom';

function GamesList() {
  const games = [
    { 
      name: 'Genshin Impact', 
      path: '/genshin',
      color: 'from-cyan-500/20 to-blue-600/20',
      border: 'hover:border-cyan-400',
      icon: '✦',
      desc: 'Build your perfect team from the world of Teyvat',
    },
    { 
      name: 'Honkai: Star Rail', 
      path: '/honkaistarrail',
      color: 'from-purple-500/20 to-pink-600/20',
      border: 'hover:border-purple-400',
      icon: '✦',
      desc: 'Craft strategies for the Astral Express crew',
    },
  ];

  return (
    <div className="flex items-center justify-center py-12">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-400 bg-clip-text text-transparent">
            GachaBuild
          </h1>
          <p className="text-slate-400 text-lg">Choose your game to start building</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {games.map((game) => (
            <Link 
              key={game.path} 
              to={game.path}
              className={`group relative p-8 rounded-2xl border border-slate-700/50 bg-gradient-to-br ${game.color} backdrop-blur-sm transition-all duration-300 hover:scale-[1.03] ${game.border} hover:shadow-xl hover:shadow-black/30`}
            >
              <div className="text-5xl mb-4 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                {game.icon}
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">{game.name}</h2>
              <p className="text-slate-400 text-sm leading-relaxed">{game.desc}</p>
              <div className="absolute bottom-4 right-4 text-slate-600 group-hover:text-slate-400 transition-colors text-2xl">
                →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GamesList;