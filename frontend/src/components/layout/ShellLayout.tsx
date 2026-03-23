import { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const titles: Record<string, string> = {
  '/dashboard': 'Learning Dashboard',
  '/chat': 'AI Tutor & Agents',
  '/quiz': 'Adaptive Quiz',
  '/code': 'Code Lab',
  '/profile': 'Your Profile',
};

export default function ShellLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const title = titles[location.pathname] ?? 'BODHIZEN AI';

  return (
    <div className="h-screen flex bg-slate-950 text-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar title={title} />
        <main className="flex-1 overflow-y-auto p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          {children}
        </main>
      </div>
    </div>
  );
}
