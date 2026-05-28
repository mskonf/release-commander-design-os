import React from 'react';
import { MainNav } from './MainNav';
import { UserMenu } from './UserMenu';
import { LogOut } from 'lucide-react';

interface AppShellProps {
  children: React.ReactNode;
  navigationItems: Array<{ label: string; href: string; isActive?: boolean }>;
  user?: { name: string; avatarUrl?: string };
  onNavigate?: (href: string) => void;
  onLogout?: () => void;
  onSettings?: () => void;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  navigationItems,
  user,
  onNavigate,
  onLogout,
  onSettings,
}) => {
  return (
    <div className="flex h-screen bg-slate-950 text-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 flex flex-col bg-slate-900/50 backdrop-blur-xl">
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-cyan-500 rounded-md flex items-center justify-center font-bold text-slate-950">RC</div>
            <span className="font-heading font-bold text-xl tracking-tight text-cyan-500">RELEASE COMMANDER</span>
          </div>
          <MainNav items={navigationItems} onNavigate={onNavigate} />
          
          <div className="mt-auto pt-6 border-t border-slate-800">
            <button 
              onClick={onLogout}
              className="flex items-center gap-3 text-slate-400 hover:text-rose-400 transition-colors w-full font-heading text-sm uppercase tracking-wider"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-end px-8 gap-4 bg-slate-900/30 backdrop-blur-md">
          <UserMenu user={user} onSettings={onSettings} />
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto bg-slate-950 p-8">
          {children}
        </main>
      </div>
    </div>
  );
};
