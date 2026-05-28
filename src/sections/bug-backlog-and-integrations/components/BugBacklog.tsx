import React, { useState } from 'react';
import type { BugBacklogAndIntegrationsProps, BacklogIssue } from '@/../product/sections/bug-backlog-and-integrations/types';
import { 
  Search, 
  MessageSquare, 
  ExternalLink, 
  RotateCcw, 
  Trash2, 
  CheckCircle2, 
  Filter,
  Inbox,
  MoreHorizontal
} from 'lucide-react';

export function BugBacklog({
  issues,
  onPushToDiscord,
  onCreateJiraTicket,
  onReactivate,
  onDelete,
  onSearch
}: BugBacklogAndIntegrationsProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredIssues = issues.filter(issue => 
    issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    issue.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header Info */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-heading font-bold text-slate-100 uppercase tracking-tight">
          Bug <span className="text-cyan-500">Backlog</span>
        </h1>
        <p className="text-xs text-slate-500 font-mono uppercase tracking-widest">
          {issues.length} Deferred Items • Internal Queue Primary
        </p>
      </div>

      {/* Controls */}
      <section className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-900/40 p-4 rounded-xl border border-slate-800 backdrop-blur-sm">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" size={18} />
          <input 
            type="text"
            placeholder="Search backlog by title or ID..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); onSearch?.(e.target.value); }}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
          />
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs font-heading font-bold uppercase text-slate-400 hover:text-slate-200 hover:border-slate-700 transition-all">
            <Filter size={14} />
            <span>Filter</span>
          </button>
        </div>
      </section>

      {/* Table */}
      <section className="bg-slate-900/40 rounded-xl border border-slate-800 overflow-hidden backdrop-blur-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/60">
                <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Priority</th>
                <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Issue ID</th>
                <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Title</th>
                <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Reporter</th>
                <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Integrations</th>
                <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredIssues.length > 0 ? (
                filteredIssues.map((issue) => (
                  <tr key={issue.id} className="hover:bg-slate-800/30 group transition-colors">
                    <td className="px-6 py-4">
                       <span className={`px-2 py-0.5 rounded border text-[9px] font-heading font-bold uppercase tracking-wider ${
                         issue.priority === 'P2-MED' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20'
                       }`}>
                         {issue.priority.split('-')[1]}
                       </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-500 group-hover:text-cyan-500/80 transition-colors">
                      {issue.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="max-w-md">
                        <p className="text-sm font-medium text-slate-300 line-clamp-1">{issue.title}</p>
                        <p className="text-[10px] text-slate-600 mt-1">Reported {new Date(issue.createdAt).toLocaleDateString()}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-md bg-slate-800 overflow-hidden border border-slate-700">
                          <img src={issue.reporter.avatar} alt="" className="w-full h-full object-cover" />
                        </div>
                        <span className="text-xs text-slate-400">{issue.reporter.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <SyncButton 
                          icon={<MessageSquare size={14} />}
                          label="Discord"
                          isSynced={issue.isSyncedToDiscord}
                          onClick={() => onPushToDiscord?.(issue.id)}
                          activeColor="text-indigo-400"
                        />
                        <SyncButton 
                          icon={<ExternalLink size={14} />}
                          label="JIRA"
                          isSynced={issue.isSyncedToJira}
                          onClick={() => onCreateJiraTicket?.(issue.id)}
                          activeColor="text-blue-400"
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => onReactivate?.(issue.id)}
                          title="Re-activate Issue"
                          className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-slate-800 rounded-lg transition-all"
                        >
                          <RotateCcw size={16} />
                        </button>
                        <button 
                          onClick={() => onDelete?.(issue.id)}
                          title="Delete Permanently"
                          className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-all"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center gap-3 text-slate-600">
                      <Inbox size={48} strokeWidth={1} />
                      <p className="font-heading uppercase tracking-widest text-sm">Backlog is empty or filtered</p>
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

function SyncButton({ icon, label, isSynced, onClick, activeColor }: any) {
  return (
    <button 
      onClick={(e) => { e.stopPropagation(); !isSynced && onClick(); }}
      disabled={isSynced}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-[10px] font-heading font-bold uppercase tracking-tight transition-all ${
        isSynced 
          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 cursor-default' 
          : `bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-700 hover:${activeColor}`
      }`}
    >
      {isSynced ? <CheckCircle2 size={14} /> : icon}
      <span>{isSynced ? 'Synced' : label}</span>
    </button>
  );
}
