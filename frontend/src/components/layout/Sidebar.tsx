import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/chat', label: 'AI Chat' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/code', label: 'Code Lab' },
  { to: '/profile', label: 'Profile' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col">
      <div className="px-6 py-4 border-b border-slate-800">
        <h1 className="text-xl font-bold tracking-tight text-primary">BODHIZEN AI</h1>
        <p className="text-xs text-slate-400 mt-1">Adaptive Learning & Coding</p>
      </div>
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ` +
              (isActive
                ? 'bg-primary/10 text-primary'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white')
            }
          >
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="px-4 py-3 border-t border-slate-800 text-xs text-slate-500">
        © {new Date().getFullYear()} BodhiZen AI
      </div>
    </aside>
  );
}
