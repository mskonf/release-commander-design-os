import { AppShell } from './components/AppShell';

export default function ShellPreview() {
  const navigationItems = [
    { label: 'Overview', href: '/overview', isActive: true },
    { label: 'Active Release', href: '/active-release' },
    { label: 'Bug Backlog', href: '/bug-backlog' },
    { label: 'Releases', href: '/releases' },
  ];

  const user = {
    name: 'Operator_01',
    avatarUrl: undefined,
  };

  return (
    <AppShell
      navigationItems={navigationItems}
      user={user}
      onNavigate={(href) => console.log('Navigate to:', href)}
      onLogout={() => console.log('Logout')}
      onSettings={() => console.log('Settings')}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-4xl font-heading font-bold tracking-tight text-slate-50 uppercase">
            Operations <span className="text-cyan-500">Dashboard</span>
          </h1>
          <p className="text-slate-400 font-sans tracking-wide">System Status: <span className="text-emerald-500 animate-pulse">NOMINAL</span></p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 rounded-xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col justify-between border-t-cyan-500/50">
              <div className="flex justify-between items-start">
                <span className="text-xs font-mono text-slate-500 uppercase">Telemetry_Stream_{i}</span>
                <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
              </div>
              <div className="h-12 bg-slate-800/50 rounded-md animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
