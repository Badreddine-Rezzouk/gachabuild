import { Link, useLocation } from 'react-router-dom';
import { getAllCharacters as getGenshinChars } from '../data/genshinCharacters';
import { getAllCharacters as getHonkaiChars } from '../data/honkaiCharacters';

const labelMap = {
  genshin: 'Genshin Impact',
  honkaistarrail: 'Honkai: Star Rail',
  characters: 'Characters',
  teams: 'Teams',
};

const allChars = [...getGenshinChars(), ...getHonkaiChars()];

function Breadcrumbs() {
  const location = useLocation();
  const segments = location.pathname.split('/').filter(Boolean);

  if (segments.length === 0) return null;

  const crumbs = [{ to: '/', label: 'Home' }];
  let path = '';

  for (const seg of segments) {
    path += '/' + seg;
    let label = labelMap[seg];

    if (!label) {
      const char = allChars.find(c => c.id === seg);
      label = char ? char.name : seg.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    }

    crumbs.push({ to: path, label });
  }

  return (
    <nav className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-4 pb-1">
      <ol className="flex items-center gap-1.5 text-sm text-slate-500 flex-wrap">
        {crumbs.map((crumb, i) => (
          <li key={crumb.to} className="flex items-center gap-1.5">
            {i > 0 && (
              <svg className="w-3.5 h-3.5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
            {i === crumbs.length - 1 ? (
              <span className="text-slate-300 font-medium">{crumb.label}</span>
            ) : (
              <Link to={crumb.to} className="hover:text-sky-400 transition-colors">
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
