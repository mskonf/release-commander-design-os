import React from 'react';
import type { 
  Issue, 
  Activity, 
  IssueStatus, 
  IssuePriority 
} from '@/../product/sections/active-release-management/types';
import { 
  X, 
  MessageSquare, 
  ExternalLink, 
  AlertCircle, 
  Terminal, 
  User, 
  Clock, 
  ChevronRight,
  ShieldAlert,
  Hash,
  Share2,
  CheckCircle2,
  Circle
} from 'lucide-react';

interface IssueDetailProps {
  issue: Issue;
  activities: Activity[];
  onClose?: () => void;
  onStatusChange?: (id: string, status: IssueStatus) => void;
  onAssign?: (id: string, userId: string) => void;
  onCreateJiraTicket?: (id: string) => void;
  onPushToDiscord?: (id: string) => void;
}

export function IssueDetail({
  issue,
  activities,
  onClose,
  onStatusChange,
  onAssign,
  onCreateJiraTicket,
  onPushToDiscord
}: IssueDetailProps) {
  const issueActivities = activities.filter(a => a.issueId === issue.id);

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-full max-h-[90vh] animate-in slide-in-from-right-8 duration-500">
      {/* Header */}
      <header className="px-6 py-4 bg-slate-900/60 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="px-2 py-1 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono font-bold text-cyan-500">
            {issue.id}
          </div>
          <h2 className="text-lg font-heading font-bold text-slate-100 truncate max-w-xl">{issue.title}</h2>
        </div>
        <button 
          onClick={onClose}
          className="p-2 text-slate-500 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-all"
        >
          <X size={20} />
        </button>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-3 gap-0 divide-x divide-slate-800">
        {/* Main Info */}
        <div className="lg:col-span-2 p-8 space-y-10">
          {/* Status Bar */}
          <section className="flex flex-wrap items-center gap-6 pb-6 border-b border-slate-800/50">
            <div className="space-y-1">
              <p className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Priority</p>
              <div className="flex items-center gap-2">
                <ShieldAlert size={16} className={issue.priority === 'P0-CRIT' ? 'text-rose-500' : 'text-amber-500'} />
                <span className="text-sm font-medium text-slate-200">{issue.priority}</span>
              </div>
            </div>
            
            <div className="space-y-1">
              <p className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Status</p>
              <select 
                value={issue.status}
                onChange={(e) => onStatusChange?.(issue.id, e.target.value as IssueStatus)}
                className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-medium text-cyan-400 focus:outline-none focus:border-cyan-500/50"
              >
                {[
                  'Open', 'In-Progress', 'Code Review', 'DevTesting', 
                  'QA', 'Verified In Dev', 'Verified In Staging/Done', 
                  'Not a Bug', 'Next Sprint'
                ].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="space-y-1">
              <p className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Reporter</p>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-slate-800 overflow-hidden">
                  <img src={issue.reporter.avatar} alt="" className="w-full h-full object-cover" />
                </div>
                <span className="text-sm text-slate-300">{issue.reporter.name}</span>
              </div>
            </div>

            <div className="space-y-2 min-w-[120px]">
              <p className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Assignees</p>
              <div className="flex items-center -space-x-2">
                {issue.assignees && issue.assignees.length > 0 ? (
                  issue.assignees.map((u, idx) => (
                    <div key={idx} title={u.name} className="w-8 h-8 rounded-md bg-slate-800 border border-slate-900 overflow-hidden shadow-lg transition-transform hover:scale-110 hover:z-10 relative">
                      <img src={u.avatar} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))
                ) : (
                  <button className="text-xs text-cyan-500 hover:text-cyan-400 font-bold uppercase tracking-tighter">Assign Me</button>
                )}
              </div>
            </div>
          </section>

          {/* Description */}
          <section className="space-y-3">
            <h3 className="text-sm font-heading font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <AlertCircle size={16} className="text-cyan-500" />
              Description
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed font-sans">
              {issue.description}
            </p>
          </section>

          {/* Reproduction Steps */}
          {issue.stepsToReproduce && (
            <section className="space-y-4">
              <h3 className="text-sm font-heading font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Clock size={16} className="text-cyan-500" />
                Steps to Reproduce
              </h3>
              <div className="space-y-3 pl-2">
                {issue.stepsToReproduce.map((step, idx) => (
                  <div key={idx} className="flex gap-4 group">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-[10px] font-mono text-cyan-500/70 group-hover:border-cyan-500/30 transition-colors">
                      {idx + 1}
                    </span>
                    <p className="text-sm text-slate-400 pt-0.5">{step}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Environment Data */}
          {issue.environmentData && (
            <section className="space-y-3">
              <h3 className="text-sm font-heading font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Terminal size={16} className="text-cyan-500" />
                Environment Context
              </h3>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 font-mono text-[11px] relative group">
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="p-1.5 hover:bg-slate-800 rounded text-slate-500 hover:text-slate-200"><Share2 size={12} /></button>
                </div>
                <pre className="text-emerald-500/90 leading-relaxed overflow-x-auto">
                  {JSON.stringify(issue.environmentData, null, 2)}
                </pre>
              </div>
            </section>
          )}

          {/* Discord Thread Link */}
          {issue.discordThreadUrl && (
            <section className="p-4 bg-indigo-500/5 border border-indigo-500/20 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <p className="text-xs font-heading font-bold text-indigo-200 uppercase tracking-tight">Active Discord Conversation</p>
                  <p className="text-[10px] text-indigo-400/70 font-mono">#{issue.id.toLowerCase()}-sync-thread</p>
                </div>
              </div>
              <a 
                href={issue.discordThreadUrl} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white px-4 py-1.5 rounded-lg text-[10px] font-heading font-bold uppercase transition-all"
              >
                <span>Jump to Thread</span>
                <ExternalLink size={12} />
              </a>
            </section>
          )}
        </div>

        {/* Sidebar / Activity Feed */}
        <div className="bg-slate-900/30 p-6 space-y-8 h-full overflow-y-auto">
          <div className="space-y-4">
             <div className="flex items-center justify-between">
                <h3 className="text-xs font-heading font-bold uppercase tracking-widest text-slate-500">Activity Log</h3>
                <span className="text-[10px] font-mono text-cyan-500/50">{issueActivities.length} Events</span>
             </div>
             
             <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-800">
                {issueActivities.length > 0 ? (
                  issueActivities.map((activity) => (
                    <div key={activity.id} className="relative pl-8 group">
                      <div className="absolute left-[10px] top-1 w-1.5 h-1.5 rounded-full bg-slate-700 border border-slate-950 z-10 group-hover:bg-cyan-500 group-hover:scale-125 transition-all" />
                      <div className="space-y-1">
                        <p className="text-[11px] text-slate-200 font-medium">
                          <span className="text-cyan-400/80 mr-1">{activity.user}</span>
                          {activity.details}
                        </p>
                        <p className="text-[9px] text-slate-500 uppercase tracking-tighter">
                          {new Date(activity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {new Date(activity.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-[11px] text-slate-600 pl-8">No activity recorded yet.</p>
                )}
             </div>
          </div>

          <div className="pt-8 border-t border-slate-800 space-y-3">
             <p className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Quick Actions</p>
             <button 
                onClick={() => onCreateJiraTicket?.(issue.id)}
                className="w-full flex items-center justify-between px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg transition-all group"
              >
                <span className="text-xs text-slate-300 font-medium group-hover:text-blue-400">Sync to JIRA Ticket</span>
                <ExternalLink size={14} className="text-slate-500 group-hover:text-blue-400" />
             </button>
             <button 
                onClick={() => onPushToDiscord?.(issue.id)}
                className="w-full flex items-center justify-between px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg transition-all group"
              >
                <span className="text-xs text-slate-300 font-medium group-hover:text-indigo-400">Post update to Discord</span>
                <MessageSquare size={14} className="text-slate-500 group-hover:text-indigo-400" />
             </button>
             <button 
                className="w-full flex items-center justify-between px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg transition-all group"
              >
                <span className="text-xs text-slate-300 font-medium group-hover:text-cyan-400">Copy Issue Payload</span>
                <Hash size={14} className="text-slate-500 group-hover:text-cyan-400" />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
