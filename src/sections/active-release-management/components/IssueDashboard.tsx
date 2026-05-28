import React, { useState, useMemo } from 'react';
import type { 
  ActiveReleaseManagementProps, 
  Issue, 
  IssueStatus, 
  IssuePriority 
} from '@/../product/sections/active-release-management/types';
import { 
  Search, 
  Filter, 
  Plus, 
  AlertOctagon, 
  Clock, 
  UserPlus, 
  Layers,
  ChevronRight,
  MoreHorizontal,
  ExternalLink,
  Github,
  MessageSquare
} from 'lucide-react';

export interface IssueDashboardProps extends ActiveReleaseManagementProps {
  onIssueSelect?: (id: string) => void;
  onReportBug?: () => void;
}

export function IssueDashboard({
  stats,
  issues,
  onStatusChange,
  onAssign,
  onCreateJiraTicket,
  onPushToDiscord,
  onSearch,
  onIssueSelect,
  onReportBug
}: IssueDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<IssueStatus | 'All'>('All');
  const [selectedPriority, setSelectedPriority] = useState<IssuePriority | 'All'>('All');

  const filteredIssues = useMemo(() => {
    return issues.filter(issue => {
      const matchesSearch = searchQuery === '' || 
        issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        issue.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        issue.id.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = selectedStatus === 'All' || issue.status === selectedStatus;
      const matchesPriority = selectedPriority === 'All' || issue.priority === selectedPriority;
      
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [issues, searchQuery, selectedStatus, selectedPriority]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch?.(query);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header & Stats */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          label="Total Issues" 
          value={stats.totalIssues} 
          icon={<Layers size={20} />}
          color="cyan"
        />
        <StatCard 
          label="Critical Blockers" 
          value={stats.blockers} 
          icon={<AlertOctagon size={20} />}
          color="rose"
          pulse
        />
        <StatCard 
          label="Pending Fix" 
          value={stats.pending} 
          icon={<Clock size={20} />}
          color="amber"
        />
        <StatCard 
          label="Unassigned" 
          value={stats.unassigned} 
          icon={<UserPlus size={20} />}
          color="slate"
        />
      </section>

      {/* Controls */}
      <section className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-900/40 p-4 rounded-xl border border-slate-800 backdrop-blur-sm">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" size={18} />
          <input 
            type="text"
            placeholder="Fuzzy search title, ID or description..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all font-sans"
          />
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <select 
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value as any)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-heading uppercase tracking-wider text-slate-400 focus:outline-none focus:border-cyan-500/50 cursor-pointer hover:bg-slate-900 transition-colors"
          >
            <option value="All">All Priorities</option>
            <option value="P0-CRIT">P0 - Critical</option>
            <option value="P1-HIGH">P1 - High</option>
            <option value="P2-MED">P2 - Medium</option>
            <option value="P3-LOW">P3 - Low</option>
          </select>

          <select 
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as any)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-heading uppercase tracking-wider text-slate-400 focus:outline-none focus:border-cyan-500/50 cursor-pointer hover:bg-slate-900 transition-colors"
          >
            <option value="All">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In-Progress">In-Progress</option>
            <option value="Code Review">Code Review</option>
            <option value="QA">QA</option>
            <option value="Verified In Staging/Done">Verified</option>
          </select>

          <button className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-2 rounded-lg text-sm font-heading font-bold uppercase transition-all active:scale-95 whitespace-nowrap shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <Plus size={18} />
            <span>Report Bug</span>
          </button>
        </div>
      </section>

      {/* Table */}
      <section className="bg-slate-900/40 rounded-xl border border-slate-800 overflow-hidden backdrop-blur-sm shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/60">
                <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-slate-500">Priority</th>
                <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-slate-500">Issue ID</th>
                <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-slate-500">Title</th>
                <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-slate-500">Reporter</th>
                <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-slate-500">Assignee</th>
                <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-slate-500">Status</th>
                <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-slate-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredIssues.length > 0 ? (
                filteredIssues.map((issue) => (
                  <tr 
                    key={issue.id} 
                    onClick={() => onIssueSelect?.(issue.id)}
                    className="hover:bg-cyan-500/5 group/row transition-colors cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <PriorityBadge priority={issue.priority} />
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-cyan-500/80 font-bold tracking-tight">
                      {issue.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="max-w-md">
                        <p className="text-sm font-medium text-slate-200 line-clamp-1 group-hover/row:text-cyan-400 transition-colors">{issue.title}</p>
                        <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider font-heading">{new Date(issue.createdAt).toLocaleDateString()}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <UserAvatar user={issue.reporter} size="sm" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex -space-x-2 overflow-hidden">
                        {issue.assignees && issue.assignees.length > 0 ? (
                          issue.assignees.map((assignee, idx) => (
                            <div key={idx} title={assignee.name} className="relative z-[1]">
                              <UserAvatar user={assignee} size="sm" hideName />
                            </div>
                          ))
                        ) : (
                          <button 
                            onClick={(e) => { e.stopPropagation(); onAssign?.(issue.id, 'current-user'); }}
                            className="text-[10px] font-heading font-bold uppercase text-slate-500 hover:text-cyan-400 flex items-center gap-1 transition-colors"
                          >
                            <UserPlus size={12} />
                            Claim
                          </button>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={issue.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover/row:opacity-100 transition-opacity">
                        <button 
                          onClick={(e) => { e.stopPropagation(); onPushToDiscord?.(issue.id); }}
                          title="Push to Discord"
                          className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-slate-800 rounded-md transition-all"
                        >
                          <MessageSquare size={16} />
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); onCreateJiraTicket?.(issue.id); }}
                          title="Sync to JIRA"
                          className="p-1.5 text-slate-400 hover:text-blue-400 hover:bg-slate-800 rounded-md transition-all"
                        >
                          <ExternalLink size={16} />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-md transition-all">
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center gap-3 text-slate-600">
                      <Search size={48} strokeWidth={1} />
                      <p className="font-heading uppercase tracking-widest text-sm">No issues match your current filters</p>
                      <button 
                        onClick={() => { setSearchQuery(''); setSelectedStatus('All'); setSelectedPriority('All'); }}
                        className="text-cyan-500 hover:text-cyan-400 text-xs font-bold uppercase underline decoration-cyan-500/30 underline-offset-4"
                      >
                        Reset all filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

// Internal Helper Components

function StatCard({ label, value, icon, color, pulse = false }: any) {
  const colorMap: any = {
    cyan: 'text-cyan-400 border-t-cyan-500/50 shadow-cyan-500/5',
    rose: 'text-rose-400 border-t-rose-500/50 shadow-rose-500/5',
    amber: 'text-amber-400 border-t-amber-500/50 shadow-amber-500/5',
    slate: 'text-slate-400 border-t-slate-500/50 shadow-slate-500/5',
  };

  return (
    <div className={`bg-slate-900/40 border border-slate-800 rounded-xl p-5 border-t-2 ${colorMap[color]} backdrop-blur-sm transition-transform hover:-translate-y-1`}>
      <div className="flex justify-between items-start mb-3">
        <span className="text-[10px] font-heading font-bold uppercase tracking-[0.15em] text-slate-500">{label}</span>
        <div className={`p-1.5 rounded-lg bg-slate-950 border border-slate-800 ${colorMap[color].split(' ')[0]}`}>
          {icon}
        </div>
      </div>
      <div className="flex items-end gap-2">
        <span className="text-3xl font-heading font-bold tracking-tight text-slate-100 leading-none">
          {value.toString().padStart(2, '0')}
        </span>
        {pulse && <div className="w-2 h-2 rounded-full bg-rose-500 mb-1 animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.6)]" />}
      </div>
    </div>
  );
}

function PriorityBadge({ priority }: { priority: IssuePriority }) {
  const styles: any = {
    'P0-CRIT': 'bg-rose-500/10 text-rose-500 border-rose-500/20 shadow-rose-500/5',
    'P1-HIGH': 'bg-orange-500/10 text-orange-500 border-orange-500/20 shadow-orange-500/5',
    'P2-MED': 'bg-amber-500/10 text-amber-500 border-amber-500/20 shadow-amber-500/5',
    'P3-LOW': 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20 shadow-cyan-500/5',
  };

  return (
    <span className={`px-2 py-0.5 rounded border text-[9px] font-heading font-bold uppercase tracking-wider ${styles[priority]}`}>
      {priority.split('-')[1]}
    </span>
  );
}

function StatusBadge({ status }: { status: IssueStatus }) {
  const styles: any = {
    'Open': 'text-slate-400 border-slate-800 bg-slate-900/50',
    'In-Progress': 'text-blue-400 border-blue-500/20 bg-blue-500/10',
    'Code Review': 'text-purple-400 border-purple-500/20 bg-purple-500/10',
    'QA': 'text-amber-400 border-amber-500/20 bg-amber-500/10',
    'Verified In Dev': 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10',
    'Verified In Staging/Done': 'text-cyan-400 border-cyan-500/30 bg-cyan-500/20 shadow-[0_0_10px_rgba(6,182,212,0.1)]',
    'Next Sprint': 'text-slate-500 border-slate-800 bg-slate-950',
  };

  return (
    <span className={`px-2 py-0.5 rounded-full border text-[9px] font-medium whitespace-nowrap ${styles[status] || styles['Open']}`}>
      {status}
    </span>
  );
}

function UserAvatar({ user, size = 'md' }: { user: any, size?: 'sm' | 'md' }) {
  const dims = size === 'sm' ? 'w-6 h-6' : 'w-8 h-8';
  return (
    <div className="flex items-center gap-2 group/avatar">
      <div className={`${dims} rounded-md bg-slate-800 border border-slate-700 overflow-hidden shrink-0 transition-transform group-hover/avatar:scale-110`}>
        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
      </div>
      <span className="text-xs text-slate-400 group-hover/avatar:text-slate-200 transition-colors whitespace-nowrap">{user.name}</span>
    </div>
  );
}
