import React, { useState } from 'react';
import type { 
  ReleaseHistoryAndMetricsProps, 
  ReleaseRecord, 
  ReleaseStatus 
} from '@/../product/sections/release-history-and-metrics/types';
import { 
  Plus, 
  Search, 
  Filter, 
  ChevronRight, 
  PlayCircle, 
  CheckCircle2, 
  Eye, 
  BarChart3, 
  Calendar,
  Layers,
  Clock,
  Zap,
  X
} from 'lucide-react';

export function ReleaseHistory({
  metrics,
  releases,
  trends,
  onCreateRelease,
  onViewDetails,
  onSetActive,
  onMarkCompleted,
  onSearch,
  onStatusFilter
}: ReleaseHistoryAndMetricsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ReleaseStatus | 'All'>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newVersion, setNewVersion] = useState('');
  const [newNotes, setNewNotes] = useState('');

  const filteredReleases = releases.filter(release => {
    const matchesSearch = release.version.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || release.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateRelease?.(newVersion, newNotes);
    setIsModalOpen(false);
    setNewVersion('');
    setNewNotes('');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* KPI Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard label="Releases Completed" value={metrics.releasesCompleted} icon={<CheckCircle2 size={20} />} color="cyan" />
        <KPICard label="Avg Cycle Time" value={metrics.avgCycleTime} icon={<Clock size={20} />} color="amber" />
        <KPICard label="Success Rate" value={metrics.successRate} icon={<Zap size={20} />} color="emerald" />
        <KPICard label="Total Rollbacks" value={metrics.rollbacks} icon={<AlertCircleIcon size={20} />} color="rose" />
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Table Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-80 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400" size={16} />
              <input 
                type="text"
                placeholder="Search version..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); onSearch?.(e.target.value); }}
                className="w-full bg-slate-900/50 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
              />
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full md:w-auto flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-6 py-2.5 rounded-lg text-sm font-heading font-bold uppercase transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)]"
            >
              <Plus size={18} />
              <span>Create New Release</span>
            </button>
          </div>

          <div className="bg-slate-900/40 rounded-xl border border-slate-800 overflow-hidden backdrop-blur-sm shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-900/60">
                    <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Version</th>
                    <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Status</th>
                    <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Release Date</th>
                    <th className="px-6 py-4 text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {filteredReleases.map((release) => (
                    <tr key={release.version} className="hover:bg-cyan-500/5 group/row transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-slate-950 border border-slate-800 flex items-center justify-center text-[10px] font-mono font-bold text-cyan-500/70">V</div>
                          <span className="text-sm font-medium text-slate-200">{release.version}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <StatusPill status={release.status} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-xs text-slate-400">{new Date(release.releaseDate).toLocaleDateString()}</span>
                          <span className="text-[10px] text-slate-600 font-mono">{release.issueCount} Items Resolved</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button 
                            onClick={() => onViewDetails?.(release.version)}
                            title="View Details"
                            className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-all"
                          >
                            <Eye size={16} />
                          </button>
                          {release.status !== 'Active' && (
                            <button 
                              onClick={() => onSetActive?.(release.version)}
                              title="Set as Active"
                              className="p-2 text-slate-400 hover:text-amber-400 hover:bg-slate-800 rounded-lg transition-all"
                            >
                              <PlayCircle size={16} />
                            </button>
                          )}
                          {release.status === 'Active' && (
                            <button 
                              onClick={() => onMarkCompleted?.(release.version)}
                              title="Mark Completed"
                              className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-slate-800 rounded-lg transition-all"
                            >
                              <CheckCircle2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Visualizations Sidebar */}
        <section className="space-y-6">
          <TrendCard 
            title="Blocker Resolution MTTR" 
            data={trends.blockerResolutionTime} 
            valueKey="hours" 
            unit="h" 
            color="rose"
          />
          <TrendCard 
            title="Bug Density Trend" 
            data={trends.bugsPerSprint} 
            valueKey="count" 
            unit="" 
            color="cyan"
          />
        </section>
      </div>

      {/* New Release Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-heading font-bold text-slate-100 uppercase tracking-tight">Create <span className="text-cyan-500">New Release</span></h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-slate-200 p-1"><X size={20} /></button>
            </div>
            <form onSubmit={handleCreate} className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Release Version</label>
                <input 
                  autoFocus
                  required
                  type="text"
                  placeholder="e.g., v2.5.0-rc1"
                  value={newVersion}
                  onChange={(e) => setNewVersion(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all font-mono"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Release Notes</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Specify primary features or scope for this stabilization phase..."
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all font-sans"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 border border-slate-800 rounded-xl text-xs font-heading font-bold uppercase text-slate-500 hover:text-slate-200 hover:bg-slate-800 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl text-xs font-heading font-bold uppercase transition-all shadow-lg"
                >
                  Create Release
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Internal Helper Components

function KPICard({ label, value, icon, color }: any) {
  const colors: any = {
    cyan: 'text-cyan-400 border-t-cyan-500/50',
    amber: 'text-amber-400 border-t-amber-500/50',
    emerald: 'text-emerald-400 border-t-emerald-500/50',
    rose: 'text-rose-400 border-t-rose-500/50',
  };

  return (
    <div className={`bg-slate-900/40 border border-slate-800 border-t-2 rounded-xl p-5 ${colors[color]} backdrop-blur-md`}>
      <div className="flex justify-between items-start mb-3">
        <span className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">{label}</span>
        <div className="p-1.5 bg-slate-950 border border-slate-800 rounded-lg">{icon}</div>
      </div>
      <span className="text-2xl font-heading font-bold text-slate-100">{value}</span>
    </div>
  );
}

function StatusPill({ status }: { status: ReleaseStatus }) {
  const styles: any = {
    'Active': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20 shadow-[0_0_10px_rgba(6,182,212,0.1)]',
    'Completed': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    'Rolled Back': 'bg-rose-500/10 text-rose-500 border-rose-500/20',
    'In Testing': 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  };

  return (
    <span className={`px-2 py-0.5 rounded-full border text-[9px] font-heading font-bold uppercase tracking-tighter ${styles[status]}`}>
      {status}
    </span>
  );
}

function TrendCard({ title, data, valueKey, unit, color }: any) {
  const barColor: any = {
    rose: 'bg-rose-500/50 group-hover:bg-rose-500',
    cyan: 'bg-cyan-500/50 group-hover:bg-cyan-500',
  };

  const maxValue = Math.max(...data.map((d: any) => d[valueKey]));

  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md">
      <h3 className="text-xs font-heading font-bold uppercase tracking-[0.2em] text-slate-500 mb-6 flex items-center gap-2">
        <BarChart3 size={14} className="text-cyan-500" />
        {title}
      </h3>
      <div className="flex items-end justify-between gap-2 h-24">
        {data.map((d: any, idx: number) => (
          <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
            <div 
              style={{ height: `${(d[valueKey] / maxValue) * 100}%` }}
              className={`w-full rounded-t-sm transition-all duration-500 ${barColor[color]}`}
            />
            <span className="text-[8px] font-mono text-slate-600 uppercase tracking-tighter truncate w-full text-center">{d.release}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AlertCircleIcon({ size }: { size: number }) {
  return (
    <div className="flex items-center justify-center">
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    </div>
  );
}
