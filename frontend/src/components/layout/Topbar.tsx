interface TopbarProps {
  title: string;
}

export default function Topbar({ title }: TopbarProps) {
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <header className="h-14 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-950/80 backdrop-blur">
      <h2 className="text-lg font-semibold text-slate-100">{title}</h2>
      <button
        onClick={handleLogout}
        className="text-xs px-3 py-1 rounded-md border border-slate-700 text-slate-300 hover:bg-slate-800"
      >
        Logout
      </button>
    </header>
  );
}
