import React from 'react';
import { Settings, User } from 'lucide-react';

interface UserMenuProps {
  user?: { name: string; avatarUrl?: string };
  onSettings?: () => void;
}

export const UserMenu: React.FC<UserMenuProps> = ({ user, onSettings }) => {
  return (
    <div className="flex items-center gap-4">
      <button 
        onClick={onSettings}
        className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-all"
      >
        <Settings size={20} />
      </button>
      
      <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
        <div className="flex flex-col items-end">
          <span className="text-sm font-medium text-slate-200">{user?.name || 'Operator_01'}</span>
          <span className="text-[10px] text-cyan-500/70 font-mono uppercase tracking-tighter">Level 4 Clearance</span>
        </div>
        <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 overflow-hidden flex items-center justify-center">
          {user?.avatarUrl ? (
            <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
          ) : (
            <User size={20} className="text-slate-500" />
          )}
        </div>
      </div>
    </div>
  );
};
