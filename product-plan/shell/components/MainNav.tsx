import React from 'react';
import { LayoutDashboard, Rocket, Inbox, History } from 'lucide-react';

interface MainNavProps {
  items: Array<{ label: string; href: string; isActive?: boolean }>;
  onNavigate?: (href: string) => void;
}

const iconMap: Record<string, any> = {
  'Overview': LayoutDashboard,
  'Active Release': Rocket,
  'Bug Backlog': Inbox,
  'Releases': History,
};

export const MainNav: React.FC<MainNavProps> = ({ items, onNavigate }) => {
  return (
    <nav className="space-y-2">
      {items.map((item) => {
        const Icon = iconMap[item.label] || LayoutDashboard;
        return (
          <button
            key={item.label}
            onClick={() => onNavigate?.(item.href)}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all duration-200 group ${
              item.isActive 
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Icon size={20} className={item.isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'} />
            <span className="font-heading font-medium text-sm tracking-wide uppercase">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
